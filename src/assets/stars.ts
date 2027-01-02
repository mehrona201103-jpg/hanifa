// Stable positions keep the sky still while users switch languages.
export const stars = Array.from({ length: 85 }, (_, i) => ({
  left: Math.sin(i * 7.74) * 47 + 49 + '%',
  top: ((i * 293) % 881) / 10 + '%',
  animationDelay: -(i % 14) * 0.59 + 's',
  animationDuration: 4 + (i % 6) + 's',
  width: i % 7 === 0 ? 2 : 1,
  height: i % 7 === 0 ? 2 : 1,
}))
