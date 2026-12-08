"use client";

import { type PointerEvent, useRef } from "react";
import { ArrowDownLeft, Layers3, Target } from "lucide-react";

const bars = [28, 43, 35, 54, 49, 70, 60, 76, 68, 86, 80, 97];

export function LandingMotion() {
  const scene = useRef<HTMLDivElement>(null);

  function tilt(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    scene.current?.style.setProperty("--tilt-x", `${(0.5 - (event.clientY - bounds.top) / bounds.height) * 12}deg`);
    scene.current?.style.setProperty("--tilt-y", `${((event.clientX - bounds.left) / bounds.width - 0.5) * 16}deg`);
  }

  return (
    <div className="landing-stage" aria-hidden="true" onPointerMove={tilt} onPointerLeave={() => {
      scene.current?.style.removeProperty("--tilt-x");
      scene.current?.style.removeProperty("--tilt-y");
    }}>
      <div className="landing-halo" />
      <div className="landing-tilt" ref={scene}>
        <div className="landing-float">
          <div className="landing-panel">
            <div className="flex items-center justify-between border-b border-white/10 pb-3 text-sm"><span className="flex items-center gap-2 font-semibold"><Layers3 className="size-4 text-primary" /> ARTHA</span><span className="text-xs text-muted-foreground">Demo portfolio</span></div>
            <p className="mt-4 text-xs text-muted-foreground">Available balance</p>
            <p className="mt-1 text-3xl font-semibold tracking-tight sm:text-4xl">₹84,250</p>
            <div className="mt-4 flex h-20 items-end gap-1.5 border-b border-white/10 sm:h-27">
              {bars.map((height, index) => <span key={index} className="landing-bar flex-1 rounded-t-sm" style={{ height: `${height}%`, animationDelay: `${index * 45}ms` }} />)}
            </div>
            <div className="mt-2 flex justify-between text-[10px] text-muted-foreground"><span>Jan</span><span>Mar</span><span>Jun</span></div>
          </div>
          <div className="landing-tile landing-tile-income"><ArrowDownLeft className="size-5 text-primary" /><div><p>Monthly income</p><strong>+₹32,500</strong></div></div>
          <div className="landing-tile landing-tile-goal"><Target className="size-5 text-primary" /><div><p>Emergency fund</p><strong>72% funded</strong></div></div>
        </div>
      </div>
    </div>
  );
}
