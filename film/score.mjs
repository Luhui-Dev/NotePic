// Original 120 BPM instrumental. 48 kHz stereo, generated offline before muxing.
export function score(duration, shots, variation) {
  const sr = 48000,
    size = sr * duration,
    tau = 2 * Math.PI;
  const L = new Float32Array(size),
    R = new Float32Array(size);
  let seed = 213;
  function noise() {
    seed = (seed * 16807) % 2147483647;
    return seed / 1073741824 - 1;
  }
  function event(time, len, pan, play) {
    const start = Math.round(time * sr);
    for (let j = 0; j < len * sr && start + j < size; j++) {
      const sample = play(j / sr);
      L[start + j] += sample * (1 - pan);
      R[start + j] += sample * (1 + pan);
    }
  }
  function tone(t, note, gain, len, pan = 0) {
    const hz = 440 * 2 ** ((note - 69) / 12);
    event(t, len, pan, (u) => {
      const a = tau * hz * u;
      const env = Math.min(1, u * 120) * Math.exp((-4 * u) / len) * Math.min(1, (len - u) * 10);
      return (
        env *
        gain *
        (Math.sin(a + 0.35 * Math.sin(2 * a) * Math.exp(-7 * u)) +
          0.15 * Math.sin(2 * a) +
          0.08 * Math.sin(3.01 * a))
      );
    });
  }
  const chords = [
    [50, 57, 61, 64, 66],
    [45, 57, 59, 61, 64],
    [47, 54, 57, 62, 66],
    [43, 55, 59, 62, 69],
  ];
  const pattern = [
    [3, 4, 2, 1, 2],
    [2, 1, 3, 4, 2],
    [4, 2, 1, 3, 1],
  ][variation];
  for (let k = 0; k < duration / 2; k++) {
    const time = k * 2,
      last = k === duration / 2 - 1;
    const c = chords[last ? 0 : (k + variation) % 4];
    tone(time, c[0] - 12, 0.19, 1.75);
    c.slice(1).forEach((note, i) => tone(time + 0.012 * i, note, 0.053, 2.7, (i - 1.5) * 0.2));
    if (last) {
      tone(time, c[4] + 12, 0.11, 2);
      continue;
    }
    for (const [j, offset] of [0, 0.375, 0.75, 1.25, 1.625].entries()) {
      if (j === 4 && k % 2) continue;
      tone(time + offset, c[pattern[j]] + 12, 0.089, 0.74, 0.27 * Math.sin(j * 2));
      tone(time + offset + 0.25, c[pattern[j]] + 12, 0.022, 0.74, -0.22);
    }
    for (const step of [0, 1, 1.75]) {
      event(
        time + step,
        0.29,
        0,
        (u) => 0.22 * Math.sin(tau * (51 * u + 2.2 * (1 - Math.exp(-44 * u)))) * Math.exp(-16 * u),
      );
    }
    for (const step of [0.5, 1.5])
      event(time + step, 0.15, 0.1, (u) => noise() * 0.085 * Math.exp(-26 * u));
    for (let j = 0; j < 8; j++)
      event(
        time + j * 0.25,
        0.05,
        j % 2 ? 0.4 : -0.3,
        (u) => noise() * (j % 2 ? 0.045 : 0.019) * Math.exp(-88 * u),
      );
  }
  let cut = 0;
  for (const seconds of shots) {
    if (cut > 0)
      event(cut - 0.16, 0.34, -0.1, (u) => 0.027 * noise() * Math.sin((Math.PI * u) / 0.34) ** 3);
    cut += seconds;
  }
  const pcm = Buffer.alloc(size * 4);
  for (let i = 0; i < size; i++) {
    const gain = 30000 * Math.min(1, (size - i) / sr / 0.55);
    pcm.writeInt16LE(gain * Math.tanh(1.65 * L[i]), i * 4);
    pcm.writeInt16LE(gain * Math.tanh(1.65 * R[i]), i * 4 + 2);
  }
  return pcm;
}
