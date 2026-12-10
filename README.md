# Colorfly Studio 🎨

## Índice

- [Descripción](#descripción)
- [Link del deploy](#link-del-deploy)
- [Instrucciones de uso y ejecución de forma local](#instrucciones-de-uso-y-ejecución-de-forma-local)
- [Pasos para realizar el despliegue](#pasos-para-realizar-el-despliegue)
- [Decisiones técnicas](#decisiones-técnicas)
- [Mejoras](#mejoras)
- [Documentación IA (capturas de prompts)](#documentación-ia-capturas-de-prompts)
- [Flujo de la app (capturas o gif)](#flujo-de-la-app-capturas-o-gif)

---

## Descripción

**Colorfly Studio** es una aplicación web interactiva diseñada para generar paletas de colores de forma rápida, visual y accesible para proyectos creativos y de diseño web. Permite elegir la cantidad de colores a visualizar (6, 8 o 9 tarjetas en una misma fila horizontal) y alternar dinámicamente entre los formatos de color **HEX** y **HSL**, brindando confirmación visual inmediata (*toast*) ante cada interacción.

Este proyecto fue desarrollado como Proyecto Integrador del Módulo 1 (Curso Full Stack Developer — Soy Henry) utilizando **HTML5 semántico**, **CSS3** y **JavaScript Vanilla**.

[⬆️ Volver al índice](#índice)

---

## Link del deploy

🔗 **Aplicación desplegada en GitHub Pages:** <https://maviramallo.github.io/ProyectoM1_VictoriaRamallo/>

[⬆️ Volver al índice](#índice)

---

## Instrucciones de uso y ejecución de forma local

### Cómo usar la aplicación

1. Selecciona la **cantidad de colores** deseada en el menú desplegable (`6 colores`, `8 colores` o `9 colores`).
2. Elige el **formato de salida** (`HEX` o `HSL`).
3. Haz clic en el botón **Generar paleta** (o cambia cualquiera de los selectores) para obtener una nueva combinación aleatoria y visualizar la notificación de confirmación en la parte inferior.

### Cómo ejecutar el proyecto localmente

1. Clona este repositorio en tu computadora:

   ```bash
   git clone https://github.com/maviramallo/ProyectoM1_VictoriaRamallo
   ```

2. Ingresa a la carpeta del proyecto:

   ```bash
   cd ProyectoM1_VictoriaRamallo
   ```

3. Abre el archivo `index.html` directamente en tu navegador web preferido o ejecútalo mediante la extensión **Live Server** en Visual Studio Code.

[⬆️ Volver al índice](#índice)

---

## Pasos para realizar el despliegue

El despliegue se realizó utilizando **GitHub Pages** directamente desde la rama principal del repositorio:

1. Asegurar que todos los cambios funcionales y de estilos estén fusionados en la rama `main` (`git push origin main`).
2. Ingresar al repositorio en **GitHub** y dirigirse a la pestaña **Settings** (Configuración).
3. En el menú lateral izquierdo, seleccionar la sección **Pages**.
4. En el apartado **Build and deployment**:
   * **Source:** Seleccionar `Deploy from a branch`.
   * **Branch:** Elegir la rama `main` y la carpeta `/ (root)`.
5. Hacer clic en **Save** y aguardar unos minutos hasta que GitHub publique la URL definitiva en la parte superior de esa misma pantalla.

[⬆️ Volver al índice](#índice)

---

## Decisiones técnicas y Documentación IA

El detalle completo de la arquitectura, decisiones de accesibilidad/CSS, flujo de ramas en Git y las capturas clave de la asistencia con Inteligencia Artificial se encuentra documentado en el siguiente archivo dentro de este repositorio:

📄 **[Ver Documentación de IA y Decisiones Técnicas (`DOCUMENTACION_IA.md`)](./DOCUMENTACION_IA.md)**


[⬆️ Volver al índice](#índice)

---

## Mejoras

Posibles funcionalidades a incorporar en futuras iteraciones del proyecto:

* **Copiar código al portapapeles:** Permitir hacer clic sobre cualquier tarjeta o código de color para copiarlo automáticamente (`navigator.clipboard.writeText`) con confirmación en el *toast*.
* **Bloqueo de colores individuales (Candado):** Agregar un botón en cada tarjeta para fijar colores favoritos mientras se regeneran los restantes.
* **Exportación de paletas:** Opción para descargar la paleta generada como archivo `.css` (variables `:root`), `.json` o imagen `.png`.
* **Historial y favoritos:** Guardar las últimas paletas generadas utilizando `localStorage` para conservarlas al recargar la página.

[⬆️ Volver al índice](#índice)

---

## Flujo de la app 

A continuación se muestra el funcionamiento de **Colorfly Studio** en sus distintos modos y resoluciones:

### 1. Generación de paleta en formato HEX (6 colores) y microfeedback (Toast)
![6 colores HEX](./imagenes/6%20colores%20HEX.png)

### 2. Generación de paleta en formato HSL (9 colores en una misma línea)
![9 colores HSL](./imagenes/9%20colores%20HSL.png)

### 3. Adaptabilidad responsiva (Vista móvil / pantallas estrechas)
![Vista móvil](./imagenes/Vista%20móvil.png)


### 4. Accesibilidad al usar el teclado
![Accesibilidad](./imagenes/accesibilidad.png)

[⬆️ Volver al índice](#índice)

---

## Autora

Desarrollado por **Victoria Ramallo** — Proyecto Integrador Módulo 1, Soy Henry.