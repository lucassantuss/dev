import { MOTION } from "../core/tokens.js";

/** Parallax atrás do vidro (é o que dá vida ao desfoque) e scale suave da folha. */
export function glass({ desktop }) {
    const { gsap } = window;
    const across = { trigger: ".glass", start: "top bottom", end: "bottom top", scrub: MOTION.scrub };
    const move = (selector, from, to) =>
        gsap.fromTo(selector, from, { ...to, ease: "none", scrollTrigger: across });

    // o texto percorre apenas o que excede a largura da tela
    const word = document.querySelector(".glass__word");
    if (!desktop) gsap.fromTo(word, { x: () => window.innerWidth * 0.08 }, {
        x: () => Math.min(0, window.innerWidth - word.offsetWidth) - window.innerWidth * 0.04,
        ease: "none",
        scrollTrigger: { ...across, invalidateOnRefresh: true },
    });

    move(".glass__orb--violet", { yPercent: -12 }, { yPercent: 24 });
    move(".glass__orb--blue", { yPercent: 20 }, { yPercent: -22 });
    move(".glass__orb--pink", { xPercent: desktop ? -50 : -25, yPercent: 30 }, { xPercent: desktop ? 45 : 25, yPercent: -40 });

    // anima só transform: opacity no elemento quebraria o backdrop-filter
    gsap.fromTo(".glass__sheet", { scale: 0.92, y: 60 }, {
        scale: 1, y: 0, ease: "none",
        scrollTrigger: { trigger: ".glass__sheet", start: "top bottom", end: "top 35%", scrub: MOTION.scrub },
    });
}
