// Generates a royalty-free ambient/electronic music bed as a WAV file.
// Pure synthesis (no deps, no external accounts) -> public/music.wav
// Vibe: uplifting cinematic-tech, ~100 BPM, Am-F-C-G progression.

const fs = require("fs");
const path = require("path");

const SR = 44100;
const DUR = 19; // seconds (a touch longer than the 18s video)
const N = Math.floor(SR * DUR);

// Chord note frequencies (Hz) for the pad layer.
const CHORDS = {
  Am: [220.0, 261.63, 329.63], // A3 C4 E4
  F: [174.61, 220.0, 261.63], //  F3 A3 C4
  C: [261.63, 329.63, 392.0], //  C4 E4 G4
  G: [196.0, 246.94, 293.66], //  G3 B3 D4
};
const ROOTS = { Am: 110.0, F: 87.31, C: 130.81, G: 98.0 }; // bass octave

const SEQ = ["Am", "F", "C", "G", "Am", "F", "C", "G"];
const CHORD_DUR = 18 / SEQ.length; // 2.25s each
const BEAT = 0.6; // 100 BPM
const ARP_DUR = BEAT / 2; // eighth notes

function chordAt(t) {
  const idx = Math.min(SEQ.length - 1, Math.floor(t / CHORD_DUR));
  return SEQ[idx];
}

const TWO_PI = Math.PI * 2;
const samples = new Float32Array(N);

for (let i = 0; i < N; i++) {
  const t = i / SR;
  const name = chordAt(t);
  const chord = CHORDS[name];

  // --- Pad: summed sines with gentle per-chord fade at edges ---
  const localChord = (t % CHORD_DUR) / CHORD_DUR;
  const edge = Math.min(localChord, 1 - localChord); // 0 at edges
  const padEnv = Math.min(1, edge * 6); // quick smooth fade
  let pad = 0;
  for (const f of chord) {
    pad += Math.sin(TWO_PI * f * t);
    pad += 0.4 * Math.sin(TWO_PI * f * 2 * t); // soft upper harmonic
  }
  pad = (pad / (chord.length * 1.4)) * padEnv;

  // --- Arpeggio: brighter triangle-ish, one octave up ---
  const arpStep = Math.floor(t / ARP_DUR);
  const arpNote = chord[arpStep % chord.length] * 2;
  const arpLocal = t - arpStep * ARP_DUR;
  const arpEnv = Math.exp(-arpLocal * 9); // plucky decay
  const tri =
    Math.asin(Math.sin(TWO_PI * arpNote * t)) * (2 / Math.PI); // triangle
  const arp = tri * arpEnv;

  // --- Bass: root, one octave below ---
  const bass = Math.sin(TWO_PI * ROOTS[name] * t);

  // --- Kick: pitch-dropping sine each beat ---
  const beatIdx = Math.floor(t / BEAT);
  const kLocal = t - beatIdx * BEAT;
  const kFreq = 45 + 90 * Math.exp(-kLocal * 28);
  const kEnv = Math.exp(-kLocal * 9);
  const kick = Math.sin(TWO_PI * kFreq * kLocal) * kEnv;

  // --- Mix ---
  let s = pad * 0.2 + arp * 0.13 + bass * 0.17 + kick * 0.32;

  // Master fade in (1s) / fade out (last 2.5s)
  let master = 1;
  if (t < 1) master = t / 1;
  if (t > DUR - 2.5) master = Math.max(0, (DUR - t) / 2.5);
  s *= master;

  // Soft clip for safety
  samples[i] = Math.tanh(s * 1.2);
}

// --- Encode as 16-bit PCM stereo WAV ---
const bytesPerSample = 2;
const channels = 2;
const dataSize = N * channels * bytesPerSample;
const buffer = Buffer.alloc(44 + dataSize);

buffer.write("RIFF", 0);
buffer.writeUInt32LE(36 + dataSize, 4);
buffer.write("WAVE", 8);
buffer.write("fmt ", 12);
buffer.writeUInt32LE(16, 16);
buffer.writeUInt16LE(1, 20); // PCM
buffer.writeUInt16LE(channels, 22);
buffer.writeUInt32LE(SR, 24);
buffer.writeUInt32LE(SR * channels * bytesPerSample, 28);
buffer.writeUInt16LE(channels * bytesPerSample, 32);
buffer.writeUInt16LE(16, 34);
buffer.write("data", 36);
buffer.writeUInt32LE(dataSize, 40);

let offset = 44;
for (let i = 0; i < N; i++) {
  let v = Math.max(-1, Math.min(1, samples[i]));
  const int = Math.round(v * 32767);
  buffer.writeInt16LE(int, offset); // left
  buffer.writeInt16LE(int, offset + 2); // right
  offset += 4;
}

const outDir = path.join(__dirname, "..", "public");
fs.mkdirSync(outDir, { recursive: true });
const outPath = path.join(outDir, "music.wav");
fs.writeFileSync(outPath, buffer);
console.log("Wrote", outPath, (buffer.length / 1024 / 1024).toFixed(2), "MB");
