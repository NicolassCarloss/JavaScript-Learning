// Mi guia de JavaScript
//-------------------------BASICOS DE JAVASCRIPT-----------------------------------
// console.log(): muestra algo en pantalla (en Node, la terminal; en el navegador, la consola)
// prompt(): pide algo al usuario SOLO en el navegador (siempre devuelve un string)
// En Node.js se usa el modulo readline para pedir datos (ver seccion al final de este bloque)
// Comentarios: // para una linea, /* ... */ para varias lineas
// Punto y coma ; al final de cada instruccion: es opcional pero recomendable
// JavaScript distingue mayusculas y minusculas: nombre y Nombre son variables distintas
// Convencion de nombres: camelCase para variables y funciones (miVariable), PascalCase para clases (MiClase)
//
// console.log("Hola Mundo")   ---> Hola Mundo
// console.log("Edad:", 20)    ---> Edad: 20   (acepta varios valores separados por coma)
//
//             -----pedir datos en Node.js (readline)-----
// const readline = require("readline");
// const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
// rl.question("Como te llamas? ", (nombre) => {
//     console.log("Hola", nombre);
//     rl.close();
// });
// NOTA: rl.question NO espera (es asincrono): el codigo que va despues se ejecuta primero.
//       Lo que quieras hacer con la respuesta va DENTRO del callback (la funcion de adentro).

//---------------------------OPERACIONES-------------------------------------------
// Aritmeticos: +, -, *, /, % (modulo), ** (potencia)
// NOTA: JavaScript NO tiene operador de division entera (//). Se usa Math.floor() o Math.trunc()
// console.log(7 / 2)              ---> 3.5
// console.log(Math.floor(7 / 2))  ---> 3
// console.log(7 % 2)              ---> 1
// console.log(2 ** 3)             ---> 8
//
// Asignacion: =, +=, -=, *=, /=, %=, **=
// Incremento y decremento: ++ y --   (let i = 0; i++  ---> i vale 1)
//
// Comparacion: ===, !==, >, <, >=, <=  y tambien == y != (ver NOTA)
// console.log(5 == "5")    ---> true   (== compara valor y CONVIERTE el tipo: peligroso)
// console.log(5 === "5")   ---> false  (=== compara valor Y tipo: usa siempre este)
// NOTA: usa siempre === y !== ; evita == y !=
//
// Logicos: && (and), || (or), ! (not)
// console.log(true && false)   ---> false
// console.log(true || false)   ---> true
// console.log(!true)           ---> false
//
//            ----Operadores especiales muy usados----
// Nullish (??): usa el valor de la derecha SOLO si la izquierda es null o undefined
// let nombre = null;
// console.log(nombre ?? "Anonimo")   ---> Anonimo
// console.log(0 ?? 10)               ---> 0   (0 NO es null/undefined, asi que se queda)
// console.log(0 || 10)               ---> 10  (|| reemplaza cualquier valor "falsy", incluido 0)
//
// Encadenamiento opcional (?.): evita error si algo no existe
// const usuario = {};
// console.log(usuario.direccion?.ciudad)   ---> undefined (sin ?. daria TypeError)
//
// Operador ternario: condicion ? valorSiTrue : valorSiFalse
// let edad = 20;
// let mensaje = edad >= 18 ? "Mayor de edad" : "Menor de edad";
// console.log(mensaje)   ---> Mayor de edad

//---------------------TIPOS DE DATOS Y VARIABLES----------------------------------
// Variables: contenedores de datos. No se declara el tipo, pero SI la palabra clave:
//   let   ---> variable que puede cambiar de valor (usala por defecto cuando va a cambiar)
//   const ---> variable que NO se puede reasignar (usala siempre que puedas)
//   var   ---> forma antigua (tiene problemas de scope). Evitala.
// let contador = 1;
// contador = 2;            ---> permitido
// const PI = 3.1416;
// PI = 3;                  ---> TypeError: Assignment to constant variable.
// NOTA: const protege la REASIGNACION, no el contenido. Un array o un objeto const SI se puede modificar por dentro.
//
// Tipos primitivos (7):
//   number    ---> enteros y decimales son el mismo tipo (42, 3.14, NaN, Infinity)
//   string    ---> texto, con comillas simples '', dobles "" o backticks ``
//   boolean   ---> true o false
//   undefined ---> variable declarada sin valor
//   null      ---> ausencia intencional de valor
//   bigint    ---> enteros gigantes (123n)
//   symbol    ---> identificadores unicos (poco comun al inicio)
// Tipo no primitivo: object (incluye arrays, objetos, funciones, fechas)
//
// typeof: devuelve el tipo de un valor
// console.log(typeof 42)          ---> "number"
// console.log(typeof "hola")      ---> "string"
// console.log(typeof true)        ---> "boolean"
// console.log(typeof undefined)   ---> "undefined"
// console.log(typeof null)        ---> "object"  (error historico del lenguaje, null NO es un objeto)
// console.log(typeof [1, 2])      ---> "object"  (usa Array.isArray([1, 2]) ---> true)
// console.log(typeof function(){})---> "function"
//
// Cosas raras de number:
// console.log(0.1 + 0.2)      ---> 0.30000000000000004 (error de precision, pasa en casi todos los lenguajes)
// console.log(5 / 0)          ---> Infinity (NO da error como en Python)
// console.log("hola" * 2)     ---> NaN (Not a Number, pero typeof NaN es "number")
// console.log(NaN === NaN)    ---> false (usa Number.isNaN(valor))
//
// Template literals (strings con backticks): permiten insertar variables con ${}
// let nombre = "Nicolas";
// console.log(`Hola ${nombre}, tienes ${20 + 1} anios`)   ---> Hola Nicolas, tienes 21 anios
// Tambien permiten varias lineas:
// const poema = `linea 1
// linea 2`;

//-------------------------CONVERSION DE TIPOS (COERCION)--------------------------
// JavaScript convierte tipos automaticamente (coercion implicita) y a veces sorprende:
// console.log("5" + 3)    ---> "53"  (+ con un string CONCATENA)
// console.log("5" - 3)    ---> 2     (- convierte a numero)
// console.log("5" * "2")  ---> 10
//
// Conversion explicita (la recomendada):
// Number("42")        ---> 42
// Number("hola")      ---> NaN
// Number("")          ---> 0
// parseInt("42px")    ---> 42    (lee hasta donde pueda)
// parseFloat("3.14abc") ---> 3.14
// String(123)         ---> "123"
// (123).toString()    ---> "123"
// Boolean("hola")     ---> true
// NOTA: lo que devuelve prompt()/readline siempre es string: conviertelo con Number()
//
// VALORES FALSY (se comportan como false en un if):
//   false, 0, -0, 0n, "" (string vacio), null, undefined, NaN
// TODO LO DEMAS es truthy (incluso "0", "false", [] y {})
// if ("0") { console.log("entra") }   ---> entra  (string "0" es truthy)
// if ([])  { console.log("entra") }   ---> entra  (array vacio es truthy)

//---------------------------IF, ELSE IF, ELSE-------------------------------------
//         ------estructuras de control para tomar decisiones------
// if (edad >= 18) {
//     console.log("Eres mayor de edad");
// } else if (edad > 0) {
//     console.log("Eres menor de edad");
// } else {
//     console.log("Edad no valida");
// }
// NOTA: la condicion va entre parentesis y el bloque entre llaves {}. Se escribe "else if" (no elif)

//------------------------------SWITCH---------------------------------------------
//    ---alternativa al if/else if cuando comparas UN valor contra varios casos---
// let dia = 3;
// switch (dia) {
//     case 1:
//         console.log("Lunes");
//         break;
//     case 2:
//         console.log("Martes");
//         break;
//     case 3:
//         console.log("Miercoles");   ---> Miercoles
//         break;
//     default:
//         console.log("Otro dia");
// }
// NOTA: sin break, la ejecucion "cae" al siguiente case (fall-through). Es un error muy comun.

//----------------------------BUCLE WHILE------------------------------------------
//         ----se repite mientras una condicion sea verdadera------
// let contador = 1;
// while (contador <= 5) {
//     console.log(contador);
//     contador++;
// }
//
//                  ----DO...WHILE----
//    ---se ejecuta al menos UNA vez y luego revisa la condicion---
// let n = 10;
// do {
//     console.log(n);   ---> 10 (aunque la condicion sea falsa)
//     n++;
// } while (n < 5);

//-----------------------------BUCLE FOR-------------------------------------------
//    -------se repite con un contador: inicio; condicion; paso-------
// for (let i = 1; i <= 5; i++) {
//     console.log(i);
// }
// NOTA: JavaScript no tiene range(). Aqui TU controlas el inicio, la condicion y el paso.
//       Para contar de 1 a 5 la condicion es i <= 5 (o i < 6).
//
//                  -----FOR...OF-----
//   ---recorre los VALORES de algo iterable (arrays, strings, Set, Map)---
// const frutas = ["manzana", "banana", "pera"];
// for (const fruta of frutas) {
//     console.log(fruta);   ---> manzana, banana, pera
// }
//
//                  -----FOR...IN-----
//        ---recorre las CLAVES de un objeto---
// const persona = { nombre: "Nicolas", edad: 20 };
// for (const clave in persona) {
//     console.log(clave, persona[clave]);   ---> nombre Nicolas / edad 20
// }
// NOTA: NO uses for...in con arrays (recorre indices como strings y puede traer cosas inesperadas).
//       Para arrays usa for...of o forEach.

//-------------------------------BREAK---------------------------------------------
//                      ----rompe el bucle-----
// for (let i = 0; i < 10; i++) {
//     if (i === 5) {
//         break;
//     }
//     console.log(i);   ---> 0, 1, 2, 3, 4
// }

//------------------------------CONTINUE-------------------------------------------
//              ------salta a la siguiente iteracion------
// for (let i = 0; i < 10; i++) {
//     if (i % 2 === 0) {
//         continue;
//     }
//     console.log(i);
// }
// NOTA: Imprime solo los numeros impares

//-------------------------------ARRAYS (LISTAS)-----------------------------------
//     -------son colecciones ordenadas y mutables (equivalen a las listas)-------
// const frutas = ["manzana", "banana", "pera"];
// const numeros = [1, 2, 3, 4, 5];
// const mixta = [1, "hola", true, 3.5];
//
// console.log(frutas[0])          ---> manzana
// console.log(frutas[-1])         ---> undefined (OJO: los indices negativos NO funcionan con [])
// console.log(frutas.at(-1))      ---> pera (at() si acepta negativos = desde el final)
// console.log(frutas[frutas.length - 1])  ---> pera (forma clasica)
// console.log(Array.isArray(frutas))      ---> true
// NOTA: acceder a un indice que no existe NO da error: devuelve undefined

//-----------------------OPERACIONES CON ARRAYS:-----------------------------------
// frutas.push("uva")              ---> agrega al final
// frutas.unshift("mango")         ---> agrega al inicio
// frutas.splice(2, 0, "kiwi")     ---> inserta en posicion 2 (borra 0 elementos, agrega "kiwi")
// frutas.splice(frutas.indexOf("banana"), 1)  ---> elimina por valor (borra 1 elemento desde esa posicion)
// frutas.pop()                    ---> elimina y devuelve el ULTIMO elemento
// frutas.shift()                  ---> elimina y devuelve el PRIMER elemento
// console.log(frutas.length)      ---> cantidad de elementos
// console.log(frutas.indexOf("pera"))    ---> posicion (o -1 si no existe)
// console.log(frutas.includes("pera"))   ---> true / false
// console.log(frutas.join(", "))         ---> une los elementos en un string: "manzana, kiwi, pera"
// console.log(frutas.concat(["fresa"]))  ---> une dos arrays (devuelve uno NUEVO)
// frutas.reverse()                ---> invierte el array (MODIFICA el original)
// NOTA: push, pop, shift, unshift, splice, reverse y sort MODIFICAN el array original.
//
// sort(): ordena, pero por defecto ordena como TEXTO
// console.log([10, 9, 1].sort())               ---> [1, 10, 9]  (orden alfabetico, no numerico!)
// console.log([10, 9, 1].sort((a, b) => a - b))---> [1, 9, 10]  (orden numerico correcto)

//------------------------------SLICING--------------------------------------------
//    ------slice() para obtener sub-arrays (NO modifica el original)------
// const numeros = [10, 20, 30, 40, 50];
// console.log(numeros.slice(1, 3))   // [20, 30]      ---> desde indice 1 hasta 3 (sin incluir)
// console.log(numeros.slice(0, 2))   // [10, 20]      ---> desde el inicio hasta indice 2
// console.log(numeros.slice(2))      // [30, 40, 50]  ---> desde indice 2 hasta el final
// console.log(numeros.slice(-2))     // [40, 50]      ---> los ultimos 2
// NOTA: no confundir slice (copia una parte) con splice (modifica el array)
//
//               ---Copiar arrays con SPREAD (...)---
// const copia = [...numeros];          ---> copia independiente
// const union = [...numeros, 60, 70];  ---> [10, 20, 30, 40, 50, 60, 70]
// NOTA: const copia = numeros NO copia: ambas variables apuntan al MISMO array

//-------------------------------TUPLAS--------------------------------------------
//    ---JavaScript NO tiene tuplas. Lo mas cercano es un array congelado---
// const tupla = Object.freeze([1, 2, 3]);
// tupla.push(4)    ---> TypeError: Cannot add property 3, object is not extensible
// console.log(tupla[0])   ---> 1
// NOTA: freeze es "superficial": no congela objetos que esten dentro del array.

//----------------------------OBJETOS (DICCIONARIOS)-------------------------------
//       ----Los objetos almacenan pares clave-valor (equivalen a los diccionarios)----
//               ----Se definen con llaves {}----
// const persona = { nombre: "Nicolas", edad: 20, ciudad: "Bogota" };
// console.log(persona.nombre)            ---> Nicolas   (notacion de punto)
// console.log(persona["nombre"])         ---> Nicolas   (notacion de corchetes, util con claves dinamicas)
// persona.edad = 21;                     ---> Modificar valor
// persona.profesion = "Estudiante";      ---> Agregar nuevo par clave-valor
// delete persona.ciudad;                 ---> Eliminar una clave
// console.log("nombre" in persona)       ---> true (verifica si existe la clave)
// console.log(persona.apellido)          ---> undefined (clave inexistente NO da error, como si fuera KeyError)
//
// Recorrer un objeto:
// console.log(Object.keys(persona))      ---> ["nombre", "edad", "profesion"]
// console.log(Object.values(persona))    ---> ["Nicolas", 21, "Estudiante"]
// console.log(Object.entries(persona))   ---> [["nombre","Nicolas"], ["edad",21], ["profesion","Estudiante"]]
// for (const [clave, valor] of Object.entries(persona)) {
//     console.log(clave, valor);
// }
//
// Metodos dentro de un objeto (funciones que viven en el objeto):
// const perro = {
//     nombre: "Max",
//     ladrar() {
//         console.log(`${this.nombre} dice guau`);   // this = el objeto que llama al metodo
//     },
// };
// perro.ladrar()   ---> Max dice guau

//-----------------------------DESESTRUCTURACION-----------------------------------
//   ---sacar valores de arrays u objetos y guardarlos en variables, en una linea---
// const [a, b] = [10, 20];
// console.log(a, b)                 ---> 10 20
//
// const { nombre, edad } = { nombre: "Nicolas", edad: 20, ciudad: "Bogota" };
// console.log(nombre, edad)         ---> Nicolas 20
//
// const { ciudad = "Desconocida" } = {};   ---> valor por defecto si no existe
// const { nombre: nombreUsuario } = { nombre: "Ana" };  ---> renombrar la variable
//
// Intercambiar valores sin variable temporal:
// let x = 1, y = 2;
// [x, y] = [y, x];
// console.log(x, y)   ---> 2 1
//
// Operador REST (...): junta "el resto" de elementos
// const [primero, ...resto] = [1, 2, 3, 4];
// console.log(primero, resto)       ---> 1 [2, 3, 4]

//-----------------------------SET (CONJUNTOS)-------------------------------------
//       ----Los Set son colecciones de elementos UNICOS----
// const conjunto1 = new Set([1, 2, 2, 3, 4, 4, 5]);
// const conjunto2 = new Set([4, 5, 6, 7, 8, 9]);
// console.log(conjunto1)   ---> Set(5) { 1, 2, 3, 4, 5 } (los duplicados se eliminan)
//
//-----------------------OPERACIONES CON SET:--------------------------------------
// conjunto1.add(6)          ---> Agrega un elemento
// conjunto1.delete(3)       ---> Elimina un elemento
// conjunto1.has(2)          ---> true / false (verifica si existe)
// console.log(conjunto1.size)   ---> cantidad de elementos (es size, NO length)
//
// Union, interseccion y diferencia (con los conjuntos originales, sin las modificaciones de arriba):
// const union = new Set([...conjunto1, ...conjunto2]);
//     ---> Set { 1, 2, 3, 4, 5, 6, 7, 8, 9 }
// const interseccion = new Set([...conjunto1].filter((x) => conjunto2.has(x)));
//     ---> Set { 4, 5 }
// const diferencia = new Set([...conjunto1].filter((x) => !conjunto2.has(x)));
//     ---> Set { 1, 2, 3 }
// NOTA: en versiones recientes de Node/navegadores tambien existen conjunto1.union(conjunto2),
//       .intersection() y .difference(), pero la forma de arriba funciona en todas partes.
//
// Truco muy usado: quitar duplicados de un array
// const sinDuplicados = [...new Set([1, 1, 2, 3, 3])];   ---> [1, 2, 3]

//------------------------------MAP------------------------------------------------
//   ---Map es como un objeto, pero las claves pueden ser de CUALQUIER tipo---
//   ---y recuerda el orden en que se insertaron los elementos---
// const mapa = new Map();
// mapa.set("nombre", "Nicolas");
// mapa.set(1, "uno");
// console.log(mapa.get("nombre"))   ---> Nicolas
// console.log(mapa.has(1))          ---> true
// console.log(mapa.size)            ---> 2
// mapa.delete(1);
// for (const [clave, valor] of mapa) {
//     console.log(clave, valor);
// }
// NOTA: usa objeto {} para datos con estructura fija (una persona) y Map para colecciones dinamicas de clave-valor.

//-----------------------------FUNCIONES-------------------------------------------
//       ----Las funciones son bloques de codigo reutilizables----
//            -----sin datos de entrada y salida-----
// function saludar() {
//     console.log("Hola");
// }
// saludar()  ---> Hola
//            -----con datos de entrada y salida-----
// function saludar(nombre) {
//     console.log("Hola", nombre);
// }
// saludar("Nicolas")  ---> Hola Nicolas
//
//        ----Tres formas de escribir una funcion----
// function sumar(a, b) { return a + b; }            // declaracion (se puede llamar ANTES de definirla: hoisting)
// const sumar2 = function (a, b) { return a + b; }; // expresion (solo se puede usar DESPUES de definirla)
// const sumar3 = (a, b) => a + b;                   // arrow function (la mas usada hoy)
//
//        ----Parametros por defecto----
// function saludar(nombre = "Invitado") {
//     console.log("Hola", nombre);
// }
// saludar()          ---> Hola Invitado
// saludar("Nicolas") ---> Hola Nicolas
//
//        ----Cantidad variable de argumentos (rest)----
// function sumarTodo(...numeros) {
//     return numeros.reduce((acc, n) => acc + n, 0);
// }
// console.log(sumarTodo(1, 2, 3, 4))   ---> 10
//
// NOTA: si llamas una funcion con menos argumentos de los que pide, los que faltan valen undefined (NO da error).
//       Si pasas argumentos de mas, simplemente se ignoran.

//------------------------------RETURN---------------------------------------------
// function sumar(a, b) {
//     return a + b;
// }
// const resultado = sumar(3, 5);
// console.log(resultado)        ---> 8
// console.log(sumar(10, 20))    ---> 30
// NOTA: return devuelve un valor, mientras que console.log() solo lo muestra en pantalla.
// NOTA: una funcion sin return devuelve undefined.
// NOTA: despues de un return la funcion TERMINA: el codigo que este debajo no se ejecuta.
// NOTA: para devolver varios valores, devuelve un array u objeto y desestructuralo:
//       function minMax(arr) { return { min: Math.min(...arr), max: Math.max(...arr) }; }
//       const { min, max } = minMax([3, 1, 7]);   ---> min = 1, max = 7

//-----------------------------SCOPES----------------------------------------------
//   ---El scope es la zona donde una variable existe y se puede usar---
//   ---Hay 3: global (todo el archivo), de funcion y de bloque ({ })---
// function ejemplo() {
//     let x = 10;
//     console.log(x);
// }
// ejemplo();
// console.log(x)  ---> Error! ReferenceError: x is not defined
//
//            ----scope de BLOQUE: let y const----
// if (true) {
//     let a = 1;
//     const b = 2;
//     var c = 3;
// }
// console.log(c)   ---> 3  (var IGNORA el bloque: por eso se evita)
// console.log(a)   ---> Error! ReferenceError (let y const SI respetan el bloque)
//
//            ----HOISTING (elevacion)----
// Las declaraciones se "suben" al inicio de su scope antes de ejecutar:
// console.log(x)   ---> undefined (con var: existe pero aun sin valor)
// var x = 5;
// console.log(y)   ---> Error! ReferenceError: Cannot access 'y' before initialization (con let/const)
// let y = 5;
// NOTA: ese periodo entre el inicio del scope y la linea del let/const se llama "zona muerta temporal".
//
//            ----CLOSURES----
//   ---una funcion "recuerda" las variables del scope donde fue creada---
// function crearContador() {
//     let cuenta = 0;
//     return function () {
//         cuenta++;
//         return cuenta;
//     };
// }
// const contador = crearContador();
// console.log(contador())   ---> 1
// console.log(contador())   ---> 2
// console.log(contador())   ---> 3
// NOTA: "cuenta" no es accesible desde afuera, pero la funcion interna sigue usandola.

//--------------------------STRING METHODS-----------------------------------------
//       ---Los strings tienen metodos que permiten manipularlos---
// const texto = "Hola Mundo";
// console.log(texto.toUpperCase())             ---> HOLA MUNDO
// console.log(texto.toLowerCase())             ---> hola mundo
// console.log(texto.replace("Mundo", "JS"))    ---> Hola JS (replace cambia solo la PRIMERA coincidencia)
// console.log(texto.replaceAll("o", "0"))      ---> H0la Mund0 (replaceAll cambia todas)
// console.log(texto.split(" "))                ---> ['Hola', 'Mundo'] (divide el string, necesita separador)
// console.log("  hola  ".trim())               ---> "hola" (elimina espacios al inicio y final)
// console.log(texto[0])                        ---> H (accede al primer caracter)
// console.log(texto.at(-1))                    ---> o (accede al ultimo caracter; texto[-1] da undefined)
// console.log(texto.slice(0, 4))               ---> Hola (subcadena desde indice 0 hasta 4)
// console.log(texto.split("").reverse().join(""))  ---> odnuM aloH (invierte el string)
// console.log(texto.length)                    ---> 10 (longitud; es una propiedad, SIN parentesis)
// console.log(texto.includes("Mundo"))         ---> true (verifica si "Mundo" esta en el texto)
// console.log(texto.indexOf("Mundo"))          ---> 5 (posicion donde empieza, o -1 si no existe)
// console.log(texto.startsWith("Hola"))        ---> true
// console.log(texto.endsWith("do"))            ---> true
// console.log(texto.split("o").length - 1)     ---> 2 (cuenta cuantas veces aparece "o")
// console.log("ab".repeat(3))                  ---> ababab
// console.log("5".padStart(3, "0"))            ---> 005
// NOTA: los strings son INMUTABLES: ningun metodo cambia el original, todos devuelven un string nuevo.
//       texto.toUpperCase();  <--- esto solo no hace nada visible. Debes guardar: texto = texto.toUpperCase();

//-----------------------TIPOS DE EXCEPCIONES (ERRORES)----------------------------
//  --Excepciones son errores que ocurren durante la ejecucion del programa--
// ReferenceError: ocurre cuando usas una variable que no existe    ----------------------------> console.log(noExiste)
// TypeError: ocurre cuando haces algo no permitido con un tipo (o reasignas una const)   ------> null.nombre  /  const a = 1; a = 2;
// SyntaxError: el codigo esta mal escrito, o JSON.parse recibe un JSON invalido   ------------> JSON.parse("{mal")
// RangeError: un valor numerico esta fuera del rango permitido   ----------------------------> new Array(-1)
// Error: error generico, el que usas tu mismo con throw   ----------------------------------> throw new Error("algo fallo")
//
// IMPORTANTE: a diferencia de Python, JavaScript NO lanza error en estos casos:
// console.log(5 / 0)              ---> Infinity  (no hay ZeroDivisionError)
// console.log([1, 2, 3][10])      ---> undefined (no hay IndexError)
// console.log({ a: 1 }.b)         ---> undefined (no hay KeyError)
// console.log(5 + "hola")         ---> "5hola"   (no hay TypeError por sumar tipos distintos)
// console.log(Number("hola"))     ---> NaN       (no hay ValueError)
// Por eso hay que validar tu mismo (Number.isNaN, comparar con undefined, etc.)

//-----------------------------TRY / CATCH------------------------------------------
//  --Se usa para manejar excepciones y evitar que el programa se detenga--
// try {
//     const datos = JSON.parse("{mal");
//     console.log(datos);
// } catch (error) {
//     console.log("Error:", error.message);
//     console.log(error.name)    ---> SyntaxError
// }
//
//     ----THROW: lanzar tus propios errores----
// function dividir(a, b) {
//     if (b === 0) {
//         throw new Error("No se puede dividir por cero");
//     }
//     return a / b;
// }
// try {
//     dividir(5, 0);
// } catch (error) {
//     console.log(error.message);   ---> No se puede dividir por cero
// }
//
//     ----Capturar un tipo de error especifico----
// try {
//     null.nombre;
// } catch (error) {
//     if (error instanceof TypeError) {
//         console.log("Es un TypeError");
//     } else {
//         throw error;   // si no es el que esperabas, vuelve a lanzarlo
//     }
// }

//----------------------------FINALLY-----------------------------------------------
//    ---finally se ejecuta SIEMPRE, haya habido error o no---
//    ---(JavaScript no tiene "else" en try/catch como Python)---
// try {
//     console.log("Intentando...");
//     JSON.parse("{mal");
// } catch (error) {
//     console.log("Algo salio mal");
// } finally {
//     console.log("Este mensaje aparece siempre.");
// }

//-------------------------------ARCHIVOS (NODE.JS)--------------------------------
// NOTA: los archivos se manejan con el modulo "fs" de Node.js.
//       En el navegador, JavaScript NO puede leer/escribir archivos del computador libremente (por seguridad).
// const fs = require("fs");
//
//                     -----ESCRIBIR EN UN ARCHIVO-----
// fs.writeFileSync("datos.txt", "Primera linea\nSegunda linea\n");
//   ---> crea el archivo si no existe. Si ya existe, lo SOBREESCRIBE completo (como "w" en Python)
// fs.appendFileSync("datos.txt", "Tercera linea\n");
//   ---> agrega al final sin borrar lo anterior (como "a" en Python)
// NOTA: \n es el salto de linea. Sin el, todo quedaria en una sola linea
//
//                     -----LEER UN ARCHIVO-----
//           ---Leer todo el contenido como un solo string---
// const contenido = fs.readFileSync("datos.txt", "utf8");
// console.log(contenido);
// NOTA: "utf8" es la codificacion. Sin ella, devuelve un Buffer (bytes) en vez de texto.
//
//          ---Leer linea por linea---
// const lineas = fs.readFileSync("datos.txt", "utf8").split("\n");
// for (const linea of lineas) {
//     console.log(linea.trim());
// }
//
//          ---Verificar si existe y manejar el error---
// console.log(fs.existsSync("datos.txt"))   ---> true / false
// try {
//     fs.readFileSync("no_existe.txt", "utf8");
// } catch (error) {
//     if (error.code === "ENOENT") {
//         console.log("El archivo no existe");   (ENOENT = el equivalente a FileNotFoundError)
//     }
// }
//
//          ---Version asincrona (recomendada en programas reales)---
// const fsp = require("fs/promises");
// async function leer() {
//     const contenido = await fsp.readFile("datos.txt", "utf8");
//     console.log(contenido);
// }
// leer();
// NOTA: las funciones Sync BLOQUEAN el programa mientras trabajan. Para scripts sencillos esta bien,
//       pero en servidores se usan las versiones asincronas (ver seccion de ASINCRONIA).

//-------------------------------CLASES-------------------------------------------
//       ---Son plantillas para crear objetos con atributos y metodos---
// class Personaje {
//     constructor(nombre, defensa, inteligencia, vida) {
//         this.nombre = nombre;
//         this.defensa = defensa;
//         this.inteligencia = inteligencia;
//         this.vida = vida;
//     }
//     presentarse() {
//         console.log(`Soy ${this.nombre} con ${this.vida} de vida`);
//     }
// }
// const miPersonaje = new Personaje("Nicolas", 50, 85, 100);
// console.log("El nombre del jugador es:", miPersonaje.nombre)   ---> Nicolas
// console.log("La vida del jugador es:", miPersonaje.vida)       ---> 100
// miPersonaje.presentarse()   ---> Soy Nicolas con 100 de vida
// NOTA: constructor() es el equivalente de __init__ y this es el equivalente de self.
//       Los metodos NO reciben this como parametro (en Python si recibian self).
//       Para crear un objeto SIEMPRE se usa new.
//
//       ----getters, setters, campos privados y static----
// class Cuenta {
//     #saldo = 0;                    // # = campo privado: solo accesible desde adentro de la clase
//     static banco = "Mi Banco";     // static = pertenece a la clase, no a cada objeto
//     depositar(monto) {
//         if (monto <= 0) throw new Error("Monto invalido");
//         this.#saldo += monto;
//     }
//     get saldo() {                  // getter: se usa como propiedad: cuenta.saldo
//         return this.#saldo;
//     }
// }
// const cuenta = new Cuenta();
// cuenta.depositar(100);
// console.log(cuenta.saldo)      ---> 100
// console.log(cuenta.#saldo)     ---> Error! SyntaxError (es privado)
// console.log(Cuenta.banco)      ---> Mi Banco

//-------------------------------HERENCIA-----------------------------------------
//  -crea una clase base y una clase derivada que hereda sus atributos y metodos-
// class Personaje {
//     constructor(nombre, defensa, inteligencia, vida) {
//         this.nombre = nombre;
//         this.defensa = defensa;
//         this.inteligencia = inteligencia;
//         this.vida = vida;
//     }
// }
// class Guerrero extends Personaje {
//     constructor(nombre, defensa, inteligencia, vida, fuerza) {
//         super(nombre, defensa, inteligencia, vida);   // llama al constructor de la clase padre
//         this.fuerza = fuerza;
//     }
//     atacar() {
//         console.log(`${this.nombre} ataca con fuerza ${this.fuerza}`);
//     }
// }
// const guerrero = new Guerrero("Nicolas", 50, 85, 100, 90);
// guerrero.atacar()  ---> Nicolas ataca con fuerza 90
// NOTA: en el constructor de una clase hija, super() debe llamarse ANTES de usar this.
//       Una clase hija puede sobrescribir un metodo del padre y aun llamarlo con super.metodo().
// console.log(guerrero instanceof Personaje)   ---> true

//---------------------------------MODULOS-----------------------------------------
//       --Un modulo es un archivo que contiene codigo JavaScript--
//                --(funciones, clases, variables)--
//     --Y se puede usar en otros archivos por medio de importaciones--
// Hay DOS sistemas de modulos:
//
//   ---ES Modules (el estandar moderno: import / export)---
//   Para usarlos en Node: agrega  "type": "module"  en package.json (o usa la extension .mjs).
//   En el navegador: <script type="module" src="principal.js"></script>
// archivo 'ejemplo_modulo.js':
//    export function saludar() {
//        console.log("Hola desde el modulo");
//    }
//    export const VERSION = "1.0";
//    export default function principal() { ... }   // un solo export default por archivo
//
// archivo 'principal.js':
//    import principal, { saludar, VERSION } from "./ejemplo_modulo.js";
//    saludar()  ---> Hola desde el modulo
// NOTA: en rutas locales debes escribir "./" y la extension .js
//
//   ---CommonJS (el sistema clasico de Node: require / module.exports)---
// archivo 'ejemplo_modulo.js':
//    function saludar() {
//        console.log("Hola desde el modulo");
//    }
//    module.exports = { saludar };
//
// archivo 'principal.js':
//    const { saludar } = require("./ejemplo_modulo");
//    saludar()  ---> Hola desde el modulo
// NOTA: no mezcles ambos sistemas en el mismo proyecto sin saber lo que haces.

//-----------------------FORMAS DE IMPORTAR MODULOS (ES MODULES)------------------
//     ---Importar solo lo que necesitas---
// import { saludar, VERSION } from "./ejemplo_modulo.js";
//
//     ---Importar TODO con un nombre (como "import modulo" en Python)---
// import * as modulo from "./ejemplo_modulo.js";
// modulo.saludar();
//
//          ---Importar con alias---
// import { saludar as decirHola } from "./ejemplo_modulo.js";
//
//          ---Importar el export default (sin llaves)---
// import principal from "./ejemplo_modulo.js";
//
//          ---Modulos integrados de Node (con ES Modules)---
// import fs from "fs";
// import path from "node:path";

//------------------------OBJETOS INTEGRADOS DE JAVASCRIPT-------------------------
//   --JavaScript trae objetos listos para usar, SIN importar nada--
// Math:
// console.log(Math.sqrt(16))        ---> 4 (raiz cuadrada)
// console.log(Math.PI)              ---> 3.141592653589793
// console.log(Math.round(4.6))      ---> 5
// console.log(Math.floor(4.9))      ---> 4 (redondea hacia abajo)
// console.log(Math.ceil(4.1))       ---> 5 (redondea hacia arriba)
// console.log(Math.max(1, 5, 3))    ---> 5
// console.log(Math.min(1, 5, 3))    ---> 1
// console.log(Math.abs(-7))         ---> 7
// console.log(Math.random())        ---> decimal aleatorio entre 0 (incluido) y 1 (NO incluido)
//
// Entero aleatorio entre 1 y 10:
// console.log(Math.floor(Math.random() * 10) + 1)
// Elegir un elemento al azar:
// const colores = ["rojo", "verde", "azul"];
// console.log(colores[Math.floor(Math.random() * colores.length)])
// NOTA: Math.random() NO es seguro para criptografia (contrasenas, tokens). Para eso se usa crypto.randomInt()
//
// Date (fechas y horas):
// const ahora = new Date();
// console.log(ahora)                    ---> fecha y hora actual
// console.log(ahora.getFullYear())      ---> 2026
// console.log(ahora.getMonth())         ---> OJO: los meses van de 0 (enero) a 11 (diciembre)
// console.log(ahora.getDate())          ---> dia del mes (1-31)
// console.log(ahora.toISOString())      ---> "2026-10-14T15:30:00.000Z" (formato estandar)
// console.log(Date.now())               ---> milisegundos desde 1970 (util para medir tiempos)
//
// JSON (formato de texto para intercambiar datos, MUY usado en APIs):
// const persona = { nombre: "Nicolas", edad: 20 };
// const texto = JSON.stringify(persona);   ---> '{"nombre":"Nicolas","edad":20}' (objeto -> string)
// const objeto = JSON.parse(texto);        ---> { nombre: 'Nicolas', edad: 20 }  (string -> objeto)
// console.log(JSON.stringify(persona, null, 2))   ---> version con sangria, mas legible

//-------------------------------ARROW FUNCTIONS-----------------------------------
//       ---Funciones de sintaxis corta (parecidas a lambda, pero mas potentes)---
// const suma = (a, b) => a + b;
// console.log(suma(5, 3))  ---> 8
//
// Variantes:
// const doble = x => x * 2;              // un solo parametro: los parentesis son opcionales
// const saludar = () => "Hola";          // sin parametros: parentesis vacios
// const sumar = (a, b) => {              // varias lineas: llaves y return explicito
//     const resultado = a + b;
//     return resultado;
// };
// const crearObjeto = () => ({ a: 1 }); // para devolver un objeto, enciérralo en parentesis
// NOTA: una arrow function sin llaves devuelve el resultado automaticamente (return implicito).
// NOTA: las arrow functions NO tienen su propio this: heredan el del lugar donde se crearon.

//--------------------------------FOREACH Y MAP------------------------------------
//       ---forEach() ejecuta una funcion por cada elemento (no devuelve nada)---
// [1, 2, 3].forEach((n) => console.log(n * 2));   ---> 2, 4, 6
//
//       ---map() aplica una funcion a cada elemento y devuelve un array NUEVO---
// const numeros = [1, 2, 3, 4, 5];
// const cuadrados = numeros.map((x) => x ** 2);
// console.log(cuadrados)  ---> [1, 4, 9, 16, 25]
// NOTA: en JS, map es un metodo del array (numeros.map(...)), no una funcion suelta, y ya devuelve un array
//       (no hace falta convertirlo con list() como en Python).

//--------------------------------FILTER-------------------------------------------
//       ---filter() filtra elementos de un array segun una condicion---
// const numeros = [1, 2, 3, 4, 5];
// const pares = numeros.filter((x) => x % 2 === 0);
// console.log(pares)  ---> [2, 4]

//--------------------------------REDUCE-------------------------------------------
//   ---reduce() combina todos los elementos en UN solo valor (suma, maximo, objeto, etc.)---
// const numeros = [1, 2, 3, 4, 5];
// const total = numeros.reduce((acumulador, actual) => acumulador + actual, 0);
// console.log(total)  ---> 15
// NOTA: el 0 del final es el valor inicial del acumulador. Siempre ponlo.

//------------------------OTROS METODOS DE ARRAYS UTILES---------------------------
// const numeros = [1, 2, 3, 4, 5];
// console.log(numeros.find((x) => x > 3))        ---> 4 (primer elemento que cumple, o undefined)
// console.log(numeros.findIndex((x) => x > 3))   ---> 3 (su posicion, o -1)
// console.log(numeros.some((x) => x > 4))        ---> true (al menos UNO cumple)
// console.log(numeros.every((x) => x > 0))       ---> true (TODOS cumplen)
// console.log([[1, 2], [3, 4]].flat())           ---> [1, 2, 3, 4] (aplana un nivel)
// console.log(Array.from("hola"))                ---> ['h', 'o', 'l', 'a']
// console.log(Array.from({ length: 5 }, (_, i) => i + 1))  ---> [1, 2, 3, 4, 5] (el "range" de JS)
//
// Encadenar metodos (muy comun):
// const resultado = [1, 2, 3, 4, 5, 6]
//     .filter((x) => x % 2 === 0)   // [2, 4, 6]
//     .map((x) => x * 10);          // [20, 40, 60]
// console.log(resultado)   ---> [20, 40, 60]

//------------------------------ASINCRONIA-----------------------------------------
//   ---JavaScript ejecuta UNA cosa a la vez (un solo hilo), pero puede "dejar pendientes"---
//   ---tareas lentas (red, archivos, temporizadores) y seguir con lo demas---
// console.log("1");
// setTimeout(() => console.log("2"), 1000);   // se ejecuta dentro de 1000 ms
// console.log("3");
//   ---> 1, 3, 2   (el "2" espera, el programa NO se detiene)
//
//                  ----CALLBACKS----
//   ---una funcion que se pasa a otra para que se ejecute cuando termine algo---
// function esperar(ms, callback) {
//     setTimeout(callback, ms);
// }
// esperar(500, () => console.log("Listo"));
// NOTA: muchos callbacks anidados crean el "callback hell" (codigo dificil de leer). Para eso existen las Promesas.
//
//                  ----PROMISES (PROMESAS)----
//   ---un objeto que representa un resultado futuro. Estados: pending, fulfilled, rejected---
// const promesa = new Promise((resolve, reject) => {
//     setTimeout(() => resolve("Datos listos"), 1000);
//     // si algo falla: reject(new Error("fallo"))
// });
// promesa
//     .then((resultado) => console.log(resultado))   ---> Datos listos
//     .catch((error) => console.log(error.message))  // se ejecuta si hay rechazo
//     .finally(() => console.log("Termino"));
//
//                  ----ASYNC / AWAIT----
//   ---forma moderna de escribir codigo asincrono, se lee como codigo normal---
// function esperar(ms) {
//     return new Promise((resolve) => setTimeout(resolve, ms));
// }
// async function main() {
//     console.log("Inicio");
//     await esperar(1000);        // pausa DENTRO de esta funcion hasta que la promesa termine
//     console.log("Paso 1 segundo");
// }
// main();
// NOTA: await solo se puede usar dentro de una funcion async (o en el nivel superior de un ES Module).
// NOTA: una funcion async SIEMPRE devuelve una Promise.
//
//             ----Manejar errores con async/await----
// async function obtenerDatos() {
//     try {
//         const respuesta = await fetch("https://api.ejemplo.com/datos");
//         if (!respuesta.ok) {
//             throw new Error(`HTTP ${respuesta.status}`);   // fetch NO lanza error en 404/500, hay que revisar ok
//         }
//         const datos = await respuesta.json();
//         console.log(datos);
//     } catch (error) {
//         console.log("Error:", error.message);
//     }
// }
//
//             ----Varias promesas a la vez----
// const [a, b] = await Promise.all([fetch(url1), fetch(url2)]);   // espera a que TODAS terminen
// Promise.race([...])         ---> la primera que termine
// Promise.allSettled([...])   ---> espera a todas, sin importar si fallan
//
// fetch(): hace peticiones HTTP (disponible en navegadores y en Node 18+)
// const respuesta = await fetch(url, {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify({ nombre: "Nicolas" }),
// });

//-------------------------------DOM (NAVEGADOR)-----------------------------------
//   ---El DOM es la representacion del HTML como objetos que JavaScript puede modificar---
//   ---Esta seccion SOLO funciona en el navegador (en Node no existe document)---
//
// Seleccionar elementos:
// const titulo = document.getElementById("titulo");
// const boton = document.querySelector(".boton");        // el primero que coincida (selector CSS)
// const items = document.querySelectorAll("li");         // TODOS los que coincidan (NodeList)
//
// Modificar contenido, atributos y estilos:
// titulo.textContent = "Nuevo titulo";    // cambia el texto (seguro)
// titulo.innerHTML = "<b>Hola</b>";       // interpreta HTML (CUIDADO: no lo uses con datos del usuario, riesgo de XSS)
// titulo.classList.add("activo");         // tambien: remove, toggle, contains
// titulo.setAttribute("title", "Info");
// titulo.style.color = "red";
//
// Crear y agregar elementos:
// const nuevo = document.createElement("p");
// nuevo.textContent = "Soy nuevo";
// document.body.appendChild(nuevo);
//
// Eventos:
// boton.addEventListener("click", (evento) => {
//     console.log("Click!", evento.target);
// });
// Eventos comunes: click, input, change, submit, keydown, mouseover, DOMContentLoaded
// NOTA: en formularios usa evento.preventDefault() para evitar que la pagina se recargue al enviar.
// NOTA: coloca el <script> al final del body (o usa defer) para que el HTML ya exista cuando se ejecute.

//-------------------------BUENAS PRACTICAS Y TRAMPAS COMUNES----------------------
// 1. Usa const por defecto, let cuando necesites reasignar, y nunca var.
// 2. Compara siempre con === y !== (nunca == ni !=).
// 3. Los strings que vienen de input/prompt son texto: conviertelos con Number() antes de operar.
// 4. Los indices negativos en arrays no funcionan con []: usa .at(-1).
// 5. Los errores en JS son silenciosos con frecuencia (undefined, NaN, Infinity): valida tus datos.
// 6. sort() sin funcion de comparacion ordena como texto.
// 7. const no hace inmutable el contenido de arrays/objetos.
// 8. Copiar con = copia la REFERENCIA, no el contenido. Usa [...array] o {...objeto} para copiar.
// 9. Activa el modo estricto con "use strict"; al inicio del archivo (los modulos ES ya lo tienen):
//    convierte varios errores silenciosos en errores reales.