// 1. Quina és la diferència de comportament entre aquests dos fragments de codi? Per què?
// Fragment A
// window.onload = ()=>{
//     // let items = document.querySelectorAll('.item');
//     // console.log(items.length);
//     // items[items.length-1].remove();
//     // console.log(items.length);
// }
// Fragment B
// window.onload = ()=>{
//     let items = document.getElementsByClassName('item');
//     console.log(items.length);
//     items[items.length-1].remove();
//     console.log(items.length);
// }

// Resposta: La diferència principal entre els dos fragments de codi rau en com seleccionen els elements del DOM i com aquestes seleccions es comporten després de modificar el DOM.    

let llista = ["Cervantes", "Quevedo", "Lope de Vega", "Calderón"];

// La resta de tasques es fan a partir de la variable llista. Printa per consola, en cada cas, el resultat de l'operació.

// 2. Afegeix un element al final de la llista
llista.push(" Góngora");

// 3. Elimina el darrer element de la llista

llista.pop();

// 4. Elimina el primer element de la llista
llista.shift();

// 5. Afegeix un element al principi de la llista
llista.unshift("San Juan de la Cruz");

// 6. Afegeix tres elements entre "Quevedo" i "Lope de Vega"
llista.splice(2, 0, "Bécquer", "García Lorca", "Machado");

// 7. Elimina el segon i el tercer elements de la llista
llista.splice(1, 2);

// 8. Crea una llista2 amb els dos darrers elements de la llista (mètode splice)
let llista2 = llista.splice(-2);

// 9. Crea una llista3 amb els dos darrers elements de la llista (mètode slice)
let llista3 = llista.slice(-2);

// 10. Concatena llista3 al final de llista2
llista2 = llista2.concat(llista3);

// 11. Assigna llista2 a un nou array llista4 i comprova que la còpia s'ha fet per referència
let llista4 = llista2;
llista4.push("hola");
console.log(llista2); // Comprova si llista2 també té "Nueva Entrada"



// 12. Comprova si llista2 i llista4 tenen els mateixos elements


// 13. Comprova si llista4 és un array.
console.log(Array.isArray(llista4));

// 14. Serveix aquesta instrucció per eliminar correctament l'element de la llista


// 15. Elimina el 2n element de la llista4

// 16. Printa per consola els elements de llista4, un a un
  
// 17. Printa per consola les claus de llista4, una a una

// 18. Fes servir el mètode forEach per printar per consola tots els elements de 

// 19. Ordena alfabèticament la llista4
llista4.sort();

// 20. Ordena la llista4 pel nombre de lletres de cada element, de menor nombre de lletres a major
