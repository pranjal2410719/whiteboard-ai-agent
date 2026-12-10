"use client";

import { useEffect, useState } from "react";

export function useTouchCapable(): boolean {
  const [touchCapable, setTouchCapable] = useState(false);

  useEffect(() => {
    const coarse = window.matchMedia?.("(pointer: coarse)").matches ?? false;
    const hasTouch = "ontouchstart" in window || navigator.maxTouchPoints > 0;
    setTouchCapable(coarse || hasTouch);
  }, []);

  return touchCapable;
}
