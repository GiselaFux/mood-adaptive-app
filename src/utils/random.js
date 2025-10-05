export function randomLetter(level, LETTERS) {
  const pool = LETTERS.slice(0, Math.min(6 + level * 2, LETTERS.length));
  return pool[Math.floor(Math.random() * pool.length)];
}

export function makeOptions(target, LETTERS) {
  const opts = new Set([target]);
  while (opts.size < 4) {
    const candidate = LETTERS[Math.floor(Math.random() * LETTERS.length)];
    opts.add(candidate);
  }
  return shuffle(Array.from(opts));
}

export function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
