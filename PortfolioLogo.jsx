import React, { useEffect, useRef, useState } from 'react';

const EASE_OUT_EXPO = 'cubic-bezier(0.16, 1, 0.3, 1)';
const EASE_DOCK = 'cubic-bezier(0.22, 1, 0.36, 1)';

/**
 * Drop-in React component for the Frostfalcon "Go. Gourab Karmakar" logo intro
 * that plays on initial page load and FLIP-docks into a navbar logo slot ref.
 *
 * Usage:
 *   const navLogoRef = useRef(null);
 *   <header><a ref={navLogoRef} className="navbar-logo-slot" href="#top" /></header>
 *   <PortfolioLogoIntro targetRef={navLogoRef} onSettled={() => setShowPage(true)} />
 */
export function PortfolioLogoSvg({ svgRef, layerRefs, className = '', style }) {
  return (
    <svg
      ref={svgRef}
      className={className}
      style={{ display: 'block', overflow: 'visible', transformOrigin: 'top left', ...style }}
      viewBox="6 68 492 362"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Frostfalcon — Go. Gourab Karmakar"
    >
      <defs>
        <linearGradient id="ffBadgeGradReact" x1="12" y1="250" x2="358" y2="250" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FF1600" />
          <stop offset="48%" stopColor="#FF4C00" />
          <stop offset="100%" stopColor="#FF8C00" />
        </linearGradient>
      </defs>

      <g ref={(el) => (layerRefs.current.circle = el)}>
        <circle cx="185" cy="250" r="173" fill="url(#ffBadgeGradReact)" />
      </g>

      <g ref={(el) => (layerRefs.current.emblem = el)} style={{ transformOrigin: '185px 240px' }}>
        <path d="M 194 82 C 116 84, 64 148, 72 226 C 76 250, 86 270, 98 286 C 84 260, 77 230, 81 200 C 88 136, 138 90, 194 87 Z" fill="#081C34" />
        <path d="M 194 85 L 134 140 L 110 156 L 191 88 Z" fill="#081C34" />
        <path d="M 194 82 C 258 84, 298 136, 289 196 C 285 212, 278 225, 269 235 L 254 218 C 266 198, 267 172, 256 149 C 242 120, 218 104, 194 102 Z" fill="#009EE3" />
        <rect x="287" y="182" width="4" height="4" rx="0.8" fill="#081C34" />
        <rect x="287" y="193" width="4" height="4" rx="0.8" fill="#081C34" />
        <path d="M 288 205 L 291 205 L 290 342 L 288 348 Z" fill="#081C34" />
        <polygon points="185,140 278,214 230,272 185,294 140,272 92,214" fill="#081C34" />

        <g transform="translate(185 163)" stroke="#FFFFFF" strokeWidth="1.45" strokeLinecap="round">
          <line x1="0" y1="-10.5" x2="0" y2="10.5" />
          <line x1="-9.1" y1="-5.25" x2="9.1" y2="5.25" />
          <line x1="-9.1" y1="5.25" x2="9.1" y2="-5.25" />
          <path d="M -2.7 -6.8 L 0 -4.2 L 2.7 -6.8 M -2.7 6.8 L 0 4.2 L 2.7 6.8" fill="none" />
          <path d="M -7.1 -1.2 L -3.6 -2 L -4.3 -5.4 M 7.1 1.2 L 3.6 2 L 4.3 5.4" fill="none" />
          <path d="M -4.3 5.4 L -3.6 2 L -7.1 1.2 M 4.3 -5.4 L 3.6 -2 L 7.1 -1.2" fill="none" />
        </g>

        <polygon points="185,180 148,173 161,194 185,204" fill="#009EE3" />
        <polygon points="185,180 222,173 209,194 185,204" fill="#FFF8F3" />
        <path d="M 129 194 Q 150 188 169 201 Q 150 209 129 194 Z" fill="#081C34" />
        <path d="M 135 195 Q 150 191 164 200 Q 150 205 135 195 Z" fill="#FFFDFB" />
        <path d="M 241 194 Q 220 188 201 201 Q 220 209 241 194 Z" fill="#081C34" />
        <path d="M 235 195 Q 220 191 206 200 Q 220 205 235 195 Z" fill="#FFFDFB" />

        <polygon points="142,206 175,214 185,268 152,244" fill="#FFF8F3" />
        <polygon points="140,232 158,248 162,288 137,282" fill="#009EE3" />
        <polygon points="175,214 185,205 195,214 185,268" fill="#081C34" />
        <polygon points="185,207 193,214 185,262" fill="#FFF8F3" />
        <polygon points="195,214 230,206 216,254 185,268" fill="#00A4E8" />
        <polygon points="230,206 268,220 234,270 216,254" fill="#081C34" />
        <polygon points="116,264 152,260 138,288 232,260 256,254 238,286 152,306 104,298" fill="#081C34" />
        <polygon points="90,286 144,306 242,272 272,262 254,286 154,328 110,324" fill="#FFF8F3" />
        <polygon points="100,316 154,326 246,288 228,310 144,344 94,334" fill="#081C34" />
        <polygon points="82,336 100,326 100,346" fill="#081C34" />
        <polygon points="92,340 136,340 94,394" fill="#081C34" />
        <polygon points="106,404 260,282 284,274 256,312 114,401" fill="#009EE3" />
        <path d="M 106 404 L 260 282 L 284 274" fill="none" stroke="#081C34" strokeWidth="2" />

        <polygon points="168,356 266,280 290,278 290,310 250,334" fill="#FFF8F3" stroke="#081C34" strokeWidth="1.8" />
        <g fill="none" stroke="#009EE3" strokeWidth="2.2" strokeLinecap="square">
          <polyline points="198,342 206,336 211,343 203,349" />
          <polyline points="216,328 224,322 230,330 221,337" />
          <polyline points="235,314 245,306 253,316 241,325" />
          <polyline points="256,298 268,290 278,302 264,312" />
          <line x1="230" y1="312" x2="256" y2="330" />
          <circle cx="242" cy="306" r="1.6" fill="#081C34" stroke="none" />
          <circle cx="268" cy="304" r="1.6" fill="#081C34" stroke="none" />
        </g>

        <rect x="241" y="344" width="5" height="5" rx="0.8" fill="#081C34" />
        <rect x="241" y="355" width="5" height="5" rx="0.8" fill="#081C34" />
      </g>

      <g ref={(el) => (layerRefs.current.g = el)}>
        <path
          d="M 349 224 L 315 224 C 306 211, 294 206, 280 206 C 253 206, 236 229, 236 263 C 236 299, 253 321, 281 321 C 302 321, 316 310, 321 288 L 284 288 L 284 256 L 354 256 L 354 270 C 354 321, 325 350, 279 350 C 232 350, 200 315, 200 263 C 200 211, 233 176, 280 176 C 315 176, 340 194, 349 224 Z"
          fill="#FFFFFF"
        />
      </g>

      <g ref={(el) => (layerRefs.current.o = el)}>
        <path
          fillRule="evenodd"
          d="M 412 246 C 446 246, 469 266.5, 469 295.5 C 469 324.5, 446 345, 412 345 C 378 345, 355 324.5, 355 295.5 C 355 266.5, 378 246, 412 246 Z M 412 276 C 401 276, 392 284.5, 392 295.5 C 392 306.5, 401 315, 412 315 C 423 315, 432 306.5, 432 295.5 C 432 284.5, 423 276, 412 276 Z"
          fill="#081C34"
        />
      </g>

      <g ref={(el) => (layerRefs.current.dot = el)}>
        <circle cx="481" cy="330" r="14" fill="#081C34" />
      </g>

      <g ref={(el) => (layerRefs.current.gourab = el)} style={{ transformOrigin: '260px 376px' }}>
        <text
          x="307"
          y="384"
          textAnchor="end"
          fill="#FFFFFF"
          fontFamily="'Montserrat', 'Plus Jakarta Sans', 'Arial', 'Segoe UI', system-ui, sans-serif"
          fontWeight="900"
          fontSize="25.5"
          letterSpacing="0.2"
        >
          Gourab
        </text>
      </g>

      <g ref={(el) => (layerRefs.current.karmakar = el)} style={{ transformOrigin: '392px 376px' }}>
        <text
          x="321"
          y="384"
          textAnchor="start"
          fill="#081C34"
          fontFamily="'Montserrat', 'Plus Jakarta Sans', 'Arial', 'Segoe UI', system-ui, sans-serif"
          fontWeight="900"
          fontSize="25.5"
          letterSpacing="0.2"
        >
          Karmakar
        </text>
      </g>
    </svg>
  );
}

export function PortfolioLogoIntro({ targetRef, onRevealStart, onSettled }) {
  const [phase, setPhase] = useState('playing'); // 'playing' | 'docking' | 'settled'
  const [dockStyle, setDockStyle] = useState(null);
  const svgRef = useRef(null);
  const layerRefs = useRef({});

  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
    if (reduced) {
      setPhase('settled');
      onRevealStart?.();
      onSettled?.();
      return;
    }

    const anims = [];
    const run = (el, keyframes, options) => {
      if (!el) return;
      const a = el.animate(keyframes, { fill: 'both', ...options });
      anims.push(a);
    };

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

    const dockTimer = setTimeout(() => {
      const svgEl = svgRef.current;
      const targetEl = targetRef?.current;
      if (!svgEl || !targetEl) {
        setPhase('settled');
        onRevealStart?.();
        onSettled?.();
        return;
      }

      const first = svgEl.getBoundingClientRect();
      const last = targetEl.getBoundingClientRect();
      setDockStyle({
        position: 'fixed',
        left: first.left,
        top: first.top,
        width: first.width,
        height: first.height,
        zIndex: 1100,
        pointerEvents: 'none',
      });
      setPhase('docking');
      onRevealStart?.();

      const dx = last.left - first.left;
      const dy = last.top - first.top;
      const scaleX = last.width / first.width;
      const scaleY = last.height / first.height;

      const dockAnim = svgEl.animate(
        [
          { transform: 'translate3d(0px, 0px, 0) scale(1, 1)' },
          { transform: `translate3d(${dx}px, ${dy}px, 0) scale(${scaleX}, ${scaleY})` },
        ],
        { duration: 860, easing: EASE_DOCK, fill: 'forwards' }
      );
      anims.push(dockAnim);
      dockAnim.addEventListener('finish', () => {
        setPhase('settled');
        onSettled?.();
      });
    }, 1900);

    return () => {
      clearTimeout(dockTimer);
      anims.forEach((a) => {
        try {
          a.cancel();
        } catch (_) {}
      });
    };
  }, [targetRef, onRevealStart, onSettled]);

  if (phase === 'settled') {
    return null;
  }

  return (
    <>
      <div
        aria-hidden="true"
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 1000,
          background: '#ffffff',
          opacity: phase === 'docking' ? 0 : 1,
          transition: `opacity 0.55s ${EASE_DOCK}`,
          pointerEvents: phase === 'docking' ? 'none' : 'auto',
        }}
      />
      <div
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 1050,
          display: 'grid',
          placeItems: 'center',
          pointerEvents: 'none',
        }}
      >
        <div style={{ width: 'min(74vw, 356px)', aspectRatio: '488 / 360' }}>
          <PortfolioLogoSvg svgRef={svgRef} layerRefs={layerRefs} style={dockStyle || { width: '100%', height: '100%' }} />
        </div>
      </div>
    </>
  );
}
