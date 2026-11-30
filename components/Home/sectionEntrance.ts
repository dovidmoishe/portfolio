export const sectionEntrance = {
  initial: { y: 6 },
  whileInView: { y: 0 },
  viewport: { once: true },
  transition: { duration: 0.24, ease: "easeOut" },
} as const;
