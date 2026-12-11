import { useEffect, useRef } from "react";

// Original generative art: a slowly breathing wireframe "orb" made of stacked contour rings.
// Drawn in a <canvas> on the device (no images, no outside requests), so the strict CSP holds.
// Still for people who prefer reduced motion, and paused while off screen.

const TAU = Math.PI * 2;

// Smooth, organic deformation of the surface (sums of slow sines: cheap and seamless)
const bump = (theta, phi, t, seed) =>
    1
    + 0.09 * Math.sin(3 * theta + 2 * phi + t * 0.5 + seed)
    + 0.06 * Math.sin(5 * theta - 3 * phi - t * 0.7 + seed * 2)
    + 0.05 * Math.sin(2 * theta + 5 * phi + t * 0.35 + seed * 3)
    + 0.03 * Math.sin(9 * theta + phi * 7 - t * 0.6);

// Horizontal slices of a deformed sphere, seen from slightly above: a wireframe "contour" blob
export const drawOrb = (ctx, w, h, t, { rings = 64, seed = 0, tilt = 0.34 } = {}) => {
    ctx.clearRect(0, 0, w, h);
    const cx = w / 2;
    const cy = h / 2;
    const R = Math.min(w, h) * 0.36;
    const steps = 160;
    for (let i = 1; i <= rings; i++) {
        const phi = (i / (rings + 1)) * Math.PI;          // 0 = top, PI = bottom
        const sliceR = R * Math.sin(phi);
        const y0 = cy - R * Math.cos(phi) * 0.92;
        ctx.beginPath();
        for (let s = 0; s <= steps; s++) {
            const th = (s / steps) * TAU;
            const edge = Math.sin(phi);                      // calmer near the poles
            const r = sliceR * (1 + (bump(th, phi, t, seed) - 1) * edge);
            const x = cx + Math.cos(th) * r;
            const y = y0 + Math.sin(th) * r * tilt + (bump(th + 1.3, phi, t * 0.8, seed) - 1) * R * 0.18 * edge;
            if (s === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        const k = Math.sin(phi);
        const bright = i % 12 === 0;
        ctx.strokeStyle = `rgba(255,255,255,${bright ? 0.8 : 0.08 + 0.34 * k * k})`;
        ctx.lineWidth = bright ? 1.3 : 0.65;
        ctx.stroke();
    }
};

const ContourOrb = ({ className = "", rings = 64, seed = 0, tilt = 0.34, label }) => {
    const ref = useRef(null);

    useEffect(() => {
        const canvas = ref.current;
        const ctx = canvas && canvas.getContext ? canvas.getContext("2d") : null;
        if (!ctx) return undefined;
        const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        let frame = 0;
        let visible = true;
        let last = 0;
        const start = performance.now();

        const size = () => {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            const rect = canvas.getBoundingClientRect();
            canvas.width = Math.max(1, Math.round(rect.width * dpr));
            canvas.height = Math.max(1, Math.round(rect.height * dpr));
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            return rect;
        };
        let rect = size();
        const paint = (now) => drawOrb(ctx, rect.width, rect.height, (now - start) / 1000, { rings, seed, tilt });
        const loop = (now) => {
            frame = requestAnimationFrame(loop);
            if (!visible || now - last < 33) return;   // about 30 frames a second is plenty
            last = now;
            paint(now);
        };

        paint(start);
        if (!reduce) frame = requestAnimationFrame(loop);
        const onResize = () => { rect = size(); paint(performance.now()); };
        window.addEventListener("resize", onResize);
        const io = typeof IntersectionObserver === "function"
            ? new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; })
            : null;
        if (io) io.observe(canvas);
        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener("resize", onResize);
            if (io) io.disconnect();
        };
    }, [rings, seed, tilt]);

    return <canvas ref={ref} className={`kai-orb ${className}`} role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : "true"} />;
};

export default ContourOrb;
