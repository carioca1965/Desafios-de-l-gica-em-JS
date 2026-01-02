function somaMultiplos(n) {
  let soma = 0;
  for (let i = 1; i < n; i++) {
    if (i % 5 === 0 || i % 7 === 0) {
      soma += i;
    }
  }
  return soma;
}

module.exports = somaMultiplos;