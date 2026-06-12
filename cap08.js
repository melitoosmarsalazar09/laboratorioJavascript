function saludar() {
    console.log("Hola");
}

saludar();
// Saludar con parámetros 
function saludar(nombre) {
    console.log(`Hola ${nombre}`);
}

Saludo("Carlos");

// Función con retorno
function sumar(a, b) {
    return a + b;
}

let resultado = sumar(5, 8);

console.log(resultado);
