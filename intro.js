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
    const anim = el.animate(keyframes, { fill: 'both', ...options });
    activeAnimations.push(anim);
    return anim;
  }

  function resetToIntroStage() {
    clearScheduled();

    brandLogo.classList.remove('is-docking', 'is-settled');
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
      el.style.opacity = '0';
    });
    layers.emblem.style.transformOrigin = '185px 240px';
    layers.gourab.style.transformOrigin = '260px 376px';
    layers.karmakar.style.transformOrigin = '392px 376px';
  }

  function dockToNavbarImmediately() {
    clearScheduled();
    Object.values(layers).forEach((el) => {
      el.style.opacity = '1';
      el.style.transform = 'none';
    });
    brandLogo.classList.remove('is-docking');
    brandLogo.classList.add('is-settled');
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
    // 1. Gradient circle sweeps in from left
    animateLayer(
      layers.circle,
      [
        { opacity: 0, transform: 'translateX(-240px)' },
        { opacity: 1, transform: 'translateX(0px)' },
      ],
      { duration: 380, delay: 0, easing: EASE_OUT_EXPO }
    );

    // 2. Frostfalcon geometric crest flies in from right & locks upright
    animateLayer(
      layers.emblem,
      [
        { opacity: 0, transform: 'translateX(220px) rotate(-14deg)' },
        { opacity: 0.92, transform: 'translateX(24px) rotate(-2deg)', offset: 0.7 },
        { opacity: 1, transform: 'translateX(0px) rotate(0deg)' },
      ],
      { duration: 400, delay: 150, easing: EASE_OUT_EXPO }
    );

    // 3. White "G" glides in from left
    animateLayer(
      layers.g,
      [
        { opacity: 0, transform: 'translateX(-215px)' },
        { opacity: 0.55, transform: 'translateX(-72px)', offset: 0.45 },
        { opacity: 1, transform: 'translateX(0px)' },
      ],
      { duration: 400, delay: 380, easing: EASE_OUT_EXPO }
    );

    // 4a. Navy "o" glides in from right
    animateLayer(
      layers.o,
      [
        { opacity: 0, transform: 'translateX(175px)' },
        { opacity: 1, transform: 'translateX(0px)' },
      ],
      { duration: 380, delay: 680, easing: EASE_OUT_EXPO }
    );

    // 4b. Period "." arcs out from inside G across o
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

    // 5a. "Gourab" levels along the falcon sash
    animateLayer(
      layers.gourab,
      [
        { opacity: 0, transform: 'translate(-108px, 28px) rotate(-25deg)' },
        { opacity: 0.95, transform: 'translate(-32px, -6px) rotate(-14deg)', offset: 0.52 },
        { opacity: 1, transform: 'translate(0px, 0px) rotate(0deg)' },
      ],
      { duration: 440, delay: 1020, easing: EASE_OUT_EXPO }
    );

    // 5b. "Karmakar" glides in from right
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
    Object.values(layers).forEach((el) => {
      el.style.opacity = '1';
      el.style.transform = 'none';
    });
    for (const anim of activeAnimations) {
      try {
        anim.cancel();
      } catch (_) {}
    }
    activeAnimations = [];

    const first = brandLogo.getBoundingClientRect();
    const last = navbarLogoSlot.getBoundingClientRect();

    brandLogo.classList.add('is-docking');
    brandLogo.style.left = `${first.left}px`;
    brandLogo.style.top = `${first.top}px`;
    brandLogo.style.width = `${first.width}px`;
    brandLogo.style.height = `${first.height}px`;
    body.appendChild(brandLogo);

    brandLogo.getBoundingClientRect();

    const dx = last.left - first.left;
    const dy = last.top - first.top;
    const scaleX = last.width / first.width;
    const scaleY = last.height / first.height;

    introStage.classList.remove('is-playing');
    introStage.classList.add('is-fading');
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
      brandLogo.classList.add('is-settled');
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
      schedule(performNavbarDock, 1850);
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
