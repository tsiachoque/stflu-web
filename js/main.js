// Menú del celular: se cierra al tocar un enlace.
const menu = document.getElementById("menu");
menu.addEventListener("click", (evento) => {
  if (evento.target.closest("a") && menu.classList.contains("show")) {
    bootstrap.Collapse.getOrCreateInstance(menu).hide();
  }
});

// Demo de chat: los mensajes aparecen uno a uno cuando la sección se ve.
// Los textos están en el HTML; aquí solo se activa la animación del CSS.
const demo = document.getElementById("demo");
new IntersectionObserver((entradas, observador) => {
  if (entradas.some((entrada) => entrada.isIntersecting)) {
    demo.classList.add("animar");
    observador.disconnect();
  }
}, { threshold: 0.15 }).observe(demo);
