export const ANIMATION_PRESETS = {
  fadeInUp: {
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.25 },
  },
  fadeInSmall: {
    initial: { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.25 },
  },
  fadeInRow: {
    initial: { opacity: 0, y: 8 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.2 },
  },
  exitFadeOut: {
    exit: { opacity: 0, y: -8 },
  },
  hoverLift: {
    y: -4,
    scale: 1.01,
    boxShadow: "0 16px 35px rgba(0, 0, 0, 0.5)",
  },
  hoverLiftSmall: {
    scale: 1.01,
    y: -1,
  },
  hoverDarken: {
    backgroundColor: "rgba(30, 41, 59, 0.8)",
  },
};

export const ANIMATION_DELAYS = {
  card1: 0.05,
  card2: 0.1,
  card3: 0.15,
  card4: 0.2,
  rowIncrement: 0.03,
};
