"use client";

import { type RefObject, useEffect, useState } from "react";

export interface PopoverPortalLayout {
  trigger: DOMRect;
  content: DOMRect;
}

export function usePopoverPortalPosition(
  triggerRef: RefObject<HTMLElement | null>,
  contentRef: RefObject<HTMLElement | null>,
  enabled: boolean,
): PopoverPortalLayout | null {
  const [layout, setLayout] = useState<PopoverPortalLayout | null>(null);

  useEffect(() => {
    if (!enabled) {
      setLayout(null);
      return;
    }

    const measure = () => {
      const trigger = triggerRef.current;
      const content = contentRef.current;
      if (!trigger || !content) return;
      setLayout({
        trigger: trigger.getBoundingClientRect(),
        content: content.getBoundingClientRect(),
      });
    };

    const frame = requestAnimationFrame(measure);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", measure, true);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", measure, true);
    };
  }, [enabled, triggerRef, contentRef]);

  return layout;
}
