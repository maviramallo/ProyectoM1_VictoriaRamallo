// === REFERENCIAS A LOS CONTROLES DEL DOM ===
const selectSize = document.getElementById("palette-size");
const selectFormat= document.getElementById("color-format");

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

    return `hsl(${h}, ${s}%, ${l}%)`;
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

console.log("1. Prueba HEX individual:", generarColorHEX());
console.log("2. Prueba HSL individual:", generarColorHSL());
console.log("3. Prueba Paleta completa:", crearPaleta());