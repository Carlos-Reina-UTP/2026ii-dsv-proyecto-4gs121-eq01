# Biblioteca Universitaria: Préstamo a Domicilio

Sitio web del servicio de préstamo a domicilio de la Biblioteca Universitaria, hecho con HTML5, CSS3 y JavaScript nativos, sin frameworks ni bibliotecas. Los datos viven en archivos JSON y se consumen con `fetch`.

Proyecto semestral de **Desarrollo de Software V (8400)**, II Semestre 2026.
Universidad Tecnológica de Panamá, Centro Regional de Veraguas.
Facultad de Ingeniería de Sistemas Computacionales, Licenciatura en Desarrollo y Gestión de Software.
Profesor: José Peralta B.

- **Sitio publicado:** https://carlos-reina-utp.github.io/2026ii-dsv-proyecto-4gs121-eq01/
- **Repositorio:** https://github.com/Carlos-Reina-UTP/2026ii-dsv-proyecto-4gs121-eq01

## El equipo

Equipo 01, grupo 4GS121.

| Integrante | Código | Parte desarrollada |
| --- | --- | --- |
| Abdel Ramos | 4GS121-09 | Verificación de la accesibilidad del sitio |
| Carlos Reina | 4GS121-10 | Menú compartido (`menu.js`, `menu.html`), hoja `base.css` y página de créditos |
| José Ureña | 4GS121-14 | Catálogo y préstamos (`catalogo.js`, `prestamos.js`), fecha del catálogo y aviso de renovación legible |

## El problema

El usuario no sabe qué ejemplares puede llevarse, cuántos quedan disponibles, qué préstamos tiene ni si todavía puede renovarlos. El sitio resuelve esas cuatro necesidades.

Las reglas salen del *Reglamento de Servicios Bibliotecarios del Sistema de Bibliotecas* de la UTP, y el código las aplica:

- Cada título tiene varios ejemplares. El **e.1** se reserva para consulta en sala; para préstamo a domicilio se usan del **e.2** en adelante.
- Los libros prestados se cargan a la cuenta del usuario.
- Cada préstamo se puede renovar **hasta tres veces**, siempre que el usuario no tenga adeudos ni multas.
- Cada renovación amplía la fecha de devolución en **7 días** (valor del proyecto).

## Páginas

| Página | Qué hace |
| --- | --- |
| `index.html` | Explica el servicio en cuatro secciones, cita el reglamento y lo enlaza como fuente. Incluye un `aside` con una recomendación. |
| `catalogo.html` | Tabla *Colección General* (con encabezados de dos niveles y la fecha de actualización del catálogo) y tabla *Mis préstamos* con el botón **Renovar**. Muestra un mensaje mientras carga y, si falla, un botón **Reintentar**. |
| `prestamo.html` | Formulario de solicitud con validación nativa. |
| `creditos.html` | Equipo de desarrollo, datos del proyecto, fuentes y licencias. |

El menú se escribe una sola vez en `menu.html` y se carga con JavaScript en todas las páginas. Cada página conserva un menú de respaldo con un enlace a la portada, por si la carga falla.

## Estructura del repositorio

```text
docs/
├── README.md
├── index.html   catalogo.html   prestamo.html   creditos.html
├── menu.html
├── data/
│   ├── catalogo.json
│   └── cuenta.json
└── assets/
    ├── css/    base.css  tablas.css  formularios.css  lab04.css  creditos.css
    ├── js/     menu.js  catalogo.js  prestamos.js
    ├── fonts/  fuente Lora y su licencia (OFL.txt)
    └── img/    logo-biblioteca.svg
```

## Cómo abrir el proyecto

El sitio pide archivos por HTTP (`fetch`), así que hay que abrirlo con un servidor local. Con doble clic (`file://`) el navegador bloquea la carga de los datos y del menú, y se ve el menú de respaldo y los mensajes de error. Eso es lo esperado.

**Opción 1: Live Server (VS Code).** Abre la carpeta del repositorio, haz clic derecho en `docs/index.html` y elige *Open with Live Server*.

**Opción 2: Python.**

```bash
cd docs
python -m http.server 8000
```

Después abre http://localhost:8000/ en el navegador.

## Decisiones técnicas

- **HTML5:** estructura semántica común en las cuatro páginas, tablas accesibles (`caption`, `scope`, `colgroup`, `headers`) dentro de un contenedor desplazable, y formulario con tipos de entrada y validación nativa.
- **CSS3:** variables en `:root`, modo oscuro que solo cambia las variables, fuente alojada en el sitio, Mobile First con Flexbox y Grid, y sin desplazamiento horizontal a 320 px. Los errores del formulario se marcan con `:user-invalid`.
- **JavaScript:** DOM con `createElement`, `textContent` y `replaceChildren`, sin `innerHTML`. Delegación de eventos en el cuerpo de la tabla de préstamos. La regla de renovación está en una sola función que devuelve el motivo para no renovar, y se comprueba otra vez antes de modificar los datos.
- **Datos y HTTP:** cada petición con `fetch` y `async/await` comprueba `respuesta.ok`. El JSON se convierte con `respuesta.json()` y el menú con `respuesta.text()` y `DOMParser`.
- **Seguridad:** política de seguridad de contenido (CSP) en todas las páginas, sin recursos externos. El único enlace que abre otra pestaña lleva `rel="noopener noreferrer"`.

## Casos de prueba

| # | Caso | Cómo provocarlo | Resultado esperado |
| --- | --- | --- | --- |
| 1 | Carga normal | Abrir el sitio publicado | Menú, catálogo con su fecha y préstamos; consola limpia |
| 2 | Sin servidor | Abrir `catalogo.html` con doble clic | Menú de respaldo y mensajes de error en las tablas |
| 3 | Sin menú | Renombrar `menu.html` | Queda el menú de respaldo y la página funciona |
| 4 | Datos ausentes | Renombrar `catalogo.json` | Error con **Reintentar**; al restaurar el nombre, carga la tabla |
| 5 | Límite | Renovar *Clean Code* hasta el límite | «3 de 3», botón deshabilitado con su motivo y aviso con fecha legible |
| 6 | Multas o adeudos | `"multas": 2.5` o `"adeudos": true` | Ningún préstamo se puede renovar; cada botón explica el motivo |
| 7 | Formulario | Enviar vacío y con un correo que no sea `@utp.ac.pa` | La validación nativa detiene el envío |
| 8 | Adaptable | Modo dispositivo a 320 px y modo oscuro | Sin desplazamiento horizontal; todo legible |

## Límites de la solución

El sitio es estático y sus datos son archivos JSON, por eso:

- Las renovaciones se aplican en el navegador y **se pierden al recargar** la página.
- El formulario valida los datos, pero **no los registra** en ningún servidor: GitHub Pages no procesa el `POST`.

Para guardar renovaciones y solicitudes haría falta un servidor con autenticación y una base de datos.

## Fuentes y licencias

- Reglamento de Servicios Bibliotecarios del Sistema de Bibliotecas, Universidad Tecnológica de Panamá.
- Tipografía **Lora**, con licencia SIL Open Font License 1.1 (`assets/fonts/OFL.txt`).

Los datos del catálogo, de la cuenta y de contacto son ficticios.