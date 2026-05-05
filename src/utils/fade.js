export const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 32 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: {
    duration: 0.72,
    delay,
    ease: [0.23, 1, 0.32, 1],
  },
});
