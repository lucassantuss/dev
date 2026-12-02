import { QUERIES } from "./tokens.js";
import { initNavState } from "../animations/nav-state.js";
import { reveals } from "../animations/reveal.js";
import { hero } from "../animations/hero.js";
import { services } from "../animations/services.js";
import { glass } from "../animations/glass.js";
import { processSteps } from "../animations/process.js";
import { projects } from "../animations/projects.js";
import { about } from "../animations/about.js";
import { contact } from "../animations/contact.js";

/**
 * Orquestra o GSAP. Sem GSAP ou com "reduzir movimento", a página
 * continua completa e estática: nada fica escondido por CSS.
 */
export function initMotion() {
    const { gsap, ScrollTrigger, SplitText } = window;
    if (!gsap || !ScrollTrigger) return;

    gsap.registerPlugin(ScrollTrigger, ...(SplitText ? [SplitText] : []));
    // evita recálculos quando a barra de endereço do celular aparece/some
    ScrollTrigger.config({ ignoreMobileResize: true });

    // matchMedia recria e limpa as animações quando a tela muda
    gsap.matchMedia().add({ ...QUERIES, always: "all" }, (context) => {
        const flags = context.conditions;

        if (flags.motion) {
            // ordem = ordem da página, para os pins calcularem as posições corretas
            hero(flags);
            services();
            glass(flags);
            processSteps(flags);
            projects(flags);
            about();
            contact();
            reveals();
        }
        initNavState();

        return () => document.querySelector(".process").classList.remove("is-pinned");
    });

    document.fonts?.ready.then(() => ScrollTrigger.refresh());

    // link direto (ex.: /dev/#projetos): reposiciona depois que os pins criam espaço
    window.addEventListener("load", () => {
        ScrollTrigger.refresh();
        const target = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
        if (target) target.scrollIntoView();
    }, { once: true });
}
