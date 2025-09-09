let productoUno = {
  titulo: "televisor",
  precio: 200,
  stock: 10,
};
let productoDos = {
  titulo: "celular",
  precio: 300,
  stock: 15,
};

// NO IMPORTA EL ORDEN, SI IMPORTA EL NOMBRE
let { precio: juancito, stock, titulo } = productoUno;
let { precio: precioDos, stock: stockDos, titulo: tituloDos } = productoDos;

console.log(juancito);
console.log(titulo);
console.log(stock);
console.log(precioDos);
console.log(tituloDos);
console.log(stockDos);

// DESESTRUCTURACION de OBJETOS
// DESESTRUCTURACION de ARRAYS
console.log("=================");
// NO IMPORTA EL NOMBRE ; PERO SI IMPORTA EL ORDEN
let personas = ["maria", "carmen", "juancito", "pepito"];
let [prodUno, dos, tres, cuatro] = personas;

console.log(prodUno);

let productos = [
  {
    titulo: "zapatilla",
    precio: 200,
    stock: 15,
  },
  {
    titulo: "dsadas",
    precio: 12312,
    stock: 21321,
  },
];

// productos[0].stock
let [zapatilla] = productos; // ---> { objeto zapatilla }

// zapatilla.stock
let { stock: stockZapas } = zapatilla; // ---> 15 con el nombre stockZapas

console.log(stockZapas);
