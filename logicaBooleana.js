let clima = "soleado";

const llevarParaguas = (tipoClima) => {
  //   if (tipoClima === "lluvioso") {
  //     return "si, llevalo";
  //   } else {
  //     return "No, no hace falta";
  //   }

  // condicion ? lo verdader : lo falso
  return tipoClima === "lluvioso" ? "si, llevalo" : "No, no hace falta";
};

let res = llevarParaguas(clima);
console.log(res);

// ternario cuando tengo 2 caminos

// if  mas de dos caminos
// switch mas de N caminos

// let productos = null

// fetch
// cargar en la variable productos  , los datos

// productos = []

// if(productos){
//     voy a mostrar los productos
// }else {
//     loader
// }

// if(input){
//     le hago el submit
// }else{
//     le tiro un error
// }

// EL AND SE QUEDA SIEMPRE SIEMPRE CON EL ULTIMO TRUTHY O CON EL PRIMER FALSY
let resultadoAnd = true && 0 && null && "casa";
console.log(resultadoAnd);

// EL OR SE QUEDA SIEMPRE SIEMPRE CON EL ULTIMO FALSY O CON EL PRIMER TRHUTY
let resultadoOr = false || undefined || 0 || NaN;
console.log(resultadoOr);
// truthy y los falsy

//LINK truthy --> true, "dsadas", [], {}, 123,
//LINK falsy --> false, "", null, NaN, 0, undefined

// if (resultadoAnd) {
//   console.log("entra en el IF ");
// } else {
//   console.log("Entra en el ELSE");
// }
