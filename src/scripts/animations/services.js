import { MOTION } from "../core/tokens.js";

/** A linha divisória de cada serviço é desenhada quando ele entra na tela. */
export function services() {
    const { gsap } = window;

    gsap.utils.toArray(".service").forEach((row) => {
        gsap.fromTo(row, { "--draw": 0 }, {
            "--draw": 1,
            duration: MOTION.duration.slow,
            ease: "power2.inOut",
            scrollTrigger: { trigger: row, start: MOTION.start, once: true },
        });
    });
}
