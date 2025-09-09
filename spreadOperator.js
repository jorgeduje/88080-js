// COPIA POR VALOR = datos primitivos
let a = 1;
let b = a;

console.log(a);
console.log(b);

b += 10;
console.log(b);
console.log(a);

// COPIA POR REFERENCIA = estructuras de datos ( [] u {})
let persona = {
  nombre: "pepe",
  edad: 32,
};

let personaDos = persona;
console.log(persona);
console.log(personaDos);

personaDos.nombre = "carmen";

console.log("=====================");
console.log(persona);
console.log(personaDos);

let mascota = {
  nombre: "Jack",
  color: "blanco",
};

let mascotaDos = { ...mascota };
console.log(mascota);
console.log(mascotaDos);

mascota.nombre = "firulais";
console.log("===========");
console.log(mascota);
console.log(mascotaDos);

let user = {
  name: "pepe",
  email: "pepe@gmail",
};

let userEcommerce = {
  compras: [],
  gastos: 12000,
};
console.log("==================");
let infoUser = { ...user, ...userEcommerce, x: true };

console.log(infoUser);

let numeros = [1, 2, 3, 4];
let copia = [...numeros];
console.log(numeros);
console.log(copia);

copia.push(15);
console.log("==============");
console.log(numeros);
console.log(copia);
