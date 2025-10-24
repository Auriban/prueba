/*Ejercicio 1
Declara una función que acepte una palabra como parámetro y la devuelva con todos sus caracteres en mayúsculas y separados por espacios. Ejemplo: Para "Ana" devolverá "A N A".*/
    

let nombres = ["Maria"];

    let nombresMayusculas = nombres.map(function(nombre) {
    return nombre.toUpperCase() ;
    
}
    );

console.log(nombresMayusculas); 

//usar split para separar letras??



/*Ejercicio 2
Declara una función que acepte un nombre como parámetro y devuelva el número de palabras que tiene el nombre. Ejemplo: Para "Antonio Alberto Jesús" devolverá 3. */


/*let palabra = "Maria Carmen";
console.log( `${palabra} tiene ${palabra.length} `);*/


    let palabra = ["Sofia", "Ana", "Paula"];

    console.log(palabra.length); 




/*Ejercicio 3:
Diseña un algoritmo que cuente las veces que aparece una determinada letra en una frase. */

/*
Inicio
Leer frase
    Si encuentro A entonces
        sum + 1
    Si no A entonces
        sum + 0
    Fin Si

Fin

*/
