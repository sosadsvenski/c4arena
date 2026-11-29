"use client";

import { useEffect } from "react";

/** Выставьте false, чтобы полностью отключить автоматический лёгкий режим. */
const AUTO_LITE = true;
const KEY = "c4lite";

/**
 * На очень слабых устройствах (≤2 ядер, ≤2 ГБ памяти, «экономия трафика» или реально низкий FPS)
 * добавляет класс `lite` на <html>: пропадает декор (искры, блики, размытие), остальное не меняется.
 */
export default function LiteMode() {
  useEffect(() => {
    if (!AUTO_LITE) return;
    const root = document.documentElement;
    const on = () => {
      root.classList.add("lite");
      try {
        localStorage.setItem(KEY, "1");
      } catch {}
    };
    try {
      if (localStorage.getItem(KEY) === "1") return on();
    } catch {}
    const n = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
    if ((n.deviceMemory && n.deviceMemory <= 2) || (n.hardwareConcurrency && n.hardwareConcurrency <= 2) || n.connection?.saveData) return on();
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    const timer = setTimeout(() => {
      let frames = 0;
      let t0 = 0;
      const step = (t: number) => {
        if (!t0) t0 = t;
        frames++;
        if (t - t0 < 1500) raf = requestAnimationFrame(step);
        else if ((t - t0) / frames > 45 && !document.hidden) on();
      };
      raf = requestAnimationFrame(step);
    }, 2500);
    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(raf);
    };
  }, []);
  return null;
}
