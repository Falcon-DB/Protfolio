/**
 * Interactive Research Laboratory Canvas
 * - Monochrome geodesic qubit-lattice + circular flow topology at rest
 * - Cursor proximity reveals vibrant color & gravitational orbit bend
 * - Hovering RES-01..RES-04 cards morphs simulation mode & accent telemetry
 */
(() => {
  const TRACKS = {
    idle: {
      accent: '#38bdf8',
      label: 'Q-STATE // LIVE_TOPOLOGY',
      metric: 'COHERENCE: 99.4%',
      mode: 'SUPERPOSITION · MONOCHROME IDLE',
      speed: 1.0,
      rings: 3,
      waveAmp: 0.14,
    },
    'RES-01': {
      accent: '#38bdf8',
      label: 'RES-01 // AMPLITUDE_INDEX',
      metric: 'ENTANGLED: |ψ⟩ = α|0⟩+β|1⟩',
      mode: 'QUANTUM DB · AMPLITUDE HASHING',
      speed: 1.45,
      rings: 4,
      waveAmp: 0.28,
    },
    'RES-02': {
      accent: '#a855f7',
      label: 'RES-02 // Q-OS_SCHEDULER',
      metric: 'T2_WINDOW: 184μs · ISOLATED',
      mode: 'Q-OS KERNEL · COHERENCE ARBITRATION',
      speed: 1.75,
      rings: 5,
      waveAmp: 0.22,
    },
    'RES-03': {
      accent: '#34d399',
      label: 'RES-03 // CIRCULAR_FLOW',
      metric: 'RECOVERY_YIELD: +41.8%',
      mode: 'ECOLOGY · CLOSED-LOOP RESOURCE GRAPH',
      speed: 1.15,
      rings: 3,
      waveAmp: 0.34,
    },
    'RES-04': {
      accent: '#fbbf24',
      label: 'RES-04 // OAIS_PROVENANCE',
      metric: 'INTEGRITY: SHA-256 · ARCHIVED',
      mode: 'HERITAGE · DURABLE KNOWLEDGE LATTICE',
      speed: 0.9,
      rings: 4,
      waveAmp: 0.16,
    },
  };

  function hexToRgb(hex) {
    const clean = hex.replace('#', '');
    return [
      parseInt(clean.slice(0, 2), 16),
      parseInt(clean.slice(2, 4), 16),
      parseInt(clean.slice(4, 6), 16),
    ];
  }

  function mount(canvasId) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return null;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    const vizRoot = document.getElementById('researchLabViz');
    const labelEl = document.getElementById('vizTopLabel');
    const metricEl = document.getElementById('vizTopMetric');
    const modeEl = document.getElementById('vizBottomMode');

    let width = 320;
    let height = 220;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let currentTrack = 'idle';
    let targetAccentRgb = hexToRgb(TRACKS.idle.accent);
    let currentAccentRgb = [...targetAccentRgb];
    let colorMix = 0;
    let targetColorMix = 0;
    let pointer = { x: -999, y: -999, active: false };
    let t = 0;
    let rafId = null;

    // Seed geodesic nodes on unit sphere
    const nodes = [];
    const nodeCount = 26;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < nodeCount; i++) {
      const y = 1 - (i / (nodeCount - 1)) * 2;
      const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      nodes.push({
        x: Math.cos(theta) * radiusAtY,
        y,
        z: Math.sin(theta) * radiusAtY,
        phase: i * 0.45,
      });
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
    }

    function setTrack(trackKey) {
      const spec = TRACKS[trackKey] || TRACKS.idle;
      currentTrack = TRACKS[trackKey] ? trackKey : 'idle';
      targetAccentRgb = hexToRgb(spec.accent);
      targetColorMix = currentTrack === 'idle' && !pointer.active ? 0 : 1;

      if (labelEl) labelEl.textContent = spec.label;
      if (metricEl) metricEl.textContent = spec.metric;
      if (modeEl) modeEl.textContent = spec.mode;
      if (vizRoot) {
        vizRoot.style.setProperty('--viz-accent', spec.accent);
        vizRoot.classList.toggle('is-lit', currentTrack !== 'idle' || pointer.active);
      }
    }

    const onPointerMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
      targetColorMix = 1;
      if (vizRoot) vizRoot.classList.add('is-lit');
    };

    const onPointerLeave = () => {
      pointer.active = false;
      if (currentTrack === 'idle') {
        targetColorMix = 0;
        if (vizRoot) vizRoot.classList.remove('is-lit');
      }
    };

    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerleave', onPointerLeave);

    function mixColor(baseMono, accentRgb, mix, alpha) {
      const r = Math.round(baseMono + (accentRgb[0] - baseMono) * mix);
      const g = Math.round(baseMono + (accentRgb[1] - baseMono) * mix);
      const b = Math.round(baseMono + (accentRgb[2] - baseMono) * mix);
      return `rgba(${r}, ${g}, ${b}, ${alpha})`;
    }

    function frame() {
      const spec = TRACKS[currentTrack] || TRACKS.idle;
      t += 0.014 * spec.speed;
      colorMix += (targetColorMix - colorMix) * 0.09;
      for (let c = 0; c < 3; c++) {
        currentAccentRgb[c] += (targetAccentRgb[c] - currentAccentRgb[c]) * 0.08;
      }

      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.5;
      const radius = Math.min(width, height) * 0.34;

      // Subtle architectural grid dots
      ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
      const step = 24;
      for (let gx = step * 0.5; gx < width; gx += step) {
        for (let gy = step * 0.5; gy < height; gy += step) {
          ctx.fillRect(gx, gy, 1, 1);
        }
      }

      // Rotating orbital telemetry ellipses
      for (let r = 0; r < spec.rings; r++) {
        const tilt = r * (Math.PI / spec.rings) + t * (r % 2 === 0 ? 0.35 : -0.28);
        const rx = radius * (1.06 + r * 0.09);
        const ry = radius * (0.34 + ((r % 3) * 0.14));
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(tilt);
        ctx.beginPath();
        ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
        ctx.strokeStyle = mixColor(215, currentAccentRgb, colorMix * 0.65, 0.14 + colorMix * 0.18);
        ctx.lineWidth = 1;
        if (r % 2 === 1) ctx.setLineDash([4, 6]);
        ctx.stroke();
        ctx.restore();
      }

      // Project rotating 3D qubit-lattice nodes
      const cosY = Math.cos(t * 0.72);
      const sinY = Math.sin(t * 0.72);
      const cosX = Math.cos(0.42 + Math.sin(t * 0.4) * spec.waveAmp);
      const sinX = Math.sin(0.42 + Math.sin(t * 0.4) * spec.waveAmp);

      const projected = nodes.map((n) => {
        // Rotate Y then X
        const x1 = n.x * cosY - n.z * sinY;
        const z1 = n.z * cosY + n.x * sinY;
        const y2 = n.y * cosX - z1 * sinX;
        const z2 = z1 * cosX + n.y * sinX;

        const scale = 1 / (1 - z2 * 0.28);
        let sx = cx + x1 * radius * scale;
        let sy = cy + y2 * radius * scale;

        // Cursor field attraction + local illumination factor
        let localMix = colorMix * 0.75;
        if (pointer.active) {
          const dx = pointer.x - sx;
          const dy = pointer.y - sy;
          const dist = Math.hypot(dx, dy);
          if (dist < 110) {
            const pull = (1 - dist / 110) * 14;
            sx += (dx / (dist + 1)) * pull;
            sy += (dy / (dist + 1)) * pull;
            localMix = Math.max(localMix, 1 - dist / 110);
          }
        }

        return { sx, sy, z: z2, localMix, phase: n.phase };
      });

      // Draw lattice connections between nearby nodes
      ctx.lineWidth = 0.85;
      for (let i = 0; i < projected.length; i++) {
        for (let j = i + 1; j < projected.length; j++) {
          const a = projected[i];
          const b = projected[j];
          const d = Math.hypot(a.sx - b.sx, a.sy - b.sy);
          if (d < radius * 0.92) {
            const edgeFade = (1 - d / (radius * 0.92)) * 0.34;
            const edgeMix = Math.max(a.localMix, b.localMix);
            ctx.beginPath();
            ctx.moveTo(a.sx, a.sy);
            ctx.lineTo(b.sx, b.sy);
            ctx.strokeStyle = mixColor(215, currentAccentRgb, edgeMix, edgeFade + edgeMix * 0.22);
            ctx.stroke();
          }
        }
      }

      // Draw nodes with subtle quantum pulse
      for (const p of projected) {
        const depthAlpha = 0.35 + ((p.z + 1) * 0.5) * 0.55;
        const pulse = 1 + Math.sin(t * 2.8 + p.phase) * 0.22;
        const r = (1.8 + ((p.z + 1) * 0.5) * 1.4) * pulse;
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, r, 0, Math.PI * 2);
        ctx.fillStyle = mixColor(240, currentAccentRgb, p.localMix, depthAlpha);
        ctx.fill();
      }

      // Center core waveform halo
      const coreGrad = ctx.createRadialGradient(cx, cy, 2, cx, cy, radius * 0.55);
      coreGrad.addColorStop(0, mixColor(245, currentAccentRgb, colorMix, 0.24));
      coreGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = coreGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 0.55, 0, Math.PI * 2);
      ctx.fill();

      rafId = requestAnimationFrame(frame);
    }

    resize();
    window.addEventListener('resize', resize);
    let ro = null;
    if (typeof ResizeObserver !== 'undefined' && canvas.parentElement) {
      ro = new ResizeObserver(resize);
      ro.observe(canvas.parentElement);
    }
    setTrack('idle');
    rafId = requestAnimationFrame(frame);

    return {
      setTrack,
      destroy: () => {
        if (rafId) cancelAnimationFrame(rafId);
        window.removeEventListener('resize', resize);
        canvas.removeEventListener('pointermove', onPointerMove);
        canvas.removeEventListener('pointerleave', onPointerLeave);
        if (ro) ro.disconnect();
      },
    };
  }

  window.ResearchLabViz = { mount };
})();
