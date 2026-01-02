// soma-multiplos.js
// Soma todos os números naturais abaixo de 1000 que são múltiplos de 5 ou 7

function somaMultiplos(limite = 1000, a = 5, b = 7) {
  if (limite <= 0) return 0;

  let soma = 0;
  for (let n = 1; n < limite; n++) {
    if (n % a === 0 || n % b === 0) {
      soma += n;
    }
  }
  return soma;
}

// Exemplo de uso padrão:
console.log("Soma de múltiplos de 5 ou 7 abaixo de 1000 =", somaMultiplos());

// Execução por argumentos (opcional):
// Ex.: node soma-multiplos.js 1000 5 7
if (require.main === module) {
  const [lim, a, b] = process.argv.slice(2).map(Number);
  if (!Number.isNaN(lim)) {
    console.log(`Soma de múltiplos de ${a || 5} ou ${b || 7} abaixo de ${lim} =`, somaMultiplos(lim, a || 5, b || 7));
  }
}