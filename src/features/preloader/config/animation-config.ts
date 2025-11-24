export const ANIMATION_CONFIG = {
  durations: {
    progressBar: 4,
    progressBarFade: 1,
    imageReveal: 1,
    imageScale: 1.5,
    textReveal: 2,
    charAnimation: 1,
    preloaderExit: 1.75,
    heroReveal: 1,
  },

  timing: {
    initialDelay: 0.25,
    imageStagger: 0.75,
    textStagger: 0.1,
    charStagger: 0.025,
  },

  ease: {
    hop: 'hop' as const,
    powerIn: 'power3.in' as const,
    powerInOut: 'power3.inOut' as const,
    powerOut: 'power4.out' as const,
  },

  customEase: {
    hop: '0.9, 0, 0.1, 1',
  },

  images: ['/img111.jpg', '/img222.jpg', '/img333.jpg', '/img444.jpg'],
} as const;

export const INITIAL_TRANSFORMS = {
  charAlternate: {
    even: -100,
    odd: 100,
  },
  lineHidden: {
    yPercent: 100,
  },
  imageClip: {
    hidden: 'polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)',
    visible: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
  },
  preloaderClip: {
    visible: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
    hidden: 'polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)',
  },
} as const;
