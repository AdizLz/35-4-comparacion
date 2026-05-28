let N1 = Number(prompt("Ingresa el primer numero: "))
let N2 = Number(prompt("Ingresa el segundo numero: "))
let N3 = Number(prompt("Ingresa el tercer numero: "))

let numeros = [N1, N2, N3];
console.log(numeros); //verificando 

if (N1 === N2 && N2 === N3){ //ver que sean iguales
console.log("Todos los nuemros son iguales")

} else {
  //Primero de menos a mayor 
  numeros.sort((a, b) => a - b); //.sort ordenar los datos
  console.log("Menor a mayor: " + numeros);
  
  //Primero del mayor al menor
  numeros.sort((a, b) => b - a);
  console.log("Mayor a menor: " + numeros);
}


