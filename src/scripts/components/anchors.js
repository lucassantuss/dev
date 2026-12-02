/** Rolagem suave via JS (scroll-behavior no CSS atrapalha os cálculos do ScrollTrigger). */
export function initAnchors(menu) {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    document.addEventListener("click", (event) => {
        const link = event.target.closest('a[href^="#"]');
        if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey) return;

        const hash = link.getAttribute("href");
        const target = hash.length > 1 && document.querySelector(hash);
        if (!target) return;

        event.preventDefault();
        menu.close();

        // as seções já têm respiro no topo; "Como funciona" precisa começar exatamente no pin
        const top = hash === "#inicio" ? 0 : target.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({ top, behavior: reduced.matches ? "auto" : "smooth" });
        history.pushState(null, "", hash);

        if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
        target.focus({ preventScroll: true });
    });
}
