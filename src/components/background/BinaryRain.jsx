import { useEffect, useRef } from "react";

/**
 * BinaryRain - layered, mouse-reactive digital rain background.
 * Drop it inside any `relative` container; it fills the parent.
 *
 * Props:
 *  - hue:   base hue (default 205 = electric blue; 140 = green, 280 = purple)
 *  - mouse: enable cursor interaction (default true)
 */
const LAYERS = [
  // far: small, slow, dim
  { size: 10, gap: 24, speed: [0.05, 0.11], len: [8, 14], alpha: 0.32, glow: 0 },
  // mid
  { size: 13, gap: 34, speed: [0.1, 0.2], len: [10, 18], alpha: 0.55, glow: 4 },
  // near: big, fast, brighter
  { size: 18, gap: 60, speed: [0.18, 0.32], len: [8, 14], alpha: 0.8, glow: 8 },
];

const rand = (a, b) => a + Math.random() * (b - a);
const bit = () => (Math.random() > 0.5 ? "1" : "0");

const BinaryRain = ({ hue = 205, mouse = true }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const parent = canvas.parentElement.parentElement;
    const ctx = canvas.getContext("2d");

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 0;
    let height = 0;
    let animationId = 0;
    let lastFrameTime = 0;
    let running = true;
    let sweepY = -200;
    let nextSweep = performance.now() + 3000;
    const pointer = { x: -9999, y: -9999, active: false };
    const frameInterval = 1000 / 30;

    let layers = [];

    const makeColumn = (L, i, initial) => {
      const len = Math.floor(rand(L.len[0], L.len[1]));
      return {
        x: i * L.gap + L.gap / 2,
        row: initial ? rand(-height / L.size, height / L.size) : rand(-len, 0),
        speed: rand(L.speed[0], L.speed[1]),
        len,
        chars: Array.from({ length: len }, bit),
        wait: 0,
      };
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = "rgb(0, 0, 0)";
      ctx.fillRect(0, 0, width, height);

      layers = LAYERS.map((L) => {
        const count = Math.ceil(width / L.gap) + 1;
        return {
          ...L,
          cols: Array.from({ length: count }, (_, i) => makeColumn(L, i, true)),
        };
      });
    };

    const onMove = (e) => {
      const r = parent.getBoundingClientRect();
      pointer.x = e.clientX - r.left;
      pointer.y = e.clientY - r.top;
      pointer.active = true;
    };
    const onLeave = () => {
      pointer.active = false;
      pointer.x = pointer.y = -9999;
    };

    const draw = (timestamp) => {
      animationId = requestAnimationFrame(draw);
      if (!running || timestamp - lastFrameTime < frameInterval) return;
      lastFrameTime = timestamp;

      // fading trail
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = "rgba(0, 0, 0, 0.2)";
      ctx.fillRect(0, 0, width, height);

      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      const R = 140; // pointer influence radius

      for (const L of layers) {
        ctx.font = `bold ${L.size}px "Fira Code", ui-monospace, monospace`;

        for (const col of L.cols) {
          if (col.wait > 0) {
            col.wait -= 1;
            continue;
          }

          const head = Math.floor(col.row);

          // random glyph mutation (flicker)
          if (Math.random() < 0.05) {
            col.chars[Math.floor(Math.random() * col.len)] = bit();
          }

          for (let j = 0; j < col.len; j++) {
            const y = (head - j) * L.size;
            if (y < -L.size || y > height + L.size) continue;

            let x = col.x;
            const t = 1 - j / col.len;
            let a = Math.pow(t, 1.7) * L.alpha;
            let boost = 0;

            if (mouse && pointer.active) {
              const dx = x - pointer.x;
              const dy = y - pointer.y;
              const d = Math.sqrt(dx * dx + dy * dy);
              if (d < R) {
                boost = 1 - d / R;
                a = Math.min(1, a + boost * 0.35);
                x += (dx / (d || 1)) * boost * 6; // gentle repel
              }
            }

            if (j === 0) {
              // glowing white-cyan head
              ctx.shadowColor = `hsl(${hue}, 100%, 70%)`;
              ctx.shadowBlur = L.glow;
              ctx.fillStyle = `hsla(${hue}, 90%, 78%, ${Math.min(1, 0.8 * L.alpha + boost * 0.4)})`;
            } else if (j < 3) {
              ctx.shadowColor = `hsl(${hue}, 100%, 60%)`;
              ctx.shadowBlur = L.glow * 0.5;
              ctx.fillStyle = `hsla(${hue}, 100%, ${70 + boost * 20}%, ${a})`;
            } else {
              ctx.shadowBlur = 0;
              // tail shifts deeper blue as it fades
              const light = 38 + t * 10 + boost * 15;
              ctx.fillStyle = `hsla(${hue + (1 - t) * 15}, 100%, ${light}%, ${a})`;
            }

            ctx.fillText(col.chars[j], x, y);
          }

          col.row += col.speed;

          // respawn once the whole tail has left the screen
          if ((head - col.len) * L.size > height) {
            const fresh = makeColumn(L, 0, false);
            col.row = fresh.row;
            col.speed = fresh.speed;
            col.len = fresh.len;
            col.chars = fresh.chars;
            col.wait = Math.floor(rand(15, 150));
          }
        }
      }
      ctx.shadowBlur = 0;

      // occasional horizontal scan sweep
      if (timestamp > nextSweep && sweepY < -150) {
        sweepY = -100;
      }
      if (sweepY > -150) {
        const g = ctx.createLinearGradient(0, sweepY - 80, 0, sweepY + 80);
        g.addColorStop(0, `hsla(${hue}, 100%, 60%, 0)`);
        g.addColorStop(0.5, `hsla(${hue}, 100%, 65%, 0.05)`);
        g.addColorStop(1, `hsla(${hue}, 100%, 60%, 0)`);
        ctx.fillStyle = g;
        ctx.fillRect(0, sweepY - 80, width, 160);
        sweepY += 7;
        if (sweepY > height + 100) {
          sweepY = -200;
          nextSweep = timestamp + rand(6000, 11000);
        }
      }
    };

    const onVisibility = () => {
      running = !document.hidden;
    };

    resize();

    const observer = new ResizeObserver(resize);
    observer.observe(parent);
    document.addEventListener("visibilitychange", onVisibility);
    // window-level so it still works when the rain sits behind content
    window.addEventListener("pointermove", onMove);
    document.documentElement.addEventListener("pointerleave", onLeave);

    if (reduceMotion) {
      // render a few static frames, then stop
      for (let i = 0; i < 60; i++) draw(i * frameInterval + frameInterval + 1);
      cancelAnimationFrame(animationId);
    } else {
      animationId = requestAnimationFrame(draw);
    }

    return () => {
      cancelAnimationFrame(animationId);
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [hue, mouse]);

  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* vignette: darkens edges, keeps focus on content */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(0,0,0,0) 35%, rgba(0,0,0,0.85) 100%)",
        }}
      />

      {/* CRT scanlines */}
      <div
        className="absolute inset-0 opacity-30 mix-blend-overlay"
        style={{
          backgroundImage:
            "repeating-linear-gradient(to bottom, rgba(0,0,0,0.5) 0px, rgba(0,0,0,0.5) 1px, transparent 1px, transparent 3px)",
        }}
      />
    </div>
  );
};

export default BinaryRain;