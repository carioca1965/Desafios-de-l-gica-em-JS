// maior-menor-indice.js
// Encontra os índices do maior e do menor valor em um array numérico sem repetidos

function indicesMaiorMenor(arr) {
  if (!Array.isArray(arr) || arr.length === 0) {
    throw new Error("Forneça um array numérico não vazio.");
  }

  let idxMaior = 0;
  let idxMenor = 0;

  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > arr[idxMaior]) idxMaior = i;
    if (arr[i] < arr[idxMenor]) idxMenor = i;
  }

  return { indiceMaior: idxMaior, indiceMenor: idxMenor };
}

// Exemplos de uso:
const exemplo1 = [10, 3, 25, -1, 7];
console.log("Array:", exemplo1);
console.log("Índices:", indicesMaiorMenor(exemplo1)); // { indiceMaior: 2, indiceMenor: 3 }

const exemplo2 = [5, 4, 3, 2, 1];
console.log("Array:", exemplo2);
console.log("Índices:", indicesMaiorMenor(exemplo2)); // { indiceMaior: 0, indiceMenor: 4 }

// Execução por argumentos (opcional):
// Ex.: node maior-menor-indice.js 10 3 25 -1 7
if (require.main === module) {
  const args = process.argv.slice(2).map(Number).filter(n => !Number.isNaN(n));
  if (args.length > 0) {
    console.log("Array:", args);
    console.log("Índices:", indicesMaiorMenor(args));
  }
}