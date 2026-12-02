import { MOTION } from "../core/tokens.js";

/**
 * Reveals declarativos, controlados pelo HTML:
 *   data-motion="lines"  título revelado linha a linha por máscara
 *   data-motion="rise"   texto que sobe suavemente
 *   data-motion="mask"   mídia revelada por máscara com leve zoom-out
 */
export function reveals() {
    const { gsap, SplitText } = window;
    const trigger = (el) => ({ trigger: el, start: MOTION.start, once: true });

    gsap.utils.toArray('[data-motion="lines"]').forEach((el) => {
        if (!SplitText) return;
        SplitText.create(el, {
            type: "lines",
            mask: "lines",
            linesClass: "line",
            autoSplit: true, // refaz a divisão se a largura ou a fonte mudarem
            onSplit: (split) => gsap.from(split.lines, {
                yPercent: 112,
                duration: MOTION.duration.slow,
                ease: "power4.out",
                stagger: MOTION.stagger,
                scrollTrigger: trigger(el),
            }),
        });
    });

    gsap.utils.toArray('[data-motion="rise"]').forEach((el) => {
        gsap.from(el, {
            y: 28,
            autoAlpha: 0,
            duration: MOTION.duration.base,
            ease: MOTION.ease,
            clearProps: "transform,opacity,visibility",
            scrollTrigger: trigger(el),
        });
    });

    gsap.utils.toArray('[data-motion="mask"]').forEach((el) => {
        gsap.fromTo(el,
            { clipPath: "inset(18% 14% 18% 14% round 32px)" },
            {
                clipPath: "inset(0% 0% 0% 0% round 32px)",
                duration: MOTION.duration.slow,
                ease: MOTION.ease,
                scrollTrigger: trigger(el),
            });
    });
}
