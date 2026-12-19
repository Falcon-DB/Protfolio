/**
 * Soft Dimmed Heroic Workshop Theme Engine
 *
 * Uses Web Audio API to synthesize a calm, dimmed (~14% master gain),
 * low-pass-filtered cinematic synth pad & ostinato suitable for focused reading.
 * If a local `theme.mp3` file is placed alongside index.html, it smoothly
 * plays that looped at the same dimmed background level instead.
 */
(() => {
  const TARGET_GAIN = 0.14;
  let ctx = null;
  let masterGain = null;
  let loopTimer = null;
  let htmlAudio = null;
  let isPlaying = false;
  let userMuted = false;
  let autoArmed = true;

  // Cinematic D-minor heroic harmonic progression (D2 -> Bb1 -> F2 -> C2)
  const CHORDS = [
    { bass: 73.42, pad: [146.83, 220.0, 261.63, 349.23], arp: [293.66, 440.0, 523.25, 440.0] },
    { bass: 58.27, pad: [116.54, 174.61, 220.0, 293.66], arp: [293.66, 349.23, 440.0, 349.23] },
    { bass: 87.31, pad: [174.61, 220.0, 261.63, 349.23], arp: [261.63, 349.23, 440.0, 523.25] },
    { bass: 65.41, pad: [130.81, 196.0, 246.94, 329.63], arp: [261.63, 329.63, 392.0, 329.63] },
  ];

  function createWarmVoice(freq, type, startTime, duration, peakGain, cutoff = 560) {
    if (!ctx || !masterGain) return;
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const env = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(cutoff, startTime);
    filter.Q.setValueAtTime(0.8, startTime);

    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.exponentialRampToValueAtTime(peakGain, startTime + Math.min(0.65, duration * 0.3));
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(filter);
    filter.connect(env);
    env.connect(masterGain);

    osc.start(startTime);
    osc.stop(startTime + duration + 0.05);
  }

  let step = 0;
  function scheduleBar() {
    if (!isPlaying || !ctx) return;
    const now = ctx.currentTime + 0.05;
    const barDur = 3.2;
    const chord = CHORDS[step % CHORDS.length];
    step += 1;

    // Deep reactor sub-bass pulse
    createWarmVoice(chord.bass, 'sawtooth', now, barDur * 0.96, 0.22, 210);
    createWarmVoice(chord.bass * 2, 'triangle', now, barDur * 0.96, 0.12, 320);

    // Warm dimmed ambient pad
    chord.pad.forEach((f) => {
      createWarmVoice(f, 'triangle', now, barDur, 0.065, 580);
    });

    // Subtle focused rhythmic pulse
    chord.arp.forEach((f, idx) => {
      const t = now + idx * (barDur / 4);
      createWarmVoice(f, 'sine', t, 0.72, 0.075, 900);
    });
  }

  function startSynth() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return false;

    if (!ctx) {
      ctx = new AudioCtx();
      masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
      masterGain.connect(ctx.destination);
    }

    if (ctx.state === 'suspended') {
      ctx.resume();
    }

    isPlaying = true;
    masterGain.gain.cancelScheduledValues(ctx.currentTime);
    masterGain.gain.setValueAtTime(Math.max(0.0001, masterGain.gain.value), ctx.currentTime);
    masterGain.gain.exponentialRampToValueAtTime(TARGET_GAIN, ctx.currentTime + 1.4);

    scheduleBar();
    clearInterval(loopTimer);
    loopTimer = setInterval(scheduleBar, 3200);
    return true;
  }

  async function start() {
    if (isPlaying) return true;
    userMuted = false;

    // Optional: if user places a custom `theme.mp3` in the folder, play it softly
    if (!htmlAudio && window.location.protocol !== 'file:') {
      try {
        const res = await fetch('./theme.mp3', { method: 'HEAD' });
        if (res.ok) {
          htmlAudio = new Audio('./theme.mp3');
          htmlAudio.loop = true;
          htmlAudio.volume = TARGET_GAIN;
        }
      } catch (_) {}
    }

    if (htmlAudio) {
      try {
        await htmlAudio.play();
        isPlaying = true;
        emitState();
        return true;
      } catch (_) {}
    }

    const ok = startSynth();
    emitState();
    return ok;
  }

  function stop(manual = true) {
    if (manual) userMuted = true;
    isPlaying = false;
    clearInterval(loopTimer);
    loopTimer = null;

    if (htmlAudio) {
      htmlAudio.pause();
    }

    if (ctx && masterGain) {
      const t = ctx.currentTime;
      masterGain.gain.cancelScheduledValues(t);
      masterGain.gain.setValueAtTime(Math.max(0.0001, masterGain.gain.value), t);
      masterGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.45);
    }
    emitState();
  }

  function toggle() {
    if (isPlaying) {
      stop(true);
    } else {
      start();
    }
  }

  function emitState() {
    window.dispatchEvent(new CustomEvent('portfolio:audio-state', { detail: { playing: isPlaying } }));
  }

  // Start softly on the user's first pointer/key gesture unless muted
  function handleFirstGesture() {
    if (!autoArmed || userMuted || isPlaying) return;
    autoArmed = false;
    start();
  }

  window.addEventListener('pointerdown', handleFirstGesture, { once: true });
  window.addEventListener('keydown', handleFirstGesture, { once: true });

  window.ThemeAudio = {
    start,
    stop,
    toggle,
    isPlaying: () => isPlaying,
  };
})();
