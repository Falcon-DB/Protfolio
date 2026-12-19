/**
 * Hero Liquid Ferrofluid & Gravitational Field Simulation
 *
 * - Zero floating formulas or dot particles: pure, gallery-grade liquid
 *   ferrofluid contour waves + warped gravitational spacetime lattice.
 * - Frostfalcon Mask Avatar (avatar.png) floats autonomously with a clean
 *   entrance unfold and rotating orbital rings.
 * - Gravity pull follows the cursor; clicking triggers an expanding liquid
 *   gravitational shockwave (gravity push).
 * - Strictly Black & White everywhere; cursor spotlight & wake reveal
 *   icy blue and liquid spectral chrome refraction.
 */
(() => {
  let rafId = null;
  let sim = null;

  const clamp01 = (v) => Math.max(0, Math.min(1, v));
  const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

  const avatarImg = new Image();
  let avatarLoaded = false;
  avatarImg.onload = () => {
    avatarLoaded = true;
  };
  avatarImg.src = './avatar.png';

  function getAnchorCenter(w, h) {
    const anchor = document.getElementById('heroVisualSpace');
    const canvas = document.getElementById('heroPhysicsCanvas');
    if (anchor && canvas) {
      const ar = anchor.getBoundingClientRect();
      const cr = canvas.getBoundingClientRect();
      if (ar.width > 40 && ar.height > 40) {
        return {
          cx: ar.left - cr.left + ar.width * 0.5,
          cy: ar.top - cr.top + ar.height * 0.5,
          boxMin: Math.min(ar.width, ar.height),
        };
      }
    }
    const isNarrow = w < 960;
    return {
      cx: isNarrow ? w * 0.5 : w * 0.72,
      cy: isNarrow ? h * 0.72 : h * 0.5,
      boxMin: Math.min(w, h) * 0.76,
    };
  }

  function createSimulation(w, h) {
    const { cx, cy, boxMin } = getAnchorCenter(w, h);
    return {
      w,
      h,
      cx,
      cy,
      boxMin,
      attractor: { x: cx, y: cy },
      pointer: { x: cx, y: cy, active: false },
      cursorWake: [],
      shockwaves: [],
      startTime: performance.now(),
      introPulseFired: false,
    };
  }

  function stepPhysics(dt, t) {
    const { w, h, cx, cy, pointer, attractor, cursorWake, shockwaves } = sim;

    if (!sim.introPulseFired && t >= 1.1) {
      sim.introPulseFired = true;
      emitShockwave(cx, cy);
    }

    const goalX = pointer.active ? pointer.x : cx + Math.cos(t * 0.35) * Math.min(60, w * 0.06);
    const goalY = pointer.active ? pointer.y : cy + Math.sin(t * 0.45) * Math.min(45, h * 0.06);
    attractor.x += (goalX - attractor.x) * Math.min(1, dt * 8);
    attractor.y += (goalY - attractor.y) * Math.min(1, dt * 8);

    for (let i = cursorWake.length - 1; i >= 0; i--) {
      cursorWake[i].life -= dt * 1.0;
      cursorWake[i].r += dt * 18;
      if (cursorWake[i].life <= 0) cursorWake.splice(i, 1);
    }

    for (let i = shockwaves.length - 1; i >= 0; i--) {
      const sw = shockwaves[i];
      sw.r += dt * 430;
      sw.alpha *= 0.962;
      if (sw.alpha < 0.03 || sw.r > sw.maxR) shockwaves.splice(i, 1);
    }
  }

  function drawLiquidContours(ctx, t) {
    const { cx, cy, boxMin, attractor, pointer, shockwaves } = sim;
    const baseR = Math.max(120, Math.min(230, boxMin * 0.42));
    const ringCount = 6;
    const steps = 96;

    for (let i = 0; i < ringCount; i++) {
      const radius = baseR + i * 24;
      const amp = 7 + i * 2.2;
      const freqA = 3 + (i % 3);
      const freqB = 5 - (i % 2);

      ctx.beginPath();
      for (let s = 0; s <= steps; s++) {
        const a = (s / steps) * Math.PI * 2;
        const harmonic =
          Math.sin(a * freqA + t * (0.9 + i * 0.14)) * amp +
          Math.cos(a * freqB - t * (0.7 + i * 0.11)) * (amp * 0.55);

        let r = radius + harmonic;
        let px = cx + Math.cos(a) * r;
        let py = cy + Math.sin(a) * r;

        // Liquid gravitational pull/push deformation near cursor
        const dx = attractor.x - px;
        const dy = attractor.y - py;
        const d = Math.hypot(dx, dy);
        if (d < 240 && d > 1) {
          const pull = (1 - d / 240) * (pointer.active ? 28 : 10);
          px += (dx / d) * pull;
          py += (dy / d) * pull;
        }

        // Shockwave push ripple along liquid membranes
        for (let k = 0; k < shockwaves.length; k++) {
          const sw = shockwaves[k];
          const swd = Math.hypot(px - sw.x, py - sw.y);
          const ringDelta = Math.abs(swd - sw.r);
          if (ringDelta < 45) {
            const push = (1 - ringDelta / 45) * 16 * sw.alpha;
            const nx = (px - sw.x) / (swd || 1);
            const ny = (py - sw.y) / (swd || 1);
            px += nx * push;
            py += ny * push;
          }
        }

        if (s === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.strokeStyle = i % 2 === 0 ? 'rgba(28, 169, 238, 0.34)' : 'rgba(168, 85, 247, 0.20)';
      ctx.lineWidth = i === 0 ? 1.4 : 0.95;
      ctx.stroke();
    }
  }

  function drawAutonomousMask(ctx, t) {
    const { cx, cy, boxMin } = sim;
    const pReveal = easeOutCubic(clamp01((t - 0.15) / 0.95));
    const floatY = Math.sin(t * 1.35) * 7;
    const targetH = Math.max(240, Math.min(400, boxMin * 0.80));
    const targetW = targetH * (544 / 722);

    ctx.save();
    ctx.translate(cx, cy + floatY);

    // Liquid luminous icy aura behind the mask
    const aura = ctx.createRadialGradient(0, 0, targetW * 0.12, 0, 0, targetW * 0.98);
    aura.addColorStop(0, 'rgba(28, 169, 238, 0.36)');
    aura.addColorStop(0.55, 'rgba(56, 189, 248, 0.12)');
    aura.addColorStop(1, 'rgba(7, 7, 8, 0)');
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(0, 0, targetW * 0.98, 0, Math.PI * 2);
    ctx.fill();

    // Precision architectural rings around mask
    [targetW * 0.62, targetW * 0.78].forEach((r, idx) => {
      ctx.save();
      ctx.rotate(t * (idx === 0 ? 0.16 : -0.10));
      ctx.beginPath();
      ctx.setLineDash(idx === 0 ? [10, 14] : [3, 9]);
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.strokeStyle = idx === 0 ? 'rgba(28, 169, 238, 0.42)' : 'rgba(255, 255, 255, 0.18)';
      ctx.lineWidth = 1.1;
      ctx.stroke();
      ctx.restore();
    });

    if (avatarLoaded && pReveal > 0.01) {
      const sc = 1 + (1 - pReveal) * 0.14;
      ctx.save();
      ctx.globalAlpha = pReveal;
      ctx.scale(sc, sc);

      if (pReveal < 0.99) {
        const clipH = targetH * pReveal;
        ctx.beginPath();
        ctx.rect(-targetW * 0.6, -targetH * 0.5, targetW * 1.2, clipH);
        ctx.clip();
      }

      ctx.shadowColor = 'rgba(28, 169, 238, 0.48)';
      ctx.shadowBlur = 20;
      ctx.drawImage(avatarImg, -targetW * 0.5, -targetH * 0.5, targetW, targetH);
      ctx.restore();
    }

    ctx.restore();
  }

  function drawColorScene(ctx, t) {
    const { w, h, attractor, pointer, shockwaves } = sim;

    ctx.fillStyle = '#070708';
    ctx.fillRect(0, 0, w, h);

    // Soft cursor liquid glow
    const cursorHalo = ctx.createRadialGradient(attractor.x, attractor.y, 12, attractor.x, attractor.y, 280);
    cursorHalo.addColorStop(0, 'rgba(28, 169, 238, 0.24)');
    cursorHalo.addColorStop(0.5, 'rgba(168, 85, 247, 0.10)');
    cursorHalo.addColorStop(1, 'rgba(7, 7, 8, 0)');
    ctx.fillStyle = cursorHalo;
    ctx.fillRect(0, 0, w, h);

    // Warped Spacetime Gravitational Lattice (reacts to cursor pull & click shockwaves)
    const spacing = 54;
    ctx.lineWidth = 0.75;
    const warpPoint = (px, py) => {
      let wx = px;
      let wy = py;
      const dx = attractor.x - px;
      const dy = attractor.y - py;
      const d = Math.hypot(dx, dy);
      if (d > 6 && d < 260) {
        const pull = (1 - d / 260) * (pointer.active ? 24 : 11);
        wx += (dx / d) * pull;
        wy += (dy / d) * pull;
      }
      for (let k = 0; k < shockwaves.length; k++) {
        const sw = shockwaves[k];
        const swd = Math.hypot(px - sw.x, py - sw.y);
        const delta = Math.abs(swd - sw.r);
        if (delta < 52) {
          const push = (1 - delta / 52) * 18 * sw.alpha;
          wx += ((px - sw.x) / (swd || 1)) * push;
          wy += ((py - sw.y) / (swd || 1)) * push;
        }
      }
      return [wx, wy];
    };

    ctx.strokeStyle = 'rgba(28, 169, 238, 0.12)';
    for (let x = 0; x <= w; x += spacing) {
      ctx.beginPath();
      for (let y = 0; y <= h; y += 26) {
        const [wx, wy] = warpPoint(x, y);
        if (y === 0) ctx.moveTo(wx, wy);
        else ctx.lineTo(wx, wy);
      }
      ctx.stroke();
    }
    for (let y = 0; y <= h; y += spacing) {
      ctx.beginPath();
      for (let x = 0; x <= w; x += 26) {
        const [wx, wy] = warpPoint(x, y);
        if (x === 0) ctx.moveTo(wx, wy);
        else ctx.lineTo(wx, wy);
      }
      ctx.stroke();
    }

    // Liquid Ferrofluid Harmonic Membranes
    drawLiquidContours(ctx, t);

    // Autonomous Frostfalcon Mask
    drawAutonomousMask(ctx, t);

    // Expanding Liquid Gravity Shockwaves
    shockwaves.forEach((sw) => {
      ctx.beginPath();
      ctx.arc(sw.x, sw.y, sw.r, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(28, 169, 238, ${sw.alpha})`;
      ctx.lineWidth = 2;
      ctx.stroke();
    });
  }

  function mount(mainCanvas, onTelemetry) {
    unmount();
    if (!mainCanvas) return;

    const mainCtx = mainCanvas.getContext('2d');
    const colorCanvas = document.createElement('canvas');
    const colorCtx = colorCanvas.getContext('2d');
    const maskCanvas = document.createElement('canvas');
    const maskCtx = maskCanvas.getContext('2d');

    const resize = () => {
      const rect = mainCanvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(320, Math.floor(rect.width));
      const h = Math.max(420, Math.floor(rect.height));

      [mainCanvas, colorCanvas, maskCanvas].forEach((c) => {
        c.width = w * dpr;
        c.height = h * dpr;
      });
      [mainCtx, colorCtx, maskCtx].forEach((c) => {
        c.setTransform(dpr, 0, 0, dpr, 0, 0);
      });

      const prevStart = sim ? sim.startTime : performance.now();
      const prevWave = sim ? sim.introPulseFired : false;
      sim = createSimulation(w, h);
      sim.startTime = prevStart;
      sim.introPulseFired = prevWave;
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(mainCanvas.parentElement);

    const updatePointer = (clientX, clientY) => {
      if (!sim) return;
      const r = mainCanvas.getBoundingClientRect();
      const x = clientX - r.left;
      const y = clientY - r.top;
      sim.pointer.x = x;
      sim.pointer.y = y;
      sim.pointer.active = true;
      sim.cursorWake.push({ x, y, r: 165, life: 1.0 });
      if (sim.cursorWake.length > 26) sim.cursorWake.shift();
    };

    const onMove = (e) => updatePointer(e.clientX, e.clientY);
    const onTouch = (e) => {
      if (e.touches && e.touches[0]) {
        updatePointer(e.touches[0].clientX, e.touches[0].clientY);
      }
    };
    const onLeave = () => {
      if (sim) sim.pointer.active = false;
    };
    const onClick = (e) => {
      if (!sim) return;
      const r = mainCanvas.getBoundingClientRect();
      emitShockwave(e.clientX - r.left, e.clientY - r.top);
    };

    window.addEventListener('pointermove', onMove);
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
      if (!sim) return;
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      if (!isVisible) {
        rafId = requestAnimationFrame(frame);
        return;
      }
      const t = (now - sim.startTime) * 0.001;

      stepPhysics(dt, t);
      drawColorScene(colorCtx, t);

      // Strictly Black & White base
      mainCtx.save();
      mainCtx.setTransform(1, 0, 0, 1, 0, 0);
      mainCtx.filter = 'grayscale(100%) contrast(1.16)';
      mainCtx.drawImage(colorCanvas, 0, 0);
      mainCtx.filter = 'none';
      mainCtx.restore();

      // Cursor Spotlight + Wake + Shockwave Color Mask
      maskCtx.save();
      maskCtx.setTransform(1, 0, 0, 1, 0, 0);
      maskCtx.clearRect(0, 0, maskCanvas.width, maskCanvas.height);
      maskCtx.restore();

      maskCtx.globalCompositeOperation = 'source-over';
      const drawSpot = (sx, sy, radius, alpha) => {
        const g = maskCtx.createRadialGradient(sx, sy, radius * 0.12, sx, sy, radius);
        g.addColorStop(0, `rgba(255, 255, 255, ${alpha})`);
        g.addColorStop(0.55, `rgba(255, 255, 255, ${alpha * 0.55})`);
        g.addColorStop(1, 'rgba(255, 255, 255, 0)');
        maskCtx.fillStyle = g;
        maskCtx.beginPath();
        maskCtx.arc(sx, sy, radius, 0, Math.PI * 2);
        maskCtx.fill();
      };

      if (sim.pointer.active) {
        drawSpot(sim.pointer.x, sim.pointer.y, 215, 1.0);
      }
      sim.cursorWake.forEach((wk) => {
        drawSpot(wk.x, wk.y, wk.r, Math.max(0, wk.life * 0.85));
      });
      sim.shockwaves.forEach((sw) => {
        maskCtx.beginPath();
        maskCtx.arc(sw.x, sw.y, sw.r, 0, Math.PI * 2);
        maskCtx.strokeStyle = `rgba(255, 255, 255, ${sw.alpha})`;
        maskCtx.lineWidth = 44;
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

      if (sim.pointer.active) {
        mainCtx.beginPath();
        mainCtx.arc(sim.pointer.x, sim.pointer.y, 18, 0, Math.PI * 2);
        mainCtx.strokeStyle = 'rgba(255, 255, 255, 0.5)';
        mainCtx.lineWidth = 1;
        mainCtx.stroke();
      }

      if (onTelemetry) {
        const px = sim.pointer.active ? sim.pointer.x : sim.attractor.x;
        const py = sim.pointer.active ? sim.pointer.y : sim.attractor.y;
        const dist = Math.hypot(px - sim.cx, py - sim.cy);
        const phi = (-2100 / (dist + 40)).toFixed(2);
        onTelemetry({
          px,
          py,
          w: sim.w,
          h: sim.h,
          phi,
          active: sim.pointer.active,
        });
      }

      rafId = requestAnimationFrame(frame);
    };

    rafId = requestAnimationFrame(frame);

    sim._cleanup = () => {
      io.disconnect();
      ro.disconnect();
      window.removeEventListener('pointermove', onMove);
      mainCanvas.removeEventListener('touchstart', onTouch);
      mainCanvas.removeEventListener('touchmove', onTouch);
      mainCanvas.removeEventListener('pointerleave', onLeave);
      mainCanvas.removeEventListener('click', onClick);
    };
  }

  function emitShockwave(x, y) {
    if (!sim) return;
    const sx = x ?? sim.attractor.x;
    const sy = y ?? sim.attractor.y;
    sim.shockwaves.push({
      x: sx,
      y: sy,
      r: 14,
      maxR: Math.max(sim.w, sim.h) * 0.72,
      alpha: 0.92,
    });
  }

  function unmount() {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    if (sim && sim._cleanup) {
      sim._cleanup();
    }
    sim = null;
  }

  window.HeroPhysicsController = {
    mount,
    unmount,
    pulse: () => emitShockwave(),
  };
})();
