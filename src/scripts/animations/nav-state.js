/** Marca o item do menu da seção visível e esconde o botão flutuante no contato. */
export function initNavState() {
    const { ScrollTrigger } = window;

    document.querySelectorAll('.nav__menu a[href^="#"]').forEach((link) => {
        ScrollTrigger.create({
            trigger: link.getAttribute("href"),
            start: "top 45%",
            end: "bottom 45%",
            refreshPriority: -1,
            onToggle: ({ isActive }) => {
                if (isActive) link.setAttribute("aria-current", "true");
                else link.removeAttribute("aria-current");
            },
        });
    });

    const floating = document.querySelector(".whatsapp");
    ScrollTrigger.create({
        trigger: ".contact",
        start: "top 40%",
        end: "bottom 60%",
        refreshPriority: -1,
        onToggle: ({ isActive }) => floating.classList.toggle("is-hidden", isActive),
    });
}
