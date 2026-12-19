/**
 * Cinematic Monochrome Inverted Metropolis Backdrop for /domains
 * - Renders a multi-plane, non-repeating photographic night skyline hanging from the /whoami boundary
 * - Features luminous waterfront horizon bloom, volumetric twilight mist, stepped art-deco spires,
 *   organic stochastic office window clusters, and subtle interactive cursor light
 */
(() => {
  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function mount() {
    const canvas = document.getElementById('domainsSkylineCanvas');
    const section = document.getElementById('domains');
    if (!canvas || !section) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 1440;
    let height = 340;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    // Offscreen baked photographic skyline layer so steady rendering is crisp & near-zero CPU
    let bakedCanvas = document.createElement('canvas');
    let bakedCtx = bakedCanvas.getContext('2d');

    const pointer = { x: -999, y: -999, active: false, mix: 0 };
    const heroWindows = [];
    let t = 0;

    function buildBakedSkyline() {
      const bw = Math.max(1, Math.round(width * dpr));
      const bh = Math.max(1, Math.round(height * dpr));
      bakedCanvas.width = bw;
      bakedCanvas.height = bh;
      bakedCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      bakedCtx.clearRect(0, 0, width, height);
      heroWindows.length = 0;

      const rng = mulberry32(20261220);

      // 1. Volumetric Twilight Sky Haze behind hanging skyline (brightest at upper/mid band, fading cleanly down)
      const skyGrad = bakedCtx.createLinearGradient(0, 0, 0, height);
      skyGrad.addColorStop(0.0, 'rgba(225, 230, 240, 0.28)');
      skyGrad.addColorStop(0.18, 'rgba(140, 146, 160, 0.24)');
      skyGrad.addColorStop(0.56, 'rgba(78, 82, 96, 0.28)');
      skyGrad.addColorStop(0.84, 'rgba(26, 28, 34, 0.12)');
      skyGrad.addColorStop(1.0, 'rgba(7, 7, 8, 0)');
      bakedCtx.fillStyle = skyGrad;
      bakedCtx.fillRect(0, 0, width, height);

      // Atmospheric spotlight pools behind iconic towers (cinematic backlighting)
      const leftGlow = bakedCtx.createRadialGradient(width * 0.22, height * 0.36, 12, width * 0.22, height * 0.42, width * 0.22);
      leftGlow.addColorStop(0, 'rgba(255, 255, 255, 0.18)');
      leftGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      bakedCtx.fillStyle = leftGlow;
      bakedCtx.fillRect(0, 0, width, height);

      const centerGlow = bakedCtx.createRadialGradient(width * 0.48, height * 0.56, 14, width * 0.48, height * 0.56, width * 0.24);
      centerGlow.addColorStop(0, 'rgba(240, 245, 255, 0.28)');
      centerGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      bakedCtx.fillStyle = centerGlow;
      bakedCtx.fillRect(0, 0, width, height);

      // Helper to paint an inverted skyscraper hanging from y=0
      function drawBuilding(opts) {
        const { x, w, h, plane, spire, crown, winDensity, brightness } = opts;

        // Building silhouette gradient (hanging down from y=0)
        const bGrad = bakedCtx.createLinearGradient(0, 0, 0, h);
        if (plane === 0) {
          bGrad.addColorStop(0, '#272830');
          bGrad.addColorStop(1, '#191a20');
        } else if (plane === 1) {
          bGrad.addColorStop(0, '#14151a');
          bGrad.addColorStop(1, '#0c0c10');
        } else {
          bGrad.addColorStop(0, '#09090c');
          bGrad.addColorStop(0.7, '#050507');
          bGrad.addColorStop(1, '#040405');
        }

        bakedCtx.fillStyle = bGrad;
        bakedCtx.fillRect(x, 0, w, h);

        // Crisp subtle edge rim against hazy sky
        if (plane >= 1) {
          bakedCtx.strokeStyle = plane === 2 ? 'rgba(255,255,255,0.065)' : 'rgba(255,255,255,0.035)';
          bakedCtx.lineWidth = 1;
          bakedCtx.strokeRect(x + 0.5, -1, w - 1, h + 1);
        }

        // Stepped setbacks & illuminated crown / spire (hanging downward)
        if (crown === 'chrysler') {
          const steps = [0.76, 0.56, 0.36];
          let cy = h;
          steps.forEach((f, idx) => {
            const sw = w * f;
            const sh = 12 - idx * 2;
            const sx = x + (w - sw) * 0.5;
            bakedCtx.fillStyle = idx === 2 ? 'rgba(244,244,248,0.86)' : 'rgba(212,214,224,0.42)';
            bakedCtx.fillRect(sx, cy, sw, sh);
            // Tiny radial arch glints
            bakedCtx.fillStyle = 'rgba(255,255,255,0.9)';
            bakedCtx.fillRect(sx + sw * 0.25, cy + 2, sw * 0.5, 2);
            cy += sh;
          });
          bakedCtx.beginPath();
          bakedCtx.moveTo(x + w * 0.43, cy);
          bakedCtx.lineTo(x + w * 0.57, cy);
          bakedCtx.lineTo(x + w * 0.5, cy + 28);
          bakedCtx.closePath();
          bakedCtx.fillStyle = 'rgba(255,255,255,0.88)';
          bakedCtx.fill();
        } else if (crown === 'empire') {
          const sw1 = w * 0.72;
          const sw2 = w * 0.48;
          const sw3 = w * 0.26;
          bakedCtx.fillStyle = 'rgba(24,24,30,0.95)';
          bakedCtx.fillRect(x + (w - sw1) * 0.5, h, sw1, 22);
          bakedCtx.fillStyle = 'rgba(235,238,246,0.52)';
          bakedCtx.fillRect(x + (w - sw1) * 0.5 + 3, h + 3, sw1 - 6, 15);
          bakedCtx.fillStyle = 'rgba(255,255,255,0.78)';
          bakedCtx.fillRect(x + (w - sw2) * 0.5, h + 22, sw2, 18);
          bakedCtx.fillStyle = 'rgba(255,255,255,0.92)';
          bakedCtx.fillRect(x + (w - sw3) * 0.5, h + 40, sw3, 14);
          // Needle spire with soft optical bloom
          bakedCtx.save();
          bakedCtx.shadowColor = 'rgba(255,255,255,0.9)';
          bakedCtx.shadowBlur = 12;
          bakedCtx.strokeStyle = 'rgba(255,255,255,0.95)';
          bakedCtx.lineWidth = 2.1;
          bakedCtx.beginPath();
          bakedCtx.moveTo(x + w * 0.5, h + 54);
          bakedCtx.lineTo(x + w * 0.5, h + 92);
          bakedCtx.stroke();
          bakedCtx.restore();
        } else if (spire) {
          bakedCtx.fillStyle = 'rgba(225,228,236,0.45)';
          bakedCtx.fillRect(x + w * 0.22, h, w * 0.56, 10);
          bakedCtx.strokeStyle = 'rgba(255,255,255,0.6)';
          bakedCtx.lineWidth = 1.4;
          bakedCtx.beginPath();
          bakedCtx.moveTo(x + w * 0.5, h + 10);
          bakedCtx.lineTo(x + w * 0.5, h + 34);
          bakedCtx.stroke();
        }

        // Organic stochastic lit window clusters (never uniform grid wallpaper!)
        if (winDensity <= 0) return;
        const padX = Math.max(4, w * 0.1);
        const cols = Math.max(3, Math.floor((w - padX * 2) / (plane === 2 ? 6.2 : 5.4)));
        const colStep = (w - padX * 2) / cols;
        const rowStep = plane === 2 ? 5.6 : 4.8;
        const maxRows = Math.floor((h - 10) / rowStep);

        // Give each building a distinct vertical lighting personality (e.g. bright base, mechanical dark band, active upper floors)
        const darkBandRow = Math.floor(rng() * maxRows);
        const activeZone = rng();

        for (let r = 0; r < maxRows; r++) {
          // Occasional dark mechanical floor
          if (Math.abs(r - darkBandRow) <= 1 && rng() < 0.7) continue;

          const rowY = 5 + r * rowStep;
          const distFade = 1 - Math.pow(r / Math.max(1, maxRows), 1.65) * 0.35;
          // Waterfront base (rows 0..3) naturally glows brighter in night photography
          const baseBoost = r < 4 ? 1.45 : 1.0;

          // Floor-wide horizontal office stripe probability
          const floorActive = rng() < (0.45 + activeZone * 0.4);
          if (!floorActive && r > 3) continue;

          for (let c = 0; c < cols; c++) {
            const p = winDensity * baseBoost * distFade;
            if (rng() > p) continue;

            const wx = x + padX + c * colStep;
            const ww = Math.max(1.6, colStep * (0.52 + rng() * 0.24));
            const wh = plane === 2 ? 2.1 : 1.6;

            // Vary luminance smoothly from soft warm slate-white to bright incandescent cluster
            const lum = Math.min(1, (0.22 + rng() * 0.78) * brightness * (r < 3 ? 1.25 : 1));
            const alpha = lum * (plane === 0 ? 0.22 : plane === 1 ? 0.48 : 0.88);
            if (alpha < 0.08) continue;

            bakedCtx.fillStyle = `rgba(255, 255, 255, ${alpha.toFixed(2)})`;
            bakedCtx.fillRect(wx, rowY, ww, wh);

            if (plane === 2 && lum > 0.78 && rng() < 0.12 && heroWindows.length < 70) {
              heroWindows.push({
                x: wx,
                y: rowY,
                w: ww,
                h: wh,
                phase: rng() * Math.PI * 2,
                speed: 0.7 + rng() * 1.1,
              });
            }
          }
        }
      }

      // Plane 0: Far misty skyline across entire width (24 buildings)
      const farCount = 24;
      for (let i = 0; i < farCount; i++) {
        const bx = (i / farCount) * width - 10 + (rng() - 0.5) * 18;
        const bw = (width / farCount) * (0.85 + rng() * 0.55);
        const bh = height * (0.38 + rng() * 0.42);
        drawBuilding({ x: bx, w: bw, h: bh, plane: 0, winDensity: 0.24, brightness: 0.55 });
      }

      // Plane 1: Mid-ground dark towers (19 buildings)
      const midCount = 19;
      for (let i = 0; i < midCount; i++) {
        const bx = (i / midCount) * width - 8 + (rng() - 0.5) * 14;
        const bw = (width / midCount) * (0.72 + rng() * 0.45);
        const bh = height * (0.34 + rng() * 0.46);
        drawBuilding({
          x: bx,
          w: bw,
          h: bh,
          plane: 1,
          spire: rng() < 0.22,
          winDensity: 0.34,
          brightness: 0.78,
        });
      }

      // Plane 2: Hero Foreground Silhouettes (curated composition keeping left header readable & canyon dramatic)
      const heroSpecs = [
        { xf: -0.01, wf: 0.055, hf: 0.34, win: 0.46, br: 0.9 },
        { xf: 0.05, wf: 0.068, hf: 0.52, win: 0.56, br: 1.05 },
        { xf: 0.125, wf: 0.058, hf: 0.64, win: 0.32, br: 0.8 },
        { xf: 0.19, wf: 0.05, hf: 0.44, win: 0.42, br: 0.95, crown: 'chrysler' },
        { xf: 0.25, wf: 0.065, hf: 0.38, win: 0.16, br: 0.55 }, // darker zone behind Core Domains headline
        { xf: 0.325, wf: 0.072, hf: 0.58, win: 0.2, br: 0.6 },
        { xf: 0.405, wf: 0.052, hf: 0.46, win: 0.28, br: 0.75 },
        { xf: 0.462, wf: 0.054, hf: 0.62, win: 0.54, br: 1.05, crown: 'empire' }, // Iconic spire in clean open corridor
        { xf: 0.525, wf: 0.064, hf: 0.56, win: 0.44, br: 0.92 },
        { xf: 0.60, wf: 0.065, hf: 0.52, win: 0.38, br: 0.85 },
        { xf: 0.68, wf: 0.07, hf: 0.66, win: 0.44, br: 0.92 },
        { xf: 0.76, wf: 0.062, hf: 0.5, win: 0.48, br: 0.98, spire: true },
        { xf: 0.83, wf: 0.068, hf: 0.58, win: 0.54, br: 1.02 },
        { xf: 0.905, wf: 0.058, hf: 0.44, win: 0.46, br: 0.9 },
        { xf: 0.965, wf: 0.045, hf: 0.36, win: 0.38, br: 0.82 },
      ];

      heroSpecs.forEach((b) => {
        drawBuilding({
          x: width * b.xf,
          w: width * b.wf,
          h: height * b.hf,
          plane: 2,
          crown: b.crown,
          spire: b.spire,
          winDensity: b.win,
          brightness: b.br,
        });
      });

      // 4. Photographic Waterfront Luminous Bloom at the Separation Line (y=0..24)
      const edgeGlow = bakedCtx.createLinearGradient(0, 0, 0, 28);
      edgeGlow.addColorStop(0, 'rgba(255, 255, 255, 0.54)');
      edgeGlow.addColorStop(0.28, 'rgba(244, 244, 248, 0.24)');
      edgeGlow.addColorStop(1, 'rgba(255, 255, 255, 0)');
      bakedCtx.fillStyle = edgeGlow;
      bakedCtx.fillRect(0, 0, width, 28);

      // Horizontal shoreline light-streaks (mirror water reflection feel)
      for (let i = 0; i < 42; i++) {
        const sx = rng() * width;
        const sw = 18 + rng() * 68;
        const sy = rng() * 14;
        bakedCtx.fillStyle = `rgba(255, 255, 255, ${(0.08 + rng() * 0.26).toFixed(2)})`;
        bakedCtx.fillRect(sx, sy, sw, 1.2);
      }

      // Soft photographic mist fading smoothly downward from skyline tips
      const bottomMist = bakedCtx.createLinearGradient(0, height * 0.62, 0, height);
      bottomMist.addColorStop(0, 'rgba(7, 7, 8, 0)');
      bottomMist.addColorStop(1, 'rgba(7, 7, 8, 0.96)');
      bakedCtx.fillStyle = bottomMist;
      bakedCtx.fillRect(0, height * 0.62, width, height * 0.38);
    }

    function resize() {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildBakedSkyline();
      drawFrame();
    }

    function drawFrame() {
      ctx.clearRect(0, 0, width, height);
      ctx.drawImage(bakedCanvas, 0, 0, width, height);

      // Subtle living optical shimmer on select bright office windows
      for (let i = 0; i < heroWindows.length; i++) {
        const w = heroWindows[i];
        const pulse = 0.25 + 0.35 * Math.sin(t * w.speed + w.phase);
        if (pulse > 0.1) {
          ctx.fillStyle = `rgba(255, 255, 255, ${pulse.toFixed(2)})`;
          ctx.fillRect(w.x, w.y, w.w, w.h);
        }
      }

      // Soft interactive cursor moonlight bloom across towers
      if (pointer.mix > 0.02) {
        const r = 240;
        const glow = ctx.createRadialGradient(pointer.x, pointer.y, 4, pointer.x, pointer.y, r);
        glow.addColorStop(0, `rgba(255, 255, 255, ${(0.14 * pointer.mix).toFixed(3)})`);
        glow.addColorStop(0.55, `rgba(220, 226, 240, ${(0.05 * pointer.mix).toFixed(3)})`);
        glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    let rafId = null;
    function tick() {
      t += 0.025;
      pointer.mix += ((pointer.active ? 1 : 0) - pointer.mix) * 0.08;
      drawFrame();
      if (!reduceMotion) {
        rafId = requestAnimationFrame(tick);
      }
    }

    section.addEventListener('pointermove', (e) => {
      const r = canvas.getBoundingClientRect();
      pointer.x = e.clientX - r.left;
      pointer.y = e.clientY - r.top;
      pointer.active = true;
    });
    section.addEventListener('pointerleave', () => {
      pointer.active = false;
    });

    window.addEventListener('resize', resize);
    resize();
    if (!reduceMotion) {
      rafId = requestAnimationFrame(tick);
    }

    window.addEventListener('beforeunload', () => {
      if (rafId) cancelAnimationFrame(rafId);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount);
  } else {
    mount();
  }
})();
