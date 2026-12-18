// Escapable's sounds, all made in the browser (no audio files). Shared by
// game.html and testing.html. Load it with a classic <script> tag before the
// page's own script; it only declares functions and settings.
//
// Call ensureAudio() inside a tap or drag before the first sound: iOS only
// starts audio from a user gesture.

// All sounds go through masterGain, which the mute button sets to 0.
let audioCtx = null;
let masterGain = null;
function createAudio() {
  audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  masterGain = audioCtx.createGain();
  masterGain.gain.value = isMuted() ? 0 : 1;
  masterGain.connect(audioCtx.destination);
}

// Call within a tap or drag: iOS only starts audio from a user gesture.
// iOS also stops the audio when you switch away from Safari, and marks it
// "interrupted" rather than "suspended", so resume it whenever it isn't
// running. If it can't be resumed, start over with a new one.
function ensureAudio() {
  try {
    if (!audioCtx || audioCtx.state === "closed") createAudio();
    if (audioCtx.state !== "running") {
      const ctx = audioCtx;
      Promise.resolve(ctx.resume()).catch(() => {
        if (audioCtx !== ctx) return;
        ctx.close().catch(() => {});
        createAudio();
      });
    }
  } catch (e) {
    /* audio unavailable */
  }
}

// Unlock the audio on any tap. iOS only lets a page start sound during
// certain events: touchend and click count, but touchstart and pointerdown
// don't, and the game's first sound comes at the end of a drag, which iOS
// may not count either. So on every touchend, click and keydown, if the audio
// isn't running, start it and play a moment of silence (the reliable way to
// unlock it on iOS). This also wakes it after switching back to Safari.
function unlockAudio() {
  if (audioCtx && audioCtx.state === "running") return;
  ensureAudio();
  try {
    const silence = audioCtx.createBufferSource();
    silence.buffer = audioCtx.createBuffer(1, 1, audioCtx.sampleRate);
    silence.connect(audioCtx.destination);
    silence.start(0);
  } catch (e) {
    /* audio unavailable */
  }
}
["touchend", "click", "keydown"].forEach((type) =>
  document.addEventListener(type, unlockAudio, { capture: true, passive: true }),
);

// ---------- Mute ----------
// Remembered on this device. localStorage can be blocked (private mode,
// some file:// pages), so it falls back to unmuted.
const MUTE_KEY = "escapable-muted";
let muted = false;
try {
  muted = localStorage.getItem(MUTE_KEY) === "1";
} catch (e) {}
function isMuted() {
  return muted;
}
function setMuted(value) {
  muted = Boolean(value);
  try {
    localStorage.setItem(MUTE_KEY, muted ? "1" : "0");
  } catch (e) {}
  if (masterGain) masterGain.gain.value = muted ? 0 : 1;
}

// Stops ticking early (switching games, cancelling an escape). Fine to call
// with null.
function stopTicking(handle) {
  if (handle && audioCtx) handle.stop();
}

// While two items combine: the tick-tock of a clock, rising a little in pitch
// and speeding up gently across the wait, so it hurries just as the result
// lands. Returns a handle for stopTicking.
//
// Each tick is a click of noise through a narrow filter (the sharp, mechanical
// part) plus a very short low knock (the wooden body of the clock).
let noiseBuffer = null;
function clickNoise() {
  if (!noiseBuffer || noiseBuffer.sampleRate !== audioCtx.sampleRate) {
    const length = Math.round(audioCtx.sampleRate * 0.05);
    noiseBuffer = audioCtx.createBuffer(1, length, audioCtx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < length; i++) data[i] = Math.random() * 2 - 1;
  }
  return noiseBuffer;
}

// One clock click at time `at`: a burst of noise through a narrow filter
// (pitch, the sharp part) plus a very short knock (knock Hz, the body).
// Returns its sources and gains, so a caller can cut them off.
function clockClick(at, pitch, knock, level) {
  const noise = audioCtx.createBufferSource();
  noise.buffer = clickNoise();
  const filter = audioCtx.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.setValueAtTime(pitch, at);
  filter.Q.value = 7;
  const clickGain = audioCtx.createGain();
  clickGain.gain.setValueAtTime(0.0001, at);
  clickGain.gain.linearRampToValueAtTime(level, at + 0.001);
  clickGain.gain.exponentialRampToValueAtTime(0.0001, at + 0.02);
  noise.connect(filter).connect(clickGain).connect(masterGain);
  noise.start(at);
  noise.stop(at + 0.03);

  const body = audioCtx.createOscillator();
  body.type = "sine";
  body.frequency.setValueAtTime(knock, at);
  const bodyGain = audioCtx.createGain();
  bodyGain.gain.setValueAtTime(0.0001, at);
  bodyGain.gain.linearRampToValueAtTime(0.12 * (level / 0.7), at + 0.001);
  bodyGain.gain.exponentialRampToValueAtTime(0.0001, at + 0.025);
  body.connect(bodyGain).connect(masterGain);
  body.start(at);
  body.stop(at + 0.03);

  return [
    { source: noise, gain: clickGain },
    { source: body, gain: bodyGain },
  ];
}

const TICK_FIRST_GAP = 0.2; // seconds between the first two ticks
const TICK_SPEEDUP = 0.95; // each gap is this much of the one before
const TICK_SHORTEST_GAP = 0.09; // it never gets faster than this

// The ticking is switched off for now: the wait is silent and only the end
// clicks play. Set to true to bring it back.
const TICKING_ON = false;

function startTicking(durationMs) {
  if (!TICKING_ON || !audioCtx || durationMs < 120) return null;
  const voices = [];
  try {
    const start = audioCtx.currentTime;
    const dur = durationMs / 1000;
    let t = 0;
    let gap = TICK_FIRST_GAP;
    let n = 0;
    while (t < dur - 0.03) {
      const at = start + t;
      // Tick, tock: every other one is lower, like a clock. Over the wait the
      // pitch rises by about half an octave.
      const rise = Math.pow(2, (t / dur) * 0.5);
      const tock = n % 2 === 1;
      const pitch = (tock ? 2300 : 3000) * rise;

      voices.push(...clockClick(at, pitch, tock ? 620 * rise : 760 * rise, tock ? 0.55 : 0.7));

      t += gap;
      gap = Math.max(TICK_SHORTEST_GAP, gap * TICK_SPEEDUP);
      n++;
    }
  } catch (e) {
    /* ignore */
  }
  return {
    stop() {
      const now = audioCtx.currentTime;
      voices.forEach(({ source, gain }) => {
        try {
          gain.gain.cancelScheduledValues(now);
          gain.gain.setValueAtTime(0.0001, now);
          source.stop(now + 0.01);
        } catch (e) {}
      });
    },
  };
}

// While dragging: a crisp tick when the dragged item touches another (letting
// go now would combine them), and a softer, lower click when it moves off.
function playTouch() {
  if (!audioCtx) return;
  try {
    clockClick(audioCtx.currentTime, 3600, 900, 0.6);
  } catch (e) {}
}
function playUntouch() {
  if (!audioCtx) return;
  try {
    clockClick(audioCtx.currentTime, 1500, 380, 0.35);
  } catch (e) {}
}

// A combine's result: two quick clicks, like the ticking stopping with a
// "click-click". Rising for a new item; falling, lower and quieter for
// Useless Junk. (Named playDing because it used to be a "da-ding".)
function playDing(sad) {
  if (!audioCtx) return;
  try {
    const now = audioCtx.currentTime;
    const clicks = sad
      ? [
          { at: 0, pitch: 2600, knock: 640, level: 0.6 },
          { at: 0.16, pitch: 1700, knock: 420, level: 0.5 },
        ]
      : [
          { at: 0, pitch: 3400, knock: 820, level: 0.75 },
          { at: 0.11, pitch: 4300, knock: 1000, level: 0.85 },
        ];
    clicks.forEach(({ at, pitch, knock, level }) => clockClick(now + at, pitch, knock, level));
  } catch (e) {
    /* ignore */
  }
}
