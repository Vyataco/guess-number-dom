// 1. Generar número secreto (1 al 10)
let numeroSecreto = Math.floor(Math.random() * 10) + 1;
let intentosMaximos = 3;
let intentosUsados = 0;
let gano = false;

console.log("--- INICIO DEL JUEGO ---");
console.log("Número secreto: " + numeroSecreto);

// 2. Bucle WHILE para los intentos (Esto es lo que vale 20 puntos)
while (intentosUsados < intentosMaximos && !gano) {
    intentosUsados++;
    
    // Entrada de datos
    let entradaUsuario = prompt("Intento " + intentosUsados + " de 3. Ingresa un número del 1 al 10:");

    // 3. Validaciones
    let numeroUsuario = Number(entradaUsuario);

    if (entradaUsuario === null || entradaUsuario.trim() === "" || isNaN(numeroUsuario) || numeroUsuario < 1 || numeroUsuario > 10) {
        alert("❌ Error: Escribe un número válido entre 1 y 10.");
        intentosUsados--; // No le quitamos el intento si se equivoca escribiendo
        continue;
    }

    // 4. Lógica de comparación (IF-ELSE)
    if (numeroUsuario === numeroSecreto) {
        alert("¡CORRECTO! 🎉");
        gano = true;
    } else if (numeroUsuario < numeroSecreto) {
        alert("Demasiado bajo 👇");
    } else {
        alert("Demasiado alto 👆");
    }
}

// 5. Mensaje final
if (gano) {
    alert("🏆 ¡Ganaste! Eres un crack.");
} else {
    alert("💀 Perdiste. El número era " + numeroSecreto);
}

console.log("--- FIN DEL JUEGO ---");