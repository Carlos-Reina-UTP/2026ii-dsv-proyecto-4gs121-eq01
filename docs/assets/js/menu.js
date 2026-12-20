/* menu.js · Integrante A · Las tres páginas.
   Pide menu.html y pone su lista dentro del <nav id="menu">.
   Completa los TODO en orden, con la guía abierta (E01). */

// TODO A1 a A4 cargarMenu(): sigue el molde de la guía.
async function cargarMenu() {
  const nav = document.querySelector("#menu");
  try {
    const respuesta = await fetch("menu.html");
    if (!respuesta.ok) {
      throw new Error(`menu.html respondió ${respuesta.status}`);
    }
    const texto = await respuesta.text();

    const documento = new DOMParser().parseFromString(texto, "text/html");
    const lista = documento.querySelector("ul");

    const actual = location.pathname.split("/").pop() || "index.html";
    for (const enlace of lista.querySelectorAll("a")) {
      if (enlace.getAttribute("href") === actual) {
        enlace.setAttribute("aria-current", "page");
      }
    }

    nav.querySelector("ul").replaceWith(lista);
  } catch (error) {
    console.warn("Se usa el menú de respaldo:", error.message);
  }
}

cargarMenu();
