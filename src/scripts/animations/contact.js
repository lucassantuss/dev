import { MOTION } from "../core/tokens.js";

/** O bloco final cresce de uma moldura arredondada até ocupar a tela. */
export function contact() {
    const { gsap } = window;
    const scrollTrigger = { trigger: ".contact", start: "top bottom", end: "top 15%", scrub: MOTION.scrub };

    gsap.fromTo(".contact__panel",
        { clipPath: "inset(6% 6% 0% 6% round 48px)" },
        { clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "none", scrollTrigger });
    gsap.fromTo(".contact__glow", { yPercent: 18, scale: 0.85 }, { yPercent: 0, scale: 1, ease: "none", scrollTrigger });
}
