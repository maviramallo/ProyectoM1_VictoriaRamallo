# Documentación de IA y Decisiones Técnicas 🤖🛠️

Este documento detalla el proceso de arquitectura, las decisiones técnicas tomadas durante el desarrollo de **Colorfly Studio** y el registro de colaboración con herramientas de Inteligencia Artificial (Gemini) a lo largo del Proyecto Integrador del Módulo 1.

---

## 1. Decisiones Técnicas y Arquitectura

### Estructura HTML5 Semántica y Accesibilidad
* **Jerarquía semántica:** Se reemplazaron contenedores genéricos (`<div>`) por etiquetas con significado estructural (`<header>`, `<main>`, `<section>`, `<article>`, `<footer>`) para mejorar el SEO y la lectura asistida.
* **Controles accesibles:** Cada `<select>` está vinculado explícitamente a su etiqueta mediante `label for`, y la sección de controles cuenta con `aria-label="Controles de generación"`.
* **Notificaciones no intrusivas:** El componente *toast* implementa `role="status"` y `aria-live="polite"` para que los lectores de pantalla anuncien la generación de cada paleta sin interrumpir la navegación del usuario.

### Diseño y Estilos en CSS
* **Sistema de variables (`:root`):** Se definieron variables globales para colores y sombras sólidas (`--shadow-pixel`), permitiendo mantener coherencia visual en toda la interfaz y facilitar futuros cambios de tema.
* **Identidad visual y legibilidad:** Se combinó una estética retro de bordes definidos (`3px solid`) con tipografías redondeadas y de alta legibilidad (*Fredoka* para títulos/botones y *Nunito* para códigos HEX/HSL).
* **Layout fluido sin *media queries* innecesarias:**
  * Uso de `clamp()` en el título principal para escalar la tipografía según el ancho de la ventana.
  * Uso de **Flexbox** (`display: flex; flex-wrap: nowrap;`) junto con `flex: 1` y `min-width: 115px` en `.color-card` para que las 6, 8 o 9 tarjetas se distribuyan equitativamente en una única línea horizontal, activando desplazamiento lateral limpio (`overflow-x: auto`) en pantallas muy estrechas.
* **Accesibilidad por teclado:** Implementación de `:focus-visible` con contorno punteado de alto contraste (`#1982c4`) exclusivamente para usuarios que navegan con la tecla `Tab`.

### Lógica Modular en JavaScript Vanilla
* **Separación de responsabilidades:** El código se dividió en funciones específicas y reutilizables:
  * `generarColorHEX()` y `generarColorHSL()`: Algoritmos independientes para construir cadenas válidas en ambos formatos.
  * `crearPaleta()`: Genera el arreglo de colores según la cantidad y formato seleccionados en el DOM.
  * `renderizarPaleta()`: Limpia el contenedor y construye cada tarjeta dinámicamente con `document.createElement` y `appendChild`, evitando el uso de `innerHTML` con strings complejos.
  * `mostrarToast()`: Administra el microfeedback visual mediante clases CSS y control de temporizadores (`clearTimeout` + `setTimeout`) para evitar solapamientos si el usuario hace clics rápidos.

### Estrategia de Control de Versiones (Git)
* **Flujo inspirado en GitFlow:** Se utilizó `main` como rama estable de producción (conectada a GitHub Pages), `dev` como rama de integración y ramas `feat/` y `style/`  independientes para cada módulo (HTML, lógica JS y estilos CSS), integrando los cambios mediante *merges* y *Pull Requests*.

Se optó por este flujo de trabajo para practicar el flujo recomendado de ramas independientes y aprobaciones antes de un merge que se utiliza al trabajar en equipo.

---

## 2. Metodología de Uso de Inteligencia Artificial

Durante el proyecto, la IA se empleó como **asistente técnico y revisor de código**, siguiendo estas pautas:
1. **Definición de requisitos y validación:** Revisión de la consigna para asegurar el cumplimiento de todos los criterios obligatorios (semántica, accesibilidad, ausencia de estilos *inline* estáticos y responsividad).
2. **Iteración de diseño y CSS:** Ajuste progresivo de la interfaz desde una propuesta retro inicial hacia una tipografía redondeada más legible, resolución de alineación en fila única con Flexbox y corrección de animaciones en `:hover`.
3. **Depuración (Debugging):** Detección y corrección de errores puntuales, como el espacio inválido en la sintaxis CSS de la función `hsl(...)` generada desde JavaScript y el recortado de bordes en contenedores con `overflow-x`.
4. **Ordenamiento de Git:** Guía paso a paso para gestionar ramas locales, resolver dudas sobre `checkout`, `merge` y `pull requests`.

---

## 3. Registro de Prompts Clave y Capturas de la Conversación

### Etapa 1: Definir el proyecto
* **Objetivo del prompt:** Proporcionarle a la IA la consigna y la guía del proyecto para que cree un plan de trabajo diseñado para aprovechar el tiempo restante hasta la entrega y cumplir con los requisitos y restricciones.

![prompt  inicial](./imagenes/image.png)

* **Resultado:**

![plan de trabajo](./imagenes/image-1.png)

---

### Etapa 2: Estructura HTML y Lógica JavaScript
* **Objetivo del prompt:** Crear el código base en `index.html` y `script.js` cumpliendo con los requisitos obligatorios de generación HEX/HSL, selectores de cantidad y *toast* accesible.

![prompt 2](./imagenes/image-2.png)

* **Resultado:** 

![estructura html](./imagenes/image-3.png)

![explicación html y división javascript](./imagenes/image-5.png)

![funciones para crear colores aleatorios](./imagenes/image-4.png)

![toast y render de la paleta](./imagenes/image-6.png)

![Event listeners](./imagenes/image-7.png)
---

### Etapa 3: Asegurarse de entender cómo funciona el código y por qué agregar ciertos elementos

![expliación aria-label](./imagenes/image-8.png)

![expliación label for](./imagenes/image-9.png)

---

### Etapa 4: Diseño CSS, Fila Única y Tipografía Legible
* **Objetivo del prompt:** Solicitar una hoja de estilos modular con estética retro pixelart, ajustando posteriormente las tarjetas a una misma línea horizontal y cambiando a fuentes redondeadas más legibles (*Fredoka* y *Nunito*).
* **Resultado / Aprendizaje:** 
  - Se detectó que el espacio en `` `hsl (${h}, ...)` `` impedía que el navegador interpretara el color en CSS, corrigiéndolo a `` `hsl(${h}, ...)` ``.
  - Me pareció que la fuente pixelart no era adecuada para el proyecto, por lo qué opté por una fuente más legible.
  - Aplicación de diseño fluido mediante `flex: 1`, `flex-wrap: nowrap` y `clamp()` sin depender de múltiples *media queries*.

![error detectado en javascript](./imagenes/image-11.png)

![CSS inicial](./imagenes/image-12.png)

![ajuste disposición de colores](./imagenes/image-13.png)

---

### Etapa 5: Refinamiento de Interacciones (Hover y Ubicación del Toast)
* **Objetivo del prompt:** Corregir la animación `:hover` para que la tarjeta se desplace en bloque junto con su borde y sombra, y centrar el *toast* en la parte inferior de la pantalla.
* **Resultado / Aprendizaje:** Comprensión del funcionamiento de `transform: translate(-50%, ...)` en elementos con `position: fixed` y del comportamiento de `:focus-visible` para accesibilidad con teclado.

![Ajuste animación tarjetas](./imagenes/image-14.png)

![centrar toast abajo](./imagenes/image-15.png)
---

### Etapa 6: Flujo de Ramas en Git, Pull Requests y Despliegue
* **Objetivo del prompt:** Consultar el orden correcto de comandos (`git checkout dev`, `git merge`, creación de PR en GitHub) y cómo utilizar varias ramas.
* **Resultado / Aprendizaje:** Integración limpia de las ramas de trabajo hacia `dev` y `main` manteniendo el historial de desarrollo.

![Gitflow](./imagenes/image-10.png)