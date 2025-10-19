function somaDivisores(num) {
  let soma = 0;
  for (let i = 1; i < num; i++) {
    if (num % i === 0) soma += i;
  }
  return soma;
}

function encontrarAmigos(min, max) {
  for (let a = min; a <= max; a++) {
    let b = somaDivisores(a);
    if (b > a && b <= max) { // evita repetir pares invertidos
      if (somaDivisores(b) === a) {
        console.log(`${a} e ${b} são números amigos 🧡`);
      }
    }
  }
}

let min = parseInt(prompt("Digite o valor mínimo: "));
let max = parseInt(prompt("Digite o valor máximo: "));

encontrarAmigos(min, max);
