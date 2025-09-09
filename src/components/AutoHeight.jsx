// src/components/AutoHeight.jsx
"use client";
import { useRef, useLayoutEffect } from "react";

/**
 * Smooth height animation (grow & shrink) using ResizeObserver.
 * - Animates from previous height to new height on any content resize.
 * - Prevents margin-collapsing by using display:grid on the inner wrapper.
 * - Keeps overflow visible to avoid clipping AND adds a small safety pad
 *   during the transition to cover measurement jitter while content mounts.
 */
export default function AutoHeight({
  children,
  className = "",
  duration = 1000,
  easing = "cubic-bezier(0.25, 1.5, 0.5, 1)",
  safetyPad = 8, // extra px added only during the transition
}) {
  const outerRef = useRef(null);
  const innerRef = useRef(null);
  const lastHeightRef = useRef(0);
  const cleanupRef = useRef(() => {});

  // Measure helper (prefers precise rect, falls back to scrollHeight)
  const measure = () => {
    const inner = innerRef.current;
    if (!inner) return 0;
    const rect = inner.getBoundingClientRect();
    const h = Math.max(rect.height, inner.scrollHeight || 0);
    return Math.ceil(h);
  };

  useLayoutEffect(() => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner) return;

    // Initialize last height on mount
    lastHeightRef.current = measure();

    const ro = new ResizeObserver(() => {
      const prev = lastHeightRef.current;
      const next = measure();

      if (!outer) return;
      if (Math.round(prev) === Math.round(next)) return;

      // Cancel any previous cleanup
      cleanupRef.current();

      // 1) Lock the current height to start the animation
      outer.style.height = `${prev}px`;
      outer.style.transition = `height ${duration}ms ${easing}`;
      outer.style.willChange = "height";
      // keep visible to avoid cropping
      outer.style.overflow = "visible";

      // 2) Force reflow to ensure the browser registers the starting height
      // eslint-disable-next-line @typescript-eslint/no-unused-expressions
      outer.getBoundingClientRect().height;

      // 3) Animate to the new height with a small safety pad
      requestAnimationFrame(() => {
        outer.style.height = `${next + safetyPad}px`;
      });

      const onEnd = (e) => {
        if (e.propertyName !== "height") return;
        // Snap to auto after the transition and clear transition
        outer.style.height = "auto";
        outer.style.transition = "";
        outer.style.willChange = "";
        // leave overflow alone (visible or inherited)
        outer.removeEventListener("transitionend", onEnd);
      };
      outer.addEventListener("transitionend", onEnd);

      // Save cleanup so a new resize can cancel this one
      cleanupRef.current = () => {
        outer.removeEventListener("transitionend", onEnd);
      };

      // Update last height for the next change
      lastHeightRef.current = next;
    });

    ro.observe(inner);

    return () => {
      ro.disconnect();
      cleanupRef.current();
    };
  }, [duration, easing, safetyPad]);

  return (
    <div
      ref={outerRef}
      className={className}
      style={{ height: "auto", overflow: "visible" }}
    >
      {/* grid prevents margin-collapsing affecting measured height */}
      <div ref={innerRef} style={{ display: "grid" }}>
        {children}
      </div>
    </div>
  );
}
