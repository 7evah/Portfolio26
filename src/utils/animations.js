export const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-100px" },
};

export const scaleIn = (delay = 0) => ({
  initial: { opacity: 0, scale: 0.95 },
  whileInView: { opacity: 1, scale: 1 },
  viewport: { once: true },
  transition: { duration: 0.5, delay },
});

export const slideIn = (direction, delay = 0) => ({
  initial: { opacity: 0, x: direction === 'left' ? -50 : 50 },
  whileInView: { opacity: 1, x: 0 },
  viewport: { once: true },
  transition: { delay, duration: 0.6 },
});
