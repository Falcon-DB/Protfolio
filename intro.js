(() => {
  'use strict';
  const EASE_OUT_EXPO = 'cubic-bezier(0.16, 1, 0.3, 1)';
  const EASE_DOCK = 'cubic-bezier(0.22, 1, 0.36, 1)';
  const body = document.body;
  const introStage = document.getElementById('introStage');
  const introLogoWrap = document.getElementById('introLogoWrap');
  const brandLogo = document.getElementById('brandLogo');
  const navbarLogoSlot = document.getElementById('navbarLogoSlot');
  const replayBtn = document.getElementById('replayIntroBtn');
  const layers = {
    circle: document.getElementById('layerCircle'),
    emblem: document.getElementById('layerEmblem'),
    g: document.getElementById('layerG'),
    o: document.getElementById('layerO'),
    dot: document.getElementById('layerDot'),
    gourab: document.getElementById('layerGourab'),
    karmakar: document.getElementById('layerKarmakar'),
  };
  const media = window.matchMedia?.('(prefers-reduced-motion: reduce)');
  let activeAnimations = [];
  let pendingTimers = [];
  let pendingFrame = null;
  let isRunning = false;

  function clearScheduled() {
    pendingTimers.forEach(clearTimeout);
    pendingTimers = [];
    if (pendingFrame !== null) cancelAnimationFrame(pendingFrame);
    pendingFrame = null;
    // Detach the active list before cancelling to avoid reentrant callbacks.
    const old = activeAnimations;
    activeAnimations = [];
    old.forEach(anim => { try { anim.cancel(); } catch (_) {} });
  }

  function schedule(fn, delayMs) {
    const id = setTimeout(() => {
      if (!isRunning) return;
      try { fn(); } catch (_) { settle(); }
    }, delayMs);
    pendingTimers.push(id);
    return id;
  }

  function animateLayer(el, keyframes, options) {
    const anim = el.animate(keyframes, { fill: 'both', ...options });
    activeAnimations.push(anim);
    return anim;
  }

  function clearGeometry() {
    if (!brandLogo) return;
    Object.assign(brandLogo.style, { left: '', top: '', width: '', height: '', transform: '' });
  }

  // Single completion path for normal docking, reduced motion, missing APIs,
  // interrupted transitions, and the watchdog. The navbar always gets the logo.
  function settle() {
    isRunning = false;
    clearScheduled();
    Object.values(layers).forEach(el => {
      if (el) { el.style.opacity = '1'; el.style.transform = 'none'; }
    });
    if (brandLogo) {
      brandLogo.classList.remove('is-docking');
      brandLogo.classList.add('is-settled');
      clearGeometry();
      if (navbarLogoSlot) navbarLogoSlot.appendChild(brandLogo);
    }
    if (introStage) {
      introStage.classList.remove('is-playing', 'is-fading');
      introStage.classList.add('is-done');
      introStage.setAttribute('aria-hidden', 'true');
    }
    body.classList.remove('intro-active');
    body.classList.add('navbar-visible', 'content-visible');
  }

  function resetToIntroStage() {
    clearScheduled();
    brandLogo.classList.remove('is-docking', 'is-settled');
    clearGeometry();
    introLogoWrap.appendChild(brandLogo);
    body.classList.add('intro-active');
    body.classList.remove('navbar-visible', 'content-visible');
    introStage.classList.remove('is-fading', 'is-done');
    introStage.classList.add('is-playing');
    // The decorative intro is hidden from assistive technology throughout.
    introStage.setAttribute('aria-hidden', 'true');
    Object.values(layers).forEach(el => { el.style.opacity = '0'; el.style.transform = ''; });
    layers.emblem.style.transformOrigin = '184px 235px';
    layers.gourab.style.transformOrigin = '250px 376px';
    layers.karmakar.style.transformOrigin = '385px 376px';
  }

  function playLogoChoreography() {
    // 1. Coral-orange gradient circle sweeps in from the left
    animateLayer(
      layers.circle,
      [
        { opacity: 0, transform: 'translateX(-240px)' },
        { opacity: 1, transform: 'translateX(0px)' },
      ],
      { duration: 380, delay: 0, easing: EASE_OUT_EXPO }
    );

    // 2. Frostfalcon geometric crest flies in from the right & rotates upright
    animateLayer(
      layers.emblem,
      [
        { opacity: 0, transform: 'translateX(220px) rotate(-14deg)' },
        { opacity: 0.92, transform: 'translateX(24px) rotate(-2deg)', offset: 0.7 },
        { opacity: 1, transform: 'translateX(0px) rotate(0deg)' },
      ],
      { duration: 400, delay: 150, easing: EASE_OUT_EXPO }
    );

    // 3. Bold white "G" glides in from the left across the right rim of the badge
    animateLayer(
      layers.g,
      [
        { opacity: 0, transform: 'translateX(-215px)' },
        { opacity: 0.55, transform: 'translateX(-72px)', offset: 0.45 },
        { opacity: 1, transform: 'translateX(0px)' },
      ],
      { duration: 400, delay: 380, easing: EASE_OUT_EXPO }
    );

    // 4a. Deep navy "o" glides in from the right
    animateLayer(
      layers.o,
      [
        { opacity: 0, transform: 'translateX(175px)' },
        { opacity: 1, transform: 'translateX(0px)' },
      ],
      { duration: 380, delay: 680, easing: EASE_OUT_EXPO }
    );

    // 4b. Period "." shoots out from inside the "G", crosses "o", and pops into place
    animateLayer(
      layers.dot,
      [
        { opacity: 0, transform: 'translate(-200px, -14px) scale(0.9)' },
        { opacity: 0.78, transform: 'translate(-172px, -12px) scale(1.06)', offset: 0.28 },
        { opacity: 0.95, transform: 'translate(-76px, -6px) scale(1.02)', offset: 0.68 },
        { opacity: 1, transform: 'translate(3px, 0px) scale(1.04)', offset: 0.9 },
        { opacity: 1, transform: 'translate(0px, 0px) scale(1)' },
      ],
      { duration: 440, delay: 720, easing: 'cubic-bezier(0.25, 1, 0.5, 1)' }
    );

    // 5a. "Gourab" slides diagonally up-right along the falcon blade and levels out
    animateLayer(
      layers.gourab,
      [
        { opacity: 0, transform: 'translate(-108px, 28px) rotate(-25deg)' },
        { opacity: 0.95, transform: 'translate(-32px, -6px) rotate(-14deg)', offset: 0.52 },
        { opacity: 1, transform: 'translate(0px, 0px) rotate(0deg)' },
      ],
      { duration: 440, delay: 1020, easing: EASE_OUT_EXPO }
    );

    // 5b. "Karmakar" glides in from the right onto the shared baseline
    animateLayer(
      layers.karmakar,
      [
        { opacity: 0, transform: 'translate(150px, -10px) rotate(-4deg)' },
        { opacity: 1, transform: 'translate(0px, 0px) rotate(0deg)' },
      ],
      { duration: 400, delay: 1060, easing: EASE_OUT_EXPO }
    );
  }


  function performNavbarDock() {
    Object.values(layers).forEach(el => {
      el.style.opacity = '1';
      el.style.transform = 'none';
    });
    activeAnimations.forEach(anim => { try { anim.cancel(); } catch (_) {} });
    activeAnimations = [];
    const first = brandLogo.getBoundingClientRect();
    const last = navbarLogoSlot.getBoundingClientRect();
    if (![first.width, first.height, last.width, last.height].every(n => Number.isFinite(n) && n > 0)) {
      settle();
      return;
    }
    brandLogo.classList.add('is-docking');
    Object.assign(brandLogo.style, {
      left: first.left + 'px', top: first.top + 'px',
      width: first.width + 'px', height: first.height + 'px',
    });
    body.appendChild(brandLogo);
    brandLogo.getBoundingClientRect();

    introStage.classList.remove('is-playing');
    introStage.classList.add('is-fading');
    body.classList.add('navbar-visible');
    const dx = last.left - first.left;
    const dy = last.top - first.top;
    const sx = last.width / first.width;
    const sy = last.height / first.height;
    const dockAnim = brandLogo.animate([
      { transform: 'translate3d(0px, 0px, 0) scale(1, 1)' },
      { transform: 'translate3d(' + dx + 'px, ' + dy + 'px, 0) scale(' + sx + ', ' + sy + ')' },
    ], { duration: 860, easing: EASE_DOCK, fill: 'forwards' });
    activeAnimations.push(dockAnim);
    schedule(() => body.classList.add('content-visible'), 80);
    dockAnim.addEventListener('finish', settle, { once: true });
    dockAnim.addEventListener('cancel', () => { if (isRunning) settle(); }, { once: true });
    // A transition that never dispatches finish must not leave the page locked.
    schedule(settle, 1100);
  }

  function startIntroSequence() {
    const required = [introStage, introLogoWrap, brandLogo, navbarLogoSlot, ...Object.values(layers)];
    if (isRunning || media?.matches || document.hidden ||
        !required.every(Boolean) || typeof requestAnimationFrame !== 'function' ||
        typeof brandLogo?.animate !== 'function' ||
        !Object.values(layers).every(el => typeof el?.animate === 'function')) {
      settle();
      return;
    }
    try {
      resetToIntroStage();
      isRunning = true;
      // Overall safety timer covers failed or throttled animation frames.
      schedule(settle, 3400);
      pendingFrame = requestAnimationFrame(() => {
        pendingFrame = null;
        if (!isRunning) return;
        try { playLogoChoreography(); schedule(performNavbarDock, 1900); }
        catch (_) { settle(); }
      });
    } catch (_) { settle(); }
  }

  // Settle instead of animating toward stale geometry after a resize,
  // when the tab is backgrounded, or if motion preferences change.
  window.addEventListener('resize', () => { if (isRunning) settle(); });
  document.addEventListener('visibilitychange', () => {
    if (isRunning && document.hidden) settle();
  });
  const onMotionChange = event => { if (event.matches && isRunning) settle(); };
  if (media?.addEventListener) media.addEventListener('change', onMotionChange);
  else if (media?.addListener) media.addListener(onMotionChange);
  replayBtn?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    if (isRunning) settle();
    startIntroSequence();
  });
  // This script is at the end of body, after the default static navbar logo.
  startIntroSequence();
})();
