import { MOTION } from "../core/tokens.js";

/** Momento-chave: a seção fica fixa e as quatro etapas se alternam com máscara. */
export function processSteps({ canPin }) {
    const { gsap } = window;
    const section = document.querySelector(".process");
    // telas muito baixas (celular deitado) mantêm a lista normal
    if (!canPin) return;

    section.classList.add("is-pinned");
    const steps = gsap.utils.toArray(".step");
    const bars = gsap.utils.toArray(".process__progress i");

    const hidden = { clipPath: "inset(100% 0% 0% 0%)", y: 50 };
    const shown = { clipPath: "inset(0% 0% 0% 0%)", y: 0 };
    const gone = { clipPath: "inset(0% 0% 100% 0%)", y: -50 };

    gsap.set(steps.slice(1), hidden);
    gsap.set(steps[0], shown);

    const timeline = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
            trigger: ".process__pin",
            start: "top top",
            end: () => `+=${window.innerHeight * 2.6}`,
            pin: true,
            scrub: MOTION.scrub,
            anticipatePin: 1,
            invalidateOnRefresh: true,
        },
    });

    steps.forEach((step, i) => {
        timeline.fromTo(bars[i], { "--fill": 0 }, { "--fill": 1, duration: 1 }, i);
        if (i === 0) return;
        timeline
            .to(steps[i - 1], { ...gone, duration: 0.26, ease: "power1.in" }, i - 0.26)
            .fromTo(step, hidden, { ...shown, duration: 0.32, ease: "power1.out", immediateRender: false }, i);
    });
}
