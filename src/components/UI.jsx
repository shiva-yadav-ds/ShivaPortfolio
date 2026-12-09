import React, { useEffect, useRef } from "react";
import { useMotionPreference } from "../hooks/useMotionPreference";

/** Small arrow that marks a link leaving this site. */
export function ExternalIcon() {
  return (
    <svg className="ext" width="11" height="11" viewBox="0 0 12 12" aria-hidden="true">
      <path d="M3.5 2.5h6v6M9.5 2.5 2.5 9.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

export function DownloadIcon() {
  return (
    <svg className="ext" width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
      <path d="M6 1.5v7M2.8 5.5 6 8.7l3.2-3.2M2 10.5h8" fill="none" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

/** Link to another site: new tab, with the destination announced. */
export function Out({ href, children, className = "", ...props }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className} {...props}>
      {children}
      <ExternalIcon />
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

/**
 * Primary actions lean a few pixels toward a fine pointer. The pull is small
 * enough that the hit area never moves away from the cursor.
 */
export function Magnetic({ as: Tag = "a", className = "", children, ...props }) {
  const ref = useRef(null);
  const reduced = useMotionPreference();
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced || !matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let frame = 0;
    const move = (e) => {
      const r = el.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) / r.width;
      const dy = (e.clientY - (r.top + r.height / 2)) / r.height;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        el.style.setProperty("--mx", `${(dx * 6).toFixed(2)}px`);
        el.style.setProperty("--my", `${(dy * 5).toFixed(2)}px`);
      });
    };
    const leave = () => {
      cancelAnimationFrame(frame);
      el.style.removeProperty("--mx");
      el.style.removeProperty("--my");
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, [reduced]);
  return (
    <Tag ref={ref} className={`magnetic ${className}`} {...props}>
      {children}
    </Tag>
  );
}

export function SectionHead({ id, title, children }) {
  return (
    <header className="section-head">
      <h2 id={id} tabIndex={-1}>{title}</h2>
      {children && <p className="section-lede">{children}</p>}
    </header>
  );
}
