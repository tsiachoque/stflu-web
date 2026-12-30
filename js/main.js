// Menú del celular: se cierra al tocar un enlace.
const menu = document.getElementById("menu");
menu.addEventListener("click", (evento) => {
  if (evento.target.closest("a") && menu.classList.contains("show")) {
    bootstrap.Collapse.getOrCreateInstance(menu).hide();
  }
});

// Demo de chat: los mensajes aparecen uno a uno cada vez que la sección se ve.
// Los textos están en el HTML; aquí solo se activa la animación del CSS.
const demo = document.getElementById("demo");
new IntersectionObserver(([entrada]) => {
  if (!entrada.isIntersecting) demo.classList.remove("animar");
  else if (entrada.intersectionRatio >= 0.15) demo.classList.add("animar");
}, { threshold: [0, 0.15] }).observe(demo);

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

// Animaciones. Si la persona pidió menos movimiento en su equipo, no se activan.
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  // Cada bloque aparece al entrar en la pantalla y se esconde al salir, para que se repita.
  const alAparecer = new IntersectionObserver((entradas) => {
    let turno = 0;
    entradas.forEach(({ target, isIntersecting, intersectionRatio, boundingClientRect }) => {
      if (!isIntersecting) {
        // Se aparta hacia el lado por donde salió, y vuelve a entrar desde ahí.
        target.style.setProperty("--desde", boundingClientRect.top < 0 ? "-1.5rem" : "1.5rem");
        target.classList.remove("visible");
      } else if (intersectionRatio >= 0.1 && !target.classList.contains("visible")) {
        target.style.setProperty("--turno", Math.min(turno++, 4));
        target.classList.add("visible");
      }
    });
  }, { threshold: [0, 0.1] });
  document.querySelectorAll(
    ".portada h1, .entrada, .acciones, .seccion h2, .bajada, .flujos li, .otros > div, .trabajo, .comparar, .pasos li, .accordion, .formulario"
  ).forEach((bloque) => {
    // Lo que ya se ve al cargar no se esconde.
    const seVe = bloque.getBoundingClientRect().top <= window.innerHeight;
    bloque.classList.add("revelar", ...(seVe ? ["visible"] : []));
    alAparecer.observe(bloque);
  });

  // Trabajos: los nodos se encienden en orden una y otra vez, solo mientras se ven.
  const alRecorrer = new IntersectionObserver((entradas) => {
    entradas.forEach(({ target, isIntersecting }) => target.classList.toggle("corre", isIntersecting));
  });
  document.querySelectorAll(".recorrido").forEach((recorrido) => {
    [...recorrido.children].forEach((nodo, n) => nodo.style.setProperty("--n", n));
    recorrido.classList.add("espera");
    alRecorrer.observe(recorrido);
  });

  // Portada: la red de nodos sigue un poco al mouse. En celular no aplica.
  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    const portada = document.getElementById("inicio");
    const red = portada.querySelector(".red");
    portada.addEventListener("pointermove", (evento) => {
      const x = (evento.clientX / window.innerWidth - 0.5) * 20;
      const y = (evento.clientY / window.innerHeight - 0.5) * 20;
      red.style.transform = `translate(${x}px, ${y}px)`;
    });
    portada.addEventListener("pointerleave", () => { red.style.transform = ""; });
  }
}
