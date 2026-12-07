// ------------------------------------------------------- Clase 1 ------------------------------------------------------------------------
console.log("------------------- Clase 1 --------------------------------");

// Escribe una línea que imprima tu nombre en la consola
console.log("Nicolas");

// Escribe dos console.log separados: uno con tu nombre, otro con tu edad (como texto)
console.log("Nicolas");
console.log("20");

// Escribe un console.log que muestre el resultado de una operación matemática — que sea la operación (como 2 + 2), no el número ya calculado
console.log(12 + 7);

// Agrega un comentario de una línea explicando qué hace tu ejercicio 3
// En el ejercicio 3 se realiza e imprime el resultado de una operación matematica

// Reto (opcional): antes de ejecutarlo, anota qué crees que va a imprimir console.log('5' + 3). Después pruébalo y compara tu predicción con el resultado real
// Supongo dara como resultado "53", como si el 5 fuese un string y no un número, se le suma el número 3 al lado.
console.log('5'+3);

// ------------------------------------------------------- Clase 2 ------------------------------------------------------------------------
console.log("------------------- Clase 2 --------------------------------");
// Declara una variable con const que guarde tu nombre, y otra con let que guarde tu edad
const nombre_clase_2 = "Nicolas";
let edad_clase_2 = 20;

// Reasigna el valor de la variable de edad a un número distinto, e imprímela antes y después del cambio
console.log(edad_clase_2);
edad_clase_2 = 21;
console.log(edad_clase_2);

// Intenta (mentalmente, sin ejecutar) reasignar la variable de tu nombre. ¿Qué error esperarías ver?
// Un error, no puedo cambiar la variable de un const

// Reescribe estos tres nombres de variable en camelCase válido: Nombre_Completo, 2edad, total final
// const nombre_Completo = "Alex";
// const edad2 = 18;
// const totalFinal = 777;

// ------------------------------------------------------- Clase 3 ------------------------------------------------------------------------
console.log("------------------- Clase 3 -------------------------------");
// Declará una variable de cada tipo primitivo (string, number, boolean, undefined, null) e imprimí el typeof de cada una.
const variableString_clase_3 = "Contenido";
const variableNumber_clase_3 = 69;
const variableBoolean_clase_3 = true;
let variableUndefined_clase_3;
const variableNull_clase_3 = null;

console.log("'Contenido' es un dato de tipo: " + typeof variableString_clase_3);
console.log("'69' es un dato de tipo: " + typeof variableNumber_clase_3);
console.log("'true' es un dato de tipo: " + typeof variableBoolean_clase_3);
console.log("'' es un dato de tipo: " + typeof variableUndefined_clase_3);
console.log("'null' es un dato de tipo: " + typeof variableNull_clase_3);

//¿Qué imprime console.log(typeof typeof 5)? Pensalo antes de probarlo (pista: typeof siempre devuelve un string).
// Creo que imprimiria "typeof 5" o "string"
console.log(typeof typeof 5);

//Escribí un ejemplo donde tenga sentido usar null en vez de simplemente no declarar la variable.
// (Informacion de una persona)
const nombre_clase_3 = "Jhon Jairo";
let edad_clase_3 = 68;
const cedula_clase_3 = "1010114867";
let email_clase_3 = null; // Jhon Jairo no tiene o no usa email por eso es null, pero eso puede cambiar por eso el let

// ------------------------------------------------------- Clase 4 ------------------------------------------------------------------------
console.log("------------------- Clase 4 -------------------------------");
// Declara el precio unitario 25 y la cantidad 4 y calcula el total con una expresión. Imprímelo.
const precioUnitario_clase_4 = 25;
const cantidad_clase_4 = 4;
const total_clase_4 = precioUnitario_clase_4 * cantidad_clase_4;
console.log("El total es de: " + total_clase_4);

// Un grupo de 17 personas se divide en equipos de 5. Usa % para imprimir cuántas quedan sin equipo.
const sinEquipo_clase_4 = 17 % 5;
console.log("Personas sin equipo: " + sinEquipo_clase_4);

// Antes de ejecutar, escribe en un comentario una sola predicción (sin “o”) para console.log(2 + 3 * 4 - 6 / 2); y para console.log(typeof (10 / 4));.
// Anota también, paso a paso, cómo llegaste a cada resultado. Luego pruébalo.
// En el primero me daria 11, solo es resolver primero la multiplicacion y la division, luego ya las sumas y restas de izquierdad a derecha.
// En el segundo me daria number. primero se resuelve lo interior que es la division, luego el typeof revisa el resultado y como es un numero da number.
console.log(2 + 3 * 4 - 6 / 2);
console.log(typeof (10 / 4));

// Declara contador con let en 0. Súmale 10, réstale 3, incrementa con ++, e imprime el resultado final.
let contador_clase_4 = 0;
contador_clase_4 += 10;
contador_clase_4 -= 3;
contador_clase_4 ++;
console.log(contador_clase_4);

// Reto (opcional): predice "10" - 4, "10" + 4 y 5 / 0. Luego compara.
// Creo que "10" - 4 = 6. Cuando es resta toma el string como numero.
// "10" + 4 = 104. Cuando es suma es la concatenacion.
// 5 / 0 = infinito.

// ------------------------------------------------------- Clase 5 ------------------------------------------------------------------------
console.log("------------------- Clase 5 -------------------------------");
// Declara edad con const en 17. Imprime si edad >= 18 y si edad === 17.
const edad_clase_5 = 17;
console.log("Es igual o mayor a 18? " , edad_clase_5 >= 18);
console.log("Es igual a 17? " , edad_clase_5 === 17);

// Predice (una sola respuesta cada una) antes de ejecutar: 5 === "5", 5 == "5", null === undefined, null == undefined.
// 5 === "5" Da false, compara un string con un numero.
// 5 == "5" Da true, primero cambia el formato o valor a numero y despues evalua.
// null === undefined Creo que daria false, son distintos tipos de datos.
// null == undefined Sigo creyendo que daria false, compara un dato vacio o nulo con literalmente nada o no indicado.
console.log(5 === "5");
console.log(5 == "5");
console.log(null === undefined);
console.log(null == undefined);

// Predice console.log(2 + 3 * 4 > 10 + 1); anotando en un comentario el orden paso a paso.
// 4 * 3 = 12, 2 + 12 = 14. 10 + 1 = 11. Seria 14 > 11 por lo que seria true.
console.log(2 + 3 * 4 > 10 + 1);

// Predice "10" < "9" y 10 < 9. Explica en un comentario por qué dan resultados distintos.
// "10" < "9" = seria true, es un string pero lo convierte a numero y lee el primer numero de izquierda a derecha, dando 1 < 9.
// 10 < 9 = seria false, ambos son datos numericos por lo que sin conversion ni nada es asi tal cual 10 < 9.
console.log("10" < "9");
console.log(10 < 9);
// Reto (opcional): predice 0.1 + 0.2 === 0.3 y NaN === NaN, y escribe tu hipótesis de por qué. Luego compara.
// 0.1 + 0.2 === 0.3 da false, ya lo mencionaste, por que el resultado da es 0.30000000000000004.
// NaN === NaN da false, tambien lo mencionaste, sin embargo no se por que, supongo que al no ser un dato real o unico no pueden ser estrictamente iguales.

// ------------------------------------------------------- Clase 6 ------------------------------------------------------------------------
console.log("------------------- Clase 6 -------------------------------");
// Declara edad en 25 y tieneEntrada en true (ambas const). Imprime si la persona puede entrar al evento: mayor de edad y con entrada.
const edad_clase_6 = 25;
const tieneEntrada_clase_6 = true;
console.log("La persona es mayor de edad y tiene entrada, puede entrar?: " , edad_clase_6 >= 18 && tieneEntrada_clase_6);

// Declara esFinDeSemana en false y esFestivo en true. Imprime si hay descanso (basta con que se cumpla una).
const esFinDeSemana_Clase_6 = false;
const esFestivo_clase_6 = true;
console.log("El dia de hoy hay descanso?: " , esFinDeSemana_Clase_6 || esFestivo_clase_6);

// Declara edad con let y escribe una expresión que indique si está entre 18 y 65, ambos inclusive. Pruébala con 10, 30 y 70, reasignando la variable.
let edad2_clase_6;
console.log("Edad sin definir. Esta entre 18 y 65?: " , edad2_clase_6 >= 18 && edad2_clase_6 <= 65);

edad2_clase_6 = 10;
console.log("Edad: 10. Esta entre 18 y 65?: " , edad2_clase_6 >= 18 && edad2_clase_6 <= 65);

edad2_clase_6 = 30;
console.log("Edad: 30. Esta entre 18 y 65?: " , edad2_clase_6 >= 18 && edad2_clase_6 <= 65);

edad2_clase_6 = 70;
console.log("Edad: 70. Esta entre 18 y 65?: " , edad2_clase_6 >= 18 && edad2_clase_6 <= 65);

// Predice (una sola respuesta cada una, con el orden paso a paso) console.log(!false && false || true); y console.log(!(5 > 3) || 2 + 2 === 4);.
// console.log(!false && false || true); true, va en orden de !, && y ||.
// console.log(!(5 > 3) || 2 + 2 === 4); true; al final es un false || true, se resuelve primero las comparaciones y luego los operadores en orden.

//Reto (opcional): predice el valor final de contador tras estas líneas, explicando cuáles se ejecutan:
let contador_clase_6 = 0;
contador_clase_6 > 0 && contador_clase_6++;
5 > 3 || contador_clase_6++;
true && contador_clase_6++;
// la segunda linea no se ejecuta, contador no es mayor a 0 y por el && debe serlo.
// la tercera linea no se ejecuta, 5 si es mayor a 3 pero ejecuta por el ||.
// la cuarta linea si se ejecuta, con el true y el && funciona.
// el contador quedaria en 1.

// ------------------------------------------------------- Clase 7 ------------------------------------------------------------------------
console.log("------------------- Clase 7 -------------------------------");
// Escribe en un comentario cuáles de estos son falsy: 0, "0", "", " ", null, undefined, NaN, -1, false, "false".
// Luego verifícalo con Boolean(...) y corrige tu comentario si falló alguno.


// Predice (una sola respuesta, con razonamiento) qué imprime cada una: 0 && "hola", "hola" && 0, "" || "vacío", null || undefined.


// Declara nombreIngresado con let en "", y nombreFinal que valga el nombre ingresado o "Anónimo" si está vacío.
// Imprímelo. Luego asigna "Nicolas" a nombreIngresado, recalcula e imprime.


// Explica en un comentario por qué edad && tieneEntrada con edad = 25 imprimía true, y qué habría impreso con edad = 0.


// Reto (opcional): declara puntos en 0. Predice qué valdría puntos || 100 y puntos ?? 100, y explica la diferencia.

//vacio