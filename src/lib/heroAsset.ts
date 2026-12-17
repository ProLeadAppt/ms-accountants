/** Single source of truth for the hero still (used by the hero poster + preloader).
 *  The file is a 2400px JPEG of the original 3136px study. Same crop, smaller download. */
export const HERO_STILL = "/generated/hero-study-hires.jpg";

/** Ambient hero loop (drifting dust/light) generated from HERO_STILL via Kling i2v.
 *  Same 1464x628 frame, re-encoded so the loop is not a multi-megabyte download.
 *  Reduced-motion users never load this; they get HERO_STILL instead. */
export const HERO_VIDEO = "/generated/hero-study-hires.mp4";
