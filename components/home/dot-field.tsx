'use client';

import { useEffect, useRef } from 'react';
import type { DotNumber } from '@/lib/dot-number';

type Props = Pick<DotNumber, 'width' | 'height' | 'spacing' | 'dots'> & { newest: number };

/** A line of no length with round ends is a dot, so thousands of them fit in one path. */
const path = (dots: DotNumber['dots']) => dots.map(([x, y]) => `M${x} ${y}h0`).join('');

/**
 * The number is plain SVG, so it shows without JavaScript. When it scrolls into view, a canvas takes over:
 * the dots fly in from the left, and later step aside for the mouse.
 */
export function DotField({ width, height, spacing, dots, newest }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const pad = spacing / 2;
  const split = dots.length - newest;

  useEffect(() => {
    const el = box.current!;
    const ctx = canvas.current?.getContext('2d');
    if (!ctx || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const full = { w: width + pad * 2, h: height + pad * 2 };
    const reach = spacing * 3.4;
    const state = dots.map(([x, y], i) => ({ tx: x + pad, ty: y + pad, x: x + pad, y: y + pad, vx: 0, vy: 0, wait: 0, lime: i >= split }));
    const mouse = { x: -1e6, y: -1e6 };
    let frame = 0;
    let start = 0;
    let scale = 1;
    let ratio = 1;
    /** The canvas is larger than the number, up to the edges of the screen, so flying dots are not cut off. */
    const bleed = { x: 0, y: 48 };

    const draw = () => {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
      ctx.setTransform(scale, 0, 0, scale, bleed.x * ratio, bleed.y * ratio);
      for (const lime of [false, true]) {
        ctx.fillStyle = lime ? '#c4f82a' : '#fafafa';
        ctx.beginPath();
        for (const d of state) {
          if (d.lime !== lime) continue;
          ctx.moveTo(d.x + spacing * 0.4, d.y);
          ctx.arc(d.x, d.y, spacing * 0.4, 0, Math.PI * 2);
        }
        ctx.fill();
      }
    };
    const step = (now: number) => {
      let moving = false;
      for (const d of state) {
        if (now - start < d.wait) {
          moving = true;
          continue;
        }
        const [mx, my] = [d.x - mouse.x, d.y - mouse.y];
        const near = Math.hypot(mx, my);
        const push = near < reach ? (1 - near / reach) * spacing * 0.5 : 0;
        d.vx = (d.vx + (d.tx - d.x) * 0.045 + (push * mx) / (near || 1)) * 0.8;
        d.vy = (d.vy + (d.ty - d.y) * 0.045 + (push * my) / (near || 1)) * 0.8;
        d.x += d.vx;
        d.y += d.vy;
        if (push || Math.abs(d.vx) + Math.abs(d.vy) > 0.05) moving = true;
      }
      draw();
      frame = moving ? requestAnimationFrame(step) : 0;
    };
    const run = () => {
      if (!frame) frame = requestAnimationFrame(step);
    };

    const size = new ResizeObserver(() => {
      ratio = Math.min(2, devicePixelRatio);
      bleed.x = Math.max(0, el.getBoundingClientRect().left);
      const [w, h] = [el.clientWidth + bleed.x * 2, el.clientHeight + bleed.y * 2];
      ctx.canvas.width = w * ratio;
      ctx.canvas.height = h * ratio;
      Object.assign(ctx.canvas.style, { left: `${-bleed.x}px`, top: `${-bleed.y}px`, width: `${w}px`, height: `${h}px` });
      scale = (el.clientWidth * ratio) / full.w;
      draw();
    });
    size.observe(el);
    svg.current!.style.opacity = '0';

    // Wait off the left edge, unless the number is already on the screen.
    const seen = el.getBoundingClientRect();
    if (seen.top > innerHeight || seen.bottom < 0)
      for (const d of state) {
        d.wait = (d.tx / full.w) * 650 + Math.random() * 220;
        d.x = -full.w * (0.05 + Math.random() * 0.5);
        d.y = d.ty + (Math.random() - 0.5) * full.h * 0.9;
      }
    const view = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        view.disconnect();
        start = performance.now();
        run();
      },
      { threshold: 0.3 },
    );
    view.observe(el);

    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const r = el.getBoundingClientRect();
      mouse.x = ((e.clientX - r.left) / r.width) * full.w;
      mouse.y = ((e.clientY - r.top) / r.height) * full.h;
      if (start) run();
    };
    const leave = () => {
      mouse.x = mouse.y = -1e6;
      if (start) run();
    };
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    return () => {
      cancelAnimationFrame(frame);
      size.disconnect();
      view.disconnect();
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', leave);
    };
  }, [dots, width, height, spacing, pad, split]);

  return (
    <div ref={box} className="relative w-full" style={{ aspectRatio: `${width + pad * 2} / ${height + pad * 2}` }} aria-hidden="true">
      <svg ref={svg} viewBox={`${-pad} ${-pad} ${width + pad * 2} ${height + pad * 2}`} className="absolute inset-0 size-full" strokeLinecap="round" strokeWidth={spacing * 0.8}>
        <path d={path(dots.slice(0, split))} stroke="var(--color-paper)" />
        <path d={path(dots.slice(split))} stroke="var(--color-lime)" />
      </svg>
      <canvas ref={canvas} className="pointer-events-none absolute max-w-none" />
    </div>
  );
}
