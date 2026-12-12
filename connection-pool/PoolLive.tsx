"use client";

import { useEffect, useRef } from "react";
import { mountPool } from "./pool.mjs";

/** Client component: puts the figure in motion. No re-render per frame, the figure writes its own DOM. */
export function PoolLive({ html }: { html: string }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const stage = root.current?.querySelector(".iso-stage");
    if (!stage) return;
    return mountPool(stage);
  }, []);
  return <div ref={root} className="iso" dangerouslySetInnerHTML={{ __html: html }} />;
}
