/** Menu mobile em tela cheia, com foco, tecla Esc e bloqueio de rolagem. */
export function initMenu() {
    const toggle = document.querySelector(".nav__toggle");
    const menu = document.querySelector(".nav__menu");
    const outside = document.querySelectorAll("main, .footer, .whatsapp");
    const mobile = window.matchMedia("(max-width: 880px)");

    const setOpen = (open) => {
        toggle.setAttribute("aria-expanded", String(open));
        toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
        menu.classList.toggle("is-open", open);
        document.body.classList.toggle("menu-open", open);
        outside.forEach((el) => { el.inert = open; });
    };
    const isOpen = () => toggle.getAttribute("aria-expanded") === "true";

    toggle.addEventListener("click", () => setOpen(!isOpen()));
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && isOpen()) {
            setOpen(false);
            toggle.focus();
        }
    });
    mobile.addEventListener("change", () => setOpen(false));

    return { close: () => isOpen() && setOpen(false) };
}
