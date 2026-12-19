/**
 * Hero Page Controller
 * - International UTC + IST World Clock
 * - Responsive Mobile Drawer
 * - Physics Telemetry & CV Download
 * - Ambient Theme Audio Toggle
 */
(() => {
  const canvas = document.getElementById('heroPhysicsCanvas');
  const whoamiCanvas = document.getElementById('whoamiLiquidCanvas');
  const clockDisplay = document.getElementById('clockDisplay');
  const hudCoords = document.getElementById('hudCoords');
  const livePhiValue = document.getElementById('livePhiValue');
  const rulerMarkerX = document.getElementById('rulerMarkerX');
  const downloadCvBtn = document.getElementById('downloadCvBtn');
  const audioToggleBtn = document.getElementById('audioToggleBtn');
  const audioLabel = document.getElementById('audioLabel');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileNav = document.getElementById('mobileNav');
  const upcomingToast = document.getElementById('upcomingToast');

  let toastTimer = null;

  function updateWorldClock() {
    if (!clockDisplay) return;
    const now = new Date();
    const fmt = (tz) =>
      new Intl.DateTimeFormat('en-GB', {
        timeZone: tz,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      }).format(now);
    clockDisplay.textContent = `UTC ${fmt('UTC')} · IST ${fmt('Asia/Kolkata')}`;
  }

  updateWorldClock();
  setInterval(updateWorldClock, 1000);

  function handleTelemetry({ px, py, w, h, phi, active }) {
    if (hudCoords) {
      hudCoords.textContent = active
        ? `GRAVITY PULL · X ${(px / w).toFixed(2)} · Y ${(py / h).toFixed(2)}`
        : 'GRAVITY FIELD ACTIVE · TOUCH TO ILLUMINATE';
    }
    if (livePhiValue && phi !== undefined) livePhiValue.textContent = phi;
    if (rulerMarkerX) rulerMarkerX.style.left = `${Math.max(0, Math.min(100, (px / w) * 100))}%`;
  }

  const thermalTempReadout = document.getElementById('thermalTempReadout');

  function mountPhysics() {
    if (window.HeroPhysicsController && canvas) {
      window.HeroPhysicsController.mount(canvas, handleTelemetry);
    }
    if (window.WhoamiLiquidController && whoamiCanvas) {
      window.WhoamiLiquidController.mount(whoamiCanvas, ({ temp, delta }) => {
        if (thermalTempReadout) {
          thermalTempReadout.textContent = `${temp}°C · ΔT +${delta}K`;
        }
      });
    }
  }

  function downloadCV() {
    const cvHtml = `<!DOCTYPE html>
<html lang="en"><head><meta charset="UTF-8"><title>Gourab Karmakar — Curriculum Vitae</title>
<style>
  body { font-family: 'Segoe UI', system-ui, sans-serif; color: #111; background: #fff; margin: 0; padding: 40px; line-height: 1.6; }
  .sheet { max-width: 780px; margin: 0 auto; border: 1px solid #ddd; padding: 40px; border-radius: 10px; }
  h1 { margin: 0; font-size: 28px; }
  .sub { color: #34566F; font-weight: 700; margin-top: 4px; }
</style></head><body><div class="sheet">
  <h1>Gourab Karmakar</h1>
  <div class="sub">Data Infrastructure &amp; Systems Engineering</div>
  <p><em>Engineering the Future. Preserving the Roots. — Roots &amp; Radiance</em></p>
  <p>Building fault-tolerant distributed data infrastructure, custom storage engines, operating system kernels, and hybrid quantum-classical architectures.</p>
</div></body></html>`;

    const blob = new Blob([cvHtml], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Gourab_Karmakar_CV.html';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  }

  function showToast(msg) {
    if (!upcomingToast) return;
    upcomingToast.textContent = msg;
    upcomingToast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      upcomingToast.hidden = true;
    }, 2400);
  }

  audioToggleBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    window.ThemeAudio?.toggle();
  });

  window.addEventListener('portfolio:audio-state', (e) => {
    const playing = Boolean(e.detail?.playing);
    audioToggleBtn?.classList.toggle('is-playing', playing);
    audioToggleBtn?.setAttribute('aria-pressed', String(playing));
    if (audioLabel) audioLabel.textContent = playing ? 'THEME: ON' : 'THEME: OFF';
  });

  mobileMenuBtn?.addEventListener('click', () => {
    if (!mobileNav) return;
    const isHidden = mobileNav.hidden;
    mobileNav.hidden = !isHidden;
    mobileMenuBtn.setAttribute('aria-expanded', String(isHidden));
  });

  downloadCvBtn?.addEventListener('click', downloadCV);

  // Scroll-spy for /genesis vs /whoami vs /domains nav highlight
  function updateActiveNav() {
    const whoamiEl = document.getElementById('whoami');
    const domainsEl = document.getElementById('domains');
    const probe = window.scrollY + 260;

    let activeTarget = 'genesis';
    if (domainsEl && probe >= domainsEl.offsetTop) {
      activeTarget = 'domains';
    } else if (whoamiEl && probe >= whoamiEl.offsetTop) {
      activeTarget = 'whoami';
    }

    document.querySelectorAll('[data-nav-target]').forEach((el) => {
      el.classList.toggle('is-active', el.getAttribute('data-nav-target') === activeTarget);
    });
  }
  window.addEventListener('scroll', updateActiveNav, { passive: true });
  document.querySelectorAll('[data-nav-target]').forEach((el) => {
    el.addEventListener('click', () => {
      if (mobileNav && !mobileNav.hidden) {
        mobileNav.hidden = true;
        mobileMenuBtn?.setAttribute('aria-expanded', 'false');
      }
    });
  });

  // Live trace readout for interlocking /domains chain nodes
  const inspectorText = document.getElementById('inspectorText');
  const inspectorPulse = document.getElementById('inspectorPulse');
  const inspectorDefault = inspectorText ? inspectorText.textContent : '';
  const accentColors = {
    cyan: '#38bdf8',
    amber: '#fbbf24',
    emerald: '#34d399',
    violet: '#a855f7',
    crimson: '#ef4444',
  };
  document.querySelectorAll('.chain-node').forEach((node) => {
    const activate = () => {
      const trace = node.getAttribute('data-trace');
      const accent = accentColors[node.getAttribute('data-accent')] || '#f5f5f5';
      if (inspectorText && trace) {
        inspectorText.textContent = trace;
        inspectorText.style.color = '#f5f5f5';
      }
      if (inspectorPulse) {
        inspectorPulse.style.background = accent;
        inspectorPulse.style.boxShadow = `0 0 12px ${accent}`;
      }
    };
    const reset = () => {
      if (inspectorText) {
        inspectorText.textContent = inspectorDefault;
        inspectorText.style.color = '';
      }
      if (inspectorPulse) {
        inspectorPulse.style.background = '';
        inspectorPulse.style.boxShadow = '';
      }
    };
    node.addEventListener('mouseenter', activate);
    node.addEventListener('mouseleave', reset);
    node.addEventListener('focusin', activate);
    node.addEventListener('focusout', reset);
  });

  document.querySelectorAll('[data-upcoming]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (mobileNav && !mobileNav.hidden) {
        mobileNav.hidden = true;
        mobileMenuBtn?.setAttribute('aria-expanded', 'false');
      }
      showToast(`${btn.getAttribute('data-upcoming')} — designing next.`);
    });
  });

  window.addEventListener('portfolio:dock-start', mountPhysics);

  if (window.IntroController) {
    window.IntroController.start();
  }
})();
