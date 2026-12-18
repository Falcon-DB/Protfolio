import React, { useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

const EASE_OUT_EXPO = 'cubic-bezier(0.16, 1, 0.3, 1)';
const EASE_DOCK = 'cubic-bezier(0.22, 1, 0.36, 1)';

/**
 * Animated Frostfalcon logo; the final SVG is rendered into targetRef via
 * a React portal. Use an empty, sized navbar slot:
 *
 * const navLogoRef = useRef(null);
 * <header>
 *   <a ref={navLogoRef} className="navbar-logo-slot" href="#top"
 *      aria-label="Gourab Karmakar — Home" />
 * </header>
 * <PortfolioLogoIntro targetRef={navLogoRef} onSettled={() => setShowPage(true)} />
 *
 * Use the provided styles.css for the slot sizing and corner inset.
 */
export function PortfolioLogoSvg({ svgRef, layerRefs: externalLayerRefs, className = '', style }) {
  const localLayerRefs = useRef({});
  const layerRefs = externalLayerRefs || localLayerRefs;
  const gradientId = useId();
  return (
    <svg
      ref={svgRef}
      className={className}
      style={{ display: 'block', overflow: 'visible', transformOrigin: 'top left', ...style }}
      viewBox="8 70 488 360"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Frostfalcon — Go. Gourab Karmakar"
    >
      <defs>
        <linearGradient id={gradientId} x1="12" y1="250" x2="358" y2="250" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F01A32" />
          <stop offset="52%" stopColor="#F24B3D" />
          <stop offset="100%" stopColor="#F67E3F" />
        </linearGradient>
      </defs>

      <g ref={(el) => { layerRefs.current.circle = el; }}>
        <circle cx="185" cy="250" r="173" fill={`url(#${gradientId})`} />
      </g>

      <g ref={(el) => { layerRefs.current.emblem = el; }} style={{ transformOrigin: '184px 235px' }}>
        <path
          d="M 192 90 C 122 92, 68 152, 74 226 C 78 248, 86 266, 97 280 C 83 257, 77 229, 80 201 C 86 142, 134 97, 192 94 Z"
          fill="#171426"
        />
        <path d="M 192 92 L 136 144 L 114 156 L 190 94 Z" fill="#171426" />
        <path
          d="M 192 90 C 254 92, 294 140, 286 196 C 283 212, 276 226, 267 237 L 254 220 C 264 202, 265 178, 255 156 C 242 128, 217 113, 192 110 Z"
          fill="#3B9ECA"
        />
        <rect x="285" y="182" width="4" height="4" rx="1" fill="#171426" />
        <rect x="285" y="193" width="4" height="4" rx="1" fill="#171426" />
        <path d="M 286 205 L 289 205 L 288 358 L 286 364 Z" fill="#171426" />
        <polygon points="184,151 273,217 228,274 184,296 140,274 96,217" fill="#171426" />

        <g transform="translate(184 173)" stroke="#FFFFFF" strokeWidth="1.35" strokeLinecap="round">
          <line x1="0" y1="-10" x2="0" y2="10" />
          <line x1="-8.66" y1="-5" x2="8.66" y2="5" />
          <line x1="-8.66" y1="5" x2="8.66" y2="-5" />
          <path d="M -2.5 -6.5 L 0 -4 L 2.5 -6.5 M -2.5 6.5 L 0 4 L 2.5 6.5" fill="none" />
          <path d="M -6.8 -1.2 L -3.5 -2 L -4.2 -5.2 M 6.8 1.2 L 3.5 2 L 4.2 5.2" fill="none" />
          <path d="M -4.2 5.2 L -3.5 2 L -6.8 1.2 M 4.2 -5.2 L 3.5 -2 L 6.8 -1.2" fill="none" />
        </g>

        <polygon points="184,187 151,180 163,198 184,207" fill="#3FA4D0" />
        <polygon points="184,187 217,180 205,198 184,207" fill="#F8D8D4" />
        <path d="M 132 197 Q 152 192 170 204 Q 152 211 132 197 Z" fill="#171426" />
        <path d="M 138 198 Q 152 195 165 203 Q 151 207 138 198 Z" fill="#FCE7E3" />
        <path d="M 236 197 Q 216 192 198 204 Q 216 211 236 197 Z" fill="#171426" />
        <path d="M 230 198 Q 216 195 203 203 Q 217 207 230 198 Z" fill="#FCE7E3" />

        <polygon points="145,209 175,216 184,268 154,244" fill="#F7D5D0" />
        <polygon points="143,234 159,248 164,288 140,282" fill="#3FA4D0" />
        <polygon points="175,216 184,208 193,216 184,268" fill="#171426" />
        <polygon points="184,210 192,216 184,262" fill="#F7D5D0" />
        <polygon points="193,216 226,208 214,254 184,268" fill="#4DB0D8" />
        <polygon points="226,208 265,222 232,270 214,254" fill="#171426" />
        <polygon points="118,266 154,262 140,288 228,262 252,256 234,286 152,306 106,298" fill="#171426" />
        <polygon points="94,286 144,306 238,274 268,264 252,286 154,328 112,324" fill="#F9DBD7" />
        <polygon points="104,316 154,326 242,288 224,308 144,344 98,334" fill="#171426" />
        <polygon points="88,336 104,326 104,346" fill="#171426" />
        <polygon points="98,342 138,340 98,390" fill="#171426" />
        <polygon points="122,388 258,284 282,276 254,312 136,386" fill="#48ABD4" />
        <path d="M 120 389 L 258 284 L 284 275" fill="none" stroke="#171426" strokeWidth="2" />

        <polygon points="172,356 266,282 288,280 288,312 250,334" fill="#FCEAE7" stroke="#171426" strokeWidth="1.8" />
        <g fill="none" stroke="#3B9ECA" strokeWidth="2.1" strokeLinecap="square">
          <polyline points="200,342 208,336 213,343 205,349" />
          <polyline points="218,328 226,322 232,330 223,337" />
          <polyline points="236,314 246,306 254,316 242,325" />
          <polyline points="256,298 268,290 278,302 264,312" />
          <line x1="230" y1="312" x2="256" y2="330" />
          <circle cx="242" cy="306" r="1.5" fill="#171426" stroke="none" />
          <circle cx="268" cy="304" r="1.5" fill="#171426" stroke="none" />
        </g>

        <rect x="228" y="352" width="4.5" height="4.5" rx="0.8" transform="rotate(-12 230 354)" fill="#171426" />
        <rect x="234" y="364" width="4.5" height="4.5" rx="0.8" transform="rotate(-12 236 366)" fill="#171426" />
      </g>

      <g ref={(el) => { layerRefs.current.g = el; }}>
        <path
          d="M 353 226 L 322 226 C 314 214, 303 210, 290 210 C 265 210, 249 231, 249 264 C 249 298, 265 318, 291 318 C 310 318, 323 308, 327 288 L 292 288 L 292 258 L 356 258 L 356 270 C 356 318, 330 345, 289 345 C 246 345, 217 313, 217 264 C 217 215, 247 183, 290 183 C 322 183, 345 199, 353 226 Z"
          fill="#FFFFFF"
        />
      </g>

      <g ref={(el) => { layerRefs.current.o = el; }}>
        <path
          fillRule="evenodd"
          d="M 412.5 244 C 444.5 244, 467 263.5, 467 290.5 C 467 317.5, 444.5 337, 412.5 337 C 380.5 337, 358 317.5, 358 290.5 C 358 263.5, 380.5 244, 412.5 244 Z M 412.5 271.5 C 400 271.5, 391 279.5, 391 290.5 C 391 301.5, 400 309.5, 412.5 309.5 C 425 309.5, 434 301.5, 434 290.5 C 434 279.5, 425 271.5, 412.5 271.5 Z"
          fill="#0A1C34"
        />
      </g>

      <g ref={(el) => { layerRefs.current.dot = el; }}>
        <circle cx="479" cy="319" r="13" fill="#0A1C34" />
      </g>

      <g ref={(el) => { layerRefs.current.gourab = el; }} style={{ transformOrigin: '250px 376px' }}>
        <text
          x="298"
          y="383"
          textAnchor="end"
          fill="#FFFFFF"
          fontFamily="'Montserrat', 'Plus Jakarta Sans', 'Arial', 'Segoe UI', system-ui, sans-serif"
          fontWeight="800"
          fontSize="24"
          letterSpacing="0.3"
        >
          Gourab
        </text>
      </g>

      <g ref={(el) => { layerRefs.current.karmakar = el; }} style={{ transformOrigin: '385px 376px' }}>
        <text
          x="320"
          y="383"
          textAnchor="start"
          fill="#0A1C34"
          fontFamily="'Montserrat', 'Plus Jakarta Sans', 'Arial', 'Segoe UI', system-ui, sans-serif"
          fontWeight="800"
          fontSize="24"
          letterSpacing="0.3"
        >
          Karmakar
        </text>
      </g>
    </svg>
  );
}


export function PortfolioLogoIntro({ targetRef, onRevealStart, onSettled }) {
  const [phase, setPhase] = useState('playing');
  const [portalTarget, setPortalTarget] = useState(null);
  const svgRef = useRef(null);
  const layerRefs = useRef({});
  const callbacks = useRef({ onRevealStart, onSettled });
  callbacks.current = { onRevealStart, onSettled };
  const revealNotified = useRef(false);
  const completelySettled = useRef(false);
  const settledNotified = useRef(false);

  useEffect(() => {
    if (completelySettled.current) return;
    let disposed = false;
    let finished = false;
    const animations = [];
    const timers = [];
    let frame = null;
    const motion = window.matchMedia?.('(prefers-reduced-motion: reduce)');

    const revealOnce = () => {
      if (revealNotified.current) return;
      revealNotified.current = true;
      callbacks.current.onRevealStart?.();
    };

    const removeListeners = () => {
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', handleVisibility);
      if (motion?.removeEventListener) motion.removeEventListener('change', handleMotion);
      else if (motion?.removeListener) motion.removeListener(handleMotion);
    };

    const cancelEverything = () => {
      timers.forEach(clearTimeout);
      if (frame !== null) cancelAnimationFrame(frame);
      frame = null;
      animations.splice(0).forEach(anim => { try { anim.cancel(); } catch (_) {} });
    };

    const settle = () => {
      if (disposed || finished) return;
      finished = true;
      completelySettled.current = true;
      cancelEverything();
      removeListeners();
      // The existing intro SVG unmounts; a clean, static SVG mounts in the
      // navbar through React's portal, avoiding manual DOM reparenting.
      setPortalTarget(targetRef?.current || null);
      setPhase('settled');
      revealOnce();
    };

    const schedule = (fn, delay) => {
      const timer = setTimeout(() => {
        if (disposed || finished) return;
        try { fn(); } catch (_) { settle(); }
      }, delay);
      timers.push(timer);
      return timer;
    };

    const run = (el, keyframes, options) => {
      if (!el || typeof el.animate !== 'function') throw new Error('Animation unavailable');
      const anim = el.animate(keyframes, { fill: 'both', ...options });
      animations.push(anim);
      return anim;
    };

    const dock = () => {
      const svg = svgRef.current;
      const target = targetRef?.current;
      if (!svg || !target) { settle(); return; }

      // Freeze every layer in its final position before removing its animation.
      Object.values(layerRefs.current).forEach(el => {
        if (el) { el.style.opacity = '1'; el.style.transform = 'none'; }
      });
      animations.splice(0).forEach(anim => { try { anim.cancel(); } catch (_) {} });
      const first = svg.getBoundingClientRect();
      revealOnce();
      const last = target.getBoundingClientRect();
      if (![first.width, first.height, last.width, last.height].every(n => Number.isFinite(n) && n > 0)) {
        settle(); return;
      }

      // Apply positioning synchronously to the same DOM node before WAAPI
      // starts. React's backdrop state change no longer races the FLIP layout.
      Object.assign(svg.style, {
        position: 'fixed', left: first.left + 'px', top: first.top + 'px',
        width: first.width + 'px', height: first.height + 'px',
        zIndex: '1100', pointerEvents: 'none', margin: '0',
      });
      svg.getBoundingClientRect();
      setPhase('docking');
      const dx = last.left - first.left;
      const dy = last.top - first.top;
      const sx = last.width / first.width;
      const sy = last.height / first.height;
      const anim = svg.animate([
        { transform: 'translate3d(0px, 0px, 0) scale(1, 1)' },
        { transform: `translate3d(${dx}px, ${dy}px, 0) scale(${sx}, ${sy})` },
      ], { duration: 860, easing: EASE_DOCK, fill: 'forwards' });
      animations.push(anim);
      anim.addEventListener('finish', settle, { once: true });
      anim.addEventListener('cancel', settle, { once: true });
      schedule(settle, 1100);
    };

    const handleResize = () => settle();
    const handleVisibility = () => { if (document.hidden) settle(); };
    const handleMotion = event => { if (event.matches) settle(); };

    const start = () => {
      if (disposed || finished) return;
      try {
      const { circle, emblem, g, o, dot, gourab, karmakar } = layerRefs.current;
      run(circle, [{ opacity: 0, transform: 'translateX(-240px)' }, { opacity: 1, transform: 'translateX(0px)' }], {
        duration: 380,
        delay: 0,
        easing: EASE_OUT_EXPO,
      });
      run(
        emblem,
        [
          { opacity: 0, transform: 'translateX(220px) rotate(-14deg)' },
          { opacity: 0.92, transform: 'translateX(24px) rotate(-2deg)', offset: 0.7 },
          { opacity: 1, transform: 'translateX(0px) rotate(0deg)' },
        ],
        { duration: 400, delay: 150, easing: EASE_OUT_EXPO }
      );
      run(
        g,
        [
          { opacity: 0, transform: 'translateX(-215px)' },
          { opacity: 0.55, transform: 'translateX(-72px)', offset: 0.45 },
          { opacity: 1, transform: 'translateX(0px)' },
        ],
        { duration: 400, delay: 380, easing: EASE_OUT_EXPO }
      );
      run(o, [{ opacity: 0, transform: 'translateX(175px)' }, { opacity: 1, transform: 'translateX(0px)' }], {
        duration: 380,
        delay: 680,
        easing: EASE_OUT_EXPO,
      });
      run(
        dot,
        [
          { opacity: 0, transform: 'translate(-200px, -14px) scale(0.9)' },
          { opacity: 0.78, transform: 'translate(-172px, -12px) scale(1.06)', offset: 0.28 },
          { opacity: 0.95, transform: 'translate(-76px, -6px) scale(1.02)', offset: 0.68 },
          { opacity: 1, transform: 'translate(3px, 0px) scale(1.04)', offset: 0.9 },
          { opacity: 1, transform: 'translate(0px, 0px) scale(1)' },
        ],
        { duration: 440, delay: 720, easing: 'cubic-bezier(0.25, 1, 0.5, 1)' }
      );
      run(
        gourab,
        [
          { opacity: 0, transform: 'translate(-108px, 28px) rotate(-25deg)' },
          { opacity: 0.95, transform: 'translate(-32px, -6px) rotate(-14deg)', offset: 0.52 },
          { opacity: 1, transform: 'translate(0px, 0px) rotate(0deg)' },
        ],
        { duration: 440, delay: 1020, easing: EASE_OUT_EXPO }
      );
      run(
        karmakar,
        [{ opacity: 0, transform: 'translate(150px, -10px) rotate(-4deg)' }, { opacity: 1, transform: 'translate(0px, 0px) rotate(0deg)' }],
        { duration: 400, delay: 1060, easing: EASE_OUT_EXPO }
      );
        schedule(dock, 1900);
      } catch (_) { settle(); }
    };

    const svg = svgRef.current;
    if (motion?.matches || document.hidden || typeof svg?.animate !== 'function' ||
        typeof requestAnimationFrame !== 'function' ||
        !['circle', 'emblem', 'g', 'o', 'dot', 'gourab', 'karmakar'].every(key =>
          typeof layerRefs.current[key]?.animate === 'function')) {
      settle();
      return;
    }

    // Reset presentation for React StrictMode's development effect replay.
    setPhase('playing');
    Object.assign(svg.style, { position: '', left: '', top: '', width: '100%', height: '100%',
      zIndex: '', pointerEvents: '', margin: '', transform: '' });
    Object.values(layerRefs.current).forEach(el => {
      if (el) { el.style.opacity = '0'; el.style.transform = ''; }
    });
    window.addEventListener('resize', handleResize);
    document.addEventListener('visibilitychange', handleVisibility);
    if (motion?.addEventListener) motion.addEventListener('change', handleMotion);
    else if (motion?.addListener) motion.addListener(handleMotion);
    schedule(settle, 3400);
    frame = requestAnimationFrame(() => { frame = null; start(); });

    return () => {
      disposed = true;
      cancelEverything();
      removeListeners();
    };
  }, [targetRef]);

  useEffect(() => {
    // Notify only after the settled portal has committed to the navbar.
    if (phase === 'settled' && !settledNotified.current) {
      settledNotified.current = true;
      callbacks.current.onSettled?.();
    }
  }, [phase]);

  if (phase === 'settled') {
    const logo = <PortfolioLogoSvg className="brand-logo is-settled"
      style={{ width: '100%', height: '100%' }} />;
    return portalTarget?.isConnected
      ? createPortal(logo, portalTarget)
      : <span style={{ display: 'inline-flex', width: 74, height: 54 }}>{logo}</span>;
  }

  return (
    <>
      <div aria-hidden="true" style={{
        position: 'fixed', inset: 0, zIndex: 1000, background: '#ffffff',
        opacity: phase === 'docking' ? 0 : 1,
        transition: `opacity 0.55s ${EASE_DOCK}`,
        pointerEvents: phase === 'docking' ? 'none' : 'auto',
      }} />
      <div aria-hidden="true" style={{
        position: 'fixed', inset: 0, zIndex: 1050, display: 'grid',
        placeItems: 'center', pointerEvents: 'none',
      }}>
        <div style={{ width: 'min(74vw, 356px)', aspectRatio: '488 / 360' }}>
          <PortfolioLogoSvg svgRef={svgRef} layerRefs={layerRefs}
            style={{ width: '100%', height: '100%' }} />
        </div>
      </div>
    </>
  );
}
