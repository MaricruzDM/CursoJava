/**
 * nav.js — Menú de navegación compartido para todo el curso.
 * Se edita UNA sola vez aquí y se refleja en todas las páginas.
 *
 * Uso: En cada HTML, poner <div id="main-nav"></div> donde va el header
 *      y <script src="nav.js"></script> antes de cerrar </body>.
 */

(function () {
    // Configuración del menú por niveles
    const niveles = [
        {
            nombre: "Nivel 1: Básico",
            unidades: [
                { archivo: "unidad1.html", corto: "U1" },
                { archivo: "unidad2.html", corto: "U2" },
                { archivo: "unidad3.html", corto: "U3" },
                { archivo: "unidad4.html", corto: "U4" },
                { archivo: "unidad5.html", corto: "U5" },
                { archivo: "unidad6.html", corto: "U6" },
                { archivo: "unidad7.html", corto: "U7" }
            ],
            evaluacion: { archivo: "evaluacion.html", corto: "Eval 1" }
        },
        {
            nombre: "Nivel 2: Intermedio",
            unidades: [
                { archivo: "unidad8.html", corto: "U8" },
                { archivo: "unidad9.html", corto: "U9" },
                { archivo: "unidad10.html", corto: "U10" },
                { archivo: "unidad11.html", corto: "U11" },
                { archivo: "unidad12.html", corto: "U12" },
                { archivo: "unidad13.html", corto: "U13" },
                { archivo: "unidad14.html", corto: "U14" }
            ],
            evaluacion: { archivo: "evaluacion2.html", corto: "Eval 2" }
        },
        {
            nombre: "Nivel 3: Avanzado",
            unidades: [
                { archivo: "unidad15.html", corto: "U15" },
                { archivo: "unidad16.html", corto: "U16" },
                { archivo: "unidad17.html", corto: "U17" },
                { archivo: "unidad18.html", corto: "U18" },
                { archivo: "unidad19.html", corto: "U19" },
                { archivo: "unidad20.html", corto: "U20" },
                { archivo: "unidad21.html", corto: "U21" }
            ],
            evaluacion: { archivo: "evaluacion3.html", corto: "Eval 3" }
        },
        {
            nombre: "Nivel 4: Integración",
            unidades: [
                { archivo: "unidad22.html", corto: "U22" },
                { archivo: "unidad23.html", corto: "U23" },
                { archivo: "unidad24.html", corto: "U24" },
                { archivo: "unidad25.html", corto: "U25" },
                { archivo: "unidad26.html", corto: "U26" }
            ],
            evaluacion: { archivo: "evaluacion4.html", corto: "Eval 4" }
        }
    ];

    // Detectar la página actual
    const paginaActual = window.location.pathname.split("/").pop() || "index.html";

    // Detectar en qué nivel está la página actual
    function getNivelActual() {
        for (let i = 0; i < niveles.length; i++) {
            const nivel = niveles[i];
            for (const u of nivel.unidades) {
                if (u.archivo === paginaActual) return i;
            }
            if (nivel.evaluacion && nivel.evaluacion.archivo === paginaActual) return i;
        }
        return -1; // index.html u otra página
    }

    const nivelActual = getNivelActual();

    // Construir el HTML del nav
    let navHTML = `
    <header class="site-header">
        <nav class="nav-container">
            <a href="index.html" class="nav-brand">&#9749; Java desde Cero</a>
            <button class="nav-toggle" aria-label="Abrir menú" onclick="document.querySelector('.nav-links').classList.toggle('nav-open')">&#9776;</button>
            <ul class="nav-links">
                <li><a href="index.html"${paginaActual === 'index.html' ? ' class="nav-active"' : ''}>Inicio</a></li>`;

    // Si estamos en una página de un nivel, mostrar las unidades de ese nivel
    if (nivelActual >= 0) {
        const nivel = niveles[nivelActual];
        for (const u of nivel.unidades) {
            const esActiva = u.archivo === paginaActual;
            navHTML += `<li><a href="${u.archivo}"${esActiva ? ' class="nav-active"' : ''}>${esActiva ? '<strong>' + u.corto + '</strong>' : u.corto}</a></li>`;
        }
        if (nivel.evaluacion) {
            const esActiva = nivel.evaluacion.archivo === paginaActual;
            navHTML += `<li><a href="${nivel.evaluacion.archivo}"${esActiva ? ' class="nav-active"' : ''}>${esActiva ? '<strong>' + nivel.evaluacion.corto + '</strong>' : nivel.evaluacion.corto}</a></li>`;
        }
    } else {
        // En index.html o páginas sin nivel, mostrar links a niveles
        navHTML += `<li><a href="unidad1.html">Nivel 1</a></li>`;
        navHTML += `<li><a href="unidad8.html">Nivel 2</a></li>`;
        navHTML += `<li><a href="unidad15.html">Nivel 3</a></li>`;
        navHTML += `<li><a href="unidad22.html">Nivel 4</a></li>`;
    }

    navHTML += `
            </ul>
        </nav>
    </header>`;

    // Insertar en el DOM
    const container = document.getElementById("main-nav");
    if (container) {
        container.innerHTML = navHTML;
    }
})();
