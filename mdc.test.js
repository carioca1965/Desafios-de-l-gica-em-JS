const mdc = require('./mdc');

test('MDC de 48 e 18 deve ser 6', () => {
  expect(mdc(48, 18)).toBe(6);
});

test('MDC de 7 e 3 deve ser 1', () => {
  expect(mdc(7, 3)).toBe(1);
});