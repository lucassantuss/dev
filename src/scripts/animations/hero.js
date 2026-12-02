import { MOTION } from "../core/tokens.js";

/** Scale suave da janela + parallax do celular e da luz de fundo. */
export function hero({ desktop }) {
    const { gsap } = window;
    const scrub = { trigger: ".stage", start: "top bottom", end: "center 45%", scrub: MOTION.scrub };

    gsap.fromTo(".stage__scene", { scale: desktop ? 0.86 : 0.92 }, { scale: 1, ease: "none", scrollTrigger: scrub });
    gsap.fromTo(".stage__phone", { yPercent: desktop ? 22 : 14 }, {
        yPercent: -6, ease: "none",
        scrollTrigger: { ...scrub, end: "bottom 30%" },
    });
    gsap.fromTo(".stage__halo", { yPercent: -8 }, {
        yPercent: 14, ease: "none",
        scrollTrigger: { ...scrub, end: "bottom top" },
    });
}
