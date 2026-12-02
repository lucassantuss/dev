import { MOTION } from "../core/tokens.js";

/** Momento-chave: o projeto se abre por máscara; no desktop a cena fica fixa. */
export function projects({ desktop, tall }) {
    const { gsap } = window;
    const pin = desktop && tall;

    const timeline = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: pin
            ? { trigger: ".project__showcase", start: "center center", end: "+=90%", pin: true, scrub: MOTION.scrub, anticipatePin: 1 }
            : { trigger: ".project__showcase", start: "top 90%", end: "center 45%", scrub: MOTION.scrub },
    });

    timeline
        .fromTo(".project__window",
            { clipPath: "inset(14% 18% 14% 18% round 28px)", scale: 0.92 },
            { clipPath: "inset(0% 0% 0% 0% round 18px)", scale: 1, duration: 1 }, 0)
        .fromTo(".project__media img", { scale: 1.22 }, { scale: 1, duration: 1 }, 0)
        .fromTo(".project__phone",
            { y: () => window.innerHeight * 0.22, autoAlpha: 0 },
            { y: 0, autoAlpha: 1, duration: 0.65 }, 0.35);

    // pequena pausa com a composição completa antes de soltar o pin
    if (pin) timeline.to({}, { duration: 0.25 });
}
