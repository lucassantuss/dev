/** Ano automático no rodapé. */
export function initYear() {
    document.getElementById("ano").textContent = new Date().getFullYear();
}
