import {
  useEffect,
  useRef,
  type RefObject,
  type PointerEvent as ReactPointer,
} from "react";
import { flushSync } from "react-dom";

export function useColumnMotion<T extends string>(
  region: RefObject<HTMLDivElement | null>,
  order: T[],
  commit: (next: T[], moved: T) => void,
) {
  type Geometry = { col: T; left: number; width: number; cells: HTMLElement[] };
  const session = useRef<{
    id: number;
    col: T;
    origin: number;
    x: number;
    scroll: number;
    raf: number;
    geometry: Geometry[];
    next: T[];
    active: boolean;
  } | null>(null);
  const getHeaders = () =>
    Array.from(
      region.current!.querySelectorAll<HTMLTableCellElement>(
        "th[data-col]:not([data-pinned])",
      ),
    );
  function settle(next: T[], col: T) {
    const headers = getHeaders(),
      before = new Map(
        headers.map((h) => [h.dataset.col, h.getBoundingClientRect().left]),
      );
    for (const cell of region.current!.querySelectorAll<HTMLElement>(
      "[data-col]",
    )) {
      cell.getAnimations().forEach((a) => a.cancel());
      cell.removeAttribute("data-moving");
      cell.style.removeProperty("transform");
      cell.style.removeProperty("transition");
    }
    flushSync(() => commit(next, col));
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    for (const h of getHeaders()) {
      const dx = before.get(h.dataset.col)! - h.getBoundingClientRect().left;
      if (Math.abs(dx) < 0.5) continue;
      for (const cell of region.current!.querySelectorAll(
        '[data-col="' + h.dataset.col + '"]',
      ))
        cell.animate(
          [
            { transform: "translateX(" + dx + "px)" },
            { transform: "translateX(0)" },
          ],
          { duration: 240, easing: "cubic-bezier(.2,.8,.2,1)" },
        );
    }
  }
  function frame() {
    const s = session.current,
      area = region.current;
    if (!s || !area || !s.active) return;
    const bounds = area.getBoundingClientRect(),
      edge = 36;
    const speed =
      s.x < bounds.left + edge
        ? -Math.min(10, (bounds.left + edge - s.x) / 3)
        : s.x > bounds.right - edge
          ? Math.min(10, (s.x - bounds.right + edge) / 3)
          : 0;
    if (speed) area.scrollLeft += speed;
    const active = s.geometry.find((g) => g.col === s.col)!;
    const delta = Math.max(
      s.geometry[0].left - active.left,
      Math.min(
        s.geometry.at(-1)!.left +
          s.geometry.at(-1)!.width -
          active.width -
          active.left,
        s.x - s.origin + area.scrollLeft - s.scroll,
      ),
    );
    const others = s.geometry.filter((g) => g !== active);
    const index = others.filter(
      (g) => g.left + g.width / 2 < active.left + active.width / 2 + delta,
    ).length;
    const preview = [...others];
    preview.splice(index, 0, active);
    s.next = preview.map((g) => g.col);
    let left = s.geometry[0].left;
    for (const g of preview) {
      const shift = g === active ? delta : left - g.left;
      left += g.width;
      for (const cell of g.cells) {
        cell.dataset.moving = g === active ? "held" : "aside";
        cell.style.transform = "translateX(" + shift + "px)";
      }
    }
    s.raf = requestAnimationFrame(frame);
  }
  function end(cancel: boolean) {
    const s = session.current;
    if (!s) return;
    cancelAnimationFrame(s.raf);
    session.current = null;
    if (s.active) settle(cancel ? order : s.next, s.col);
  }
  useEffect(
    () => () => {
      if (session.current) cancelAnimationFrame(session.current.raf);
    },
    [],
  );
  return {
    keyboard: (col: T, dir: number) => {
      if (session.current) return;
      const index = order.indexOf(col) + dir;
      if (index < 0 || index >= order.length) return;
      const next = order.filter((c) => c !== col);
      next.splice(index, 0, col);
      settle(next, col);
    },
    start: (event: ReactPointer<HTMLButtonElement>, col: T) => {
      if (event.button !== 0 || session.current) return;
      const area = region.current!,
        headers = getHeaders(),
        left = area.getBoundingClientRect().left;
      const geometry = headers.map((h) => {
        const rect = h.getBoundingClientRect();
        return {
          col: h.dataset.col as T,
          left: rect.left - left + area.scrollLeft,
          width: rect.width,
          cells: Array.from(
            area.querySelectorAll<HTMLElement>(
              '[data-col="' + h.dataset.col + '"]',
            ),
          ),
        };
      });
      session.current = {
        id: event.pointerId,
        col,
        origin: event.clientX,
        x: event.clientX,
        scroll: area.scrollLeft,
        raf: 0,
        geometry,
        next: order,
        active: false,
      };
      event.currentTarget.setPointerCapture(event.pointerId);
    },
    track: (e: ReactPointer) => {
      const s = session.current;
      if (!s || s.id !== e.pointerId) return;
      s.x = e.clientX;
      if (!s.active && Math.abs(s.x - s.origin) >= 4) {
        s.active = true;
        frame();
      }
    },
    release: (e: ReactPointer) => {
      const s = session.current;
      if (s?.id !== e.pointerId) return;
      if (s.active) {
        cancelAnimationFrame(s.raf);
        s.x = e.clientX;
        frame();
      }
      end(false);
    },
    cancel: () => end(true),
  };
}
