const somaMultiplos = require('./soma-multiplos');

test('Soma de múltiplos de 5 ou 7 abaixo de 20 deve ser 51', () => {
  expect(somaMultiplos(20)).toBe(51);
});