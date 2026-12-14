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

const FRAME = 1000 / 30;
const RADIUS = 140; // pointer influence radius
const MAX_DPR = 1.5; // fewer pixels to fill on high-density screens
const SHADES = 6; // colour steps along a tail
const HEAD = 0;
const NEAR = 1; // NEAR + 1 is the pointer-lit version
const TAIL = 3; // TAIL..TAIL+SHADES-1 normal, then the lit set

const OVERLAY =
  // CRT scanlines, then vignette (one element, no blend mode)
  "repeating-linear-gradient(to bottom, rgba(0,0,0,0.15) 0px, rgba(0,0,0,0.15) 1px, transparent 1px, transparent 3px)," +
  "radial-gradient(ellipse at center, rgba(0,0,0,0) 35%, rgba(0,0,0,0.85) 100%)";

const rand = (a, b) => a + Math.random() * (b - a);
const bit = () => (Math.random() > 0.5 ? "1" : "0");

/** Text colour for each tail slot. */
const makeColors = (hue) => {
  const colors = [];
  for (let lit = 0; lit < 2; lit++) {
    colors[NEAR + lit] = `hsl(${hue}, 100%, ${70 + lit * 14}%)`;
    for (let s = 0; s < SHADES; s++) {
      const t = s / (SHADES - 1);
      colors[TAIL + lit * SHADES + s] =
        `hsl(${hue + (1 - t) * 15}, 100%, ${38 + t * 10 + lit * 10}%)`;
    }
  }
  return colors;
};

/** Pre-render the glowing glyphs once, so shadowBlur never runs per frame. */
const makeAtlas = (L, hue, dpr, colors) => {
  const cell = Math.ceil((L.size + L.glow * 2 + 4) * dpr);
  const atlas = document.createElement("canvas");
  atlas.width = cell * TAIL; // HEAD, NEAR, NEAR lit
  atlas.height = cell * 2; // "0" and "1"
  const g = atlas.getContext("2d");
  g.font = `bold ${L.size * dpr}px "Fira Code", ui-monospace, monospace`;
  g.textAlign = "center";
  g.textBaseline = "middle";

  const put = (slot, color, blur, shadow) => {
    g.fillStyle = color;
    g.shadowColor = shadow;
    g.shadowBlur = blur * dpr;
    for (let c = 0; c < 2; c++) {
      g.fillText(String(c), slot * cell + cell / 2, c * cell + cell / 2);
    }
  };

  put(HEAD, `hsl(${hue}, 90%, 78%)`, L.glow, `hsl(${hue}, 100%, 70%)`);
  for (let lit = 0; lit < 2; lit++) {
    put(NEAR + lit, colors[NEAR + lit], L.glow * 0.5, `hsl(${hue}, 100%, 60%)`);
  }
  return { atlas, cell };
};

const BinaryRain = ({ hue = 205, mouse = true }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const parent = canvas.parentElement.parentElement;
    const ctx = canvas.getContext("2d", { alpha: false });
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    let width = 0;
    let height = 0;
    let dpr = 1;
    let animationId = 0;
    let resizeTimer = 0;
    let lastFrameTime = 0;
    let onScreen = true;
    let disposed = false;
    let sweepY = null; // null = no sweep running
    let nextSweep = performance.now() + 3000;
    let sweepGradient = null;
    const pointer = { cx: 0, cy: 0, active: false };
    const colors = makeColors(hue);
    const layers = LAYERS.map((L) => ({
      ...L,
      font: `bold ${L.size}px "Fira Code", ui-monospace, monospace`,
      cols: [],
      sprites: null,
    }));

    const headColor = `hsl(${hue}, 90%, 78%)`;

    const reset = (col, L, initial) => {
      col.len = Math.floor(rand(L.len[0], L.len[1]));
      col.row = initial ? rand(-height / L.size, height / L.size) : rand(-col.len, 0);
      col.speed = rand(L.speed[0], L.speed[1]);
      col.chars = Array.from({ length: col.len }, bit);
      col.wait = initial ? 0 : Math.floor(rand(15, 150));
      return col;
    };

    const buildSprites = () => {
      for (const L of layers) L.sprites = makeAtlas(L, hue, dpr, colors);
    };

    const step = (timestamp) => {
      // fading trail
      ctx.globalAlpha = 1;
      ctx.fillStyle = "rgba(0, 0, 0, 0.2)";
      ctx.fillRect(0, 0, width, height);

      let px = -9999;
      let py = -9999;
      if (mouse && pointer.active) {
        // read layout once per frame, not once per pointer event
        const r = parent.getBoundingClientRect();
        px = pointer.cx - r.left;
        py = pointer.cy - r.top;
      }

      for (const L of layers) {
        const { atlas, cell } = L.sprites;
        const size = cell / dpr;
        const half = size / 2;
        ctx.font = L.font;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";

        for (const col of L.cols) {
          if (col.wait > 0) {
            col.wait--;
            continue;
          }

          const head = Math.floor(col.row);
          if (Math.random() < 0.05) {
            col.chars[Math.floor(Math.random() * col.len)] = bit();
          }

          // only loop over the glyphs that are actually on screen
          const first = Math.max(0, head - Math.floor(height / L.size) - 1);
          const last = Math.min(col.len - 1, head + 1);
          const dx = col.x - px;
          const nearPointer = dx < RADIUS && dx > -RADIUS;

          for (let j = first; j <= last; j++) {
            const y = (head - j) * L.size;
            const t = 1 - j / col.len;
            let x = col.x;
            let boost = 0;

            if (nearPointer) {
              const dy = y - py;
              const d2 = dx * dx + dy * dy;
              if (d2 < RADIUS * RADIUS) {
                const d = Math.sqrt(d2);
                boost = 1 - d / RADIUS;
                x += (dx / (d || 1)) * boost * 6; // gentle repel
              }
            }

            const lit = boost > 0.35 ? 1 : 0;
            let slot;
            let alpha;
            if (j === 0) {
              slot = HEAD;
              alpha = 0.8 * L.alpha + boost * 0.4;
            } else {
              slot =
                j < 3
                  ? NEAR + lit
                  : TAIL + lit * SHADES + Math.round(t * (SHADES - 1));
              alpha = Math.pow(t, 1.7) * L.alpha + boost * 0.35;
            }

            ctx.globalAlpha = alpha > 1 ? 1 : alpha;
            // HEAD also covers the far layer, which has no glow
            if (slot < TAIL && L.glow) {
              const row = col.chars[j] === "1" ? cell : 0;
              ctx.drawImage(
                atlas,
                slot * cell, row, cell, cell,
                x - half, y - half, size, size
              );
            } else {
              ctx.fillStyle = slot === HEAD ? headColor : colors[slot];
              ctx.fillText(col.chars[j], x, y);
            }
          }

          col.row += col.speed;
          // respawn once the whole tail has left the screen
          if ((head - col.len) * L.size > height) reset(col, L, false);
        }
      }

      // occasional horizontal scan sweep
      if (sweepY === null && timestamp > nextSweep) sweepY = -100;
      if (sweepY !== null) {
        ctx.globalAlpha = 1;
        ctx.translate(0, sweepY);
        ctx.fillStyle = sweepGradient;
        ctx.fillRect(0, -80, width, 160);
        ctx.translate(0, -sweepY);
        sweepY += 7;
        if (sweepY > height + 100) {
          sweepY = null;
          nextSweep = timestamp + rand(6000, 11000);
        }
      }
    };

    const loop = (timestamp) => {
      animationId = requestAnimationFrame(loop);
      const elapsed = timestamp - lastFrameTime;
      if (elapsed < FRAME - 1) return; // tolerance avoids dropping to 20fps
      lastFrameTime = timestamp;
      step(timestamp);
    };

    const stop = () => {
      cancelAnimationFrame(animationId);
      animationId = 0;
    };

    const start = () => {
      if (!animationId && onScreen && !document.hidden && !motionQuery.matches) {
        animationId = requestAnimationFrame(loop);
      }
    };

    const drawStill = () => {
      for (let i = 0; i < 60; i++) step(0);
    };

    const resize = () => {
      const w = parent.clientWidth;
      const h = parent.clientHeight;
      const ratio = Math.min(window.devicePixelRatio || 1, MAX_DPR);
      if (!w || !h || (w === width && h === height && ratio === dpr)) return;

      const rebuild = ratio !== dpr || !layers[0].sprites;
      width = w;
      height = h;
      dpr = ratio;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = "#000";
      ctx.fillRect(0, 0, width, height);

      sweepGradient = ctx.createLinearGradient(0, -80, 0, 80);
      sweepGradient.addColorStop(0, `hsla(${hue}, 100%, 60%, 0)`);
      sweepGradient.addColorStop(0.5, `hsla(${hue}, 100%, 65%, 0.05)`);
      sweepGradient.addColorStop(1, `hsla(${hue}, 100%, 60%, 0)`);

      // keep existing columns; only add or remove at the edge
      for (const L of layers) {
        const count = Math.ceil(width / L.gap) + 1;
        while (L.cols.length < count) {
          L.cols.push(reset({ x: L.cols.length * L.gap + L.gap / 2 }, L, true));
        }
        L.cols.length = count;
      }

      if (rebuild) buildSprites();
      if (motionQuery.matches) drawStill();
    };

    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resize, 150);
    };
    const onMove = (e) => {
      pointer.cx = e.clientX;
      pointer.cy = e.clientY;
      pointer.active = true;
    };
    const onLeave = () => {
      pointer.active = false;
    };
    const onVisibility = () => (document.hidden ? stop() : start());
    const onMotionChange = () => {
      stop();
      if (motionQuery.matches) drawStill();
      else start();
    };

    resize();

    // re-render the sprites once the web font has arrived
    document.fonts
      ?.load('bold 18px "Fira Code"')
      .then(() => {
        if (disposed || !width) return;
        buildSprites();
        if (motionQuery.matches) drawStill();
      })
      .catch(() => {});

    const resizeObserver = new ResizeObserver(onResize);
    resizeObserver.observe(parent);
    // stop drawing once the hero is scrolled out of view
    const visibilityObserver = new IntersectionObserver((entries) => {
      onScreen = entries[entries.length - 1].isIntersecting;
      if (onScreen) start();
      else stop();
    });
    visibilityObserver.observe(parent);

    document.addEventListener("visibilitychange", onVisibility);
    motionQuery.addEventListener?.("change", onMotionChange);
    if (mouse) {
      // window-level so it still works when the rain sits behind content
      window.addEventListener("pointermove", onMove, { passive: true });
      document.documentElement.addEventListener("pointerleave", onLeave);
    }

    start();

    return () => {
      disposed = true;
      stop();
      clearTimeout(resizeTimer);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      motionQuery.removeEventListener?.("change", onMotionChange);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [hue, mouse]);

  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
      <div className="absolute inset-0" style={{ background: OVERLAY }} />
    </div>
  );
};

export default BinaryRain;