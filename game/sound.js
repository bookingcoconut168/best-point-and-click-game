// sound.js — tiny synthesized sounds, made with WebAudio and nothing else.
// No audio files, no network: every click, clunk, chime and caw is an oscillator.

let ctx = null;

function audio() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') void ctx.resume();
  return ctx;
}

function tone(freq, at, dur, type = 'sine', vol = 0.12) {
  const ac = audio();
  if (!ac) return;
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0, ac.currentTime + at);
  gain.gain.linearRampToValueAtTime(vol, ac.currentTime + at + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + at + dur);
  osc.connect(gain).connect(ac.destination);
  osc.start(ac.currentTime + at);
  osc.stop(ac.currentTime + at + dur + 0.05);
}

/** Play one of the game's named sounds: click, unlock, sparkle, chime, caw. */
export function playSound(name) {
  try {
    switch (name) {
      case 'click':
        tone(520, 0, 0.07, 'triangle', 0.08);
        break;
      case 'unlock':
        tone(180, 0, 0.12, 'square', 0.07);
        tone(260, 0.1, 0.14, 'square', 0.07);
        tone(390, 0.2, 0.2, 'triangle', 0.1);
        break;
      case 'sparkle':
        [880, 1174, 1568].forEach((f, i) => tone(f, i * 0.07, 0.16, 'sine', 0.09));
        break;
      case 'chime':
        // The village clock, waking: a little rising arpeggio, then a deep bell.
        [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.14, 0.5, 'sine', 0.1));
        tone(262, 0.6, 1.4, 'sine', 0.14);
        tone(392, 0.6, 1.2, 'sine', 0.08);
        break;
      case 'caw':
        tone(1400, 0, 0.09, 'sawtooth', 0.04);
        tone(1100, 0.1, 0.12, 'sawtooth', 0.04);
        break;
      default:
        tone(440, 0, 0.08, 'triangle', 0.07);
    }
  } catch {
    // Silence is fine: the game never depends on sound.
  }
}
