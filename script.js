function comparar() {
    let a = Number(prompt("Ingresa el primer número:"));
    let b = Number(prompt("Ingresa el segundo número:"));
    let c = Number(prompt("Ingresa el tercer número:"));

    const salida = document.getElementById("resultado");

if (a === b && b === c) {
    salida.textContent = `Los tres números son iguales: ${a}, ${b}, ${c}`;
} else {
    let numeros = [a, b, c];
    let asc = [...numeros].sort((x, y) => x - y);
    let desc = [...numeros].sort((x, y) => y - x);

    salida.innerHTML = `
    <strong>De mayor a menor:</strong> ${desc.join(", ")}<br>
    <strong>De menor a mayor:</strong> ${asc.join(", ")}
    `;
 }
}
