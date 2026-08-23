# Notas de Sesión — Curso Java desde Cero

## Estado Actual (última actualización)

### Archivos completados:

**Nivel 1 (Básico) — COMPLETO:**
- index.html (página principal con 4 niveles)
- unidad1.html a unidad7.html
- evaluacion.html (28 preguntas)
- styles.css (responsivo con media queries)
- nav.js (menú dinámico compartido)

**Nivel 2 (Intermedio) — COMPLETO:**
- unidad8.html (ArrayList)
- unidad9.html (HashMap)
- unidad10.html (Excepciones)
- unidad11.html (Paquetes e imports)
- unidad12.html (Strings a fondo)
- unidad13.html (Enums)
- unidad14.html (Proyecto integrador inventario)
- evaluacion2.html (24 preguntas)

**Nivel 3 (Avanzado) — EN PROGRESO:**
- unidad15.html ✅ (Lambdas e interfaces funcionales)
- unidad16.html ✅ (Streams)
- unidad17.html ✅ (Optional)
- unidad18.html ✅ (Generics básicos)
- unidad19.html ✅ (Lectura y escritura de archivos I/O)
- unidad20.html ✅ (Fechas y tiempo: LocalDate, LocalDateTime)
- unidad21.html ✅ (Proyecto avanzado: Reportes del Michi Café)
- evaluacion3.html ✅ (Evaluación Nivel 3, 24 preguntas)
- index.html ✅ (Nivel 3 con links activos, sin opacity)
- nav.js ✅ (Nivel 3 completo)

**NIVEL 3 COMPLETO.** ✅

**Nivel 4 (Integración) — COMPLETO:**
- unidad22.html ✅ (Maven: pom.xml, dependencias, ciclo de vida, comandos mvn)
- unidad23.html ✅ (Anotaciones: @Override, @Deprecated, @FunctionalInterface, propias, adelanto Spring)
- unidad24.html ✅ (Patrones: Singleton, Factory, Builder + ejercicio con los 3 juntos)
- unidad25.html ✅ (Testing con JUnit: @Test, asserts, patrón AAA, assertThrows)
- unidad26.html ✅ (Proyecto final "Sistema Michi Café" de consola, guiado, SIN mini quiz — integra U1-U26)
- evaluacion4.html ✅ (Evaluación final Nivel 4, 24 preguntas: 6 por U22-U25)
- index.html ✅ (Nivel 4 sin opacity, con links U22-U26 + evaluación, sin "Próximamente")
- nav.js ✅ (bloque Nivel 4 en array `niveles` + link "Nivel 4" en la sección else)

**NIVEL 4 COMPLETO. CURSO JAVA COMPLETO (U1-U26 + 4 evaluaciones).** ✅🎉

### PARA LA PRÓXIMA SESIÓN — Curso 2 (Spring Boot):
El curso de Java está terminado. El siguiente paso natural es el Curso 2: Spring Boot
y APIs REST (ver carpeta michi-cafe-curso-main con los módulos markdown de referencia).
Las anotaciones (U23) son la base conceptual que conecta con Spring.

### RECORDATORIO de patrón para unidades y evaluaciones:
- Unidades: usan <div id="main-nav"></div> + <script src="nav.js"></script>
- Evaluaciones: mismo patrón nav.js, con <style> propio embebido (ver evaluacion3.html
  como plantilla más reciente y correcta), section-divider por unidad, answers object,
  calificación 0-10.
- Proyectos (U14, U21): guiados paso a paso, SIN mini quiz.
- Seguir SIEMPRE las reglas de claridad (ver sección arriba en este archivo).

---

## Estructura y Reglas del Proyecto

### Estructura de cada HTML:
```html
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Unidad X - Título | Java desde Cero</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <div id="main-nav"></div>
    <main class="main-content">
        <span class="level-badge">Nivel N: Nombre</span>
        <h1>Título</h1>
        <!-- TOC, secciones, mini quiz, navegación -->
    </main>
    <footer class="site-footer">...</footer>
    <script>/* función checkMiniQuiz y resetMiniQuiz */</script>
    <script src="nav.js"></script>
</body>
</html>
```

### Reglas de claridad (SIEMPRE seguir):
1. NUNCA usar un término técnico sin explicarlo primero
2. Explicar la sintaxis antes de mostrar código (qué significa cada símbolo)
3. Adelantar conceptos si se usan antes de su unidad (con info-box breve)
4. Cada concepto nuevo lleva: definición (concept-box) + analogía Michi Café + código comentado
5. Errores comunes con el "por qué" del error y cómo solucionarlo
6. Evitar jerga: preferir lenguaje simple y poner término técnico entre paréntesis
7. Diagramas DESPUÉS de la explicación
8. Referir unidades anteriores cuando se usa algo ya aprendido

### Clases CSS disponibles:
- `.concept-box` — Definiciones
- `.analogy-box` — Analogías del Michi Café
- `.example-box` — Ejemplos de código
- `.warning-box` — Errores comunes / cuidado
- `.info-box` — Tips y notas útiles
- `.level-badge` — Badge del nivel (Nivel 3: Avanzado)
- `.toc` — Tabla de contenido
- `.page-nav` — Navegación prev/next entre unidades
- `.quiz-mini` con `.question[data-correct]` — Mini quiz

### nav.js:
- Array `niveles` con las unidades de cada nivel
- Detecta la página actual y muestra la nav del nivel correspondiente
- En index.html muestra links a cada nivel
- Incluye botón hamburguesa para móvil

### Nombres de ejemplo: Daniel, Sofía, Carlos, Luis, María (NO Pedro ni Ana)
### Analogía: Michi Café (cafetería temática de gatitos)

---

## Contenido pendiente por unidad:

### U19: Lectura y escritura de archivos (I/O)
- Qué es I/O (entrada/salida) y por qué necesitas archivos
- Leer archivos de texto con Files.readAllLines() y BufferedReader
- Escribir archivos con Files.write() y BufferedWriter
- Path y Paths (qué es una ruta de archivo)
- Try-with-resources (el try que cierra recursos automáticamente)
- Leer y escribir CSV simple
- Ejercicio: exportar/importar el inventario del Michi Café a/desde archivo

### U20: Fechas y tiempo (LocalDate, LocalDateTime)
- El problema: Date y Calendar eran horribles (Java antiguo)
- LocalDate: fechas sin hora
- LocalTime: horas sin fecha
- LocalDateTime: fecha + hora
- Crear, obtener partes, comparar, sumar/restar días
- DateTimeFormatter: formatear y parsear fechas
- Period y Duration: calcular diferencias
- Ejercicio: sistema de reservas del Michi Café con fechas

### U21: Proyecto avanzado
- Combina todo el Nivel 3: lambdas, streams, optional, generics, I/O, fechas
- Sistema de reportes del Michi Café que:
  - Lee ventas desde un archivo CSV
  - Procesa con streams (filtrar, agrupar, sumar)
  - Genera reporte con fechas formateadas
  - Usa Optional para búsquedas
  - Exporta resultados a archivo
  - Usa clases genéricas para resultados

### Evaluación Nivel 3:
- 24 preguntas (4 por unidad U15-U20)
- Misma estructura que evaluacion.html y evaluacion2.html
- No revela respuestas, calificación 0-10

### Actualizar index.html:
- Quitar `style="opacity: 0.6;"` del Nivel 3
- Agregar links a las unidades 15-21 y evaluacion3.html
