/**
 * /whoami Transparent Thermal Portrait & Isotherm Canvas
 *
 * - Uses 100% transparent canvas clearing (clearRect) so there is NEVER any
 *   background shade mismatch, box edge, or corner around Gourab's portrait.
 * - Strictly Black & White monochrome IR grayscale at rest; touching or sweeping
 *   with the cursor reveals the crimson-magenta-acid-yellow thermal spectrum.
 */
(() => {
  let rafId = null;
  let state = null;

  const portraitImg = new Image();
  let portraitLoaded = false;
  portraitImg.onload = () => {
    portraitLoaded = true;
  };
  portraitImg.src = './gourab-portrait.png';

  function createState(w, h) {
    return {
      w,
      h,
      cx: w * 0.5,
      cy: h * 0.52,
      pointer: { x: w * 0.5, y: h * 0.5, active: false },
      ripples: [],
      cursorWake: [],
      startTime: performance.now(),
    };
  }

  function drawThermalIsotherms(ctx, t) {
    const { w, h, cx, cy, pointer, ripples } = state;
    const count = 7;
    const steps = 88;
    const baseR = Math.min(w, h) * 0.22;

    for (let i = 0; i < count; i++) {
      const r0 = baseR + i * 20;
      const edgeFade = Math.max(0.06, 1 - i / count);
      ctx.beginPath();
      for (let s = 0; s <= steps; s++) {
        const a = (s / steps) * Math.PI * 2;
        const wave =
          Math.sin(a * 3 + t * (0.8 + i * 0.09)) * (6 + i * 1.4) +
          Math.cos(a * 5 - t * 0.65) * 4;
        let px = cx + Math.cos(a) * (r0 + wave) * 1.04;
        let py = cy + Math.sin(a) * (r0 + wave) * 0.94;

        if (pointer.active) {
          const dx = pointer.x - px;
          const dy = pointer.y - py;
          const d = Math.hypot(dx, dy);
          if (d < 160 && d > 1) {
            const pull = (1 - d / 160) * 16;
            px += (dx / d) * pull;
            py += (dy / d) * pull;
          }
        }

        for (let k = 0; k < ripples.length; k++) {
          const rp = ripples[k];
          const rd = Math.hypot(px - rp.x, py - rp.y);
          const diff = Math.abs(rd - rp.r);
          if (diff < 34) {
            const push = (1 - diff / 34) * 12 * rp.alpha;
            px += ((px - rp.x) / (rd || 1)) * push;
            py += ((py - rp.y) / (rd || 1)) * push;
          }
        }

        if (s === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.strokeStyle =
        i % 2 === 0
          ? `rgba(225, 29, 72, ${0.38 * edgeFade})`
          : `rgba(250, 204, 21, ${0.24 * edgeFade})`;
      ctx.lineWidth = i === 0 ? 1.25 : 0.85;
      ctx.stroke();
    }
  }

  function drawThermalPortrait(ctx, t) {
    if (!portraitLoaded) return;
    const { h, cx, cy, pointer, ripples } = state;

    const floatY = Math.sin(t * 1.2) * 5;
    const aspect = portraitImg.width / portraitImg.height;
    const drawH = Math.min(h * 0.88, 460);
    const drawW = drawH * aspect;
    const left = cx - drawW * 0.5;
    const top = cy - drawH * 0.48 + floatY;

    // Soft transparent thermal aura behind Gourab (fades to alpha=0 cleanly)
    const halo = ctx.createRadialGradient(cx, cy - 10, drawW * 0.08, cx, cy, drawW * 0.82);
    halo.addColorStop(0, 'rgba(250, 204, 21, 0.22)');
    halo.addColorStop(0.45, 'rgba(225, 29, 72, 0.14)');
    halo.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(cx, cy, drawW * 0.82, 0, Math.PI * 2);
    ctx.fill();

    // Fine liquid shimmer slices
    const stripH = 2;
    const srcStripH = (stripH / drawH) * portraitImg.height;

    for (let dy = 0; dy < drawH; dy += stripH) {
      const sy = (dy / drawH) * portraitImg.height;
      const worldY = top + dy;

      let dispX = Math.sin(dy * 0.03 + t * 1.7) * 0.7;

      if (pointer.active) {
        const pyDist = Math.abs(worldY - pointer.y);
        if (pyDist < 120) {
          const factor = Math.pow(1 - pyDist / 120, 1.5);
          dispX += Math.sin(dy * 0.05 - t * 4.2) * factor * 2.4;
        }
      }

      for (let k = 0; k < ripples.length; k++) {
        const rp = ripples[k];
        const dY = Math.abs(worldY - rp.y);
        const radialDelta = Math.abs(dY - rp.r * 0.65);
        if (radialDelta < 55) {
          dispX += Math.sin(dy * 0.065 + t * 5.8) * (1 - radialDelta / 55) * 3.8 * rp.alpha;
        }
      }

      ctx.drawImage(
        portraitImg,
        0,
        sy,
        portraitImg.width,
        Math.min(srcStripH + 0.5, portraitImg.height - sy),
        left + dispX,
        worldY,
        drawW,
        stripH + 0.6
      );
    }
  }

  function drawColorScene(ctx, t) {
    const { ripples } = state;
    // Clear completely to transparent so canvas blends seamlessly into #070708
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
    ctx.restore();

    drawThermalIsotherms(ctx, t);
    drawThermalPortrait(ctx, t);

    ripples.forEach((rp) => {
      ctx.beginPath();
      ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(250, 204, 21, ${rp.alpha})`;
      ctx.lineWidth = 1.6;
      ctx.stroke();
    });
  }

  function mount(mainCanvas, onThermal) {
    unmount();
    if (!mainCanvas) return;

    const mainCtx = mainCanvas.getContext('2d');
    const colorCanvas = document.createElement('canvas');
    const colorCtx = colorCanvas.getContext('2d');
    const maskCanvas = document.createElement('canvas');
    const maskCtx = maskCanvas.getContext('2d');

    const resize = () => {
      const rect = mainCanvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(300, Math.floor(rect.width));
      const h = Math.max(340, Math.floor(rect.height));

      [mainCanvas, colorCanvas, maskCanvas].forEach((c) => {
        c.width = w * dpr;
        c.height = h * dpr;
      });
      [mainCtx, colorCtx, maskCtx].forEach((c) => {
        c.setTransform(dpr, 0, 0, dpr, 0, 0);
      });

      const prevStart = state ? state.startTime : performance.now();
      state = createState(w, h);
      state.startTime = prevStart;
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(mainCanvas);

    const updatePointer = (clientX, clientY) => {
      if (!state) return;
      const r = mainCanvas.getBoundingClientRect();
      const x = clientX - r.left;
      const y = clientY - r.top;
      state.pointer.x = x;
      state.pointer.y = y;
      state.pointer.active = true;
      state.cursorWake.push({ x, y, r: 150, life: 1.0 });
      if (state.cursorWake.length > 22) state.cursorWake.shift();
    };

    const onMove = (e) => updatePointer(e.clientX, e.clientY);
    const onTouch = (e) => {
      if (e.touches && e.touches[0]) {
        updatePointer(e.touches[0].clientX, e.touches[0].clientY);
      }
    };
    const onLeave = () => {
      if (state) state.pointer.active = false;
    };
    const onClick = (e) => {
      if (!state) return;
      const r = mainCanvas.getBoundingClientRect();
      state.ripples.push({
        x: e.clientX - r.left,
        y: e.clientY - r.top,
        r: 12,
        maxR: Math.max(state.w, state.h) * 0.72,
        alpha: 0.9,
      });
    };

    mainCanvas.addEventListener('pointermove', onMove);
    mainCanvas.addEventListener('touchstart', onTouch, { passive: true });
    mainCanvas.addEventListener('touchmove', onTouch, { passive: true });
    mainCanvas.addEventListener('pointerleave', onLeave);
    mainCanvas.addEventListener('click', onClick);

    let lastTime = performance.now();
    let isVisible = true;
    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 }
    );
    io.observe(mainCanvas);

    const frame = (now) => {
      if (!state) return;
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      if (!isVisible) {
        rafId = requestAnimationFrame(frame);
        return;
      }
      const t = (now - state.startTime) * 0.001;

      for (let i = state.cursorWake.length - 1; i >= 0; i--) {
        state.cursorWake[i].life -= dt * 1.1;
        state.cursorWake[i].r += dt * 14;
        if (state.cursorWake[i].life <= 0) state.cursorWake.splice(i, 1);
      }
      for (let i = state.ripples.length - 1; i >= 0; i--) {
        const rp = state.ripples[i];
        rp.r += dt * 320;
        rp.alpha *= 0.96;
        if (rp.alpha < 0.03 || rp.r > rp.maxR) state.ripples.splice(i, 1);
      }

      drawColorScene(colorCtx, t);

      // Clear mainCtx to 100% transparent before drawing grayscale portrait
      mainCtx.save();
      mainCtx.setTransform(1, 0, 0, 1, 0, 0);
      mainCtx.clearRect(0, 0, mainCanvas.width, mainCanvas.height);
      mainCtx.filter = 'grayscale(100%) contrast(1.12)';
      mainCtx.drawImage(colorCanvas, 0, 0);
      mainCtx.filter = 'none';
      mainCtx.restore();

      // Thermal spotlight color reveal mask
      maskCtx.save();
      maskCtx.setTransform(1, 0, 0, 1, 0, 0);
      maskCtx.clearRect(0, 0, maskCanvas.width, maskCanvas.height);
      maskCtx.restore();

      maskCtx.globalCompositeOperation = 'source-over';
      const drawSpot = (sx, sy, radius, alpha) => {
        const g = maskCtx.createRadialGradient(sx, sy, radius * 0.14, sx, sy, radius);
        g.addColorStop(0, `rgba(255, 255, 255, ${alpha})`);
        g.addColorStop(0.55, `rgba(255, 255, 255, ${alpha * 0.55})`);
        g.addColorStop(1, 'rgba(255, 255, 255, 0)');
        maskCtx.fillStyle = g;
        maskCtx.beginPath();
        maskCtx.arc(sx, sy, radius, 0, Math.PI * 2);
        maskCtx.fill();
      };

      if (state.pointer.active) {
        drawSpot(state.pointer.x, state.pointer.y, 195, 1.0);
      }
      state.cursorWake.forEach((wk) => {
        drawSpot(wk.x, wk.y, wk.r, Math.max(0, wk.life * 0.85));
      });
      state.ripples.forEach((rp) => {
        maskCtx.beginPath();
        maskCtx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        maskCtx.strokeStyle = `rgba(255, 255, 255, ${rp.alpha})`;
        maskCtx.lineWidth = 38;
        maskCtx.stroke();
      });

      maskCtx.save();
      maskCtx.setTransform(1, 0, 0, 1, 0, 0);
      maskCtx.globalCompositeOperation = 'source-in';
      maskCtx.drawImage(colorCanvas, 0, 0);
      maskCtx.restore();

      mainCtx.save();
      mainCtx.setTransform(1, 0, 0, 1, 0, 0);
      mainCtx.drawImage(maskCanvas, 0, 0);
      mainCtx.restore();

      if (onThermal) {
        const d = state.pointer.active ? Math.hypot(state.pointer.x - state.cx, state.pointer.y - state.cy) : 180;
        const delta = Math.max(0, 1.6 * Math.exp(-d / 120));
        onThermal({ temp: (36.2 + delta).toFixed(1), delta: delta.toFixed(1) });
      }

      rafId = requestAnimationFrame(frame);
    };

    rafId = requestAnimationFrame(frame);

    state._cleanup = () => {
      io.disconnect();
      ro.disconnect();
      mainCanvas.removeEventListener('pointermove', onMove);
      mainCanvas.removeEventListener('touchstart', onTouch);
      mainCanvas.removeEventListener('touchmove', onTouch);
      mainCanvas.removeEventListener('pointerleave', onLeave);
      mainCanvas.removeEventListener('click', onClick);
    };
  }

  function unmount() {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    if (state && state._cleanup) {
      state._cleanup();
    }
    state = null;
  }

  window.WhoamiLiquidController = { mount, unmount };
})();
