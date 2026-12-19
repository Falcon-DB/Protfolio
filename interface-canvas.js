/**
 * Interactive /interface Liquid Fluid & Signal Ripple Simulation
 * - Flowing monochrome liquid-chrome wave contours & signal nodes at rest
 * - Cursor proximity creates viscous ripples, magnetic wake, and multi-tone liquid color
 * - Form typing triggers crisp keyboard ripple pulses in the backdrop
 */
(() => {
  function mount(canvasId, sectionId) {
    const canvas = document.getElementById(canvasId);
    const section = document.getElementById(sectionId);
    if (!canvas || !section) return null;

    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    let width = 1280;
    let height = 720;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let t = 0;
    let rafId = null;

    const pointer = { x: -999, y: -999, vx: 0, vy: 0, active: false, mix: 0 };
    const ripples = [];

    // Drifting monochrome-to-color liquid particles
    const particleCount = 44;
    const particles = Array.from({ length: particleCount }, (_, i) => ({
      nx: (i * 0.6180339887) % 1,
      ny: ((i * 0.381966 + 0.13) % 0.88) + 0.06,
      phase: i * 0.55,
      size: 1.4 + (i % 3) * 0.75,
      speed: 0.4 + (i % 5) * 0.12,
    }));

    function resize() {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function spawnRipple(x, y, strength = 1) {
      ripples.push({
        x,
        y,
        r: 6,
        maxR: 130 + strength * 95,
        alpha: 0.55,
      });
      if (ripples.length > 10) ripples.shift();
    }

    let lastSpawn = 0;
    section.addEventListener('pointermove', (e) => {
      const rect = canvas.getBoundingClientRect();
      const nx = e.clientX - rect.left;
      const ny = e.clientY - rect.top;
      pointer.vx = pointer.active ? (nx - pointer.x) * 0.35 : 0;
      pointer.vy = pointer.active ? (ny - pointer.y) * 0.35 : 0;
      pointer.x = nx;
      pointer.y = ny;
      pointer.active = true;

      const now = performance.now();
      if (now - lastSpawn > 140) {
        spawnRipple(nx, ny, 0.7);
        lastSpawn = now;
      }
    });

    section.addEventListener('pointerleave', () => {
      pointer.active = false;
    });

    // Subtle keystroke liquid pulses when user types inside contact form
    section.querySelectorAll('input, textarea').forEach((field) => {
      field.addEventListener('input', () => {
        const px = width * (0.28 + Math.random() * 0.44);
        const py = height * (0.22 + Math.random() * 0.34);
        spawnRipple(px, py, 1.15);
      });
    });

    function sampleLiquidColor(ratio, alpha) {
      // Liquid spectrum: Cyan (#38BDF8) -> Violet (#A855F7) -> Burnt Orange (#F97316)
      const stops = [
        [56, 189, 248],
        [168, 85, 247],
        [249, 115, 22],
      ];
      const u = Math.max(0, Math.min(1, ratio)) * (stops.length - 1);
      const idx = Math.min(stops.length - 2, Math.floor(u));
      const f = u - idx;
      const r = Math.round(stops[idx][0] + (stops[idx + 1][0] - stops[idx][0]) * f);
      const g = Math.round(stops[idx][1] + (stops[idx + 1][1] - stops[idx][1]) * f);
      const b = Math.round(stops[idx][2] + (stops[idx + 1][2] - stops[idx][2]) * f);
      return `rgba(${r}, ${g}, ${b}, ${alpha})`;
    }

    function frame() {
      t += 0.016;
      pointer.mix += ((pointer.active ? 1 : 0) - pointer.mix) * 0.08;

      ctx.clearRect(0, 0, width, height);

      // 1. Ambient drifting liquid plasma blobs (monochrome at rest, glowing on pointer hover)
      for (let b = 0; b < 3; b++) {
        const bx = width * (0.22 + b * 0.28 + Math.sin(t * 0.35 + b * 1.9) * 0.08);
        const by = height * (0.34 + Math.cos(t * 0.42 + b * 2.1) * 0.14);
        const br = Math.min(width, height) * (0.22 + (b % 2) * 0.06);
        const blob = ctx.createRadialGradient(bx, by, 4, bx, by, br);
        blob.addColorStop(0, `rgba(245, 245, 245, ${0.045 + pointer.mix * 0.03})`);
        blob.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = blob;
        ctx.beginPath();
        ctx.arc(bx, by, br, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Liquid cursor pool illuminating underlying keyboard switches
      if (pointer.mix > 0.02) {
        const poolR = 250;
        const pool = ctx.createRadialGradient(
          pointer.x,
          pointer.y,
          4,
          pointer.x,
          pointer.y,
          poolR
        );
        pool.addColorStop(0, `rgba(249, 115, 22, ${0.26 * pointer.mix})`);
        pool.addColorStop(0.45, `rgba(168, 85, 247, ${0.16 * pointer.mix})`);
        pool.addColorStop(0.75, `rgba(56, 189, 248, ${0.10 * pointer.mix})`);
        pool.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = pool;
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, poolR, 0, Math.PI * 2);
        ctx.fill();
      }

      // 3. Expanding circular liquid ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.r += 2.6;
        rp.alpha *= 0.962;
        if (rp.alpha < 0.02 || rp.r > rp.maxR) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.strokeStyle = sampleLiquidColor(rp.r / rp.maxR, rp.alpha * 0.65);
        ctx.lineWidth = 1.4;
        ctx.stroke();
      }

      // 4. Floating liquid droplets with magnetic cursor attraction (no intersecting mesh lines)
      for (const p of particles) {
        let px = ((p.nx + Math.sin(t * 0.18 * p.speed + p.phase) * 0.045 + 1) % 1) * width;
        let py = ((p.ny + Math.cos(t * 0.22 * p.speed + p.phase) * 0.055 + 1) % 1) * height;
        let hot = 0;

        if (pointer.mix > 0.01) {
          const dx = pointer.x - px;
          const dy = pointer.y - py;
          const d = Math.hypot(dx, dy);
          if (d < 190) {
            hot = (1 - d / 190) * pointer.mix;
            const bend = hot * 22;
            px += (dx / (d + 1)) * bend;
            py += (dy / (d + 1)) * bend;
          }
        }

        const pulse = 1 + Math.sin(t * 2.4 + p.phase) * 0.22;
        const radius = p.size * pulse + hot * 1.8;
        ctx.beginPath();
        ctx.arc(px, py, radius, 0, Math.PI * 2);
        ctx.fillStyle =
          hot > 0.08
            ? sampleLiquidColor(px / Math.max(1, width), 0.45 + hot * 0.5)
            : 'rgba(245, 245, 245, 0.30)';
        ctx.fill();
      }

      rafId = requestAnimationFrame(frame);
    }

    resize();
    window.addEventListener('resize', resize);
    let ro = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(resize);
      ro.observe(section);
    }
    rafId = requestAnimationFrame(frame);

    return {
      destroy: () => {
        if (rafId) cancelAnimationFrame(rafId);
        window.removeEventListener('resize', resize);
        if (ro) ro.disconnect();
      },
    };
  }

  window.InterfaceLiquidField = { mount };
})();
