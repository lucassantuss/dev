import { MOTION } from "../core/tokens.js";

/** Parallax discreto da foto dentro da moldura. */
export function about() {
    const { gsap } = window;

    gsap.fromTo(".about__photo img", { yPercent: -4, scale: 1.1 }, {
        yPercent: 4, scale: 1.1, ease: "none",
        scrollTrigger: { trigger: ".about__photo", start: "top bottom", end: "bottom top", scrub: MOTION.scrub },
    });
}
