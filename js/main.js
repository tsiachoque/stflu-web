// Menú del celular: se cierra al tocar un enlace.
const menu = document.getElementById("menu");
menu.addEventListener("click", (evento) => {
  if (evento.target.closest("a") && menu.classList.contains("show")) {
    bootstrap.Collapse.getOrCreateInstance(menu).hide();
  }
});
