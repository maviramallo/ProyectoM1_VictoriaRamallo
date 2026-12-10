// === REFERENCIAS A LOS CONTROLES DEL DOM ===
const selectSize = document.getElementById("palette-size");
const selectFormat= document.getElementById("color-format");
const generateBtn = document.getElementById("generate-btn");
const paletteContainer = document.getElementById("palette-container");
const toast = document.getElementById("toast");
let toastTimeout;

// === 1. GENERADOR DE COLOR HEXADECIMAL ===
function generarColorHEX() {
    const caracteres = "0123456789ABCDEF";
    let color = "#";

    for (let i = 0; i < 6; i++) {
        const indiceAleatorio = Math.floor(Math.random() * caracteres.length);
        color += caracteres[indiceAleatorio];
    }

    return color;
}

// === 2. GENERADOR DE COLOR HSL ===
function generarColorHSL() {
    const h = Math.floor(Math.random() * 361);      
    const s = Math.floor(Math.random() * 71) + 20;  
    const l = Math.floor(Math.random() * 56) + 25;  

    return `hsl (${h}, ${s}%, ${l}%)`;
}

// === 3. CREADOR DEL ARRAY DE LA PALETA ===
function crearPaleta() {
    const cantidad = Number(selectSize.value);
    const formato = selectFormat.value;
    const colores = [];

    for (let i = 0; i < cantidad; i++) {
        if (formato === "HEX") {
            colores.push(generarColorHEX());
        } else {
            colores.push(generarColorHSL());
        }
    }

    return colores;
}

// === 4. MICROFEEDBACK VISUAL ===
function mostrarToast(mensaje) {
    toast.textContent = mensaje;
    toast.classList.add("show");
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout (() => {
        toast.classList.remove("show");
    }, 2000);
}

// === 5. RENDERIZADO DINÁMICO EN EL DOM ===
function renderizarPaleta () {
    paletteContainer.innerHTML = "";
    const paleta = crearPaleta();

    paleta.forEach((codigoColor) => {
        const tarjeta = document.createElement("article");
        tarjeta.classList.add("color-card");

        const muestraColor = document.createElement("div");
        muestraColor.classList.add("color-swatch");
        muestraColor.style.backgroundColor = codigoColor;

        const etiquetaCodigo = document.createElement("p");
        etiquetaCodigo.classList.add("color-code");
        etiquetaCodigo.textContent = codigoColor;

        tarjeta.appendChild(muestraColor);
        tarjeta.appendChild(etiquetaCodigo);
        paletteContainer.appendChild(tarjeta);
        
    });

    mostrarToast(`Paleta de ${paleta.length} colores (${selectFormat.value}) generada`)
}

// === 6. EVENTOS DE INTERACCIÓN ===
generateBtn.addEventListener("click", renderizarPaleta);
selectSize.addEventListener("change", renderizarPaleta);
selectFormat.addEventListener("change", renderizarPaleta);
document.addEventListener("DOMContentLoaded", renderizarPaleta);

