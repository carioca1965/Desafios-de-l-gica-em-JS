// mdc.js
// Cálculo do Máximo Divisor Comum (MDC) usando o algoritmo de Euclides (iterativo)

function mdc(a, b) {
  // Garantir que os valores sejam inteiros não negativos
  a = Math.abs(Math.trunc(a));
  b = Math.abs(Math.trunc(b));

  // Caso base: se um dos números é 0, o MDC é o outro
  if (a === 0) return b;
  if (b === 0) return a;

  // Algoritmo de Euclides
  while (b !== 0) {
    const resto = a % b;
    a = b;
    b = resto;
  }
  return a;
}

// Exemplos de uso:
console.log("MDC(48, 18) =", mdc(48, 18));     // 6
console.log("MDC(270, 192) =", mdc(270, 192)); // 6
console.log("MDC(81, 153) =", mdc(81, 153));   // 9

// Execução por argumentos (opcional):
// Ex.: node mdc.js 48 18
if (require.main === module) {
  const [,, argA, argB] = process.argv;
  if (argA !== undefined && argB !== undefined) {
    console.log(`MDC(${argA}, ${argB}) =`, mdc(Number(argA), Number(argB)));
  }
}