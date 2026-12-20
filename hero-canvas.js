/**
 * Hero Realistic Isometric Systems Workstation & Circuit Architecture
 *
 * - Real-world industrial MacBook-grade machined aluminum chassis: chamfered bezel,
 *   hinge cylinder, thumb-scoop notch, speaker grilles, 3D keycaps, and haptic glass trackpad.
 * - Live real-world display interfaces: terminal logs, live waveform telemetry,
 *   storage IOPS sparklines, and quantum-classical node mesh (no clip-art icons or stick figures).
 * - Grounded isometric desk mat with ambient occlusion shadows & 3D PCB copper/silver vias.
 * - Strictly Monochrome Anodized Titanium at rest; cursor spotlight & click shockwaves
 *   reveal electric cobalt-blue to indigo-violet spectral light.
 */
(() => {
  let rafId = null;
  let sim = null;

  const clamp01 = (v) => Math.max(0, Math.min(1, v));
  const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

  const COS30 = Math.cos(Math.PI / 6);
  const SIN30 = 0.5;

  function isoProject(ox, oy, u, v, z = 0) {
    return [
      ox + (u - v) * COS30,
      oy + (u + v) * SIN30 - z,
    ];
  }

  function getAnchorCenter(w, h) {
    const anchor = document.getElementById('heroVisualSpace');
    const canvas = document.getElementById('heroPhysicsCanvas');
    if (anchor && canvas) {
      const ar = anchor.getBoundingClientRect();
      const cr = canvas.getBoundingClientRect();
      if (ar.width > 40 && ar.height > 40) {
        return {
          cx: ar.left - cr.left + ar.width * 0.5,
          cy: ar.top - cr.top + ar.height * 0.54,
          boxMin: Math.min(ar.width, ar.height),
        };
      }
    }
    const isNarrow = w < 960;
    return {
      cx: isNarrow ? w * 0.5 : w * 0.72,
      cy: isNarrow ? h * 0.72 : h * 0.54,
      boxMin: Math.min(w, h) * 0.76,
    };
  }

  function buildCircuitTraces() {
    return [
      { pts: [[-145, 42], [-200, 42], [-228, 70], [-260, 70]], speed: 0.42, phase: 0.1 },
      { pts: [[-132, 102], [-188, 102], [-216, 130], [-248, 130]], speed: 0.35, phase: 0.5 },
      { pts: [[-142, -16], [-192, -16], [-216, -40], [-242, -40]], speed: 0.48, phase: 0.8 },
      { pts: [[138, -72], [218, -72], [250, -104], [322, -104]], speed: 0.4, phase: 0.25 },
      { pts: [[148, 24], [230, 24], [262, 56], [332, 56]], speed: 0.46, phase: 0.65 },
      { pts: [[92, 132], [92, 202], [124, 234], [202, 234]], speed: 0.38, phase: 0.4 },
      { pts: [[-42, 138], [-42, 204], [-74, 236], [-146, 236]], speed: 0.44, phase: 0.9 },
      { pts: [[38, -142], [38, -220], [70, -252], [152, -252]], speed: 0.36, phase: 0.15 },
      { pts: [[-82, -132], [-82, -196], [-112, -226], [-180, -226]], speed: 0.41, phase: 0.72 },
    ];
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
      traces: buildCircuitTraces(),
      startTime: performance.now(),
      introPulseFired: false,
    };
  }

  function stepPhysics(dt, t) {
    const { w, h, cx, cy, pointer, attractor, cursorWake, shockwaves } = sim;

    // Keep resting hero cleanly monochrome until cursor moves or clicks
    const goalX = pointer.active ? pointer.x : cx + Math.cos(t * 0.38) * Math.min(34, w * 0.035);
    const goalY = pointer.active ? pointer.y : cy + Math.sin(t * 0.46) * Math.min(26, h * 0.035);
    attractor.x += (goalX - attractor.x) * Math.min(1, dt * 8);
    attractor.y += (goalY - attractor.y) * Math.min(1, dt * 8);

    for (let i = cursorWake.length - 1; i >= 0; i--) {
      cursorWake[i].life -= dt * 1.05;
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

  function fillIsoQuad(ctx, ox, oy, scale, pts, fill, stroke, lineWidth = 1) {
    ctx.beginPath();
    pts.forEach(([u, v, z = 0], idx) => {
      const [px, py] = isoProject(ox, oy, u * scale, v * scale, z * scale);
      if (idx === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    });
    ctx.closePath();
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = lineWidth;
      ctx.stroke();
    }
  }

  // Real-world glass holographic HUD module with crisp telemetry visuals & specular diagonal glass sheen
  function drawRealHudModule(ctx, ox, oy, scale, opts, t) {
    const { u0, v0, z0, w, h, plane = 'u', accent = 'cyan', kind = 'storage' } = opts;

    const corners =
      plane === 'u'
        ? [
            [u0, v0, z0],
            [u0 + w, v0, z0],
            [u0 + w, v0, z0 + h],
            [u0, v0, z0 + h],
          ]
        : [
            [u0, v0, z0],
            [u0, v0 + w, z0],
            [u0, v0 + w, z0 + h],
            [u0, v0, z0 + h],
          ];

    // Machined anodized backing frame (3D extruded thickness)
    const depthOffset = plane === 'u' ? [0, -4.5, 0] : [-4.5, 0, 0];
    const backCorners = corners.map(([u, v, z]) => [u + depthOffset[0], v + depthOffset[1], z + depthOffset[2]]);
    fillIsoQuad(ctx, ox, oy, scale, backCorners, 'rgba(15, 23, 42, 0.96)', 'rgba(148, 163, 184, 0.35)', 0.9);

    const [p0x, p0y] = isoProject(ox, oy, corners[0][0] * scale, corners[0][1] * scale, corners[0][2] * scale);
    const [p2x, p2y] = isoProject(ox, oy, corners[2][0] * scale, corners[2][1] * scale, corners[2][2] * scale);

    // Dark smoked optical glass gradient
    const glassGrad = ctx.createLinearGradient(p0x, p0y, p2x, p2y);
    if (accent === 'violet') {
      glassGrad.addColorStop(0, 'rgba(20, 18, 46, 0.94)');
      glassGrad.addColorStop(0.65, 'rgba(30, 27, 75, 0.92)');
      glassGrad.addColorStop(1, 'rgba(76, 29, 149, 0.84)');
    } else {
      glassGrad.addColorStop(0, 'rgba(12, 18, 34, 0.94)');
      glassGrad.addColorStop(0.65, 'rgba(23, 37, 84, 0.90)');
      glassGrad.addColorStop(1, 'rgba(30, 64, 175, 0.82)');
    }

    ctx.save();
    ctx.shadowColor = accent === 'violet' ? 'rgba(139, 92, 246, 0.32)' : 'rgba(56, 189, 248, 0.32)';
    ctx.shadowBlur = 18;
    fillIsoQuad(ctx, ox, oy, scale, corners, glassGrad, 'rgba(203, 213, 225, 0.45)', 1.1);
    ctx.restore();

    const mapPt = (a, b) => {
      const uu = plane === 'u' ? u0 + w * a : u0;
      const vv = plane === 'u' ? v0 : v0 + w * a;
      const zz = z0 + h * b;
      return isoProject(ox, oy, uu * scale, vv * scale, zz * scale);
    };

    // Subtle specular glass highlight band diagonally across module
    const sheenPoly = [mapPt(0.04, 0.94), mapPt(0.45, 0.94), mapPt(0.18, 0.06), mapPt(0.04, 0.06)];
    ctx.beginPath();
    sheenPoly.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
    ctx.closePath();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.06)';
    ctx.fill();

    // Header chrome bar on module
    if (kind !== 'toolbar') {
      const [h0x, h0y] = mapPt(0.08, 0.82);
      const [h1x, h1y] = mapPt(0.92, 0.82);
      ctx.beginPath();
      ctx.moveTo(h0x, h0y);
      ctx.lineTo(h1x, h1y);
      ctx.strokeStyle = 'rgba(226, 232, 240, 0.22)';
      ctx.lineWidth = 0.8;
      ctx.stroke();

      [0.14, 0.22, 0.3].forEach((a, idx) => {
        const [dx, dy] = mapPt(a, 0.9);
        ctx.beginPath();
        ctx.arc(dx, dy, Math.max(1.5, 2 * scale), 0, Math.PI * 2);
        ctx.fillStyle = idx === 0 ? '#38bdf8' : 'rgba(226, 232, 240, 0.5)';
        ctx.fill();
      });
    }

    if (kind === 'mainDisplay') {
      // Realistic Multi-Pane Engineering IDE & Live Kernel Monitor inside Laptop Display
      // Top thin macOS/Linux window bar divider
      const [t0x, t0y] = mapPt(0.04, 0.86);
      const [t1x, t1y] = mapPt(0.96, 0.86);
      ctx.beginPath();
      ctx.moveTo(t0x, t0y);
      ctx.lineTo(t1x, t1y);
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.25)';
      ctx.lineWidth = 0.9;
      ctx.stroke();

      // Left terminal panel (live scrolling kernel/WAL log lines)
      const termBox = [mapPt(0.06, 0.08), mapPt(0.49, 0.08), mapPt(0.49, 0.8), mapPt(0.06, 0.8)];
      ctx.beginPath();
      termBox.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
      ctx.closePath();
      ctx.fillStyle = 'rgba(6, 10, 20, 0.88)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.28)';
      ctx.lineWidth = 0.8;
      ctx.stroke();

      for (let ln = 0; ln < 8; ln++) {
        const b = 0.72 - ln * 0.082;
        const lenA = 0.09;
        const lenW = 0.14 + ((Math.sin(ln * 2.1 + Math.floor(t * 1.2)) + 1) * 0.09);
        const [lx0, ly0] = mapPt(lenA, b);
        const [lx1, ly1] = mapPt(Math.min(0.46, lenA + lenW), b);
        ctx.beginPath();
        ctx.moveTo(lx0, ly0);
        ctx.lineTo(lx1, ly1);
        ctx.strokeStyle = ln === 0 || ln === 4 ? '#38bdf8' : ln === 2 ? '#a855f7' : 'rgba(226, 232, 240, 0.55)';
        ctx.lineWidth = Math.max(1.4, 2.2 * scale);
        ctx.lineCap = 'round';
        ctx.stroke();
      }

      // Top-right pane: Real-time sinusoidal throughput waveform
      const waveBox = [mapPt(0.53, 0.46), mapPt(0.94, 0.46), mapPt(0.94, 0.8), mapPt(0.53, 0.8)];
      ctx.beginPath();
      waveBox.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
      ctx.closePath();
      ctx.fillStyle = 'rgba(10, 16, 32, 0.86)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(129, 140, 248, 0.35)';
      ctx.stroke();

      ctx.beginPath();
      for (let s = 0; s <= 24; s++) {
        const f = s / 24;
        const aa = 0.56 + f * 0.35;
        const bb = 0.63 + Math.sin(f * 10 - t * 3.2) * 0.08 + Math.cos(f * 4 + t * 1.4) * 0.04;
        const [wx, wy] = mapPt(aa, bb);
        if (s === 0) ctx.moveTo(wx, wy);
        else ctx.lineTo(wx, wy);
      }
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = Math.max(1.5, 2 * scale);
      ctx.stroke();

      // Bottom-right pane: Live distributed cluster node topology
      const meshBox = [mapPt(0.53, 0.08), mapPt(0.94, 0.08), mapPt(0.94, 0.41), mapPt(0.53, 0.41)];
      ctx.beginPath();
      meshBox.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
      ctx.closePath();
      ctx.fillStyle = 'rgba(10, 16, 32, 0.86)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(168, 85, 247, 0.32)';
      ctx.stroke();

      const nodes = [
        [0.62, 0.25],
        [0.74, 0.33],
        [0.86, 0.24],
        [0.74, 0.16],
      ].map(([a, b]) => mapPt(a, b));

      ctx.strokeStyle = 'rgba(125, 211, 252, 0.55)';
      ctx.lineWidth = 1;
      for (let i = 0; i < nodes.length; i++) {
        const n0 = nodes[i];
        const n1 = nodes[(i + 1) % nodes.length];
        ctx.beginPath();
        ctx.moveTo(n0[0], n0[1]);
        ctx.lineTo(n1[0], n1[1]);
        ctx.stroke();
      }
      nodes.forEach(([nx, ny], idx) => {
        ctx.beginPath();
        ctx.arc(nx, ny, Math.max(2.2, 3 * scale), 0, Math.PI * 2);
        ctx.fillStyle = idx === 1 ? '#a855f7' : '#38bdf8';
        ctx.fill();
      });
    } else if (kind === 'metrics') {
      // Left Floating Card: Live Resource Bars + Radial Coherence Ring
      const [cxRing, cyRing] = mapPt(0.5, 0.58);
      ctx.beginPath();
      ctx.arc(cxRing, cyRing, Math.max(8, 15 * scale), 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.26)';
      ctx.lineWidth = Math.max(2, 3.2 * scale);
      ctx.stroke();

      const arcStart = -Math.PI * 0.5 + t * 0.5;
      ctx.beginPath();
      ctx.arc(cxRing, cyRing, Math.max(8, 15 * scale), arcStart, arcStart + Math.PI * 1.35);
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = Math.max(2, 3.2 * scale);
      ctx.stroke();

      [0.3, 0.19].forEach((b, idx) => {
        const fillW = idx === 0 ? 0.68 + Math.sin(t * 1.6) * 0.08 : 0.52 + Math.cos(t * 1.3) * 0.08;
        const [x0, y0] = mapPt(0.14, b);
        const [x1, y1] = mapPt(0.86, b);
        const [xf, yf] = mapPt(0.14 + fillW * 0.72, b);
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.lineTo(x1, y1);
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.25)';
        ctx.lineWidth = Math.max(2.2, 3.4 * scale);
        ctx.lineCap = 'round';
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.lineTo(xf, yf);
        ctx.strokeStyle = idx === 0 ? '#38bdf8' : '#a855f7';
        ctx.stroke();
      });
    } else if (kind === 'toolbar') {
      // Top Cluster Mesh Status Pill
      [0.1, 0.17, 0.24].forEach((a, idx) => {
        const [dx, dy] = mapPt(a, 0.5);
        ctx.beginPath();
        ctx.arc(dx, dy, Math.max(1.8, 2.5 * scale), 0, Math.PI * 2);
        ctx.fillStyle = idx === 0 ? '#38bdf8' : '#94a3b8';
        ctx.fill();
      });
      for (let k = 0; k < 5; k++) {
        const a = 0.44 + k * 0.1;
        const hBar = 0.25 + ((Math.sin(t * 2.5 + k * 0.9) + 1) * 0.25);
        const [bx0, by0] = mapPt(a, 0.5 - hBar * 0.5);
        const [bx1, by1] = mapPt(a, 0.5 + hBar * 0.5);
        ctx.beginPath();
        ctx.moveTo(bx0, by0);
        ctx.lineTo(bx1, by1);
        ctx.strokeStyle = k % 2 === 0 ? '#38bdf8' : '#a855f7';
        ctx.lineWidth = Math.max(2, 3.2 * scale);
        ctx.lineCap = 'round';
        ctx.stroke();
      }
    } else if (kind === 'storage') {
      // Upper-Right Card: Real-time IOPS Histogram Bars
      for (let k = 0; k < 6; k++) {
        const a = 0.14 + k * 0.135;
        const bh = 0.24 + ((Math.sin(t * 2.1 + k * 0.8) + 1) * 0.18);
        const [bx0, by0] = mapPt(a, 0.16);
        const [bx1, by1] = mapPt(a, 0.16 + bh);
        ctx.beginPath();
        ctx.moveTo(bx0, by0);
        ctx.lineTo(bx1, by1);
        ctx.strokeStyle = k >= 4 ? '#38bdf8' : '#818cf8';
        ctx.lineWidth = Math.max(3, 5.5 * scale);
        ctx.lineCap = 'round';
        ctx.stroke();
      }
    } else if (kind === 'quantum') {
      // Lower-Right Card: Real-time Orbital Q-State Visualizer
      const [qx, qy] = mapPt(0.5, 0.44);
      const qr = Math.max(10, 19 * scale);
      [0.35, -0.55].forEach((rot, idx) => {
        ctx.save();
        ctx.translate(qx, qy);
        ctx.rotate(rot + t * (idx === 0 ? 0.35 : -0.25));
        ctx.beginPath();
        ctx.ellipse(0, 0, qr, qr * 0.42, 0, 0, Math.PI * 2);
        ctx.strokeStyle = idx === 0 ? 'rgba(56, 189, 248, 0.78)' : 'rgba(168, 85, 247, 0.65)';
        ctx.lineWidth = 1.1;
        ctx.stroke();
        ctx.restore();
      });
      ctx.beginPath();
      ctx.arc(qx, qy, Math.max(2.5, 3.6 * scale), 0, Math.PI * 2);
      ctx.fillStyle = '#e0f2fe';
      ctx.fill();
    }
  }

  function drawIsoCircuitBoard(ctx, cx, cy, scale, t) {
    const { attractor, pointer, shockwaves, traces } = sim;

    const warp = (px, py) => {
      let wx = px;
      let wy = py;
      const dx = attractor.x - px;
      const dy = attractor.y - py;
      const d = Math.hypot(dx, dy);
      if (d > 6 && d < 220) {
        const pull = (1 - d / 220) * (pointer.active ? 9 : 4);
        wx += (dx / d) * pull;
        wy += (dy / d) * pull;
      }
      for (let k = 0; k < shockwaves.length; k++) {
        const sw = shockwaves[k];
        const swd = Math.hypot(px - sw.x, py - sw.y);
        const delta = Math.abs(swd - sw.r);
        if (delta < 44) {
          const push = (1 - delta / 44) * 12 * sw.alpha;
          wx += ((px - sw.x) / (swd || 1)) * push;
          wy += ((py - sw.y) / (swd || 1)) * push;
        }
      }
      return [wx, wy];
    };

    // 1. Subtle architectural precision desk grid
    ctx.strokeStyle = 'rgba(99, 102, 241, 0.14)';
    ctx.lineWidth = 0.75;
    const gSpan = 320 * scale;
    const gStep = 40 * scale;
    for (let u = -gSpan; u <= gSpan; u += gStep) {
      const [x0, y0] = warp(...isoProject(cx, cy, u, -gSpan));
      const [x1, y1] = warp(...isoProject(cx, cy, u, gSpan));
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y1);
      ctx.stroke();

      const [x2, y2] = warp(...isoProject(cx, cy, -gSpan, u));
      const [x3, y3] = warp(...isoProject(cx, cy, gSpan, u));
      ctx.beginPath();
      ctx.moveTo(x2, y2);
      ctx.lineTo(x3, y3);
      ctx.stroke();
    }

    // 2. Dark matte isometric desk pad framing the workstation
    fillIsoQuad(
      ctx,
      cx,
      cy,
      scale,
      [
        [-148, -106, -1],
        [152, -106, -1],
        [152, 114, -1],
        [-148, 114, -1],
      ],
      'rgba(10, 12, 20, 0.78)',
      'rgba(148, 163, 184, 0.22)',
      1
    );

    // 3. Hardware PCB traces + metallic solder via rings + traveling optical pulses
    traces.forEach((tr) => {
      const projected = tr.pts.map(([u, v]) => warp(...isoProject(cx, cy, u * scale, v * scale)));
      ctx.beginPath();
      projected.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.44)';
      ctx.lineWidth = 1.45;
      ctx.stroke();

      // Double-ring plated PCB via pad at endpoint
      const [tx, ty] = projected[projected.length - 1];
      ctx.beginPath();
      ctx.arc(tx, ty, 4.2 * scale, 0, Math.PI * 2);
      ctx.fillStyle = '#070708';
      ctx.fill();
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.85)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      const prog = (t * tr.speed + tr.phase) % 1;
      const segs = projected.length - 1;
      const segPos = prog * segs;
      const segIdx = Math.min(segs - 1, Math.floor(segPos));
      const f = segPos - segIdx;
      const px = projected[segIdx][0] + (projected[segIdx + 1][0] - projected[segIdx][0]) * f;
      const py = projected[segIdx][1] + (projected[segIdx + 1][1] - projected[segIdx][1]) * f;

      ctx.save();
      ctx.shadowColor = '#38bdf8';
      ctx.shadowBlur = 10;
      ctx.beginPath();
      ctx.arc(px, py, 2.7 * scale, 0, Math.PI * 2);
      ctx.fillStyle = '#e0f2fe';
      ctx.fill();
      ctx.restore();
    });
  }

  function drawIsometricWorkstation(ctx, cx, cy, boxMin, t) {
    const pReveal = easeOutCubic(clamp01((t - 0.12) / 0.95));
    const scale = Math.max(0.64, Math.min(1.18, boxMin / 420)) * (0.88 + 0.12 * pReveal);
    const bob = Math.sin(t * 1.1) * 3.5;

    ctx.save();
    ctx.globalAlpha = pReveal;

    // 1. Desk Mat, Isometric Grid & Plated PCB Circuit Traces
    drawIsoCircuitBoard(ctx, cx, cy + 28 * scale, scale, t);

    const ox = cx + (sim.attractor.x - cx) * 0.03;
    const oy = cy + 24 * scale + bob + (sim.attractor.y - cy) * 0.02;

    // Soft realistic contact ambient-occlusion shadow directly beneath machined laptop chassis
    fillIsoQuad(
      ctx,
      ox + 4 * scale,
      oy + 9 * scale,
      scale,
      [
        [-106, -74, 0],
        [106, -74, 0],
        [106, 88, 0],
        [-106, 88, 0],
      ],
      'rgba(0, 0, 0, 0.72)',
      null
    );

    // Subtle cool-indigo hardware glow around chassis perimeter
    const baseGlow = ctx.createRadialGradient(ox, oy + 8 * scale, 20 * scale, ox, oy + 8 * scale, 225 * scale);
    baseGlow.addColorStop(0, 'rgba(99, 102, 241, 0.28)');
    baseGlow.addColorStop(0.5, 'rgba(56, 189, 248, 0.14)');
    baseGlow.addColorStop(1, 'rgba(7, 7, 8, 0)');
    ctx.fillStyle = baseGlow;
    ctx.beginPath();
    ctx.arc(ox, oy + 8 * scale, 225 * scale, 0, Math.PI * 2);
    ctx.fill();

    // 2. Machined Anodized Aluminum Unibody Laptop Base
    const deckU0 = -102;
    const deckU1 = 102;
    const deckV0 = -72;
    const deckV1 = 82;
    const deckH = 10;

    // Chamfered front edge (with subtle USB-C port cutouts along left flank)
    fillIsoQuad(
      ctx,
      ox,
      oy,
      scale,
      [
        [deckU0, deckV1, 0],
        [deckU1, deckV1, 0],
        [deckU1, deckV1, deckH],
        [deckU0, deckV1, deckH],
      ],
      '#1e293b',
      'rgba(226, 232, 240, 0.45)',
      1
    );
    // Thumb-scoop notch on front edge
    fillIsoQuad(
      ctx,
      ox,
      oy,
      scale,
      [
        [-22, deckV1 + 0.3, deckH - 3.5],
        [22, deckV1 + 0.3, deckH - 3.5],
        [22, deckV1 + 0.3, deckH],
        [-22, deckV1 + 0.3, deckH],
      ],
      '#090d16',
      'rgba(148, 163, 184, 0.35)',
      0.7
    );

    // Right flank bevel + port LEDs
    fillIsoQuad(
      ctx,
      ox,
      oy,
      scale,
      [
        [deckU1, deckV0, 0],
        [deckU1, deckV1, 0],
        [deckU1, deckV1, deckH],
        [deckU1, deckV0, deckH],
      ],
      '#312e81',
      'rgba(196, 181, 253, 0.5)',
      1
    );
    [-32, -16].forEach((pv) => {
      fillIsoQuad(
        ctx,
        ox,
        oy,
        scale,
        [
          [deckU1 + 0.4, pv, 3.5],
          [deckU1 + 0.4, pv + 8, 3.5],
          [deckU1 + 0.4, pv + 8, 6.2],
          [deckU1 + 0.4, pv, 6.2],
        ],
        '#090d16',
        'rgba(148, 163, 184, 0.55)',
        0.6
      );
    });

    // Brushed top deck surface
    const [d0x, d0y] = isoProject(ox, oy, deckU0 * scale, deckV0 * scale, deckH * scale);
    const [d2x, d2y] = isoProject(ox, oy, deckU1 * scale, deckV1 * scale, deckH * scale);
    const deckGrad = ctx.createLinearGradient(d0x, d0y, d2x, d2y);
    deckGrad.addColorStop(0, '#1e293b');
    deckGrad.addColorStop(0.5, '#3730a3');
    deckGrad.addColorStop(1, '#581c87');
    fillIsoQuad(
      ctx,
      ox,
      oy,
      scale,
      [
        [deckU0, deckV0, deckH],
        [deckU1, deckV0, deckH],
        [deckU1, deckV1, deckH],
        [deckU0, deckV1, deckH],
      ],
      deckGrad,
      'rgba(226, 232, 240, 0.6)',
      1.2
    );

    // Dual flanking speaker grille strips
    [
      [-92, -79],
      [79, 92],
    ].forEach(([su0, su1]) => {
      fillIsoQuad(
        ctx,
        ox,
        oy,
        scale,
        [
          [su0, -48, deckH + 0.3],
          [su1, -48, deckH + 0.3],
          [su1, 14, deckH + 0.3],
          [su0, 14, deckH + 0.3],
        ],
        'rgba(9, 13, 22, 0.58)',
        'rgba(148, 163, 184, 0.18)',
        0.6
      );
    });

    // Matte recessed keyboard well
    fillIsoQuad(
      ctx,
      ox,
      oy,
      scale,
      [
        [-74, -49, deckH + 0.4],
        [74, -49, deckH + 0.4],
        [74, 15, deckH + 0.4],
        [-74, 15, deckH + 0.4],
      ],
      '#060911',
      'rgba(148, 163, 184, 0.32)',
      0.85
    );

    // 3D Extruded Chiclet Keycaps with realistic varied widths (Spacebar, Shift, Return)
    for (let row = 0; row < 5; row++) {
      let colU = -70;
      const kv = -44 + row * 11.4;
      while (colU < 66) {
        let kw = 10.6;
        if (row === 4 && colU > -36 && colU < 12) kw = 52; // Realistic wide Spacebar
        else if (row === 3 && (colU < -55 || colU > 45)) kw = 22; // Shift keys
        else if (row === 2 && colU > 46) kw = 21; // Return key

        if (colU + kw > 71) kw = 71 - colU;
        if (kw < 6) break;

        const isActive = Math.sin(t * 2.1 + colU * 0.08 + row * 0.7) > 0.78;
        // Keycap skirt extrusion
        fillIsoQuad(
          ctx,
          ox,
          oy,
          scale,
          [
            [colU, kv + 8.6, deckH + 0.4],
            [colU + kw, kv + 8.6, deckH + 0.4],
            [colU + kw, kv + 8.6, deckH + 2.3],
            [colU, kv + 8.6, deckH + 2.3],
          ],
          '#0f172a',
          null
        );
        // Keycap top surface
        fillIsoQuad(
          ctx,
          ox,
          oy,
          scale,
          [
            [colU, kv, deckH + 2.3],
            [colU + kw, kv, deckH + 2.3],
            [colU + kw, kv + 8.6, deckH + 2.3],
            [colU, kv + 8.6, deckH + 2.3],
          ],
          isActive ? '#0284c7' : '#111827',
          isActive ? '#7dd3fc' : 'rgba(148, 163, 184, 0.35)',
          0.65
        );

        colU += kw + 2.6;
      }
    }

    // Precision Glass Force-Touch Trackpad with subtle diagonal glare
    fillIsoQuad(
      ctx,
      ox,
      oy,
      scale,
      [
        [-30, 26, deckH + 0.5],
        [30, 26, deckH + 0.5],
        [30, 70, deckH + 0.5],
        [-30, 70, deckH + 0.5],
      ],
      'rgba(15, 23, 42, 0.85)',
      'rgba(203, 213, 225, 0.42)',
      0.85
    );

    // Sleek black hinge cylinder bar connecting deck to screen
    fillIsoQuad(
      ctx,
      ox,
      oy,
      scale,
      [
        [-78, -68, deckH],
        [78, -68, deckH],
        [78, -62, deckH + 4],
        [-78, -62, deckH + 4],
      ],
      '#090d16',
      'rgba(148, 163, 184, 0.32)',
      0.8
    );

    // 3. Sculpted 3D Ergonomic Mouse with subtle drop shadow & scroll wheel groove
    const [mx, my] = isoProject(ox, oy, 128 * scale, 48 * scale, 5 * scale);
    ctx.save();
    ctx.translate(mx, my);
    ctx.rotate(-0.46);
    // Cast shadow
    ctx.fillStyle = 'rgba(0, 0, 0, 0.65)';
    ctx.beginPath();
    ctx.ellipse(2 * scale, 4 * scale, 13 * scale, 20 * scale, 0, 0, Math.PI * 2);
    ctx.fill();
    // Contoured anodized mouse shell
    const mGrad = ctx.createLinearGradient(-12 * scale, -18 * scale, 12 * scale, 18 * scale);
    mGrad.addColorStop(0, '#4f46e5');
    mGrad.addColorStop(0.5, '#1e1b4b');
    mGrad.addColorStop(1, '#0f172a');
    ctx.fillStyle = mGrad;
    ctx.strokeStyle = 'rgba(203, 213, 225, 0.65)';
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.ellipse(0, 0, 12 * scale, 19 * scale, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Metallic scroll wheel notch
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(-1.4 * scale, -11 * scale, 2.8 * scale, 6 * scale);
    ctx.restore();

    // 4. Main Anodized Display Lid + Live Multi-Pane Kernel & Cluster Screen
    drawRealHudModule(
      ctx,
      ox,
      oy,
      scale,
      {
        u0: -96,
        v0: -68,
        z0: deckH + 3,
        w: 192,
        h: 128,
        plane: 'u',
        accent: 'cyan',
        kind: 'mainDisplay',
      },
      t
    );

    // 5. Real-World Floating Holographic Telemetry Displays (bobbing gently out of phase)
    const f1 = Math.sin(t * 1.3 + 0.6) * 4.5;
    drawRealHudModule(
      ctx,
      ox,
      oy,
      scale,
      {
        u0: -138,
        v0: -18,
        z0: 44 + f1,
        w: 78,
        h: 84,
        plane: 'v',
        accent: 'violet',
        kind: 'metrics',
      },
      t
    );

    const f2 = Math.sin(t * 1.2 + 1.8) * 3.8;
    drawRealHudModule(
      ctx,
      ox,
      oy,
      scale,
      {
        u0: -52,
        v0: -98,
        z0: 148 + f2,
        w: 146,
        h: 24,
        plane: 'u',
        accent: 'cyan',
        kind: 'toolbar',
      },
      t
    );

    const f3 = Math.sin(t * 1.4 + 3.1) * 4.5;
    drawRealHudModule(
      ctx,
      ox,
      oy,
      scale,
      {
        u0: 114,
        v0: -62,
        z0: 84 + f3,
        w: 96,
        h: 48,
        plane: 'u',
        accent: 'cyan',
        kind: 'storage',
      },
      t
    );

    const f4 = Math.sin(t * 1.25 + 4.4) * 4.8;
    drawRealHudModule(
      ctx,
      ox,
      oy,
      scale,
      {
        u0: 114,
        v0: -32,
        z0: 8 + f4,
        w: 98,
        h: 72,
        plane: 'u',
        accent: 'violet',
        kind: 'quantum',
      },
      t
    );

    ctx.restore();
  }

  function drawColorScene(ctx, t) {
    const { w, h, cx, cy, boxMin, attractor, shockwaves } = sim;

    ctx.fillStyle = '#070708';
    ctx.fillRect(0, 0, w, h);

    const fieldGlow = ctx.createRadialGradient(cx, cy, 20, cx, cy, Math.max(320, boxMin * 0.95));
    fieldGlow.addColorStop(0, 'rgba(99, 102, 241, 0.24)');
    fieldGlow.addColorStop(0.45, 'rgba(56, 189, 248, 0.12)');
    fieldGlow.addColorStop(0.78, 'rgba(168, 85, 247, 0.08)');
    fieldGlow.addColorStop(1, 'rgba(7, 7, 8, 0)');
    ctx.fillStyle = fieldGlow;
    ctx.fillRect(0, 0, w, h);

    const cursorHalo = ctx.createRadialGradient(attractor.x, attractor.y, 12, attractor.x, attractor.y, 260);
    cursorHalo.addColorStop(0, 'rgba(56, 189, 248, 0.24)');
    cursorHalo.addColorStop(0.5, 'rgba(168, 85, 247, 0.12)');
    cursorHalo.addColorStop(1, 'rgba(7, 7, 8, 0)');
    ctx.fillStyle = cursorHalo;
    ctx.fillRect(0, 0, w, h);

    drawIsometricWorkstation(ctx, cx, cy, boxMin, t);

    shockwaves.forEach((sw) => {
      ctx.beginPath();
      ctx.arc(sw.x, sw.y, sw.r, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(56, 189, 248, ${sw.alpha})`;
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
      if (!sim || document.body.classList.contains('intro-active')) return;
      const r = mainCanvas.getBoundingClientRect();
      if (clientX < r.left || clientX > r.right || clientY < r.top || clientY > r.bottom) {
        sim.pointer.active = false;
        return;
      }
      const x = clientX - r.left;
      const y = clientY - r.top;
      sim.pointer.x = x;
      sim.pointer.y = y;
      sim.pointer.active = true;
      sim.cursorWake.push({ x, y, r: 170, life: 1.0 });
      if (sim.cursorWake.length > 26) sim.cursorWake.shift();
    };

    const heroEl = document.getElementById('genesis') || mainCanvas;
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
      if (!sim || document.body.classList.contains('intro-active')) return;
      const r = mainCanvas.getBoundingClientRect();
      emitShockwave(e.clientX - r.left, e.clientY - r.top);
    };

    heroEl.addEventListener('pointermove', onMove);
    heroEl.addEventListener('pointerleave', onLeave);
    heroEl.addEventListener('touchstart', onTouch, { passive: true });
    heroEl.addEventListener('touchmove', onTouch, { passive: true });
    heroEl.addEventListener('click', onClick);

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
      mainCtx.filter = 'grayscale(100%) contrast(1.18)';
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
        drawSpot(sim.pointer.x, sim.pointer.y, 235, 1.0);
      }
      sim.cursorWake.forEach((wk) => {
        drawSpot(wk.x, wk.y, wk.r, Math.max(0, wk.life * 0.85));
      });
      sim.shockwaves.forEach((sw) => {
        maskCtx.beginPath();
        maskCtx.arc(sw.x, sw.y, sw.r, 0, Math.PI * 2);
        maskCtx.strokeStyle = `rgba(255, 255, 255, ${sw.alpha})`;
        maskCtx.lineWidth = 48;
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
      heroEl.removeEventListener('pointermove', onMove);
      heroEl.removeEventListener('pointerleave', onLeave);
      heroEl.removeEventListener('touchstart', onTouch);
      heroEl.removeEventListener('touchmove', onTouch);
      heroEl.removeEventListener('click', onClick);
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
