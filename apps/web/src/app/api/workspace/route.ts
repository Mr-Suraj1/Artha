import { auth } from "@clerk/nextjs/server";
import { MongoServerError } from "mongodb";
import { NextRequest, NextResponse } from "next/server";
import { hostedWorkspace } from "@/lib/hosting";
import { workspaceDatabase } from "@/lib/mongodb";
import { emptyWorkspace, workspaceKeys, type Snapshot, type WorkspaceKey } from "@/lib/workspace-data";
import { validateRecords, workspaceWrite } from "@/lib/workspace-validation";

type StoredCollection = Snapshot & { _id: string; owner: string; key: WorkspaceKey };

function collection() {
  return workspaceDatabase().collection<StoredCollection>("workspace_collections");
}

function json(data: unknown, status = 200) {
  return NextResponse.json(data, { status, headers: { "Cache-Control": "private, no-store" } });
}

async function currentUser() {
  return hostedWorkspace() ? (await auth()).userId : null;
}

export async function GET() {
  const owner = await currentUser();
  if (!owner) return json({ error: "Sign in to open your workspace." }, 401);
  try {
    const saved = await collection().find({ _id: { $in: workspaceKeys.map((key) => `${owner}:${key}`) }, owner }).toArray();
    const data = { ...emptyWorkspace };
    for (const { key, revision, records } of saved) data[key] = { revision, records };
    return json(data);
  } catch {
    return json({ error: "Could not load the workspace from Atlas. Check the connection and try again." }, 503);
  }
}

export async function PUT(request: NextRequest) {
  const host = request.headers.get("host");
  if (!host || request.headers.get("origin") !== `${request.nextUrl.protocol}//${host}`) {
    return json({ error: "Invalid request origin." }, 403);
  }
  const owner = await currentUser();
  if (!owner) return json({ error: "Sign in to save changes." }, 401);
  const text = await request.text();
  if (Buffer.byteLength(text) > 2_000_000) return json({ error: "This collection exceeds the workspace storage limit." }, 413);
  let payload: unknown;
  try {
    payload = JSON.parse(text);
  } catch {
    return json({ error: "Invalid workspace change." }, 400);
  }
  const parsed = workspaceWrite.safeParse(payload);
  if (!parsed.success) return json({ error: "Invalid workspace change." }, 400);
  const { key, records, revision } = parsed.data;
  const checked = validateRecords(key, records);
  if (!checked.success) return json({ error: "One or more workspace records are invalid." }, 400);
  const _id = `${owner}:${key}`;
  const next = { revision: revision + 1, records: checked.data };
  try {
    if (revision === 0) {
      await collection().insertOne({ _id, owner, key, ...next });
    } else {
      const update = await collection().updateOne({ _id, owner, key, revision }, { $set: next });
      if (!update.matchedCount) return json({ error: "Workspace changed. Refreshing and retrying." }, 409);
    }
    return json(next);
  } catch (error) {
    if (error instanceof MongoServerError && error.code === 11000) return json({ error: "Workspace changed. Refreshing and retrying." }, 409);
    return json({ error: "Could not save to Atlas. Check the connection and try again." }, 503);
  }
}
