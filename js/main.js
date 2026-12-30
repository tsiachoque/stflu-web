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

// Formulario: revisa los campos, arma el mensaje y abre WhatsApp.
const NUMERO = "573008446583";
const formulario = document.getElementById("formulario");
const aviso = document.getElementById("aviso");
const campos = ["nombre", "empresa", "sector", "tarea"].map((id) => document.getElementById(id));
formulario.noValidate = true; // usamos nuestros propios avisos en español

function revisar(campo) {
  const vacio = campo.value.trim() === "";
  campo.classList.toggle("is-invalid", vacio);
  campo.setAttribute("aria-invalid", String(vacio));
  return !vacio;
}

campos.forEach((campo) => campo.addEventListener("input", () => {
  if (campo.classList.contains("is-invalid")) revisar(campo);
}));

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();
  aviso.textContent = "";
  const conError = campos.filter((campo) => !revisar(campo));
  if (conError.length > 0) {
    conError[0].focus();
    return;
  }

  const [nombre, empresa, sector, tarea] = campos.map((campo) => campo.value.trim());
  const mensaje = `Hola, STFLU. Soy ${nombre}, de ${empresa}.\nSector: ${sector}\nQuiero automatizar: ${tarea}`;
  const enlace = `https://wa.me/${NUMERO}?text=${encodeURIComponent(mensaje)}`;
  window.open(enlace, "_blank", "noopener");

  // Por si el navegador bloquea la ventana nueva.
  const respaldo = document.createElement("a");
  respaldo.href = enlace;
  respaldo.target = "_blank";
  respaldo.rel = "noopener";
  respaldo.textContent = "ábrelo aquí";
  aviso.append("Si WhatsApp no se abrió, ", respaldo, ".");
});

// El botón flotante se esconde en la portada y en el formulario, que ya tienen su botón.
const flotante = document.getElementById("flotante");
const visibles = new Set();
const vigia = new IntersectionObserver((entradas) => {
  entradas.forEach((entrada) => {
    if (entrada.isIntersecting) visibles.add(entrada.target);
    else visibles.delete(entrada.target);
  });
  flotante.classList.toggle("oculto", visibles.size > 0);
});
vigia.observe(document.getElementById("inicio"));
vigia.observe(formulario);
