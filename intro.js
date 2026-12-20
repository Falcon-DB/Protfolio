/**
 * Frostfalcon "Go. Gourab Karmakar" Portfolio Intro + Navbar FLIP Dock
 */
(() => {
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
  const masterLayer = document.getElementById('layerMaster');
  const masterDarkLayer = document.getElementById('layerMasterDark');

  let activeAnimations = [];
  let pendingTimers = [];

  const prefersReducedMotion = () =>
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function clearScheduled() {
    for (const id of pendingTimers) {
      clearTimeout(id);
    }
    pendingTimers = [];

    for (const anim of activeAnimations) {
      try {
        anim.cancel();
      } catch (_) {}
    }
    activeAnimations = [];
  }

  function schedule(fn, delayMs) {
    const id = setTimeout(fn, delayMs);
    pendingTimers.push(id);
    return id;
  }

  function animateLayer(el, keyframes, options) {
    const anim = el.animate(keyframes, { fill: 'forwards', ...options });
    activeAnimations.push(anim);
    return anim;
  }

  function resetToIntroStage() {
    clearScheduled();

    brandLogo.classList.remove('is-docking', 'is-settled', 'is-master-locked', 'is-on-dark');
    brandLogo.style.left = '';
    brandLogo.style.top = '';
    brandLogo.style.width = '';
    brandLogo.style.height = '';
    brandLogo.style.transform = '';
    introLogoWrap.appendChild(brandLogo);

    body.classList.add('intro-active');
    body.classList.remove('navbar-visible', 'content-visible');
    introStage.classList.remove('is-fading', 'is-done');
    introStage.classList.add('is-playing');
    introStage.setAttribute('aria-hidden', 'false');

    Object.values(layers).forEach((el) => {
      if (el) {
        el.style.opacity = '0';
        el.style.transform = '';
      }
    });
    if (masterLayer) masterLayer.style.opacity = '0';
    if (masterDarkLayer) masterDarkLayer.style.opacity = '0';
    layers.emblem.style.transformOrigin = '36.7% 50%';
    layers.gourab.style.transformOrigin = '49.5% 82.8%';
    layers.karmakar.style.transformOrigin = '78.5% 82.4%';
  }

  function dockToNavbarImmediately() {
    clearScheduled();
    Object.values(layers).forEach((el) => {
      if (el) {
        el.style.opacity = '0';
        el.style.transform = 'none';
      }
    });
    if (masterLayer) masterLayer.style.opacity = '0';
    if (masterDarkLayer) masterDarkLayer.style.opacity = '1';
    brandLogo.classList.remove('is-docking');
    brandLogo.classList.add('is-settled', 'is-master-locked', 'is-on-dark');
    navbarLogoSlot.appendChild(brandLogo);

    introStage.classList.remove('is-playing', 'is-fading');
    introStage.classList.add('is-done');
    introStage.setAttribute('aria-hidden', 'true');

    body.classList.remove('intro-active');
    body.classList.add('navbar-visible', 'content-visible');
    window.dispatchEvent(new CustomEvent('portfolio:dock-start'));
    window.dispatchEvent(new CustomEvent('portfolio:logo-settled'));
  }

  function playLogoChoreography() {
    // 1. Exact Gradient Circle (0.00s -> 0.31s): sweeps in from left
    animateLayer(
      layers.circle,
      [
        { opacity: 0.25, transform: 'translateX(-58%)' },
        { opacity: 0.78, transform: 'translateX(-22%)', offset: 0.45 },
        { opacity: 1, transform: 'translateX(0%)' },
      ],
      { duration: 310, delay: 0, easing: EASE_OUT_EXPO }
    );

    // 2. Exact Master Frostfalcon Crest (0.14s -> 0.58s): spins CCW from +86deg (pale -> vivid)
    animateLayer(
      layers.emblem,
      [
        { opacity: 0.32, transform: 'translate(44%, -4%) rotate(86deg)' },
        { opacity: 0.62, transform: 'translate(26%, -4%) rotate(60deg)', offset: 0.36 },
        { opacity: 0.96, transform: 'translate(11%, -1%) rotate(25deg)', offset: 0.62 },
        { opacity: 1, transform: 'translate(3%, 0%) rotate(9deg)', offset: 0.84 },
        { opacity: 1, transform: 'translate(0%, 0%) rotate(0deg)' },
      ],
      { duration: 440, delay: 140, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
    );

    // 3. Exact Master White "G" (0.38s -> 0.72s): glides right across falcon
    animateLayer(
      layers.g,
      [
        { opacity: 0, transform: 'translateX(-43%)' },
        { opacity: 0.46, transform: 'translateX(-24%)', offset: 0.38 },
        { opacity: 0.92, transform: 'translateX(-3%)', offset: 0.78 },
        { opacity: 1, transform: 'translateX(0%)' },
      ],
      { duration: 340, delay: 380, easing: EASE_OUT_EXPO }
    );

    // 4a. Exact Master Navy "o" (0.64s -> 0.96s): glides left from right edge
    animateLayer(
      layers.o,
      [
        { opacity: 0, transform: 'translateX(35%)' },
        { opacity: 0.92, transform: 'translateX(9%)', offset: 0.56 },
        { opacity: 1, transform: 'translateX(0%)' },
      ],
      { duration: 320, delay: 640, easing: EASE_OUT_EXPO }
    );

    // 4b. Exact Master Navy "." (0.64s -> 1.04s): glides horizontally across G & o to final lock
    animateLayer(
      layers.dot,
      [
        { opacity: 0.52, transform: 'translate(-61%, 0%) scale(0.95)' },
        { opacity: 0.74, transform: 'translate(-37%, 0%) scale(1)', offset: 0.45 },
        { opacity: 0.96, transform: 'translate(-6%, 1%) scale(1.02)', offset: 0.84 },
        { opacity: 1, transform: 'translate(0%, 0%) scale(1)' },
      ],
      { duration: 400, delay: 640, easing: 'cubic-bezier(0.25, 1, 0.5, 1)' }
    );

    // 5a. Exact Master White "Gourab" (1.02s -> 1.54s): angles up along blue spear & levels to 0deg
    animateLayer(
      layers.gourab,
      [
        { opacity: 0, transform: 'translate(-26%, 3%) rotate(-40deg)' },
        { opacity: 0.95, transform: 'translate(-13%, 0%) rotate(-26deg)', offset: 0.34 },
        { opacity: 1, transform: 'translate(-3%, -1%) rotate(-14deg)', offset: 0.68 },
        { opacity: 1, transform: 'translate(0%, 0%) rotate(0deg)' },
      ],
      { duration: 520, delay: 1020, easing: EASE_OUT_EXPO }
    );

    // 5b. Exact Master Navy "Karmakar" (0.98s -> 1.44s): glides left from lower-right & levels to 0deg
    animateLayer(
      layers.karmakar,
      [
        { opacity: 0, transform: 'translate(26%, 3%) rotate(7deg)' },
        { opacity: 0.95, transform: 'translate(6%, 1%) rotate(4deg)', offset: 0.52 },
        { opacity: 1, transform: 'translate(0%, 0%) rotate(0deg)' },
      ],
      { duration: 460, delay: 980, easing: EASE_OUT_EXPO }
    );

    // Seamless lock onto the 100% untouched master logo PNG right as final wordmark lands
    schedule(() => {
      if (masterLayer) masterLayer.style.opacity = '1';
      brandLogo.classList.add('is-master-locked');
    }, 1560);
  }

  function performNavbarDock() {
    if (masterLayer) masterLayer.style.opacity = '1';
    brandLogo.classList.add('is-master-locked');
    Object.values(layers).forEach((el) => {
      if (el) {
        el.style.opacity = '0';
        el.style.transform = 'none';
      }
    });
    for (const anim of activeAnimations) {
      try {
        anim.cancel();
      } catch (_) {}
    }
    activeAnimations = [];

    const first = brandLogo.getBoundingClientRect();
    const last = navbarLogoSlot.getBoundingClientRect();
    const padX = parseFloat(getComputedStyle(navbarLogoSlot).paddingLeft) || 0;
    const padY = parseFloat(getComputedStyle(navbarLogoSlot).paddingTop) || 0;
    const targetLeft = last.left + padX;
    const targetTop = last.top + padY;
    const targetW = Math.max(1, last.width - padX * 2);
    const targetH = Math.max(1, last.height - padY * 2);

    brandLogo.classList.add('is-docking');
    brandLogo.style.left = `${first.left}px`;
    brandLogo.style.top = `${first.top}px`;
    brandLogo.style.width = `${first.width}px`;
    brandLogo.style.height = `${first.height}px`;
    body.appendChild(brandLogo);

    brandLogo.getBoundingClientRect();

    const dx = targetLeft - first.left;
    const dy = targetTop - first.top;
    const scaleX = targetW / first.width;
    const scaleY = targetH / first.height;

    introStage.classList.remove('is-playing');
    introStage.classList.add('is-fading');
    brandLogo.classList.add('is-on-dark');
    if (masterLayer) masterLayer.style.opacity = '0';
    if (masterDarkLayer) masterDarkLayer.style.opacity = '1';
    body.classList.add('navbar-visible');

    const dockAnim = brandLogo.animate(
      [
        { transform: 'translate3d(0px, 0px, 0) scale(1, 1)' },
        { transform: `translate3d(${dx}px, ${dy}px, 0) scale(${scaleX}, ${scaleY})` },
      ],
      {
        duration: 860,
        easing: EASE_DOCK,
        fill: 'forwards',
      }
    );
    activeAnimations.push(dockAnim);

    schedule(() => {
      window.dispatchEvent(new CustomEvent('portfolio:dock-start'));
      body.classList.add('content-visible');
    }, 100);

    dockAnim.addEventListener('finish', () => {
      try {
        dockAnim.cancel();
      } catch (_) {}
      brandLogo.classList.remove('is-docking');
      brandLogo.classList.add('is-settled', 'is-master-locked', 'is-on-dark');
      brandLogo.style.left = '';
      brandLogo.style.top = '';
      brandLogo.style.width = '';
      brandLogo.style.height = '';
      brandLogo.style.transform = '';

      navbarLogoSlot.appendChild(brandLogo);

      introStage.classList.add('is-done');
      introStage.setAttribute('aria-hidden', 'true');
      body.classList.remove('intro-active');
      window.dispatchEvent(new CustomEvent('portfolio:logo-settled'));
    });
  }

  function startIntroSequence() {
    if (prefersReducedMotion()) {
      dockToNavbarImmediately();
      return;
    }

    resetToIntroStage();
    requestAnimationFrame(() => {
      playLogoChoreography();
      // Hold exact settled Frostfalcon logo briefly on pure white before docking smoothly into navbar
      schedule(performNavbarDock, 2120);
    });
  }

  if (replayBtn) {
    replayBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'instant' });
      if (window.AppRouter) {
        window.AppRouter.navigate('/genesis');
      }
      startIntroSequence();
    });
  }

  window.IntroController = {
    start: startIntroSequence,
    skip: dockToNavbarImmediately,
  };
})();
