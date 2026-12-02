/** Padrão de animação do site. Ajuste aqui para mudar o ritmo de tudo. */
export const MOTION = {
    ease: "power3.out",
    duration: { base: 0.9, slow: 1.2 },
    stagger: 0.09,
    scrub: 0.6,          // suavização das animações presas à rolagem
    start: "top 86%",    // quando um reveal dispara
};

export const QUERIES = {
    motion: "(prefers-reduced-motion: no-preference)",
    desktop: "(min-width: 761px)",
    canPin: "(min-height: 560px)",
    tall: "(min-height: 700px)",
};
