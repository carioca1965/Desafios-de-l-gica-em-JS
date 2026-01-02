function indiceMaior(arr) {
  return arr.indexOf(Math.max(...arr));
}

function indiceMenor(arr) {
  return arr.indexOf(Math.min(...arr));
}

module.exports = { indiceMaior, indiceMenor };