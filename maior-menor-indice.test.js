const { indiceMaior, indiceMenor } = require('./maior-menor-indice');

test('Maior índice em [10, 20, 30] deve ser 2', () => {
  expect(indiceMaior([10, 20, 30])).toBe(2);
});

test('Menor índice em [10, 20, 30] deve ser 0', () => {
  expect(indiceMenor([10, 20, 30])).toBe(0);
});