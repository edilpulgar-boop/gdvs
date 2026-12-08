// ---- exercises ----
// ---- helpers para ejercicios procedurales ----
function randInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }
function randFloat1(min, max) { return Math.round((Math.random() * (max - min) + min) * 10) / 10; }
function pickRandom(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
function computeExpected(code) {
  const lines = [];
  const interp = new Interpreter((msg, isErr) => { if (!isErr) lines.push(msg); });
  interp.run(code);
  return lines.join('\n').trim();
}

const variablesGenerators = [
  // ---- migrated originals (facil: 6) ----
  { id: 'variables-1', difficulty: 'facil', title: L('Declarar e imprimir', 'Declare and print'), build: () => ({
    prompt: L(`Guarda el texto <code>"Hola GDScript"</code> en una variable y muéstralo en la consola.`, `Store the text <code>"Hola GDScript"</code> in a variable and show it in the console.`),
    code: 'var mensaje = "Hola GDScript"\nprint(mensaje)' }) },
  { id: 'variables-2', difficulty: 'facil', title: L('Suma de dos variables', 'Sum of two variables'), build: () => ({
    prompt: L(`Guarda los números 8 y 15 en dos variables y muestra su suma.`, `Store the numbers 8 and 15 in two variables and show their sum.`),
    code: 'var a = 8\nvar b = 15\nprint(a + b)' }) },
  { id: 'variables-3', difficulty: 'facil', title: L('Intercambiar valores', 'Swapping values'), build: () => ({
    prompt: L(`Guarda 3 en una variable <code>x</code> y 9 en otra <code>y</code>. Muestra primero el valor de <code>y</code> y después el de <code>x</code>, cada uno en su propia línea.`, `Store 3 in a variable <code>x</code> and 9 in another one <code>y</code>. First show the value of <code>y</code>, then the value of <code>x</code>, each on its own line.`),
    code: 'var x = 3\nvar y = 9\nprint(y)\nprint(x)' }) },
  { id: 'variables-6', difficulty: 'facil', title: L('Multiplicación simple', 'Simple multiplication'), build: () => ({
    prompt: L(`Guarda los números 6 y 7 en dos variables y muestra su producto.`, `Store the numbers 6 and 7 in two variables and show their product.`),
    code: 'var a = 6\nvar b = 7\nprint(a * b)' }) },
  { id: 'variables-7', difficulty: 'facil', title: L('Asignación compuesta', 'Compound assignment'), build: () => ({
    prompt: L(`Guarda 10 en una variable, aumenta su valor en 5 (sobre la misma variable) y muestra el resultado.`, `Store 10 in a variable, increase its value by 5 (on the same variable) and show the result.`),
    code: 'var contador = 10\ncontador += 5\nprint(contador)' }) },
  { id: 'variables-9', difficulty: 'facil', title: L('Valor absoluto', 'Absolute value'), build: () => ({
    prompt: L(`Guarda -15 en una variable y muestra su valor absoluto (el número sin signo).`, `Store -15 in a variable and show its absolute value (the number without its sign).`),
    code: 'var n = -15\nprint(abs(n))' }) },
  // ---- migrated originals (medio: 4) ----
  { id: 'variables-4', difficulty: 'medio', title: L('Concatenar texto', 'Concatenating text'), build: () => ({
    prompt: L(`Guarda el nombre <code>"Luna"</code> y la edad 12 en dos variables. Muestra, en una sola línea, exactamente <code>Luna tiene 12 años</code>, armando la frase con esas variables.`, `Store the name <code>"Luna"</code> and the age 12 in two variables. Show, on a single line, exactly <code>Luna tiene 12 años</code>, building the sentence from those variables.`),
    code: 'var nombre = "Luna"\nvar edad = 12\nprint(nombre, " tiene ", edad, " años")' }) },
  { id: 'variables-5', difficulty: 'medio', title: L('Tipo de dato', 'Data type'), build: () => ({
    prompt: L(`Guarda el número <code>3.5</code> en una variable y muestra su tipo de dato (usa la función del motor que informa el tipo de un valor).`, `Store the number <code>3.5</code> in a variable and show its data type (use the engine function that reports the type of a value).`),
    code: 'var valor = 3.5\nprint(typeof(valor))' }) },
  { id: 'variables-8', difficulty: 'medio', title: L('Conversión de tipo', 'Type conversion'), build: () => ({
    prompt: L(`Guarda el texto <code>"42"</code> en una variable. Conviértelo a número entero, súmale 8 y muestra el resultado.`, `Store the text <code>"42"</code> in a variable. Convert it to an integer, add 8 to it and show the result.`),
    code: 'var texto = "42"\nprint(int(texto) + 8)' }) },
  { id: 'variables-10', difficulty: 'medio', title: L('Booleanos combinados', 'Combined booleans'), build: () => ({
    prompt: L(`Guarda <code>true</code> en una variable <code>activo</code> y 5 en <code>nivel</code>. Muestra si el personaje está activo <b>y además</b> su nivel es mayor que 3.`, `Store <code>true</code> in a variable <code>activo</code> and 5 in <code>nivel</code>. Show whether the character is active <b>and also</b> its level is greater than 3.`),
    code: 'var activo = true\nvar nivel = 5\nprint(activo and nivel > 3)' }) },

  // ---- new facil (4) ----
  { id: 'variables-11', difficulty: 'facil', title: L('Resta de variables', 'Subtracting variables'), build: () => {
    const a = randInt(20, 60), b = randInt(1, 19);
    return { prompt: L(`Guarda ${a} y ${b} en dos variables y muestra la resta del primero menos el segundo.`, `Store ${a} and ${b} in two variables and show the first minus the second.`),
      code: `var a = ${a}\nvar b = ${b}\nprint(a - b)` };
  } },
  { id: 'variables-12', difficulty: 'facil', title: L('Tamaño de un texto', 'Length of a string'), build: () => {
    const palabra = pickRandom(['dragón', 'espada', 'castillo', 'aventura', 'mapa']);
    return { prompt: L(`Guarda la palabra <code>"${palabra}"</code> en una variable y muestra cuántos caracteres tiene.`, `Store the word <code>"${palabra}"</code> in a variable and show how many characters it has.`),
      code: `var palabra = "${palabra}"\nprint(palabra.length())` };
  } },
  { id: 'variables-13', difficulty: 'facil', title: L('Booleano directo', 'Direct boolean'), build: () => {
    const val = pickRandom([true, false]);
    return { prompt: L(`Guarda el valor booleano <code>${val}</code> en una variable y muéstralo.`, `Store the boolean value <code>${val}</code> in a variable and show it.`),
      code: `var encendido = ${val}\nprint(encendido)` };
  } },
  { id: 'variables-14', difficulty: 'facil', title: L('Menor entre dos', 'Smaller of two'), build: () => {
    const a = randInt(1, 50), b = randInt(1, 50);
    return { prompt: L(`Guarda ${a} y ${b} en dos variables y muestra el menor de los dos.`, `Store ${a} and ${b} in two variables and show the smaller one.`),
      code: `var a = ${a}\nvar b = ${b}\nprint(min(a, b))` };
  } },

  // ---- new medio (6) ----
  { id: 'variables-15', difficulty: 'medio', title: L('División entera', 'Integer division'), build: () => {
    const a = randInt(20, 99), b = randInt(2, 9);
    return { prompt: L(`Guarda ${a} y ${b} (dos enteros) y muestra el resultado de dividir el primero entre el segundo. Fíjate en qué pasa con los decimales: entre enteros, el resultado se trunca.`, `Store ${a} and ${b} (two integers) and show the result of dividing the first by the second. Notice what happens to the decimals: between integers, the result is truncated.`),
      code: `var a = ${a}\nvar b = ${b}\nprint(a / b)` };
  } },
  { id: 'variables-16', difficulty: 'medio', title: L('Redondear un valor', 'Rounding a value'), build: () => {
    const n = randFloat1(1, 20);
    return { prompt: L(`Guarda ${n} en una variable y muestra ese número redondeado al entero más cercano.`, `Store ${n} in a variable and show that number rounded to the nearest integer.`),
      code: `var n = ${n}\nprint(round(n))` };
  } },
  { id: 'variables-17', difficulty: 'medio', title: L('Asignaciones compuestas encadenadas', 'Chained compound assignments'), build: () => {
    const inicio = randInt(2, 10), suma = randInt(2, 8), mult = randInt(2, 4);
    return { prompt: L(`Guarda ${inicio} en una variable. Súmale ${suma} y luego multiplica el resultado por ${mult}, siempre modificando la misma variable. Muestra el resultado final.`, `Store ${inicio} in a variable. Add ${suma} to it and then multiply the result by ${mult}, always modifying the same variable. Show the final result.`),
      code: `var valor = ${inicio}\nvalor += ${suma}\nvalor *= ${mult}\nprint(valor)` };
  } },
  { id: 'variables-18', difficulty: 'medio', title: L('Expresión ternaria', 'Ternary expression'), build: () => {
    const n = randInt(-10, 10);
    return { prompt: L(`Guarda ${n} en una variable. En una sola línea de código, muestra <code>positivo</code> si el número es 0 o mayor, o <code>negativo</code> si es menor que 0.`, `Store ${n} in a variable. In a single line of code, show <code>positivo</code> if the number is 0 or greater, or <code>negativo</code> if it is less than 0.`),
      code: `var n = ${n}\nprint("positivo" if n >= 0 else "negativo")` };
  } },
  { id: 'variables-19', difficulty: 'medio', title: L('Convertir texto a decimal', 'Converting a string to a float'), build: () => {
    const texto = randFloat1(1, 50).toString();
    const suma = randInt(1, 10);
    return { prompt: L(`Guarda el texto <code>"${texto}"</code> en una variable. Conviértelo a número decimal, súmale ${suma} y muestra el resultado.`, `Store the text <code>"${texto}"</code> in a variable. Convert it to a decimal number, add ${suma} to it and show the result.`),
      code: `var texto = "${texto}"\nprint(float(texto) + ${suma})` };
  } },
  { id: 'variables-20', difficulty: 'medio', title: L('Comparar mayor o igual', 'Greater than or equal comparison'), build: () => {
    const puntaje = randInt(0, 100), meta = randInt(0, 100);
    return { prompt: L(`Guarda ${puntaje} como puntaje y ${meta} como meta. Muestra si el puntaje alcanza o supera la meta (<code>true</code> o <code>false</code>).`, `Store ${puntaje} as the score and ${meta} as the goal. Show whether the score reaches or exceeds the goal (<code>true</code> or <code>false</code>).`),
      code: `var puntaje = ${puntaje}\nvar meta = ${meta}\nprint(puntaje >= meta)` };
  } },

  // ---- new dificil (10) ----
  { id: 'variables-21', difficulty: 'dificil', title: L('Ternario anidado', 'Nested ternary'), build: () => {
    const n = randInt(0, 100);
    return { prompt: L(`Guarda ${n} en una variable. En una sola línea de código, muestra <code>alto</code> si es mayor que 70, <code>medio</code> si es mayor que 30, o <code>bajo</code> en cualquier otro caso.`, `Store ${n} in a variable. In a single line of code, show <code>alto</code> if it is greater than 70, <code>medio</code> if it is greater than 30, or <code>bajo</code> otherwise.`),
      code: `var n = ${n}\nprint("alto" if n > 70 else ("medio" if n > 30 else "bajo"))` };
  } },
  { id: 'variables-22', difficulty: 'dificil', title: L('Formatear con %', 'Formatting with %'), build: () => {
    const nombre = pickRandom(['Ana', 'Kai', 'Sol']);
    const puntos = randInt(1, 999);
    return { prompt: L(`Guarda el nombre <code>"${nombre}"</code> y los puntos ${puntos}. Muestra exactamente <code>${nombre} tiene ${puntos} puntos</code>, armando el texto con el formato de marcadores de GDScript (valores insertados dentro de un texto).`, `Store the name <code>"${nombre}"</code> and the points ${puntos}. Show exactly <code>${nombre} tiene ${puntos} puntos</code>, building the text with GDScript's placeholder formatting (values inserted into a string).`),
      code: `var nombre = "${nombre}"\nvar puntos = ${puntos}\nprint("%s tiene %d puntos" % [nombre, puntos])` };
  } },
  { id: 'variables-23', difficulty: 'dificil', title: L('Repartir un array en variables', 'Unpacking an array into variables'), build: () => {
    const a = randInt(1, 50), b = randInt(1, 50);
    return { prompt: L(`Reparte un array con los valores ${a} y ${b} en dos variables, <code>x</code> e <code>y</code>, en una sola línea de código. Muestra la suma de ambas.`, `Unpack an array holding the values ${a} and ${b} into two variables, <code>x</code> and <code>y</code>, in a single line of code. Show the sum of both.`),
      code: `var x, y = [${a}, ${b}]\nprint(x + y)` };
  } },
  { id: 'variables-24', difficulty: 'dificil', title: L('Lógica combinada con not', 'Combined logic with not'), build: () => {
    const a = pickRandom([true, false]), b = pickRandom([true, false]);
    return { prompt: L(`Guarda ${a} y ${b} (dos booleanos). Evalúa: «no a, y b, o no b» (respeta la precedencia: primero <code>not</code>, luego <code>and</code>, al final <code>or</code>) y muestra el resultado.`, `Store ${a} and ${b} (two booleans). Evaluate: "not a, and b, or not b" (respect precedence: <code>not</code> first, then <code>and</code>, finally <code>or</code>) and show the result.`),
      code: `var a = ${a}\nvar b = ${b}\nprint(not a and b or not b)` };
  } },
  { id: 'variables-25', difficulty: 'dificil', title: L('Truncar un decimal a entero', 'Truncating a float to an integer'), build: () => {
    const n = randFloat1(1, 99);
    return { prompt: L(`Guarda ${n} (un decimal) y muestra su conversión a entero. Observa si el decimal se redondea o simplemente se descarta.`, `Store ${n} (a decimal) and show its conversion to an integer. Notice whether the decimal part is rounded or simply dropped.`),
      code: `var n = ${n}\nprint(int(n))` };
  } },
  { id: 'variables-26', difficulty: 'dificil', title: L('Encadenar métodos de texto', 'Chaining string methods'), build: () => {
    const frase = pickRandom(['hola mundo', 'gdscript es genial', 'godot engine']);
    return { prompt: L(`Guarda la frase <code>"${frase}"</code> en una variable. Muestra sus primeros 5 caracteres, pero en mayúsculas.`, `Store the phrase <code>"${frase}"</code> in a variable. Show its first 5 characters, but in uppercase.`),
      code: `var frase = "${frase}"\nprint(frase.to_upper().substr(0, 5))` };
  } },
  { id: 'variables-27', difficulty: 'dificil', title: L('Comparar tipos distintos', 'Comparing different types'), build: () => {
    const n = randInt(1, 20);
    return { prompt: L(`Guarda el número ${n} en una variable, y ese mismo valor escrito como texto (<code>"${n}"</code>) en otra. Muestra si ambas variables son del mismo tipo de dato.`, `Store the number ${n} in a variable, and that same value written as text (<code>"${n}"</code>) in another one. Show whether both variables have the same data type.`),
      code: `var n = ${n}\nvar texto = "${n}"\nprint(typeof(n) == typeof(texto))` };
  } },
  { id: 'variables-28', difficulty: 'dificil', title: L('Separar y volver a unir texto', 'Splitting and rejoining a string'), build: () => {
    const frase = pickRandom(['uno dos tres', 'sol luna estrella', 'rojo verde azul']);
    return { prompt: L(`Guarda la frase <code>"${frase}"</code>. Sepárala en palabras, guarda esas palabras en una variable <code>partes</code> y muestra las palabras unidas con guiones (<code>-</code>) en lugar de espacios.`, `Store the phrase <code>"${frase}"</code>. Split it into words, store those words in a variable <code>partes</code> and show the words joined with hyphens (<code>-</code>) instead of spaces.`),
      code: `var frase = "${frase}"\nvar partes = frase.split(" ")\nprint(partes.join("-"))` };
  } },
  { id: 'variables-29', difficulty: 'dificil', title: L('Máximo de un conjunto', 'Maximum of a set'), build: () => {
    const a = randInt(1, 30), b = randInt(1, 30), c = randInt(1, 30);
    return { prompt: L(`Guarda ${a}, ${b} y ${c} en tres variables y muestra el mayor de los tres.`, `Store ${a}, ${b} and ${c} in three variables and show the largest of the three.`),
      code: `var a = ${a}\nvar b = ${b}\nvar c = ${c}\nprint(max(a, b, c))` };
  } },
  { id: 'variables-30', difficulty: 'dificil', title: L('Precedencia de operadores', 'Operator precedence'), build: () => {
    const a = randInt(2, 9), b = randInt(2, 9), c = randInt(2, 9);
    return { prompt: L(`Guarda ${a}, ${b} y ${c} en tres variables. Calcula <i>a + b × c − (a módulo b)</i> y muestra el resultado, respetando la precedencia de operadores.`, `Store ${a}, ${b} and ${c} in three variables. Compute <i>a + b × c − (a modulo b)</i> and show the result, respecting operator precedence.`),
      code: `var a = ${a}\nvar b = ${b}\nvar c = ${c}\nprint(a + b * c - a % b)` };
  } },

  // ---- new experto (10) ----
  { id: 'variables-31', difficulty: 'experto', title: L('Diccionario anidado en una variable', 'Nested dictionary in a variable'), build: () => {
    const nombre = pickRandom(['Rex', 'Nova', 'Zeta']);
    const nivel = randInt(1, 20);
    return { prompt: L(`Crea un diccionario <code>heroe</code> con el nombre <code>"${nombre}"</code> y, dentro de él, otro diccionario de estadísticas con el nivel ${nivel}. Muestra el nivel accediendo desde <code>heroe</code>.`, `Create a dictionary <code>heroe</code> with the name <code>"${nombre}"</code> and, inside it, another dictionary of stats holding the level ${nivel}. Show the level by accessing it from <code>heroe</code>.`),
      code: `var heroe = {"nombre": "${nombre}", "stats": {"nivel": ${nivel}}}\nprint(heroe["stats"]["nivel"])` };
  } },
  { id: 'variables-32', difficulty: 'experto', title: L('Array dentro de un array', 'Array inside an array'), build: () => {
    const a = randInt(1, 9), b = randInt(1, 9);
    return { prompt: L(`Crea una tabla (un array de arrays) con dos filas: la primera con <code>1, 2</code> y la segunda con <code>${a}, ${b}</code>. Muestra el valor de la segunda fila, segunda columna.`, `Create a table (an array of arrays) with two rows: the first with <code>1, 2</code> and the second with <code>${a}, ${b}</code>. Show the value in the second row, second column.`),
      code: `var tablero = [[1, 2], [${a}, ${b}]]\nprint(tablero[1][1])` };
  } },
  { id: 'variables-33', difficulty: 'experto', title: L('Guardar una función en una variable', 'Storing a function in a variable'), build: () => {
    const a = randInt(1, 9), b = randInt(1, 9), c = randInt(1, 9);
    return { prompt: L(`Crea una función que duplique un número y guárdala en una variable (sin llamarla). Con ella, muestra un nuevo array con todos los valores de <code>[${a}, ${b}, ${c}]</code> duplicados.`, `Create a function that doubles a number and store it in a variable (without calling it). Use it to show a new array with every value of <code>[${a}, ${b}, ${c}]</code> doubled.`),
      code: `func doblar(n):\n    return n * 2\nvar operacion = doblar\nvar numeros = [${a}, ${b}, ${c}]\nprint(numeros.map(operacion))` };
  } },
  { id: 'variables-34', difficulty: 'experto', title: L('Conversión mixta con texto', 'Mixed conversion with strings'), build: () => {
    const flag = pickRandom([true, false]);
    const val = randFloat1(1, 9);
    return { prompt: L(`Guarda el booleano <code>${flag}</code> y el número <code>${val}</code> en dos variables. Muestra ambos como texto en una sola línea, separados por <code> / </code>.`, `Store the boolean <code>${flag}</code> and the number <code>${val}</code> in two variables. Show both as text on a single line, separated by <code> / </code>.`),
      code: `var activo = ${flag}\nvar medida = ${val}\nprint(str(activo) + " / " + str(medida))` };
  } },
  { id: 'variables-35', difficulty: 'experto', title: L('Orden de evaluación con reasignación', 'Evaluation order with reassignment'), build: () => {
    const inicio = randInt(1, 10);
    return { prompt: L(`Guarda ${inicio} en <code>x</code> y muéstralo. Luego suma <code>x</code> consigo misma, guarda el resultado en <code>x</code> y muéstralo. Por último multiplica <code>x</code> por sí misma, guarda el resultado y muéstralo. Deben verse tres líneas.`, `Store ${inicio} in <code>x</code> and show it. Then add <code>x</code> to itself, store the result in <code>x</code> and show it. Finally multiply <code>x</code> by itself, store the result and show it. Three lines should appear.`),
      code: `var x = ${inicio}\nprint(x)\nx = x + x\nprint(x)\nx = x * x\nprint(x)` };
  } },
  { id: 'variables-36', difficulty: 'experto', title: L('Texto con salto de línea', 'String with a line break'), build: () => {
    const a = pickRandom(['Fuego', 'Hielo', 'Rayo']);
    const b = pickRandom(['Ataque', 'Defensa', 'Velocidad']);
    return { prompt: L(`Guarda en una variable un texto de dos líneas: <code>${a}</code> y <code>${b}</code>, separados por un salto de línea (se escribe <code>\\n</code> dentro del texto). Muéstralo con una única instrucción de impresión.`, `Store in a variable a two-line text: <code>${a}</code> and <code>${b}</code>, separated by a line break (written <code>\\n</code> inside the text). Show it with a single print instruction.`),
      code: `var linea = "${a}\\n${b}"\nprint(linea)` };
  } },
  { id: 'variables-37', difficulty: 'experto', title: L('Valor absoluto de una resta', 'Absolute value of a difference'), build: () => {
    const a = randInt(1, 100), b = randInt(1, 100);
    return { prompt: L(`Guarda ${a} y ${b} en dos variables. Muestra la distancia entre ambos (la diferencia siempre positiva, sin importar cuál sea el mayor).`, `Store ${a} and ${b} in two variables. Show the distance between them (the difference, always positive, no matter which one is bigger).`),
      code: `var a = ${a}\nvar b = ${b}\nprint(abs(a - b))` };
  } },
  { id: 'variables-38', difficulty: 'experto', title: L('Comparación encadenada con and/or', 'Chained comparison with and/or'), build: () => {
    const edad = randInt(0, 100);
    const tieneEntrada = pickRandom([true, false]);
    return { prompt: L(`Guarda la edad ${edad} y si tiene entrada: <code>${tieneEntrada}</code>. Muestra si puede pasar: debe ser mayor de edad <b>o</b> tener entrada, <b>y además</b> tener menos de 90 años.`, `Store the age ${edad} and whether they have a ticket: <code>${tieneEntrada}</code>. Show whether they may enter: they must be an adult <b>or</b> have a ticket, <b>and also</b> be younger than 90.`),
      code: `var edad = ${edad}\nvar tiene_entrada = ${tieneEntrada}\nprint((edad >= 18 or tiene_entrada) and edad < 90)` };
  } },
  { id: 'variables-39', difficulty: 'experto', title: L('Reemplazar texto', 'Replacing text'), build: () => {
    const opciones = [
      { original: 'gato negro', buscar: 'negro', reemplazo: 'blanco' },
      { original: 'perro café', buscar: 'café', reemplazo: 'gris' },
      { original: 'ave azul', buscar: 'azul', reemplazo: 'roja' },
    ];
    const { original, buscar, reemplazo } = pickRandom(opciones);
    return { prompt: L(`Guarda el texto <code>"${original}"</code> y muestra ese mismo texto cambiando <code>"${buscar}"</code> por <code>"${reemplazo}"</code>.`, `Store the text <code>"${original}"</code> and show that same text with <code>"${buscar}"</code> replaced by <code>"${reemplazo}"</code>.`),
      code: `var texto = "${original}"\nprint(texto.replace("${buscar}", "${reemplazo}"))` };
  } },
  { id: 'variables-40', difficulty: 'experto', title: L('Piso y techo combinados', 'Combined floor and ceiling'), build: () => {
    const n = randFloat1(1, 50);
    return { prompt: L(`Guarda ${n} en una variable. Muestra la diferencia entre su redondeo hacia arriba y su redondeo hacia abajo.`, `Store ${n} in a variable. Show the difference between rounding it up and rounding it down.`),
      code: `var n = ${n}\nprint(ceil(n) - floor(n))` };
  } },

  // ---- new maestro (10) ----
  { id: 'variables-41', difficulty: 'maestro', title: L('Cadena de conversiones', 'Chain of conversions'), build: () => {
    const n = randInt(1, 50);
    return { prompt: L(`Guarda ${n} en una variable. Conviértelo a decimal, luego a texto y finalmente de vuelta a entero; muestra el resultado.`, `Store ${n} in a variable. Convert it to a decimal, then to text and finally back to an integer; show the result.`),
      code: `var n = ${n}\nprint(int(str(float(n))))` };
  } },
  { id: 'variables-42', difficulty: 'maestro', title: L('Diccionario con array y acceso a método', 'Dictionary with an array and method access'), build: () => {
    const items = pickRandom([['espada', 'escudo'], ['poción', 'mapa'], ['arco', 'flecha']]);
    return { prompt: L(`Crea un diccionario <code>mochila</code> con una lista de objetos (<code>"${items[0]}"</code> y <code>"${items[1]}"</code>) y un peso de 5. Muestra la suma de la cantidad de objetos más el peso.`, `Create a dictionary <code>mochila</code> with a list of items (<code>"${items[0]}"</code> and <code>"${items[1]}"</code>) and a weight of 5. Show the number of items plus the weight.`),
      code: `var mochila = {"objetos": ["${items[0]}", "${items[1]}"], "peso": 5}\nprint(mochila["objetos"].size() + mochila["peso"])` };
  } },
  { id: 'variables-43', difficulty: 'maestro', title: L('Ternario dentro de un formateo', 'Ternary inside a format string'), build: () => {
    const vida = randInt(0, 100);
    return { prompt: L(`Guarda ${vida} como vida. Muestra <code>Estado: vivo</code> si es mayor que 0, o <code>Estado: muerto</code> si no, armando el texto con el formato de marcadores.`, `Store ${vida} as health. Show <code>Estado: vivo</code> if it is greater than 0, or <code>Estado: muerto</code> otherwise, building the text with placeholder formatting.`),
      code: `var vida = ${vida}\nprint("Estado: %s" % ["vivo" if vida > 0 else "muerto"])` };
  } },
  { id: 'variables-44', difficulty: 'maestro', title: L('Reasignar usando su propio valor formateado', 'Reassigning using its own value'), build: () => {
    const base = randInt(1, 20);
    return { prompt: L(`Guarda ${base} como puntaje. Duplícalo y réstale 1, modificando la misma variable. Muestra <code>Puntaje final: </code> seguido del valor.`, `Store ${base} as the score. Double it and subtract 1, modifying the same variable. Show <code>Puntaje final: </code> followed by the value.`),
      code: `var puntaje = ${base}\npuntaje = puntaje * 2 - 1\nprint("Puntaje final: " + str(puntaje))` };
  } },
  { id: 'variables-45', difficulty: 'maestro', title: L('Múltiples condiciones booleanas combinadas', 'Multiple combined boolean conditions'), build: () => {
    const a = randInt(0, 20), b = randInt(0, 20), c = randInt(0, 20);
    return { prompt: L(`Guarda ${a}, ${b} y ${c}. Muestra si se cumple alguna de estas dos situaciones: (a es mayor que b <b>y</b> b es mayor que c) <b>o</b> (a es igual a c <b>y</b> a no es mayor que b).`, `Store ${a}, ${b} and ${c}. Show whether either of these two situations holds: (a is greater than b <b>and</b> b is greater than c) <b>or</b> (a equals c <b>and</b> a is not greater than b).`),
      code: `var a = ${a}\nvar b = ${b}\nvar c = ${c}\nprint((a > b and b > c) or (a == c and not (a > b)))` };
  } },
  { id: 'variables-46', difficulty: 'maestro', title: L('Repartir y recombinar valores', 'Unpacking and recombining values'), build: () => {
    const a = randInt(1, 20), b = randInt(1, 20), c = randInt(1, 20);
    return { prompt: L(`Reparte un array con los valores ${a}, ${b} y ${c} en tres variables <code>x</code>, <code>y</code>, <code>z</code> en una sola línea. Muestra su promedio como división entera.`, `Unpack an array holding the values ${a}, ${b} and ${c} into three variables <code>x</code>, <code>y</code>, <code>z</code> in a single line. Show their average as an integer division.`),
      code: `var x, y, z = [${a}, ${b}, ${c}]\nprint((x + y + z) / 3)` };
  } },
  { id: 'variables-47', difficulty: 'maestro', title: L('Texto anidado con formateo múltiple', 'Nested string with multiple formatting'), build: () => {
    const nombre = pickRandom(['Iris', 'Draco', 'Nyx']);
    const nivel = randInt(1, 99);
    const clase = pickRandom(['Mago', 'Guerrero', 'Arquero']);
    return { prompt: L(`Guarda el nombre <code>"${nombre}"</code>, el nivel ${nivel} y la clase <code>"${clase}"</code>. Muestra exactamente <code>${nombre} (Nv. ${nivel}) - ${clase}</code>, armando el texto con el formato de marcadores.`, `Store the name <code>"${nombre}"</code>, the level ${nivel} and the class <code>"${clase}"</code>. Show exactly <code>${nombre} (Nv. ${nivel}) - ${clase}</code>, building the text with placeholder formatting.`),
      code: `var nombre = "${nombre}"\nvar nivel = ${nivel}\nvar clase = "${clase}"\nprint("%s (Nv. %d) - %s" % [nombre, nivel, clase])` };
  } },
  { id: 'variables-48', difficulty: 'maestro', title: L('Filtrar con una función guardada en variable', 'Filtering with a function stored in a variable'), build: () => {
    const vals = [randInt(-10, -1), randInt(1, 10), randInt(-10, -1), randInt(1, 10)];
    return { prompt: L(`Crea una función que diga si un número es positivo y guárdala en una variable. Úsala para filtrar el array <code>[${vals.join(', ')}]</code> y muestra solo los positivos.`, `Create a function that tells whether a number is positive and store it in a variable. Use it to filter the array <code>[${vals.join(', ')}]</code> and show only the positive ones.`),
      code: `func es_positivo(n):\n    return n > 0\nvar verificador = es_positivo\nvar numeros = [${vals.join(', ')}]\nprint(numeros.filter(verificador))` };
  } },
  { id: 'variables-49', difficulty: 'maestro', title: L('Encadenar substr, to_upper y longitud', 'Chaining substr, to_upper and length'), build: () => {
    const frase = pickRandom(['el dragón vuela alto', 'la princesa lee libros', 'el mago lanza hechizos']);
    return { prompt: L(`Guarda la frase <code>"${frase}"</code>. Toma 6 caracteres empezando en la posición 3, pásalos a mayúsculas y muestra cuántos caracteres tiene ese resultado.`, `Store the phrase <code>"${frase}"</code>. Take 6 characters starting at position 3, convert them to uppercase and show how many characters that result has.`),
      code: `var frase = "${frase}"\nprint(frase.substr(3, 6).to_upper().length())` };
  } },
  { id: 'variables-50', difficulty: 'maestro', title: L('Tres variables, dos condiciones ternarias', 'Three variables, two ternary conditions'), build: () => {
    const hp = randInt(0, 100), mp = randInt(0, 100);
    return { prompt: L(`Guarda ${hp} como HP y ${mp} como MP. En una sola instrucción de impresión muestra el estado de ambos con este formato: <code>HP:ok MP:bajo</code>, donde cada estado es <code>bajo</code> si el valor es menor que 30 y <code>ok</code> si no (hay un espacio antes de <code>MP</code> y ninguno después de los dos puntos).`, `Store ${hp} as HP and ${mp} as MP. With a single print instruction show the status of both in this format: <code>HP:ok MP:bajo</code>, where each status is <code>bajo</code> if the value is below 30 and <code>ok</code> otherwise (there is a space before <code>MP</code> and none after the colons).`),
      code: `var hp = ${hp}\nvar mp = ${mp}\nprint("HP:", "bajo" if hp < 30 else "ok", " MP:", "bajo" if mp < 30 else "ok")` };
  } },
];

const condicionalesGenerators = [
  // ---- migrated originals ----
  { id: 'condicionales-mayor-menor', difficulty: 'facil', title: L('Comparar con un número', 'Comparing with a number'), build: () => {
    const num = randInt(1, 50); const umbral = randInt(1, 50);
    return { prompt: L(`Guarda ${num} en una variable. Muestra <code>Mayor</code> si es mayor que ${umbral}, o <code>Menor o igual</code> en caso contrario.`, `Store ${num} in a variable. Show <code>Mayor</code> if it is greater than ${umbral}, or <code>Menor o igual</code> otherwise.`),
      code: `var num = ${num}\nif num > ${umbral}:\n    print("Mayor")\nelse:\n    print("Menor o igual")` };
  } },
  { id: 'condicionales-signo', difficulty: 'medio', title: L('Positivo, negativo o cero', 'Positive, negative or zero'), build: () => {
    const num = pickRandom([0, randInt(-30, -1), randInt(1, 30)]);
    return { prompt: L(`Guarda ${num} en una variable. Muestra <code>Positivo</code>, <code>Negativo</code> o <code>Cero</code> según corresponda.`, `Store ${num} in a variable. Show <code>Positivo</code>, <code>Negativo</code> or <code>Cero</code> as appropriate.`),
      code: `var num = ${num}\nif num > 0:\n    print("Positivo")\nelif num < 0:\n    print("Negativo")\nelse:\n    print("Cero")` };
  } },
  { id: 'condicionales-par-impar', difficulty: 'facil', title: L('Par o impar', 'Even or odd'), build: () => {
    const num = randInt(1, 100);
    return { prompt: L(`Guarda ${num} en una variable. Muestra <code>Par</code> si el número es par, o <code>Impar</code> si no.`, `Store ${num} in a variable. Show <code>Par</code> if the number is even, or <code>Impar</code> if not.`),
      code: `var num = ${num}\nif num % 2 == 0:\n    print("Par")\nelse:\n    print("Impar")` };
  } },
  { id: 'condicionales-rango-edad', difficulty: 'medio', title: L('Rango de edad', 'Age range'), build: () => {
    const edad = randInt(1, 90);
    return { prompt: L(`Guarda la edad ${edad}. Muestra <code>Niño</code> (menos de 13), <code>Adolescente</code> (menos de 18), <code>Adulto</code> (menos de 65) o <code>Adulto mayor</code> (el resto).`, `Store the age ${edad}. Show <code>Niño</code> (under 13), <code>Adolescente</code> (under 18), <code>Adulto</code> (under 65) or <code>Adulto mayor</code> (everyone else).`),
      code: `var edad = ${edad}\nif edad < 13:\n    print("Niño")\nelif edad < 18:\n    print("Adolescente")\nelif edad < 65:\n    print("Adulto")\nelse:\n    print("Adulto mayor")` };
  } },
  { id: 'condicionales-nota-aprobatoria', difficulty: 'facil', title: L('Nota aprobatoria', 'Passing grade'), build: () => {
    const nota = randFloat1(2, 10);
    return { prompt: L(`Guarda la nota ${nota}. Muestra <code>Aprobado</code> si es 6 o más, o <code>Reprobado</code> si no.`, `Store the grade ${nota}. Show <code>Aprobado</code> if it is 6 or more, or <code>Reprobado</code> otherwise.`),
      code: `var nota = ${nota}\nif nota >= 6:\n    print("Aprobado")\nelse:\n    print("Reprobado")` };
  } },
  { id: 'condicionales-multiplo', difficulty: 'medio', title: L('Múltiplo de 3 y 5', 'Multiple of 3 and 5'), build: () => {
    const num = pickRandom([15, 30, 45, 60, randInt(1, 60)]);
    return { prompt: L(`Guarda ${num} en una variable. Muestra <code>FizzBuzz</code> si es múltiplo de 3 <b>y</b> de 5 a la vez, o <code>No</code> si no.`, `Store ${num} in a variable. Show <code>FizzBuzz</code> if it is a multiple of both 3 <b>and</b> 5, or <code>No</code> otherwise.`),
      code: `var num = ${num}\nif num % 3 == 0 and num % 5 == 0:\n    print("FizzBuzz")\nelse:\n    print("No")` };
  } },
  { id: 'condicionales-comparar-strings', difficulty: 'facil', title: L('Comparar strings', 'Comparing strings'), build: () => {
    const nombres = ['Ana', 'Leo', 'Sol', 'Kai', 'Mia', 'Tom'];
    const nombre = pickRandom(nombres); const objetivo = pickRandom(nombres);
    return { prompt: L(`Guarda el nombre <code>"${nombre}"</code>. Muestra <code>Coincide</code> si es igual a <code>"${objetivo}"</code>, o <code>No coincide</code> si no.`, `Store the name <code>"${nombre}"</code>. Show <code>Coincide</code> if it equals <code>"${objetivo}"</code>, or <code>No coincide</code> otherwise.`),
      code: `var nombre = "${nombre}"\nif nombre == "${objetivo}":\n    print("Coincide")\nelse:\n    print("No coincide")` };
  } },
  { id: 'condicionales-validar-rango', difficulty: 'medio', title: L('Validar rango', 'Validating a range'), build: () => {
    const x = pickRandom([randInt(1, 100), randInt(-20, 0), randInt(101, 130)]);
    return { prompt: L(`Guarda ${x} en una variable. Muestra <code>En rango</code> si está entre 1 y 100 (ambos incluidos), o <code>Fuera de rango</code> si no.`, `Store ${x} in a variable. Show <code>En rango</code> if it is between 1 and 100 (both included), or <code>Fuera de rango</code> otherwise.`),
      code: `var x = ${x}\nif x >= 1 and x <= 100:\n    print("En rango")\nelse:\n    print("Fuera de rango")` };
  } },
  { id: 'condicionales-negar', difficulty: 'dificil', title: L('Negar una condición', 'Negating a condition'), build: () => {
    const n = pickRandom([0, 0, randInt(1, 20)]);
    return { prompt: L(`Guarda ${n} en una variable. Muestra <code>Es cero</code> si el valor cuenta como «falso» en una condición (el 0 lo hace), o <code>No es cero</code> si no. Aprovecha eso en la condición, sin comparar con 0 de forma explícita.`, `Store ${n} in a variable. Show <code>Es cero</code> if the value counts as "falsy" in a condition (0 does), or <code>No es cero</code> otherwise. Take advantage of that in the condition, without explicitly comparing to 0.`),
      code: `var n = ${n}\nif not n:\n    print("Es cero")\nelse:\n    print("No es cero")` };
  } },
  { id: 'condicionales-categoria-nota', difficulty: 'medio', title: L('Categoría de nota', 'Grade category'), build: () => {
    const nota = randInt(0, 100);
    return { prompt: L(`Guarda la nota ${nota}. Muestra la letra <code>A</code> (90 o más), <code>B</code> (80 o más), <code>C</code> (70 o más) o <code>D</code> (menos de 70).`, `Store the grade ${nota}. Show the letter <code>A</code> (90 or more), <code>B</code> (80 or more), <code>C</code> (70 or more) or <code>D</code> (below 70).`),
      code: `var nota = ${nota}\nif nota >= 90:\n    print("A")\nelif nota >= 80:\n    print("B")\nelif nota >= 70:\n    print("C")\nelse:\n    print("D")` };
  } },

  // ---- new facil (6) ----
  { id: 'condicionales-11', difficulty: 'facil', title: L('Es mayor de edad', 'Is of legal age'), build: () => {
    const edad = randInt(1, 99);
    return { prompt: L(`Guarda la edad ${edad}. Muestra <code>Mayor de edad</code> si tiene 18 o más, o <code>Menor de edad</code> si no.`, `Store the age ${edad}. Show <code>Mayor de edad</code> if it is 18 or more, or <code>Menor de edad</code> otherwise.`),
      code: `var edad = ${edad}\nif edad >= 18:\n    print("Mayor de edad")\nelse:\n    print("Menor de edad")` };
  } },
  { id: 'condicionales-12', difficulty: 'facil', title: L('Contraseña correcta', 'Correct password'), build: () => {
    const opciones = ['1234', 'clave', 'abcd', 'admin'];
    const real = pickRandom(opciones); const ingresada = pickRandom(opciones);
    return { prompt: L(`Guarda la clave real <code>"${real}"</code> y la clave ingresada <code>"${ingresada}"</code>. Muestra <code>Acceso concedido</code> si son iguales, o <code>Acceso denegado</code> si no.`, `Store the real password <code>"${real}"</code> and the entered password <code>"${ingresada}"</code>. Show <code>Acceso concedido</code> if they are equal, or <code>Acceso denegado</code> otherwise.`),
      code: `var real = "${real}"\nvar ingresada = "${ingresada}"\nif real == ingresada:\n    print("Acceso concedido")\nelse:\n    print("Acceso denegado")` };
  } },
  { id: 'condicionales-13', difficulty: 'facil', title: L('Número dentro de un array', 'Number inside an array'), build: () => {
    const lista = [randInt(1, 20), randInt(1, 20), randInt(1, 20)];
    const buscado = pickRandom([...lista, randInt(21, 30)]);
    return { prompt: L(`Guarda la lista <code>[${lista.join(', ')}]</code> y el valor buscado ${buscado}. Muestra <code>Está</code> si el valor aparece en la lista, o <code>No está</code> si no.`, `Store the list <code>[${lista.join(', ')}]</code> and the sought value ${buscado}. Show <code>Está</code> if the value appears in the list, or <code>No está</code> otherwise.`),
      code: `var lista = [${lista.join(', ')}]\nvar buscado = ${buscado}\nif lista.has(buscado):\n    print("Está")\nelse:\n    print("No está")` };
  } },
  { id: 'condicionales-14', difficulty: 'facil', title: L('Vida agotada', 'Health depleted'), build: () => {
    const vida = randInt(0, 20);
    return { prompt: L(`Guarda la vida ${vida}. Muestra <code>Game Over</code> si es 0 o menos, o <code>Sigue jugando</code> si no.`, `Store the health ${vida}. Show <code>Game Over</code> if it is 0 or less, or <code>Sigue jugando</code> otherwise.`),
      code: `var vida = ${vida}\nif vida <= 0:\n    print("Game Over")\nelse:\n    print("Sigue jugando")` };
  } },
  { id: 'condicionales-15', difficulty: 'facil', title: L('Temperatura de congelación', 'Freezing temperature'), build: () => {
    const temp = randInt(-10, 30);
    return { prompt: L(`Guarda la temperatura ${temp}. Muestra <code>Se congela</code> si es 0 o menos, o <code>No se congela</code> si no.`, `Store the temperature ${temp}. Show <code>Se congela</code> if it is 0 or less, or <code>No se congela</code> otherwise.`),
      code: `var temp = ${temp}\nif temp <= 0:\n    print("Se congela")\nelse:\n    print("No se congela")` };
  } },
  { id: 'condicionales-16', difficulty: 'facil', title: L('Divisible por 4', 'Divisible by 4'), build: () => {
    const num = randInt(1, 100);
    return { prompt: L(`Guarda ${num} en una variable. Muestra <code>Divisible</code> si es divisible entre 4, o <code>No divisible</code> si no.`, `Store ${num} in a variable. Show <code>Divisible</code> if it is divisible by 4, or <code>No divisible</code> otherwise.`),
      code: `var num = ${num}\nif num % 4 == 0:\n    print("Divisible")\nelse:\n    print("No divisible")` };
  } },

  // ---- new medio (5) ----
  { id: 'condicionales-17', difficulty: 'medio', title: L('Clasificar triángulo por lados', 'Classifying a triangle by its sides'), build: () => {
    const tipo = pickRandom(['equilatero', 'isoceles', 'escaleno']);
    let a, b, c;
    if (tipo === 'equilatero') { a = b = c = randInt(2, 10); }
    else if (tipo === 'isoceles') { a = b = randInt(2, 10); c = a + randInt(1, 3); }
    else { a = randInt(2, 6); b = a + randInt(1, 3); c = b + randInt(1, 3); }
    return { prompt: L(`Guarda los lados de un triángulo: ${a}, ${b} y ${c}. Muestra <code>Equilátero</code> (los tres iguales), <code>Isósceles</code> (al menos dos iguales) o <code>Escaleno</code> (los tres distintos).`, `Store the sides of a triangle: ${a}, ${b} and ${c}. Show <code>Equilátero</code> (all three equal), <code>Isósceles</code> (at least two equal) or <code>Escaleno</code> (all different).`),
      code: `var a = ${a}\nvar b = ${b}\nvar c = ${c}\nif a == b and b == c:\n    print("Equilátero")\nelif a == b or b == c or a == c:\n    print("Isósceles")\nelse:\n    print("Escaleno")` };
  } },
  { id: 'condicionales-18', difficulty: 'medio', title: L('Año bisiesto', 'Leap year'), build: () => {
    const anio = pickRandom([2000, 2020, 2024, 1900, 2023, 2100, randInt(1900, 2100)]);
    return { prompt: L(`Guarda el año ${anio}. Muestra <code>Bisiesto</code> o <code>No bisiesto</code> según la regla del calendario: es bisiesto si es divisible entre 4, salvo los divisibles entre 100, que solo lo son si además son divisibles entre 400.`, `Store the year ${anio}. Show <code>Bisiesto</code> or <code>No bisiesto</code> following the calendar rule: it is a leap year if divisible by 4, except those divisible by 100, which only are if also divisible by 400.`),
      code: `var anio = ${anio}\nif (anio % 4 == 0 and anio % 100 != 0) or anio % 400 == 0:\n    print("Bisiesto")\nelse:\n    print("No bisiesto")` };
  } },
  { id: 'condicionales-19', difficulty: 'medio', title: L('Descuento por cantidad', 'Quantity discount'), build: () => {
    const cantidad = randInt(1, 30);
    return { prompt: L(`Guarda la cantidad ${cantidad}. Muestra <code>20% descuento</code> si compra 10 o más, <code>10% descuento</code> si compra 5 o más, o <code>Sin descuento</code> en otro caso.`, `Store the quantity ${cantidad}. Show <code>20% descuento</code> if they buy 10 or more, <code>10% descuento</code> if they buy 5 or more, or <code>Sin descuento</code> otherwise.`),
      code: `var cantidad = ${cantidad}\nif cantidad >= 10:\n    print("20% descuento")\nelif cantidad >= 5:\n    print("10% descuento")\nelse:\n    print("Sin descuento")` };
  } },
  { id: 'condicionales-20', difficulty: 'medio', title: L('Rango de IMC simplificado', 'Simplified BMI range'), build: () => {
    const imc = randInt(15, 35);
    return { prompt: L(`Guarda el IMC ${imc}. Muestra <code>Bajo peso</code> (menos de 18), <code>Normal</code> (menos de 25), <code>Sobrepeso</code> (menos de 30) u <code>Obesidad</code> (el resto).`, `Store the BMI ${imc}. Show <code>Bajo peso</code> (under 18), <code>Normal</code> (under 25), <code>Sobrepeso</code> (under 30) or <code>Obesidad</code> (everything else).`),
      code: `var imc = ${imc}\nif imc < 18:\n    print("Bajo peso")\nelif imc < 25:\n    print("Normal")\nelif imc < 30:\n    print("Sobrepeso")\nelse:\n    print("Obesidad")` };
  } },
  { id: 'condicionales-21', difficulty: 'medio', title: L('Ambos positivos', 'Both positive'), build: () => {
    const a = randInt(-10, 10); const b = randInt(-10, 10);
    return { prompt: L(`Guarda ${a} y ${b}. Muestra <code>Ambos positivos</code> si los dos son mayores que 0, o <code>No ambos positivos</code> si no.`, `Store ${a} and ${b}. Show <code>Ambos positivos</code> if both are greater than 0, or <code>No ambos positivos</code> otherwise.`),
      code: `var a = ${a}\nvar b = ${b}\nif a > 0 and b > 0:\n    print("Ambos positivos")\nelse:\n    print("No ambos positivos")` };
  } },

  // ---- new dificil (9) ----
  { id: 'condicionales-22', difficulty: 'dificil', title: L('Día de la semana laboral', 'Weekday or weekend'), build: () => {
    const dia = randInt(1, 7);
    return { prompt: L(`Guarda el día ${dia} (1 = lunes ... 7 = domingo). Muestra <code>Fin de semana</code> si es sábado o domingo, o <code>Día laboral</code> si no.`, `Store the day ${dia} (1 = Monday ... 7 = Sunday). Show <code>Fin de semana</code> if it is Saturday or Sunday, or <code>Día laboral</code> otherwise.`),
      code: `var dia = ${dia}\nif dia == 6 or dia == 7:\n    print("Fin de semana")\nelse:\n    print("Día laboral")` };
  } },
  { id: 'condicionales-23', difficulty: 'dificil', title: L('Match con números', 'Match with numbers'), build: () => {
    const n = randInt(1, 5);
    return { prompt: L(`Guarda ${n} en una variable. Muestra <code>Uno</code>, <code>Dos</code> o <code>Tres</code> si vale 1, 2 o 3 respectivamente, y <code>Otro</code> para cualquier otro valor. Practica la estructura de selección por casos de GDScript.`, `Store ${n} in a variable. Show <code>Uno</code>, <code>Dos</code> or <code>Tres</code> if it is 1, 2 or 3 respectively, and <code>Otro</code> for any other value. Practice GDScript's case-selection structure.`),
      code: `var n = ${n}\nmatch n:\n    1:\n        print("Uno")\n    2:\n        print("Dos")\n    3:\n        print("Tres")\n    _:\n        print("Otro")` };
  } },
  { id: 'condicionales-24', difficulty: 'dificil', title: L('Match con varios valores por caso', 'Match with several values per case'), build: () => {
    const dia = randInt(1, 7);
    return { prompt: L(`Guarda el día ${dia}. Del 1 al 5 muestra <code>Semana</code>; el 6 y el 7 muestra <code>Finde</code>. Usa la estructura de selección por casos agrupando valores en un mismo caso.`, `Store the day ${dia}. For 1 to 5 show <code>Semana</code>; for 6 and 7 show <code>Finde</code>. Use the case-selection structure, grouping values into a single case.`),
      code: `var dia = ${dia}\nmatch dia:\n    1, 2, 3, 4, 5:\n        print("Semana")\n    6, 7:\n        print("Finde")` };
  } },
  { id: 'condicionales-25', difficulty: 'dificil', title: L('Condición con paréntesis mixtos', 'Condition with mixed parentheses'), build: () => {
    const a = randInt(0, 20); const b = randInt(0, 20); const c = randInt(0, 20);
    return { prompt: L(`Guarda ${a}, ${b} y ${c}. Muestra <code>Cumple</code> si (a <b>o</b> b es mayor que 10) <b>y además</b> c es mayor que 5, o <code>No cumple</code> si no.`, `Store ${a}, ${b} and ${c}. Show <code>Cumple</code> if (a <b>or</b> b is greater than 10) <b>and also</b> c is greater than 5, or <code>No cumple</code> otherwise.`),
      code: `var a = ${a}\nvar b = ${b}\nvar c = ${c}\nif (a > 10 or b > 10) and c > 5:\n    print("Cumple")\nelse:\n    print("No cumple")` };
  } },
  { id: 'condicionales-26', difficulty: 'dificil', title: L('Clasificación de un carácter', 'Classifying a character'), build: () => {
    const c = pickRandom(['a', 'e', 'b', 'z', 'o', 'x']);
    const vocales = ['a', 'e', 'i', 'o', 'u'];
    return { prompt: L(`Guarda la letra <code>"${c}"</code>. Muestra <code>Vocal</code> si es una vocal minúscula (a, e, i, o, u), o <code>Consonante</code> si no.`, `Store the letter <code>"${c}"</code>. Show <code>Vocal</code> if it is a lowercase vowel (a, e, i, o, u), or <code>Consonante</code> otherwise.`),
      code: `var letra = "${c}"\nif letra == "a" or letra == "e" or letra == "i" or letra == "o" or letra == "u":\n    print("Vocal")\nelse:\n    print("Consonante")` };
  } },
  { id: 'condicionales-27', difficulty: 'dificil', title: L('Condición anidada (if dentro de if)', 'Nested condition (if inside if)'), build: () => {
    const edad = randInt(1, 90); const tienePermiso = pickRandom([true, false]);
    return { prompt: L(`Guarda la edad ${edad} y si tiene permiso: <code>${tienePermiso}</code>. Si es mayor de edad (18 o más), muestra <code>Puede entrar</code> cuando tiene permiso o <code>Necesita permiso</code> cuando no. Si es menor de edad, muestra <code>No puede entrar</code>.`, `Store the age ${edad} and whether they have permission: <code>${tienePermiso}</code>. If they are an adult (18 or more), show <code>Puede entrar</code> when they have permission or <code>Necesita permiso</code> when they do not. If they are a minor, show <code>No puede entrar</code>.`),
      code: `var edad = ${edad}\nvar tiene_permiso = ${tienePermiso}\nif edad >= 18:\n    if tiene_permiso:\n        print("Puede entrar")\n    else:\n        print("Necesita permiso")\nelse:\n    print("No puede entrar")` };
  } },
  { id: 'condicionales-28', difficulty: 'dificil', title: L('Comparar longitudes de texto', 'Comparing string lengths'), build: () => {
    const a = pickRandom(['sol', 'luna', 'estrellas', 'cielo']);
    const b = pickRandom(['sol', 'luna', 'estrellas', 'cielo']);
    return { prompt: L(`Guarda dos textos: <code>a = "${a}"</code> y <code>b = "${b}"</code>. Muestra <code>a es más larga</code>, <code>b es más larga</code> o <code>Iguales</code>, según cuál tenga más caracteres.`, `Store two texts: <code>a = "${a}"</code> and <code>b = "${b}"</code>. Show <code>a es más larga</code>, <code>b es más larga</code> or <code>Iguales</code>, depending on which has more characters.`),
      code: `var a = "${a}"\nvar b = "${b}"\nif a.length() > b.length():\n    print("a es más larga")\nelif b.length() > a.length():\n    print("b es más larga")\nelse:\n    print("Iguales")` };
  } },
  { id: 'condicionales-29', difficulty: 'dificil', title: L('Match con rango simulado', 'Match with a simulated range'), build: () => {
    const nota = randInt(0, 10);
    return { prompt: L(`Guarda la nota ${nota}. Con selección por casos: de 0 a 4 muestra <code>Reprobado</code>; 5 o 6, <code>Suficiente</code>; cualquier otro valor, <code>Bueno</code>.`, `Store the grade ${nota}. Using case selection: from 0 to 4 show <code>Reprobado</code>; 5 or 6, <code>Suficiente</code>; any other value, <code>Bueno</code>.`),
      code: `var nota = ${nota}\nmatch nota:\n    0, 1, 2, 3, 4:\n        print("Reprobado")\n    5, 6:\n        print("Suficiente")\n    _:\n        print("Bueno")` };
  } },
  { id: 'condicionales-30', difficulty: 'dificil', title: L('Verificar clave y nivel mínimo', 'Checking key and minimum level'), build: () => {
    const nivel = randInt(1, 30); const clave = pickRandom(['oro', 'plata', 'bronce']);
    return { prompt: L(`Guarda el nivel ${nivel} y la clave <code>"${clave}"</code>. Muestra <code>Acceso VIP</code> si la clave es <code>"oro"</code> <b>y</b> el nivel es 10 o más, o <code>Acceso normal</code> si no.`, `Store the level ${nivel} and the key <code>"${clave}"</code>. Show <code>Acceso VIP</code> if the key is <code>"oro"</code> <b>and</b> the level is 10 or more, or <code>Acceso normal</code> otherwise.`),
      code: `var nivel = ${nivel}\nvar clave = "${clave}"\nif clave == "oro" and nivel >= 10:\n    print("Acceso VIP")\nelse:\n    print("Acceso normal")` };
  } },

  // ---- new experto (10) ----
  { id: 'condicionales-31', difficulty: 'experto', title: L('Clasificar con dict y match', 'Classifying with a dictionary and match'), build: () => {
    const opcion = randInt(1, 4);
    return { prompt: L(`Crea un diccionario de opciones: 1 → <code>Espada</code>, 2 → <code>Escudo</code>, 3 → <code>Poción</code>, 4 → <code>Mapa</code>. Guarda la opción ${opcion}. Con selección por casos: si es 1 o 2 muestra <code>Equipo: </code> seguido del nombre; en cualquier otro caso muestra <code>Objeto: </code> seguido del nombre.`, `Create a dictionary of options: 1 → <code>Espada</code>, 2 → <code>Escudo</code>, 3 → <code>Poción</code>, 4 → <code>Mapa</code>. Store the option ${opcion}. Using case selection: if it is 1 or 2 show <code>Equipo: </code> followed by the name; in any other case show <code>Objeto: </code> followed by the name.`),
      code: `var opciones = {1: "Espada", 2: "Escudo", 3: "Poción", 4: "Mapa"}\nvar opcion = ${opcion}\nmatch opcion:\n    1, 2:\n        print("Equipo: " + opciones[opcion])\n    _:\n        print("Objeto: " + opciones[opcion])` };
  } },
  { id: 'condicionales-32', difficulty: 'experto', title: L('Validar dentro de un array de rangos', 'Validating within an array of ranges'), build: () => {
    const valores = [randInt(1, 100), randInt(1, 100), randInt(1, 100)];
    return { prompt: L(`Guarda la lista <code>[${valores.join(', ')}]</code>. Crea una segunda lista, vacía, de valores válidos y agrega solo los que sean 50 o más. Muestra la lista de válidos al final.`, `Store the list <code>[${valores.join(', ')}]</code>. Create a second, empty list of valid values and add only those that are 50 or more. Show the list of valid values at the end.`),
      code: `var valores = [${valores.join(', ')}]\nvar validos = []\nfor v in valores:\n    if v >= 50:\n        validos.append(v)\nprint(validos)` };
  } },
  { id: 'condicionales-33', difficulty: 'experto', title: L('Condición con enum', 'Condition with enum'), build: () => {
    const idx = randInt(0, 2);
    return { prompt: L(`Crea una enumeración con los estados <code>IDLE</code>, <code>CORRIENDO</code> y <code>SALTANDO</code> (en ese orden) y guarda el estado actual con el valor numérico ${idx}. Muestra <code>En movimiento</code> si el estado es CORRIENDO o SALTANDO, o <code>Quieto</code> si no. Compara con los nombres de la enumeración, no con números sueltos.`, `Create an enum with the states <code>IDLE</code>, <code>CORRIENDO</code> and <code>SALTANDO</code> (in that order) and store the current state with the numeric value ${idx}. Show <code>En movimiento</code> if the state is CORRIENDO or SALTANDO, or <code>Quieto</code> otherwise. Compare against the enum names, not bare numbers.`),
      code: `enum Estado { IDLE, CORRIENDO, SALTANDO }\nvar actual = ${idx}\nif actual == Estado.CORRIENDO or actual == Estado.SALTANDO:\n    print("En movimiento")\nelse:\n    print("Quieto")` };
  } },
  { id: 'condicionales-34', difficulty: 'experto', title: L('Condicional dentro de una función', 'Conditional inside a function'), build: () => {
    const n = randInt(-20, 20);
    return { prompt: L(`Crea una función que reciba un número y devuelva <code>cero</code>, <code>positivo</code> o <code>negativo</code> según corresponda. Muestra lo que devuelve para ${n}.`, `Create a function that takes a number and returns <code>cero</code>, <code>positivo</code> or <code>negativo</code> as appropriate. Show what it returns for ${n}.`),
      code: `func clasificar(n):\n    if n == 0:\n        return "cero"\n    elif n > 0:\n        return "positivo"\n    else:\n        return "negativo"\nprint(clasificar(${n}))` };
  } },
  { id: 'condicionales-35', difficulty: 'experto', title: L('Verificar clave en diccionario antes de usarla', 'Checking a dictionary key before using it'), build: () => {
    const stock = { manzana: randInt(0, 10), pera: randInt(0, 10) };
    const buscado = pickRandom(['manzana', 'pera', 'uva']);
    return { prompt: L(`Crea un diccionario de stock con <code>manzana</code>: ${stock.manzana} y <code>pera</code>: ${stock.pera}, y guarda el producto buscado <code>"${buscado}"</code>. Si el producto existe en el stock, muestra su cantidad; si no, muestra <code>No existe</code>.`, `Create a stock dictionary with <code>manzana</code>: ${stock.manzana} and <code>pera</code>: ${stock.pera}, and store the sought product <code>"${buscado}"</code>. If the product exists in the stock, show its quantity; otherwise show <code>No existe</code>.`),
      code: `var stock = {"manzana": ${stock.manzana}, "pera": ${stock.pera}}\nvar producto = "${buscado}"\nif stock.has(producto):\n    print(stock[producto])\nelse:\n    print("No existe")` };
  } },
  { id: 'condicionales-36', difficulty: 'experto', title: L('Condición con tamaño de array', 'Condition with array size'), build: () => {
    const n = randInt(1, 6);
    const items = Array.from({ length: n }, () => randInt(1, 20));
    return { prompt: L(`Guarda la lista <code>[${items.join(', ')}]</code>. Muestra <code>Inventario lleno</code> si tiene 5 elementos o más, o <code>Hay espacio</code> si no.`, `Store the list <code>[${items.join(', ')}]</code>. Show <code>Inventario lleno</code> if it has 5 or more elements, or <code>Hay espacio</code> otherwise.`),
      code: `var items = [${items.join(', ')}]\nif items.size() >= 5:\n    print("Inventario lleno")\nelse:\n    print("Hay espacio")` };
  } },
  { id: 'condicionales-37', difficulty: 'experto', title: L('Condición combinando funciones', 'Condition combining functions'), build: () => {
    const n = randInt(1, 50);
    return { prompt: L(`Crea una función que diga si un número es par. Guarda ${n} en una variable. Muestra <code>Par y mayor a 10</code> si el número es par <b>y además</b> mayor que 10, o <code>No cumple</code> si no.`, `Create a function that tells whether a number is even. Store ${n} in a variable. Show <code>Par y mayor a 10</code> if the number is even <b>and also</b> greater than 10, or <code>No cumple</code> otherwise.`),
      code: `func es_par(n):\n    return n % 2 == 0\nvar num = ${n}\nif es_par(num) and num > 10:\n    print("Par y mayor a 10")\nelse:\n    print("No cumple")` };
  } },
  { id: 'condicionales-38', difficulty: 'experto', title: L('Match con clases de daño', 'Match with damage types'), build: () => {
    const tipo = pickRandom(['fuego', 'agua', 'planta']);
    return { prompt: L(`Guarda el tipo <code>"${tipo}"</code>. Con selección por casos muestra: <code>fuego</code> → <code>Débil contra agua</code>; <code>agua</code> → <code>Débil contra planta</code>; <code>planta</code> → <code>Débil contra fuego</code>.`, `Store the type <code>"${tipo}"</code>. Using case selection show: <code>fuego</code> → <code>Débil contra agua</code>; <code>agua</code> → <code>Débil contra planta</code>; <code>planta</code> → <code>Débil contra fuego</code>.`),
      code: `var tipo = "${tipo}"\nmatch tipo:\n    "fuego":\n        print("Débil contra agua")\n    "agua":\n        print("Débil contra planta")\n    "planta":\n        print("Débil contra fuego")` };
  } },
  { id: 'condicionales-39', difficulty: 'experto', title: L('Doble condición con distintas variables', 'Double condition with different variables'), build: () => {
    const hp = randInt(0, 100); const mp = randInt(0, 100); const escudo = pickRandom([true, false]);
    return { prompt: L(`Guarda hp = ${hp}, mp = ${mp} y escudo = <code>${escudo}</code>. Muestra <code>Sobrevive</code> si hp es mayor que 0 <b>y además</b> (mp es mayor que 20 <b>o</b> hay escudo), o <code>Derrotado</code> si no.`, `Store hp = ${hp}, mp = ${mp} and shield = <code>${escudo}</code>. Show <code>Sobrevive</code> if hp is greater than 0 <b>and also</b> (mp is greater than 20 <b>or</b> there is a shield), or <code>Derrotado</code> otherwise.`),
      code: `var hp = ${hp}\nvar mp = ${mp}\nvar escudo = ${escudo}\nif hp > 0 and (mp > 20 or escudo):\n    print("Sobrevive")\nelse:\n    print("Derrotado")` };
  } },
  { id: 'condicionales-40', difficulty: 'experto', title: L('Clasificación de string vacío', 'Classifying an empty string'), build: () => {
    const texto = pickRandom(['', 'hola', '', 'mundo']);
    return { prompt: L(`Guarda el texto <code>"${texto}"</code>. Muestra <code>Vacío</code> si el texto no tiene contenido, o <code>Tiene contenido</code> si sí. Aprovecha que un texto vacío cuenta como «falso» en una condición.`, `Store the text <code>"${texto}"</code>. Show <code>Vacío</code> if the text has no content, or <code>Tiene contenido</code> if it does. Take advantage of the fact that an empty text counts as "falsy" in a condition.`),
      code: `var texto = "${texto}"\nif not texto:\n    print("Vacío")\nelse:\n    print("Tiene contenido")` };
  } },

  // ---- new maestro (10) ----
  { id: 'condicionales-41', difficulty: 'maestro', title: L('Sistema de rangos con match y función', 'Rank system with match and a function'), build: () => {
    const puntos = randInt(0, 3000);
    return { prompt: L(`Crea una función que reciba unos puntos y devuelva su rango según los miles de puntos (división entera entre 1000): 0 → <code>Bronce</code>, 1 → <code>Plata</code>, 2 → <code>Oro</code>, cualquier otro valor → <code>Platino</code>. Usa selección por casos. Muestra el rango para ${puntos} puntos.`, `Create a function that takes some points and returns its rank based on thousands of points (integer division by 1000): 0 → <code>Bronce</code>, 1 → <code>Plata</code>, 2 → <code>Oro</code>, any other value → <code>Platino</code>. Use case selection. Show the rank for ${puntos} points.`),
      code: `func rango(puntos):\n    match puntos / 1000:\n        0:\n            return "Bronce"\n        1:\n            return "Plata"\n        2:\n            return "Oro"\n        _:\n            return "Platino"\nprint(rango(${puntos}))` };
  } },
  { id: 'condicionales-42', difficulty: 'maestro', title: L('Filtrar y clasificar en un solo flujo', 'Filtering and classifying in a single pass'), build: () => {
    const n = randInt(3, 6);
    const nums = Array.from({ length: n }, () => randInt(-10, 10));
    return { prompt: L(`Guarda la lista <code>[${nums.join(', ')}]</code>. Crea dos listas vacías: una para los números pares y positivos, y otra para los impares y negativos. Recorre la lista repartiendo los valores (los que no cumplen ninguna condición se ignoran). Muestra primero la lista de pares positivos y luego la de impares negativos.`, `Store the list <code>[${nums.join(', ')}]</code>. Create two empty lists: one for even, positive numbers and another for odd, negative numbers. Go through the list sorting the values (those that meet neither condition are ignored). Show the even-positive list first and then the odd-negative one.`),
      code: `var numeros = [${nums.join(', ')}]\nvar pares_pos = []\nvar impares_neg = []\nfor n in numeros:\n    if n % 2 == 0 and n > 0:\n        pares_pos.append(n)\n    elif n % 2 != 0 and n < 0:\n        impares_neg.append(n)\nprint(pares_pos)\nprint(impares_neg)` };
  } },
  { id: 'condicionales-43', difficulty: 'maestro', title: L('Condición con clase y método', 'Condition with a class and method'), build: () => {
    const vida = randInt(0, 100);
    return { prompt: L(`Crea una clase <code>Personaje</code> con una vida de ${vida} y un método que diga si está vivo (vida mayor que 0). Crea un personaje y muestra <code>Vivo</code> o <code>Muerto</code> según corresponda.`, `Create a class <code>Personaje</code> with a health of ${vida} and a method that tells whether it is alive (health greater than 0). Create a character and show <code>Vivo</code> or <code>Muerto</code> as appropriate.`),
      code: `class Personaje:\n    var vida = ${vida}\n    func esta_vivo():\n        return self.vida > 0\nvar p = Personaje.new()\nif p.esta_vivo():\n    print("Vivo")\nelse:\n    print("Muerto")` };
  } },
  { id: 'condicionales-44', difficulty: 'maestro', title: L('Match anidado dentro de un for', 'Nested match inside a for'), build: () => {
    const n = randInt(3, 5);
    const vals = Array.from({ length: n }, () => randInt(1, 3));
    return { prompt: L(`Guarda la lista <code>[${vals.join(', ')}]</code>. Recórrela y, para cada valor, usa selección por casos: si vale 1, 2 o 3 muestra <code>Uno</code>, <code>Dos</code> o <code>Tres</code> respectivamente (los demás valores no muestran nada).`, `Store the list <code>[${vals.join(', ')}]</code>. Go through it and, for each value, use case selection: if it is 1, 2 or 3 show <code>Uno</code>, <code>Dos</code> or <code>Tres</code> respectively (other values show nothing).`),
      code: `var valores = [${vals.join(', ')}]\nfor v in valores:\n    match v:\n        1:\n            print("Uno")\n        2:\n            print("Dos")\n        3:\n            print("Tres")` };
  } },
  { id: 'condicionales-45', difficulty: 'maestro', title: L('Combinar condición, diccionario y formateo', 'Combining condition, dictionary and formatting'), build: () => {
    const jugador = { nombre: pickRandom(['Kai', 'Mia', 'Leo']), vida: randInt(0, 100) };
    return { prompt: L(`Crea un diccionario de jugador con el nombre <code>"${jugador.nombre}"</code> y la vida ${jugador.vida}. Si su vida es mayor que 50, muestra <code>${jugador.nombre} está bien</code>; si no, muestra <code>${jugador.nombre} necesita ayuda</code>. Arma el texto con el nombre guardado en el diccionario.`, `Create a player dictionary with the name <code>"${jugador.nombre}"</code> and health ${jugador.vida}. If its health is greater than 50, show <code>${jugador.nombre} está bien</code>; otherwise show <code>${jugador.nombre} necesita ayuda</code>. Build the text with the name stored in the dictionary.`),
      code: `var jugador = {"nombre": "${jugador.nombre}", "vida": ${jugador.vida}}\nif jugador["vida"] > 50:\n    print("%s está bien" % jugador["nombre"])\nelse:\n    print("%s necesita ayuda" % jugador["nombre"])` };
  } },
  { id: 'condicionales-46', difficulty: 'maestro', title: L('Triple condición con break', 'Triple condition with break'), build: () => {
    const objetivo = randInt(1, 20);
    const lista = [randInt(1, 20), randInt(1, 20), objetivo, randInt(1, 20)];
    return { prompt: L(`Guarda la lista <code>[${lista.join(', ')}]</code> y el objetivo ${objetivo}. Recorre la lista; apenas encuentres un valor igual al objetivo, muestra <code>Encontrado</code> y deja de recorrer. Si el valor no aparece, no se muestra nada.`, `Store the list <code>[${lista.join(', ')}]</code> and the target ${objetivo}. Go through the list; as soon as you find a value equal to the target, show <code>Encontrado</code> and stop going through it. If the value does not appear, nothing is shown.`),
      code: `var lista = [${lista.join(', ')}]\nvar objetivo = ${objetivo}\nfor v in lista:\n    if v == objetivo:\n        print("Encontrado")\n        break` };
  } },
  { id: 'condicionales-47', difficulty: 'maestro', title: L('Herencia con condición sobre el método', 'Inheritance with a condition on the method'), build: () => {
    const esGato = pickRandom([true, false]);
    const clase = esGato ? 'Gato' : 'Perro';
    return { prompt: L(`Crea una clase <code>Animal</code> con un método <code>sonido</code> que devuelva <code>"..."</code>, y dos clases que heredan de ella: <code>Gato</code> (sonido <code>"Miau"</code>) y <code>Perro</code> (sonido <code>"Guau"</code>). Crea un objeto de la clase <code>${clase}</code>. Muestra <code>Es un gato</code> si su sonido es <code>"Miau"</code>, o <code>No es un gato</code> si no.`, `Create a class <code>Animal</code> with a method <code>sonido</code> that returns <code>"..."</code>, and two classes that inherit from it: <code>Gato</code> (sound <code>"Miau"</code>) and <code>Perro</code> (sound <code>"Guau"</code>). Create an object of class <code>${clase}</code>. Show <code>Es un gato</code> if its sound is <code>"Miau"</code>, or <code>No es un gato</code> otherwise.`),
      code: `class Animal:\n    func sonido():\n        return "..."\nclass Gato:\n    extends Animal\n    func sonido():\n        return "Miau"\nclass Perro:\n    extends Animal\n    func sonido():\n        return "Guau"\nvar a = ${clase}.new()\nif a.sonido() == "Miau":\n    print("Es un gato")\nelse:\n    print("No es un gato")` };
  } },
  { id: 'condicionales-48', difficulty: 'maestro', title: L('Validación compuesta con reduce', 'Compound validation with reduce'), build: () => {
    const n = randInt(3, 5);
    const nums = Array.from({ length: n }, () => randInt(1, 20));
    return { prompt: L(`Guarda la lista <code>[${nums.join(', ')}]</code>. Crea una función que sume dos números y úsala para reducir la lista a un único total (la suma de todos sus elementos). Muestra <code>Alto</code> si el total es mayor que 30, o <code>Bajo</code> si no.`, `Store the list <code>[${nums.join(', ')}]</code>. Create a function that adds two numbers and use it to reduce the list to a single total (the sum of all its elements). Show <code>Alto</code> if the total is greater than 30, or <code>Bajo</code> otherwise.`),
      code: `var numeros = [${nums.join(', ')}]\nfunc sumar(a, b):\n    return a + b\nvar total = numeros.reduce(sumar)\nif total > 30:\n    print("Alto")\nelse:\n    print("Bajo")` };
  } },
  { id: 'condicionales-49', difficulty: 'maestro', title: L('Señal disparada bajo condición compuesta', 'Signal emitted under a compound condition'), build: () => {
    const vida = randInt(1, 20); const dano = randInt(1, 25);
    return { prompt: L(`Crea una señal <code>murio</code> y una variable global <code>vida = ${vida}</code>. Crea una función que muestre <code>Game Over</code> y conéctala a la señal. Crea otra función que reciba un daño y se lo reste a la vida: si la vida llega a 0 o menos, emite la señal; si no, muestra <code>Vida restante: </code> seguido de la vida. Llámala con un daño de ${dano}.`, `Create a signal <code>murio</code> and a global variable <code>vida = ${vida}</code>. Create a function that shows <code>Game Over</code> and connect it to the signal. Create another function that takes damage and subtracts it from the health: if health reaches 0 or less, emit the signal; otherwise show <code>Vida restante: </code> followed by the health. Call it with a damage of ${dano}.`),
      code: `signal murio\nvar vida = ${vida}\nfunc on_murio():\n    print("Game Over")\nmurio.connect(on_murio)\nfunc recibir_dano(cantidad):\n    vida -= cantidad\n    if vida <= 0:\n        murio.emit()\n    else:\n        print("Vida restante: " + str(vida))\nrecibir_dano(${dano})` };
  } },
  { id: 'condicionales-50', difficulty: 'maestro', title: L('Clasificación completa de un personaje', 'Full character classification'), build: () => {
    const clase = pickRandom(['Mago', 'Guerrero', 'Arquero']);
    const nivel = randInt(1, 50);
    return { prompt: L(`Guarda la clase <code>"${clase}"</code> y el nivel ${nivel}. Con selección por casos muestra: <code>Mago</code> → <code>Ataque mágico</code>; <code>Guerrero</code> → <code>Ataque cuerpo a cuerpo</code>; <code>Arquero</code> → <code>Ataque a distancia</code>. Después, aparte, muestra <code>Veterano</code> si el nivel es 30 o más, o <code>Novato</code> si no.`, `Store the class <code>"${clase}"</code> and the level ${nivel}. Using case selection show: <code>Mago</code> → <code>Ataque mágico</code>; <code>Guerrero</code> → <code>Ataque cuerpo a cuerpo</code>; <code>Arquero</code> → <code>Ataque a distancia</code>. Then, separately, show <code>Veterano</code> if the level is 30 or more, or <code>Novato</code> otherwise.`),
      code: `var clase = "${clase}"\nvar nivel = ${nivel}\nmatch clase:\n    "Mago":\n        print("Ataque mágico")\n    "Guerrero":\n        print("Ataque cuerpo a cuerpo")\n    "Arquero":\n        print("Ataque a distancia")\nif nivel >= 30:\n    print("Veterano")\nelse:\n    print("Novato")` };
  } },
];

const buclesGenerators = [
  // ---- migrated originals ----
  { id: 'bucles-1', difficulty: 'facil', title: L('Contar del 1 al 5', 'Count from 1 to 5'), build: () => ({
    prompt: L(`Con un bucle, muestra los números del 1 al 5, cada uno en su propia línea.`, `With a loop, show the numbers from 1 to 5, each on its own line.`),
    code: 'for i in range(1, 6):\n    print(i)' }) },
  { id: 'bucles-4', difficulty: 'facil', title: L('Pares con while', 'Even numbers with while'), build: () => ({
    prompt: L(`Con un bucle que se repita mientras se cumpla una condición, muestra los números pares del 2 al 10 (2, 4, 6, 8, 10), cada uno en su propia línea.`, `With a loop that repeats while a condition holds, show the even numbers from 2 to 10 (2, 4, 6, 8, 10), each on its own line.`),
    code: 'var i = 2\nwhile i <= 10:\n    print(i)\n    i += 2' }) },
  { id: 'bucles-10', difficulty: 'facil', title: L('Recorrer un string', 'Looping over a string'), build: () => ({
    prompt: L(`Guarda la palabra <code>"sol"</code> en una variable y muestra cada letra en su propia línea, recorriéndola con un bucle.`, `Store the word <code>"sol"</code> in a variable and show each letter on its own line, going through it with a loop.`),
    code: 'var palabra = "sol"\nfor letra in palabra:\n    print(letra)' }) },
  { id: 'bucles-2', difficulty: 'medio', title: L('Sumar del 1 al 10', 'Sum from 1 to 10'), build: () => ({
    prompt: L(`Calcula la suma de los números del 1 al 10 acumulándola en una variable <code>suma</code> con un bucle. Muestra solo el resultado final.`, `Compute the sum of the numbers from 1 to 10 by accumulating it in a variable <code>suma</code> with a loop. Show only the final result.`),
    code: 'var suma = 0\nfor i in range(1, 11):\n    suma += i\nprint(suma)' }) },
  { id: 'bucles-3', difficulty: 'medio', title: L('Tabla del 3', 'Times table of 3'), build: () => ({
    prompt: L(`Muestra la tabla de multiplicar del 3, del 1 al 5, una línea por multiplicación, con el formato <code>3 x 1 = 3</code>.`, `Show the multiplication table of 3, from 1 to 5, one line per multiplication, in the format <code>3 x 1 = 3</code>.`),
    code: 'for i in range(1, 6):\n    print(3, " x ", i, " = ", 3*i)' }) },
  { id: 'bucles-5', difficulty: 'medio', title: L('Saltar múltiplos de 3', 'Skipping multiples of 3'), build: () => ({
    prompt: L(`Recorre los números del 1 al 10 y muestra todos excepto los múltiplos de 3, cada uno en su propia línea (salta los múltiplos dentro del bucle).`, `Go through the numbers from 1 to 10 and show all of them except the multiples of 3, each on its own line (skip the multiples inside the loop).`),
    code: 'for i in range(1, 11):\n    if i % 3 == 0:\n        continue\n    print(i)' }) },
  { id: 'bucles-6', difficulty: 'medio', title: L('Cuenta regresiva', 'Countdown'), build: () => ({
    prompt: L(`Muestra una cuenta regresiva del 5 al 1, cada número en su propia línea.`, `Show a countdown from 5 to 1, each number on its own line.`),
    code: 'for i in range(5, 0, -1):\n    print(i)' }) },
  { id: 'bucles-8', difficulty: 'medio', title: L('Bucle anidado', 'Nested loop'), build: () => ({
    prompt: L(`Con dos bucles anidados (el exterior recorre 1 y 2; el interior también recorre 1 y 2), muestra cada combinación con el formato <code>1-1</code>, <code>1-2</code>, <code>2-1</code>, <code>2-2</code>, una por línea.`, `With two nested loops (the outer one goes through 1 and 2; the inner one also goes through 1 and 2), show each combination in the format <code>1-1</code>, <code>1-2</code>, <code>2-1</code>, <code>2-2</code>, one per line.`),
    code: 'for i in range(1, 3):\n    for j in range(1, 3):\n        print(i, "-", j)' }) },
  { id: 'bucles-9', difficulty: 'medio', title: L('Filtrar impares con continue', 'Filtering with continue'), build: () => ({
    prompt: L(`Recorre los números del 1 al 10 y muestra solo los pares, cada uno en su propia línea (salta los impares dentro del bucle).`, `Go through the numbers from 1 to 10 and show only the even ones, each on its own line (skip the odd ones inside the loop).`),
    code: 'for i in range(1, 11):\n    if i % 2 != 0:\n        continue\n    print(i)' }) },
  { id: 'bucles-7', difficulty: 'dificil', title: L('Suma con while y break', 'Sum with while and break'), build: () => ({
    prompt: L(`Suma los números del 0 al 4 en una variable <code>suma</code>, usando un bucle infinito que se corta manualmente cuando el contador llega a 5. Muestra la suma al final.`, `Add the numbers from 0 to 4 into a variable <code>suma</code>, using an infinite loop that you break out of manually when the counter reaches 5. Show the sum at the end.`),
    code: 'var i = 0\nvar suma = 0\nwhile true:\n    suma += i\n    i += 1\n    if i >= 5:\n        break\nprint(suma)' }) },

  // ---- new facil (7) ----
  { id: 'bucles-11', difficulty: 'facil', title: L('Rango personalizado', 'Custom range'), build: () => {
    const a = randInt(1, 5), b = randInt(a + 3, a + 10);
    return { prompt: L(`Muestra los números desde ${a} hasta ${b}, sin incluir el ${b}, cada uno en su propia línea.`, `Show the numbers from ${a} up to ${b}, not including ${b}, each on its own line.`),
      code: `for i in range(${a}, ${b}):\n    print(i)` };
  } },
  { id: 'bucles-12', difficulty: 'facil', title: L('Repetir un mensaje N veces', 'Repeating a message N times'), build: () => {
    const n = randInt(3, 8);
    return { prompt: L(`Muestra la palabra <code>Hola</code> exactamente ${n} veces, una por línea.`, `Show the word <code>Hola</code> exactly ${n} times, one per line.`),
      code: `for i in range(${n}):\n    print("Hola")` };
  } },
  { id: 'bucles-13', difficulty: 'facil', title: L('Recorrer un array simple', 'Looping over a simple array'), build: () => {
    const items = [pickRandom(['rojo', 'verde', 'azul']), pickRandom(['sol', 'luna']), pickRandom(['gato', 'perro'])];
    return { prompt: L(`Guarda la lista <code>["${items[0]}", "${items[1]}", "${items[2]}"]</code> y muestra cada elemento en su propia línea.`, `Store the list <code>["${items[0]}", "${items[1]}", "${items[2]}"]</code> and show each element on its own line.`),
      code: `var lista = ["${items[0]}", "${items[1]}", "${items[2]}"]\nfor v in lista:\n    print(v)` };
  } },
  { id: 'bucles-14', difficulty: 'facil', title: L('Sumar de 2 en 2', 'Counting by 2s'), build: () => {
    const tope = randInt(6, 10) * 2;
    return { prompt: L(`Muestra los números pares del 0 al ${tope} (incluido), cada uno en su propia línea, sin revisar uno por uno cuáles son pares.`, `Show the even numbers from 0 to ${tope} (included), each on its own line, without checking one by one which ones are even.`),
      code: `for i in range(0, ${tope + 1}, 2):\n    print(i)` };
  } },
  { id: 'bucles-15', difficulty: 'facil', title: L('While simple decreciente', 'Simple decreasing while'), build: () => {
    const inicio = randInt(3, 8);
    return { prompt: L(`Guarda ${inicio} en una variable <code>i</code>. Mientras <code>i</code> sea mayor que 0, muéstrala y réstale 1, de modo que se vea una cuenta regresiva hasta el 1.`, `Store ${inicio} in a variable <code>i</code>. While <code>i</code> is greater than 0, show it and subtract 1, so a countdown down to 1 is displayed.`),
      code: `var i = ${inicio}\nwhile i > 0:\n    print(i)\n    i -= 1` };
  } },
  { id: 'bucles-16', difficulty: 'facil', title: L('Contar caracteres de un array con for', 'Looping over array indices with for'), build: () => {
    const n = randInt(3, 6);
    const arr = Array.from({ length: n }, () => randInt(1, 9));
    return { prompt: L(`Guarda la lista <code>[${arr.join(', ')}]</code> y muestra cada posición (índice) de la lista, una por línea, empezando en 0.`, `Store the list <code>[${arr.join(', ')}]</code> and show each position (index) of the list, one per line, starting at 0.`),
      code: `var numeros = [${arr.join(', ')}]\nfor i in range(numeros.size()):\n    print(i)` };
  } },
  { id: 'bucles-17', difficulty: 'facil', title: L('Imprimir cuadrados pequeños', 'Printing small squares'), build: () => {
    const tope = randInt(3, 6);
    return { prompt: L(`Muestra el cuadrado de cada número del 1 al ${tope}, uno por línea.`, `Show the square of each number from 1 to ${tope}, one per line.`),
      code: `for i in range(1, ${tope + 1}):\n    print(i * i)` };
  } },

  // ---- new medio (4) ----
  { id: 'bucles-18', difficulty: 'medio', title: L('Producto acumulado', 'Running product'), build: () => {
    const tope = randInt(3, 6);
    return { prompt: L(`Calcula el producto de todos los números del 1 al ${tope} acumulándolo en una variable que empiece en 1. Muestra el resultado al final.`, `Compute the product of all the numbers from 1 to ${tope} by accumulating it in a variable that starts at 1. Show the result at the end.`),
      code: `var producto = 1\nfor i in range(1, ${tope + 1}):\n    producto *= i\nprint(producto)` };
  } },
  { id: 'bucles-19', difficulty: 'medio', title: L('Contar cuántos son mayores a un umbral', 'Counting how many are above a threshold'), build: () => {
    const n = randInt(4, 7);
    const arr = Array.from({ length: n }, () => randInt(1, 30));
    const umbral = randInt(5, 25);
    return { prompt: L(`Guarda la lista <code>[${arr.join(', ')}]</code>. Cuenta cuántos de sus valores son mayores que ${umbral} y muestra el total.`, `Store the list <code>[${arr.join(', ')}]</code>. Count how many of its values are greater than ${umbral} and show the total.`),
      code: `var numeros = [${arr.join(', ')}]\nvar contador = 0\nfor n in numeros:\n    if n > ${umbral}:\n        contador += 1\nprint(contador)` };
  } },
  { id: 'bucles-20', difficulty: 'medio', title: L('While con condición compuesta', 'While with a compound condition'), build: () => {
    const limite = randInt(15, 30);
    return { prompt: L(`Empieza con <code>i = 1</code> y <code>suma = 0</code>. Mientras la suma sea menor que ${limite}, súmale <code>i</code> y avanza <code>i</code> de uno en uno. Al terminar, muestra la suma.`, `Start with <code>i = 1</code> and <code>suma = 0</code>. While the sum is less than ${limite}, add <code>i</code> to it and move <code>i</code> forward by one. When it ends, show the sum.`),
      code: `var i = 1\nvar suma = 0\nwhile suma < ${limite}:\n    suma += i\n    i += 1\nprint(suma)` };
  } },
  { id: 'bucles-21', difficulty: 'medio', title: L('Recorrer claves de un diccionario', 'Looping over dictionary keys'), build: () => {
    const precios = { pan: randInt(1, 5), leche: randInt(1, 5), huevo: randInt(1, 5) };
    return { prompt: L(`Crea un diccionario de precios: <code>pan</code> ${precios.pan}, <code>leche</code> ${precios.leche} y <code>huevo</code> ${precios.huevo}. Recorre sus claves y muestra cada producto con su precio, con el formato <code>pan: ${precios.pan}</code>.`, `Create a price dictionary: <code>pan</code> ${precios.pan}, <code>leche</code> ${precios.leche} and <code>huevo</code> ${precios.huevo}. Go through its keys and show each product with its price, in the format <code>pan: ${precios.pan}</code>.`),
      code: `var precios = {"pan": ${precios.pan}, "leche": ${precios.leche}, "huevo": ${precios.huevo}}\nfor clave in precios.keys():\n    print(clave, ": ", precios[clave])` };
  } },

  // ---- new dificil (9) ----
  { id: 'bucles-22', difficulty: 'dificil', title: L('Bucle anidado con multiplicación', 'Nested loop with multiplication'), build: () => {
    const n = randInt(2, 4);
    return { prompt: L(`Con dos bucles anidados que van de 1 a ${n}, muestra cada multiplicación con el formato <code>1*2=2</code> (sin espacios), una por línea.`, `With two nested loops that go from 1 to ${n}, show each multiplication in the format <code>1*2=2</code> (no spaces), one per line.`),
      code: `for i in range(1, ${n + 1}):\n    for j in range(1, ${n + 1}):\n        print(i, "*", j, "=", i*j)` };
  } },
  { id: 'bucles-23', difficulty: 'dificil', title: L('Break dentro de un for', 'Break inside a for'), build: () => {
    const objetivo = randInt(3, 8);
    return { prompt: L(`Recorre los números del 1 al 19 mostrándolos uno por línea, pero detén el bucle cuando llegues al ${objetivo} (ese número no debe mostrarse).`, `Go through the numbers from 1 to 19 showing them one per line, but stop the loop when you reach ${objetivo} (that number must not be shown).`),
      code: `for i in range(1, 20):\n    if i == ${objetivo}:\n        break\n    print(i)` };
  } },
  { id: 'bucles-24', difficulty: 'dificil', title: L('Suma solo de números pares con while', 'Sum of even numbers only with while'), build: () => {
    const tope = randInt(10, 20);
    return { prompt: L(`Empieza con <code>i = 1</code> y <code>suma = 0</code>. Mientras <code>i</code> no pase de ${tope}, suma <code>i</code> solo si es par. Muestra la suma al final.`, `Start with <code>i = 1</code> and <code>suma = 0</code>. While <code>i</code> does not exceed ${tope}, add <code>i</code> only if it is even. Show the sum at the end.`),
      code: `var i = 1\nvar suma = 0\nwhile i <= ${tope}:\n    if i % 2 == 0:\n        suma += i\n    i += 1\nprint(suma)` };
  } },
  { id: 'bucles-25', difficulty: 'dificil', title: L('Contar vocales en un texto', 'Counting vowels in a string'), build: () => {
    const palabra = pickRandom(['aventura', 'biblioteca', 'montaña', 'oceano']);
    return { prompt: L(`Guarda la palabra <code>"${palabra}"</code> y cuenta cuántas vocales (a, e, i, o, u) tiene, revisándola letra por letra. Muestra el total.`, `Store the word <code>"${palabra}"</code> and count how many vowels (a, e, i, o, u) it has, checking it letter by letter. Show the total.`),
      code: `var palabra = "${palabra}"\nvar contador = 0\nfor letra in palabra:\n    if letra == "a" or letra == "e" or letra == "i" or letra == "o" or letra == "u":\n        contador += 1\nprint(contador)` };
  } },
  { id: 'bucles-26', difficulty: 'dificil', title: L('Bucle con for anidado y break interno', 'Nested for loop with inner break'), build: () => {
    const objetivo = randInt(2, 3);
    return { prompt: L(`Con dos bucles anidados (el exterior recorre 1, 2 y 3; el interior también), muestra cada combinación con el formato <code>1-1</code>, una por línea. En cuanto el valor del bucle interior llegue a ${objetivo}, termina solo el bucle interior (el exterior sigue); esa combinación sí se muestra.`, `With two nested loops (the outer one goes through 1, 2 and 3; so does the inner one), show each combination in the format <code>1-1</code>, one per line. As soon as the inner loop value reaches ${objetivo}, end only the inner loop (the outer one keeps going); that combination is still shown.`),
      code: `for i in range(1, 4):\n    for j in range(1, 4):\n        print(i, "-", j)\n        if j == ${objetivo}:\n            break` };
  } },
  { id: 'bucles-27', difficulty: 'dificil', title: L('Encontrar el primer múltiplo', 'Finding the first multiple'), build: () => {
    const divisor = randInt(3, 9);
    return { prompt: L(`Encuentra el primer número positivo que sea múltiplo de ${divisor}, avanzando un contador de uno en uno dentro de un bucle infinito que se corta al encontrarlo. Muestra ese número.`, `Find the first positive number that is a multiple of ${divisor}, moving a counter forward by one inside an infinite loop that you break out of once you find it. Show that number.`),
      code: `var i = 0\nwhile true:\n    i += 1\n    if i % ${divisor} == 0:\n        break\nprint(i)` };
  } },
  { id: 'bucles-28', difficulty: 'dificil', title: L('Recorrer array con índice y valor', 'Looping through an array with index and value'), build: () => {
    const n = randInt(3, 5);
    const arr = Array.from({ length: n }, () => randInt(10, 99));
    return { prompt: L(`Guarda la lista <code>[${arr.join(', ')}]</code>. Muestra cada elemento junto con su posición, con el formato <code>0: ${arr[0]}</code> (índice, dos puntos, espacio y valor), uno por línea.`, `Store the list <code>[${arr.join(', ')}]</code>. Show each element together with its position, in the format <code>0: ${arr[0]}</code> (index, colon, space and value), one per line.`),
      code: `var lista = [${arr.join(', ')}]\nfor i in range(lista.size()):\n    print(i, ": ", lista[i])` };
  } },
  { id: 'bucles-29', difficulty: 'dificil', title: L('Doble condición con continue', 'Double condition with continue'), build: () => {
    const n = randInt(1, 20);
    return { prompt: L(`Recorre los números del 1 al 20 y muestra todos, excepto los que sean divisibles por 2 <b>o</b> por 7 (sáltalos dentro del bucle).`, `Go through the numbers from 1 to 20 and show all of them, except those divisible by 2 <b>or</b> by 7 (skip them inside the loop).`),
      code: `for i in range(1, 21):\n    if i % 2 == 0 or i % 7 == 0:\n        continue\n    print(i)` };
  } },
  { id: 'bucles-30', difficulty: 'dificil', title: L('Bucle con acumulador de texto', 'Loop with a text accumulator'), build: () => {
    const letras = ['a', 'b', 'c', 'd'].slice(0, randInt(2, 4));
    return { prompt: L(`Crea una lista con las letras <code>${letras.map(l => `"${l}"`).join(', ')}</code> y una variable de texto vacía. Recorre la lista uniendo cada letra al texto, una tras otra. Muestra el texto resultante.`, `Create a list with the letters <code>${letras.map(l => `"${l}"`).join(', ')}</code> and an empty text variable. Go through the list joining each letter to the text, one after another. Show the resulting text.`),
      code: `var letras = [${letras.map(l => `"${l}"`).join(', ')}]\nvar resultado = ""\nfor letra in letras:\n    resultado += letra\nprint(resultado)` };
  } },

  // ---- new experto (10) ----
  { id: 'bucles-31', difficulty: 'experto', title: L('Tabla de multiplicar completa', 'Full multiplication table'), build: () => {
    const tabla = randInt(2, 9);
    return { prompt: L(`Muestra la tabla de multiplicar del ${tabla}, del 1 al 10, una línea por multiplicación, con el formato <code>${tabla} x 1 = ${tabla}</code>.`, `Show the multiplication table of ${tabla}, from 1 to 10, one line per multiplication, in the format <code>${tabla} x 1 = ${tabla}</code>.`),
      code: `for i in range(1, 11):\n    print(${tabla}, " x ", i, " = ", ${tabla}*i)` };
  } },
  { id: 'bucles-32', difficulty: 'experto', title: L('Bucle sobre valores de un diccionario', 'Looping over dictionary values'), build: () => {
    const edades = { Ana: randInt(5, 80), Leo: randInt(5, 80), Sol: randInt(5, 80) };
    return { prompt: L(`Crea un diccionario de edades: <code>Ana</code> ${edades.Ana}, <code>Leo</code> ${edades.Leo} y <code>Sol</code> ${edades.Sol}. Cuenta cuántas personas son mayores de edad (18 o más) recorriendo solo los valores. Muestra el total.`, `Create an ages dictionary: <code>Ana</code> ${edades.Ana}, <code>Leo</code> ${edades.Leo} and <code>Sol</code> ${edades.Sol}. Count how many people are adults (18 or older) by going through only the values. Show the total.`),
      code: `var edades = {"Ana": ${edades.Ana}, "Leo": ${edades.Leo}, "Sol": ${edades.Sol}}\nvar adultos = 0\nfor v in edades.values():\n    if v >= 18:\n        adultos += 1\nprint(adultos)` };
  } },
  { id: 'bucles-33', difficulty: 'experto', title: L('Fibonacci con while', 'Fibonacci with while'), build: () => {
    const n = randInt(6, 10);
    return { prompt: L(`Muestra los primeros ${n} números de la sucesión de Fibonacci (0, 1, 1, 2, 3, 5, ...), uno por línea, usando un bucle con contador.`, `Show the first ${n} numbers of the Fibonacci sequence (0, 1, 1, 2, 3, 5, ...), one per line, using a loop with a counter.`),
      code: `var a = 0\nvar b = 1\nvar contador = 0\nwhile contador < ${n}:\n    print(a)\n    var siguiente = a + b\n    a = b\n    b = siguiente\n    contador += 1` };
  } },
  { id: 'bucles-34', difficulty: 'experto', title: L('Bucle dentro de una función', 'Loop inside a function'), build: () => {
    const tope = randInt(3, 8);
    return { prompt: L(`Crea una función que reciba un número <code>n</code> y devuelva la suma de 1 a <code>n</code>, calculándola con un bucle. Muestra lo que devuelve para ${tope}.`, `Create a function that takes a number <code>n</code> and returns the sum from 1 to <code>n</code>, computing it with a loop. Show what it returns for ${tope}.`),
      code: `func sumar_hasta(n):\n    var total = 0\n    for i in range(1, n + 1):\n        total += i\n    return total\nprint(sumar_hasta(${tope}))` };
  } },
  { id: 'bucles-35', difficulty: 'experto', title: L('Encontrar el máximo con un bucle', 'Finding the maximum with a loop'), build: () => {
    const n = randInt(4, 6);
    const arr = Array.from({ length: n }, () => randInt(1, 99));
    return { prompt: L(`Guarda la lista <code>[${arr.join(', ')}]</code>. Encuentra su valor más grande recorriéndola (sin usar la función que lo calcula directamente). Muestra el máximo.`, `Store the list <code>[${arr.join(', ')}]</code>. Find its largest value by going through it (without using the function that computes it directly). Show the maximum.`),
      code: `var numeros = [${arr.join(', ')}]\nvar maximo = numeros[0]\nfor n in numeros:\n    if n > maximo:\n        maximo = n\nprint(maximo)` };
  } },
  { id: 'bucles-36', difficulty: 'experto', title: L('Doble bucle generando un array de pares', 'Nested loop generating an array of pairs'), build: () => {
    const n = randInt(2, 3);
    return { prompt: L(`Crea una lista de parejas: para cada combinación de dos números del 1 al ${n} (dos bucles anidados), agrega la pareja <code>[i, j]</code> a la lista. Muestra la lista final.`, `Create a list of pairs: for each combination of two numbers from 1 to ${n} (two nested loops), add the pair <code>[i, j]</code> to the list. Show the final list.`),
      code: `var pares = []\nfor i in range(1, ${n + 1}):\n    for j in range(1, ${n + 1}):\n        pares.append([i, j])\nprint(pares)` };
  } },
  { id: 'bucles-37', difficulty: 'experto', title: L('Contar palabras de un texto separado', 'Counting words in a split text'), build: () => {
    const frase = pickRandom(['el sol brilla fuerte', 'la luna sale de noche', 'las estrellas son bellas']);
    return { prompt: L(`Guarda la frase <code>"${frase}"</code>. Cuenta cuántas de sus palabras tienen más de 3 letras y muestra el total.`, `Store the phrase <code>"${frase}"</code>. Count how many of its words have more than 3 letters and show the total.`),
      code: `var frase = "${frase}"\nvar palabras = frase.split(" ")\nvar largas = 0\nfor p in palabras:\n    if p.length() > 3:\n        largas += 1\nprint(largas)` };
  } },
  { id: 'bucles-38', difficulty: 'experto', title: L('Bucle que construye un diccionario', 'Loop that builds a dictionary'), build: () => {
    const n = randInt(3, 5);
    const nums = Array.from({ length: n }, (_, i) => i + 1);
    return { prompt: L(`Crea un diccionario que asocie cada número del 1 al ${n} con su cuadrado (la clave es el número y el valor es su cuadrado). Muéstralo.`, `Create a dictionary that associates each number from 1 to ${n} with its square (the key is the number and the value is its square). Show it.`),
      code: `var cuadrados = {}\nfor i in range(1, ${n + 1}):\n    cuadrados[i] = i * i\nprint(cuadrados)` };
  } },
  { id: 'bucles-39', difficulty: 'experto', title: L('Bucle con condición de parada temprana', 'Loop with an early stop condition'), build: () => {
    const n = randInt(5, 8);
    const arr = Array.from({ length: n }, () => randInt(1, 15));
    const umbral = randInt(5, 12);
    return { prompt: L(`Guarda la lista <code>[${arr.join(', ')}]</code>. Recórrela y, al llegar al primer valor mayor que ${umbral}, muéstralo y deja de recorrer. Si ninguno cumple, no se muestra nada.`, `Store the list <code>[${arr.join(', ')}]</code>. Go through it and, on reaching the first value greater than ${umbral}, show it and stop. If none qualifies, nothing is shown.`),
      code: `var numeros = [${arr.join(', ')}]\nfor n in numeros:\n    if n > ${umbral}:\n        print(n)\n        break` };
  } },
  { id: 'bucles-40', difficulty: 'experto', title: L('Duplicar valores de un array con bucle', 'Doubling array values with a loop'), build: () => {
    const n = randInt(3, 5);
    const arr = Array.from({ length: n }, () => randInt(1, 20));
    return { prompt: L(`Guarda la lista <code>[${arr.join(', ')}]</code>. Crea una lista nueva con el doble de cada valor y muéstrala.`, `Store the list <code>[${arr.join(', ')}]</code>. Create a new list with the double of each value and show it.`),
      code: `var numeros = [${arr.join(', ')}]\nvar dobles = []\nfor n in numeros:\n    dobles.append(n * 2)\nprint(dobles)` };
  } },

  // ---- new maestro (10) ----
  { id: 'bucles-41', difficulty: 'maestro', title: L('Números primos en un rango', 'Prime numbers in a range'), build: () => {
    const tope = randInt(15, 30);
    return { prompt: L(`Muestra los números primos desde 2 hasta ${tope}, uno por línea. Para cada número, comprueba con un segundo bucle si es divisible entre algún número mayor que 1 y menor que él.`, `Show the prime numbers from 2 up to ${tope}, one per line. For each number, use a second loop to check whether it is divisible by any number greater than 1 and less than itself.`),
      code: `for n in range(2, ${tope + 1}):\n    var es_primo = true\n    for d in range(2, n):\n        if n % d == 0:\n            es_primo = false\n    if es_primo:\n        print(n)` };
  } },
  { id: 'bucles-42', difficulty: 'maestro', title: L('Matriz recorrida con bucles anidados', 'Matrix traversed with nested loops'), build: () => {
    const filas = randInt(2, 3);
    const cols = randInt(2, 3);
    const matriz = Array.from({ length: filas }, () => Array.from({ length: cols }, () => randInt(1, 9)));
    const matrizStr = '[' + matriz.map(f => '[' + f.join(', ') + ']').join(', ') + ']';
    return { prompt: L(`Guarda la matriz <code>${matrizStr}</code> y suma todos sus valores recorriendo filas y columnas con bucles anidados. Muestra el total.`, `Store the matrix <code>${matrizStr}</code> and add up all its values by going through rows and columns with nested loops. Show the total.`),
      code: `var matriz = ${matrizStr}\nvar suma = 0\nfor fila in matriz:\n    for valor in fila:\n        suma += valor\nprint(suma)` };
  } },
  { id: 'bucles-43', difficulty: 'maestro', title: L('Bucle con función y acumulador de objetos', 'Loop with a function and an object accumulator'), build: () => {
    const n = randInt(3, 5);
    const nombres = ['Ana', 'Kai', 'Sol', 'Leo', 'Mia'].slice(0, n);
    return { prompt: L(`Guarda la lista de nombres <code>${nombres.map(n => `"${n}"`).join(', ')}</code>. Crea una función que reciba un nombre y devuelva un diccionario de jugador con ese nombre y vida 100. Recorre los nombres y agrega un jugador por cada uno a una lista. Muestra cuántos jugadores hay en la lista.`, `Store the list of names <code>${nombres.map(n => `"${n}"`).join(', ')}</code>. Create a function that takes a name and returns a player dictionary with that name and health 100. Go through the names and add one player for each to a list. Show how many players are in the list.`),
      code: `var nombres = [${nombres.map(n => `"${n}"`).join(', ')}]\nvar jugadores = []\nfunc crear_jugador(nombre):\n    return {"nombre": nombre, "vida": 100}\nfor n in nombres:\n    jugadores.append(crear_jugador(n))\nprint(jugadores.size())` };
  } },
  { id: 'bucles-44', difficulty: 'maestro', title: L('Simulación de turnos con while y match', 'Turn simulation with while and match'), build: () => {
    const turnos = randInt(3, 5);
    return { prompt: L(`Recorre los turnos del 1 al ${turnos} con un bucle. Para cada turno muestra <code>Turno par: 2</code> o <code>Turno impar: 1</code> según corresponda (con su número).`, `Go through turns 1 to ${turnos} with a loop. For each turn show <code>Turno par: 2</code> or <code>Turno impar: 1</code> as appropriate (with its number).`),
      code: `var turno = 1\nwhile turno <= ${turnos}:\n    match turno % 2:\n        0:\n            print("Turno par: " + str(turno))\n        1:\n            print("Turno impar: " + str(turno))\n    turno += 1` };
  } },
  { id: 'bucles-45', difficulty: 'maestro', title: L('Filtrar y transformar en un solo bucle', 'Filter and transform in a single loop'), build: () => {
    const n = randInt(4, 6);
    const arr = Array.from({ length: n }, () => randInt(-10, 10));
    return { prompt: L(`Guarda la lista <code>[${arr.join(', ')}]</code>. Crea una lista nueva con el cuadrado de cada valor positivo (ignora los negativos y el cero). Muéstrala.`, `Store the list <code>[${arr.join(', ')}]</code>. Create a new list with the square of each positive value (ignore negatives and zero). Show it.`),
      code: `var numeros = [${arr.join(', ')}]\nvar resultado = []\nfor n in numeros:\n    if n > 0:\n        resultado.append(n * n)\nprint(resultado)` };
  } },
  { id: 'bucles-46', difficulty: 'maestro', title: L('Bucle con clase e instancias acumuladas', 'Loop with a class and accumulated instances'), build: () => {
    const n = randInt(2, 4);
    return { prompt: L(`Crea una clase <code>Contador</code> con un valor que empiece en 0 y un método que lo aumente en 1. Crea un contador y llama a ese método ${n} veces con un bucle. Muestra su valor final.`, `Create a class <code>Contador</code> with a value that starts at 0 and a method that increases it by 1. Create a counter and call that method ${n} times with a loop. Show its final value.`),
      code: `class Contador:\n    var valor = 0\n    func sumar():\n        self.valor += 1\nvar c = Contador.new()\nfor i in range(${n}):\n    c.sumar()\nprint(c.valor)` };
  } },
  { id: 'bucles-47', difficulty: 'maestro', title: L('Bucle con dos condiciones de salida', 'Loop with two exit conditions'), build: () => {
    const limite = randInt(20, 40);
    return { prompt: L(`Empieza con <code>i = 1</code> y <code>suma = 0</code>. En un bucle infinito, suma <code>i</code> a la suma y avanza <code>i</code> de uno en uno; corta el bucle cuando la suma supere ${limite} <b>o</b> cuando <code>i</code> pase de 50 (lo que ocurra primero). Muestra la suma al final.`, `Start with <code>i = 1</code> and <code>suma = 0</code>. In an infinite loop, add <code>i</code> to the sum and move <code>i</code> forward by one; break out of the loop when the sum exceeds ${limite} <b>or</b> when <code>i</code> goes past 50 (whichever happens first). Show the sum at the end.`),
      code: `var i = 1\nvar suma = 0\nwhile true:\n    suma += i\n    i += 1\n    if suma > ${limite} or i > 50:\n        break\nprint(suma)` };
  } },
  { id: 'bucles-48', difficulty: 'maestro', title: L('Bucle que agrupa por paridad en un diccionario', 'Loop that groups by parity in a dictionary'), build: () => {
    const n = randInt(4, 6);
    const arr = Array.from({ length: n }, () => randInt(1, 30));
    return { prompt: L(`Guarda la lista <code>[${arr.join(', ')}]</code>. Crea un diccionario con dos listas, <code>pares</code> e <code>impares</code>, y reparte cada número en la que corresponda. Muestra el diccionario.`, `Store the list <code>[${arr.join(', ')}]</code>. Create a dictionary with two lists, <code>pares</code> and <code>impares</code>, and place each number in the right one. Show the dictionary.`),
      code: `var numeros = [${arr.join(', ')}]\nvar grupos = {"pares": [], "impares": []}\nfor n in numeros:\n    if n % 2 == 0:\n        grupos["pares"].append(n)\n    else:\n        grupos["impares"].append(n)\nprint(grupos)` };
  } },
  { id: 'bucles-49', difficulty: 'maestro', title: L('Recursión simulada con while (potencia)', 'Simulated recursion with while (power)'), build: () => {
    const base = randInt(2, 4), exp = randInt(2, 5);
    return { prompt: L(`Calcula ${base} elevado a ${exp} sin usar el operador de potencia: multiplica un resultado (que empieza en 1) por la base tantas veces como indique el exponente, con un bucle que cuente las vueltas. Muestra el resultado.`, `Compute ${base} to the power of ${exp} without using the power operator: multiply a result (starting at 1) by the base as many times as the exponent says, with a loop that counts the turns. Show the result.`),
      code: `var base = ${base}\nvar exp = ${exp}\nvar resultado = 1\nvar contador = 0\nwhile contador < exp:\n    resultado *= base\n    contador += 1\nprint(resultado)` };
  } },
  { id: 'bucles-50', difficulty: 'maestro', title: L('Bucle combinando señal, condición y acumulador', 'Loop combining signal, condition and accumulator'), build: () => {
    const n = randInt(4, 6);
    const arr = Array.from({ length: n }, () => randInt(1, 20));
    const umbral = randInt(30, 60);
    return { prompt: L(`Crea una señal <code>limite_alcanzado</code> conectada a una función que muestre <code>¡Límite alcanzado!</code>. Guarda la lista <code>[${arr.join(', ')}]</code> y recórrela sumando sus valores; si en algún momento la suma supera ${umbral}, emite la señal y deja de recorrer.`, `Create a signal <code>limite_alcanzado</code> connected to a function that shows <code>¡Límite alcanzado!</code>. Store the list <code>[${arr.join(', ')}]</code> and go through it adding up its values; if at any point the sum exceeds ${umbral}, emit the signal and stop going through the list.`),
      code: `signal limite_alcanzado\nfunc on_limite():\n    print("¡Límite alcanzado!")\nlimite_alcanzado.connect(on_limite)\nvar numeros = [${arr.join(', ')}]\nvar suma = 0\nfor n in numeros:\n    suma += n\n    if suma > ${umbral}:\n        limite_alcanzado.emit()\n        break` };
  } },
];

const funcionesGenerators = [
  // ---- migrated originals ----
  { id: 'funciones-1', difficulty: 'facil', title: L('Función simple', 'Simple function'), build: () => ({
    prompt: L(`Crea una función que reciba un nombre y devuelva el saludo con el formato <code>Hola, Mundo!</code> (<code>Hola, </code>, el nombre y <code>!</code>). Úsala con <code>"Mundo"</code> y muestra el resultado.`, `Create a function that takes a name and returns the greeting in the format <code>Hola, Mundo!</code> (<code>Hola, </code>, the name and <code>!</code>). Use it with <code>"Mundo"</code> and show the result.`),
    code: 'func saludar(nombre):\n    return "Hola, " + nombre + "!"\nprint(saludar("Mundo"))' }) },
  { id: 'funciones-2', difficulty: 'facil', title: L('Suma de dos números', 'Sum of two numbers'), build: () => ({
    prompt: L(`Crea una función que sume dos números y devuelva el resultado. Muestra lo que devuelve con 4 y 9.`, `Create a function that adds two numbers and returns the result. Show what it returns with 4 and 9.`),
    code: 'func sumar(a, b):\n    return a + b\nprint(sumar(4, 9))' }) },
  { id: 'funciones-6', difficulty: 'facil', title: L('Función sin retorno', 'Function without a return value'), build: () => ({
    prompt: L(`Crea una función que reciba un nombre e imprima directamente <code>Chau, Tom!</code> (<code>Chau, </code>, el nombre y <code>!</code>); no debe devolver nada. Llámala con <code>"Tom"</code>.`, `Create a function that takes a name and prints directly <code>Chau, Tom!</code> (<code>Chau, </code>, the name and <code>!</code>); it must not return anything. Call it with <code>"Tom"</code>.`),
    code: 'func despedir(nombre):\n    print("Chau, " + nombre + "!")\ndespedir("Tom")' }) },
  { id: 'funciones-3', difficulty: 'medio', title: L('Es par', 'Is even'), build: () => ({
    prompt: L(`Crea una función que reciba un número y devuelva <code>true</code> si es par o <code>false</code> si no. Muestra su resultado para 10 y luego para 7, cada uno en su propia línea.`, `Create a function that takes a number and returns <code>true</code> if it is even or <code>false</code> if not. Show its result for 10 and then for 7, each on its own line.`),
    code: 'func es_par(n):\n    return n % 2 == 0\nprint(es_par(10))\nprint(es_par(7))' }) },
  { id: 'funciones-5', difficulty: 'medio', title: L('Máximo de dos', 'Maximum of two'), build: () => ({
    prompt: L(`Crea una función que reciba dos números y devuelva el mayor de los dos. Muestra el resultado con 15 y 9.`, `Create a function that takes two numbers and returns the larger of the two. Show the result with 15 and 9.`),
    code: 'func mayor(a, b):\n    if a > b:\n        return a\n    else:\n        return b\nprint(mayor(15, 9))' }) },
  { id: 'funciones-7', difficulty: 'medio', title: L('Promedio de tres', 'Average of three'), build: () => ({
    prompt: L(`Crea una función que reciba tres números y devuelva su promedio. Muestra el resultado con 4, 5 y 9.`, `Create a function that takes three numbers and returns their average. Show the result with 4, 5 and 9.`),
    code: 'func promedio(a, b, c):\n    return (a + b + c) / 3\nprint(promedio(4, 5, 9))' }) },
  { id: 'funciones-9', difficulty: 'medio', title: L('Función con array', 'Function with an array'), build: () => ({
    prompt: L(`Crea una función que reciba una lista y devuelva <code>true</code> si contiene algún número par, o <code>false</code> si no (recorriéndola). Muestra el resultado para <code>[1, 3, 5, 4]</code>.`, `Create a function that takes a list and returns <code>true</code> if it contains any even number, or <code>false</code> if not (by going through it). Show the result for <code>[1, 3, 5, 4]</code>.`),
    code: 'func contiene_par(lista):\n    for v in lista:\n        if v % 2 == 0:\n            return true\n    return false\nprint(contiene_par([1, 3, 5, 4]))' }) },
  { id: 'funciones-10', difficulty: 'medio', title: L('Función que llama a otra', 'Function that calls another'), build: () => ({
    prompt: L(`Crea una función que devuelva el cuadrado de un número, y otra que, usando la primera, devuelva la suma de los cuadrados de dos números. Muestra el resultado con 3 y 4.`, `Create a function that returns the square of a number, and another that, using the first one, returns the sum of the squares of two numbers. Show the result with 3 and 4.`),
    code: 'func cuadrado(n):\n    return n * n\nfunc suma_cuadrados(a, b):\n    return cuadrado(a) + cuadrado(b)\nprint(suma_cuadrados(3, 4))' }) },
  { id: 'funciones-4', difficulty: 'dificil', title: L('Factorial recursivo', 'Recursive factorial'), build: () => ({
    prompt: L(`Crea una función recursiva que calcule el factorial de un número (caso base: si el número es 1 o menos, devuelve 1). Muestra el factorial de 6.`, `Create a recursive function that computes the factorial of a number (base case: if the number is 1 or less, return 1). Show the factorial of 6.`),
    code: 'func factorial(n):\n    if n <= 1:\n        return 1\n    return n * factorial(n - 1)\nprint(factorial(6))' }) },
  { id: 'funciones-8', difficulty: 'dificil', title: L('Fibonacci recursivo', 'Recursive Fibonacci'), build: () => ({
    prompt: L(`Crea una función recursiva que calcule el n-ésimo número de Fibonacci (caso base: si n es 1 o menos, devuelve n). Muestra el de la posición 7.`, `Create a recursive function that computes the n-th Fibonacci number (base case: if n is 1 or less, return n). Show the one at position 7.`),
    code: 'func fib(n):\n    if n <= 1:\n        return n\n    return fib(n - 1) + fib(n - 2)\nprint(fib(7))' }) },

  // ---- new facil (7) ----
  { id: 'funciones-11', difficulty: 'facil', title: L('Resta de dos números', 'Subtracting two numbers'), build: () => {
    const a = randInt(10, 50), b = randInt(1, 9);
    return { prompt: L(`Crea una función que reciba dos números y devuelva su resta (el primero menos el segundo). Muestra el resultado con ${a} y ${b}.`, `Create a function that takes two numbers and returns their difference (first minus second). Show the result with ${a} and ${b}.`),
      code: `func restar(a, b):\n    return a - b\nprint(restar(${a}, ${b}))` };
  } },
  { id: 'funciones-12', difficulty: 'facil', title: L('Duplicar un número', 'Doubling a number'), build: () => {
    const n = randInt(1, 50);
    return { prompt: L(`Crea una función que devuelva el doble de un número. Muestra el resultado con ${n}.`, `Create a function that returns double a number. Show the result with ${n}.`),
      code: `func doblar(n):\n    return n * 2\nprint(doblar(${n}))` };
  } },
  { id: 'funciones-13', difficulty: 'facil', title: L('Función que imprime un saludo con edad', 'Function that prints a greeting with age'), build: () => {
    const nombre = pickRandom(['Ana', 'Kai', 'Sol']); const edad = randInt(5, 80);
    return { prompt: L(`Crea una función que reciba un nombre y una edad e imprima directamente (sin devolver nada) una frase con este formato: <code>${nombre} tiene ${edad} años</code>. Llámala con <code>"${nombre}"</code> y ${edad}.`, `Create a function that takes a name and an age and prints directly (returning nothing) a sentence in this format: <code>${nombre} tiene ${edad} años</code>. Call it with <code>"${nombre}"</code> and ${edad}.`),
      code: `func presentar(nombre, edad):\n    print(nombre, " tiene ", edad, " años")\npresentar("${nombre}", ${edad})` };
  } },
  { id: 'funciones-14', difficulty: 'facil', title: L('Función sin parámetros', 'Function without parameters'), build: () => {
    const msg = pickRandom(['¡Bienvenido!', '¡Buena suerte!', '¡A jugar!']);
    return { prompt: L(`Crea una función sin parámetros que devuelva el texto <code>"${msg}"</code>. Muestra lo que devuelve.`, `Create a function with no parameters that returns the text <code>"${msg}"</code>. Show what it returns.`),
      code: `func mensaje():\n    return "${msg}"\nprint(mensaje())` };
  } },
  { id: 'funciones-15', difficulty: 'facil', title: L('Es negativo', 'Is negative'), build: () => {
    const n = randInt(-20, 20);
    return { prompt: L(`Crea una función que reciba un número y devuelva <code>true</code> si es negativo, o <code>false</code> si no. Muestra el resultado con ${n}.`, `Create a function that takes a number and returns <code>true</code> if it is negative, or <code>false</code> if not. Show the result with ${n}.`),
      code: `func es_negativo(n):\n    return n < 0\nprint(es_negativo(${n}))` };
  } },
  { id: 'funciones-16', difficulty: 'facil', title: L('Parámetro con valor por defecto', 'Parameter with a default value'), build: () => {
    const n = randInt(1, 20);
    return { prompt: L(`Crea una función que sume una cantidad a un número, donde la cantidad es opcional y vale 1 por defecto. Llámala solo con el número ${n} (sin pasar la cantidad) y muestra el resultado.`, `Create a function that adds an amount to a number, where the amount is optional and defaults to 1. Call it with only the number ${n} (without passing the amount) and show the result.`),
      code: `func incrementar(n, cantidad = 1):\n    return n + cantidad\nprint(incrementar(${n}))` };
  } },
  { id: 'funciones-17', difficulty: 'facil', title: L('Concatenar dos textos', 'Concatenating two strings'), build: () => {
    const a = pickRandom(['Hola', 'Buenas', 'Saludos']); const b = pickRandom(['mundo', 'amigo', 'gente']);
    return { prompt: L(`Crea una función que reciba dos textos y los devuelva unidos con un espacio en medio. Muestra el resultado con <code>"${a}"</code> y <code>"${b}"</code>.`, `Create a function that takes two texts and returns them joined with a space in between. Show the result with <code>"${a}"</code> and <code>"${b}"</code>.`),
      code: `func unir(a, b):\n    return a + " " + b\nprint(unir("${a}", "${b}"))` };
  } },

  // ---- new medio (5) ----
  { id: 'funciones-18', difficulty: 'medio', title: L('Contar elementos que cumplen condición', 'Counting elements that meet a condition'), build: () => {
    const n = randInt(4, 6);
    const arr = Array.from({ length: n }, () => randInt(1, 30));
    const umbral = randInt(5, 25);
    return { prompt: L(`Crea una función que reciba una lista y un umbral, y devuelva cuántos valores de la lista son mayores que el umbral (recorriéndola con un bucle). Muestra el resultado para <code>[${arr.join(', ')}]</code> con el umbral ${umbral}.`, `Create a function that takes a list and a threshold, and returns how many values in the list are greater than the threshold (going through it with a loop). Show the result for <code>[${arr.join(', ')}]</code> with the threshold ${umbral}.`),
      code: `func contar_mayores(lista, umbral):\n    var total = 0\n    for v in lista:\n        if v > umbral:\n            total += 1\n    return total\nprint(contar_mayores([${arr.join(', ')}], ${umbral}))` };
  } },
  { id: 'funciones-19', difficulty: 'medio', title: L('Función con tipo de retorno', 'Function with a return type'), build: () => {
    const n = randInt(1, 20);
    return { prompt: L(`Crea una función con tipos declarados: recibe un entero y devuelve un entero, el triple del valor. Muestra el resultado con ${n}.`, `Create a function with declared types: it takes an integer and returns an integer, the triple of the value. Show the result with ${n}.`),
      code: `func triplicar(n: int) -> int:\n    return n * 3\nprint(triplicar(${n}))` };
  } },
  { id: 'funciones-20', difficulty: 'medio', title: L('Función que retorna un array', 'Function that returns an array'), build: () => {
    const n = randInt(3, 5);
    return { prompt: L(`Crea una función que reciba un número n y devuelva un array con los cuadrados de los números del 1 al n (construyéndolo con un bucle). Muestra el resultado para ${n}.`, `Create a function that takes a number n and returns an array with the squares of the numbers from 1 to n (building it with a loop). Show the result for ${n}.`),
      code: `func rango_cuadrados(n):\n    var resultado = []\n    for i in range(1, n + 1):\n        resultado.append(i * i)\n    return resultado\nprint(rango_cuadrados(${n}))` };
  } },
  { id: 'funciones-21', difficulty: 'medio', title: L('Función booleana con and', 'Boolean function with and'), build: () => {
    const n = randInt(1, 100);
    return { prompt: L(`Crea una función que reciba un número y devuelva <code>true</code> si es múltiplo de 2 y de 3 a la vez, o <code>false</code> si no. Muestra el resultado con ${n}.`, `Create a function that takes a number and returns <code>true</code> if it is a multiple of both 2 and 3, or <code>false</code> if not. Show the result with ${n}.`),
      code: `func es_multiplo_ambos(n):\n    return n % 2 == 0 and n % 3 == 0\nprint(es_multiplo_ambos(${n}))` };
  } },
  { id: 'funciones-22', difficulty: 'medio', title: L('Función con múltiples returns', 'Function with multiple returns'), build: () => {
    const n = randInt(-10, 100);
    return { prompt: L(`Crea una función que reciba un número y devuelva <code>"negativo"</code> si es menor que 0, <code>"cero"</code> si es 0, o <code>"positivo"</code> en otro caso (con varios retornos). Muestra el resultado con ${n}.`, `Create a function that takes a number and returns <code>"negativo"</code> if it is less than 0, <code>"cero"</code> if it is 0, or <code>"positivo"</code> otherwise (with several returns). Show the result with ${n}.`),
      code: `func clasificar(n):\n    if n < 0:\n        return "negativo"\n    elif n == 0:\n        return "cero"\n    else:\n        return "positivo"\nprint(clasificar(${n}))` };
  } },

  // ---- new dificil (8) ----
  { id: 'funciones-23', difficulty: 'dificil', title: L('Suma de dígitos recursiva', 'Recursive sum of digits'), build: () => {
    const n = randInt(10, 999);
    return { prompt: L(`Crea una función recursiva que devuelva la suma de los dígitos de un número entero (caso base: un número menor que 10 se devuelve a sí mismo; si no, suma su último dígito con la suma de los dígitos del resto del número; recuerda que la división entre enteros trunca). Muestra el resultado para ${n}.`, `Create a recursive function that returns the sum of the digits of an integer (base case: a number below 10 returns itself; otherwise, add its last digit to the sum of the digits of the rest of the number; remember that division between integers truncates). Show the result for ${n}.`),
      code: `func suma_digitos(n):\n    if n < 10:\n        return n\n    return n % 10 + suma_digitos(n / 10)\nprint(suma_digitos(${n}))` };
  } },
  { id: 'funciones-24', difficulty: 'dificil', title: L('Potencia recursiva', 'Recursive power'), build: () => {
    const base = randInt(2, 5), exp = randInt(2, 6);
    return { prompt: L(`Crea una función recursiva que calcule una potencia: una base elevada a un exponente (caso base: exponente 0 devuelve 1; si no, multiplica la base por la misma potencia con un exponente menor en 1). Muestra ${base} elevado a ${exp}.`, `Create a recursive function that computes a power: a base raised to an exponent (base case: exponent 0 returns 1; otherwise multiply the base by the same power with an exponent one lower). Show ${base} to the power of ${exp}.`),
      code: `func potencia(base, exp):\n    if exp == 0:\n        return 1\n    return base * potencia(base, exp - 1)\nprint(potencia(${base}, ${exp}))` };
  } },
  { id: 'funciones-25', difficulty: 'dificil', title: L('Función que modifica un array recibido', 'Function that modifies a received array'), build: () => {
    const arr = [randInt(1, 20), randInt(1, 20), randInt(1, 20)];
    return { prompt: L(`Crea una función que reciba una lista y le agregue el número 100 al final (sin devolver nada). Crea la lista <code>[${arr.join(', ')}]</code>, llama a la función con ella y muestra la lista (los arrays se pasan por referencia, así que se modifica la original).`, `Create a function that takes a list and appends the number 100 to its end (returning nothing). Create the list <code>[${arr.join(', ')}]</code>, call the function with it and show the list (arrays are passed by reference, so the original is modified).`),
      code: `func agregar_bonus(lista):\n    lista.append(100)\nvar numeros = [${arr.join(', ')}]\nagregar_bonus(numeros)\nprint(numeros)` };
  } },
  { id: 'funciones-26', difficulty: 'dificil', title: L('Máximo común divisor recursivo', 'Recursive greatest common divisor'), build: () => {
    const a = randInt(12, 60), b = randInt(4, 30);
    return { prompt: L(`Crea una función recursiva que calcule el máximo común divisor de dos números (caso base: si el segundo es 0, devuelve el primero; si no, repite con el segundo número y el resto de dividir el primero entre el segundo). Muestra el resultado para ${a} y ${b}.`, `Create a recursive function that computes the greatest common divisor of two numbers (base case: if the second is 0, return the first; otherwise repeat with the second number and the remainder of dividing the first by the second). Show the result for ${a} and ${b}.`),
      code: `func mcd(a, b):\n    if b == 0:\n        return a\n    return mcd(b, a % b)\nprint(mcd(${a}, ${b}))` };
  } },
  { id: 'funciones-27', difficulty: 'dificil', title: L('Función con parámetros por defecto combinados', 'Function with combined default parameters'), build: () => {
    const n = randInt(1, 20);
    return { prompt: L(`Crea una función que reciba un número, un multiplicador (por defecto 2) y un extra (por defecto 0), y devuelva <i>número × multiplicador + extra</i>. Muestra el resultado llamándola solo con ${n}, y luego con ${n} y multiplicador 3, cada uno en su propia línea.`, `Create a function that takes a number, a multiplier (default 2) and an extra (default 0), and returns <i>number × multiplier + extra</i>. Show the result calling it with only ${n}, and then with ${n} and multiplier 3, each on its own line.`),
      code: `func calcular(n, multiplicador = 2, extra = 0):\n    return n * multiplicador + extra\nprint(calcular(${n}))\nprint(calcular(${n}, 3))` };
  } },
  { id: 'funciones-28', difficulty: 'dificil', title: L('Función que usa map', 'Function that uses map'), build: () => {
    const n = randInt(3, 5);
    const arr = Array.from({ length: n }, () => randInt(1, 10));
    return { prompt: L(`Crea una función que devuelva el cuadrado de un número. Guarda la lista <code>[${arr.join(', ')}]</code> y muestra un array nuevo con el cuadrado de cada elemento, aplicando la función a todos los valores.`, `Create a function that returns the square of a number. Store the list <code>[${arr.join(', ')}]</code> and show a new array with the square of each element, applying the function to all the values.`),
      code: `func cuadrado(n):\n    return n * n\nvar numeros = [${arr.join(', ')}]\nprint(numeros.map(cuadrado))` };
  } },
  { id: 'funciones-29', difficulty: 'dificil', title: L('Función con match interno', 'Function with an inner match'), build: () => {
    const n = randInt(1, 4);
    return { prompt: L(`Crea una función que reciba un número y devuelva <code>"Lunes"</code>, <code>"Martes"</code> o <code>"Miércoles"</code> si vale 1, 2 o 3 (con selección por casos), o <code>"Otro día"</code> en cualquier otro caso. Muestra el resultado con ${n}.`, `Create a function that takes a number and returns <code>"Lunes"</code>, <code>"Martes"</code> or <code>"Miércoles"</code> if it is 1, 2 or 3 (using case selection), or <code>"Otro día"</code> in any other case. Show the result with ${n}.`),
      code: `func nombre_dia(n):\n    match n:\n        1:\n            return "Lunes"\n        2:\n            return "Martes"\n        3:\n            return "Miércoles"\n        _:\n            return "Otro día"\nprint(nombre_dia(${n}))` };
  } },
  { id: 'funciones-30', difficulty: 'dificil', title: L('Filtrar con una función auxiliar', 'Filtering with a helper function'), build: () => {
    const n = randInt(4, 6);
    const arr = Array.from({ length: n }, () => randInt(-10, 10));
    return { prompt: L(`Crea una función que diga si un número es positivo. Guarda la lista <code>[${arr.join(', ')}]</code> y muestra un array nuevo solo con los valores positivos, usando la función como filtro.`, `Create a function that tells whether a number is positive. Store the list <code>[${arr.join(', ')}]</code> and show a new array with only the positive values, using the function as a filter.`),
      code: `func es_positivo(n):\n    return n > 0\nvar numeros = [${arr.join(', ')}]\nprint(numeros.filter(es_positivo))` };
  } },

  // ---- new experto (10) ----
  { id: 'funciones-31', difficulty: 'experto', title: L('Reduce con función personalizada', 'Reduce with a custom function'), build: () => {
    const n = randInt(3, 5);
    const arr = Array.from({ length: n }, () => randInt(1, 10));
    return { prompt: L(`Crea una función que multiplique dos números. Guarda la lista <code>[${arr.join(', ')}]</code> y muestra el producto de todos sus elementos, usando la función para reducir el array a un único valor.`, `Create a function that multiplies two numbers. Store the list <code>[${arr.join(', ')}]</code> and show the product of all its elements, using the function to reduce the array to a single value.`),
      code: `func multiplicar(a, b):\n    return a * b\nvar numeros = [${arr.join(', ')}]\nprint(numeros.reduce(multiplicar))` };
  } },
  { id: 'funciones-32', difficulty: 'experto', title: L('Función recursiva que cuenta ocurrencias', 'Recursive function that counts occurrences'), build: () => {
    const n = randInt(8, 20);
    return { prompt: L(`Crea una función recursiva que cuente cuántos números pares hay entre 1 y n (caso base: n menor o igual que 0 devuelve 0; si no, suma 1 si n es par, o 0 si no, más el resultado para n - 1). Muestra el resultado para ${n}.`, `Create a recursive function that counts how many even numbers there are between 1 and n (base case: n less than or equal to 0 returns 0; otherwise add 1 if n is even, or 0 if not, plus the result for n - 1). Show the result for ${n}.`),
      code: `func contar_pares(n):\n    if n <= 0:\n        return 0\n    return (1 if n % 2 == 0 else 0) + contar_pares(n - 1)\nprint(contar_pares(${n}))` };
  } },
  { id: 'funciones-33', difficulty: 'experto', title: L('Función que retorna un diccionario', 'Function that returns a dictionary'), build: () => {
    const nombre = pickRandom(['Kai', 'Ana', 'Sol']); const vida = randInt(50, 100);
    return { prompt: L(`Crea una función que reciba un nombre y una vida y devuelva un diccionario de jugador con las claves <code>nombre</code> y <code>vida</code>. Crea un jugador con <code>"${nombre}"</code> y vida ${vida}, y muestra su nombre.`, `Create a function that takes a name and a health value and returns a player dictionary with the keys <code>nombre</code> and <code>vida</code>. Create a player with <code>"${nombre}"</code> and health ${vida}, and show its name.`),
      code: `func crear_jugador(nombre, vida):\n    return {"nombre": nombre, "vida": vida}\nvar j = crear_jugador("${nombre}", ${vida})\nprint(j["nombre"])` };
  } },
  { id: 'funciones-34', difficulty: 'experto', title: L('Función con enum como parámetro', 'Function with an enum as a parameter'), build: () => {
    const idx = randInt(0, 2);
    return { prompt: L(`Crea una enumeración <code>Color</code> con ROJO, VERDE y AZUL (en ese orden). Crea una función que reciba un color y devuelva <code>"Rojo"</code>, <code>"Verde"</code> o <code>"Azul"</code>, usando selección por casos con los nombres de la enumeración. Muestra el resultado para el valor numérico ${idx}.`, `Create an enum <code>Color</code> with ROJO, VERDE and AZUL (in that order). Create a function that takes a color and returns <code>"Rojo"</code>, <code>"Verde"</code> or <code>"Azul"</code>, using case selection with the enum names. Show the result for the numeric value ${idx}.`),
      code: `enum Color { ROJO, VERDE, AZUL }\nfunc nombre_color(c):\n    match c:\n        Color.ROJO:\n            return "Rojo"\n        Color.VERDE:\n            return "Verde"\n        Color.AZUL:\n            return "Azul"\nprint(nombre_color(${idx}))` };
  } },
  { id: 'funciones-35', difficulty: 'experto', title: L('Dos funciones recursivas mutuas simuladas', 'Two simulated mutually recursive functions'), build: () => {
    const n = randInt(1, 15);
    return { prompt: L(`Crea dos funciones que se llamen entre sí (recursión mutua): una dice si un número es par (si es 0, devuelve <code>true</code>; si no, pregunta si n - 1 es impar) y la otra dice si es impar (si es 0, devuelve <code>false</code>; si no, pregunta si n - 1 es par). Muestra si ${n} es par.`, `Create two functions that call each other (mutual recursion): one tells whether a number is even (if it is 0, return <code>true</code>; otherwise ask whether n - 1 is odd) and the other tells whether it is odd (if it is 0, return <code>false</code>; otherwise ask whether n - 1 is even). Show whether ${n} is even.`),
      code: `func es_par(n):\n    if n == 0:\n        return true\n    return es_impar(n - 1)\nfunc es_impar(n):\n    if n == 0:\n        return false\n    return es_par(n - 1)\nprint(es_par(${n}))` };
  } },
  { id: 'funciones-36', difficulty: 'experto', title: L('Aplicar una función dos veces con map', 'Applying a function twice with map'), build: () => {
    const n = randInt(2, 12);
    return { prompt: L(`Crea una función que duplique un número. Guarda la lista <code>[${n}]</code> y muestra el resultado de duplicar sus valores dos veces seguidas, encadenando la operación sobre el array.`, `Create a function that doubles a number. Store the list <code>[${n}]</code> and show the result of doubling its values twice in a row, chaining the operation on the array.`),
      code: `func doblar(n):\n    return n * 2\nvar numeros = [${n}]\nprint(numeros.map(doblar).map(doblar))` };
  } },
  { id: 'funciones-37', difficulty: 'experto', title: L('Función con array de arrays', 'Function with an array of arrays'), build: () => {
    const filas = randInt(2, 3), cols = randInt(2, 3);
    const matriz = Array.from({ length: filas }, () => Array.from({ length: cols }, () => randInt(1, 9)));
    const matrizStr = '[' + matriz.map(f => '[' + f.join(', ') + ']').join(', ') + ']';
    return { prompt: L(`Crea una función que reciba una matriz (lista de listas) y devuelva la suma de todos sus valores, recorriendo filas y valores con bucles anidados. Muestra el resultado para <code>${matrizStr}</code>.`, `Create a function that takes a matrix (a list of lists) and returns the sum of all its values, going through rows and values with nested loops. Show the result for <code>${matrizStr}</code>.`),
      code: `func sumar_matriz(matriz):\n    var total = 0\n    for fila in matriz:\n        for valor in fila:\n            total += valor\n    return total\nprint(sumar_matriz(${matrizStr}))` };
  } },
  { id: 'funciones-38', difficulty: 'experto', title: L('Función validadora con múltiples condiciones', 'Validator function with multiple conditions'), build: () => {
    const edad = randInt(1, 90); const tieneCarnet = pickRandom([true, false]);
    return { prompt: L(`Crea una función que reciba una edad y si tiene carnet, y devuelva <code>true</code> solo si es mayor de edad (18 o más) y además tiene carnet. Muestra el resultado con edad ${edad} y carnet <code>${tieneCarnet}</code>.`, `Create a function that takes an age and whether the person has a license, and returns <code>true</code> only if they are an adult (18 or more) and also have a license. Show the result with age ${edad} and license <code>${tieneCarnet}</code>.`),
      code: `func puede_conducir(edad, tiene_carnet):\n    return edad >= 18 and tiene_carnet\nprint(puede_conducir(${edad}, ${tieneCarnet}))` };
  } },
  { id: 'funciones-39', difficulty: 'experto', title: L('Función que cuenta con acumulador y condición doble', 'Function that counts with an accumulator and a double condition'), build: () => {
    const n = randInt(4, 6);
    const arr = Array.from({ length: n }, () => randInt(-20, 20));
    return { prompt: L(`Crea una función que reciba una lista, un mínimo y un máximo, y devuelva cuántos elementos de la lista están en ese rango (ambos incluidos). Muestra el resultado para <code>[${arr.join(', ')}]</code> con mínimo -5 y máximo 5.`, `Create a function that takes a list, a minimum and a maximum, and returns how many elements of the list fall within that range (both included). Show the result for <code>[${arr.join(', ')}]</code> with minimum -5 and maximum 5.`),
      code: `func contar_en_rango(lista, min, max):\n    var total = 0\n    for v in lista:\n        if v >= min and v <= max:\n            total += 1\n    return total\nprint(contar_en_rango([${arr.join(', ')}], -5, 5))` };
  } },
  { id: 'funciones-40', difficulty: 'experto', title: L('Función con señal interna', 'Function with an internal signal'), build: () => {
    const vida = randInt(1, 15); const dano = randInt(10, 30);
    return { prompt: L(`Crea una señal <code>murio</code> y una función conectada a ella que muestre <code>Fin del juego</code>. Crea otra función que reciba una vida y una cantidad y devuelva la vida restante. Guarda <code>vida = ${vida}</code>, actualízala restándole ${dano} con esa función y, si queda en 0 o menos, emite la señal.`, `Create a signal <code>murio</code> and a function connected to it that shows <code>Fin del juego</code>. Create another function that takes a health value and an amount and returns the remaining health. Store <code>vida = ${vida}</code>, update it by subtracting ${dano} with that function and, if it ends at 0 or less, emit the signal.`),
      code: `signal murio\nfunc on_murio():\n    print("Fin del juego")\nmurio.connect(on_murio)\nfunc recibir_dano(vida, cantidad):\n    return vida - cantidad\nvar vida = ${vida}\nvida = recibir_dano(vida, ${dano})\nif vida <= 0:\n    murio.emit()` };
  } },

  // ---- new maestro (10) ----
  { id: 'funciones-41', difficulty: 'maestro', title: L('Memoización simulada con diccionario', 'Simulated memoization with a dictionary'), build: () => {
    const n = randInt(5, 10);
    return { prompt: L(`Crea un diccionario de caché vacío y una función recursiva de Fibonacci (caso base: n menor o igual que 1 devuelve n) que primero revise si el resultado ya está en la caché (y lo devuelva); si no, que lo calcule, lo guarde en la caché y lo devuelva. Muestra el de la posición ${n}.`, `Create an empty cache dictionary and a recursive Fibonacci function (base case: n less than or equal to 1 returns n) that first checks whether the result is already in the cache (and returns it); otherwise it should compute it, store it in the cache and return it. Show the one at position ${n}.`),
      code: `var cache = {}\nfunc fib(n):\n    if cache.has(n):\n        return cache[n]\n    if n <= 1:\n        return n\n    var resultado = fib(n - 1) + fib(n - 2)\n    cache[n] = resultado\n    return resultado\nprint(fib(${n}))` };
  } },
  { id: 'funciones-42', difficulty: 'maestro', title: L('Función que retorna una función (Callable)', 'Function that returns a function (Callable)'), build: () => {
    const n = randInt(1, 10);
    return { prompt: L(`Crea una función que duplique un número y otra que devuelva la primera (la función en sí, sin llamarla). Guarda en una variable lo que devuelve la segunda y úsala sobre la lista <code>[${n}]</code> para mostrar un array nuevo con los valores duplicados.`, `Create a function that doubles a number and another that returns the first one (the function itself, without calling it). Store in a variable what the second one returns and use it on the list <code>[${n}]</code> to show a new array with the doubled values.`),
      code: `func doblar(n):\n    return n * 2\nfunc obtener_operacion():\n    return doblar\nvar op = obtener_operacion()\nvar numeros = [${n}]\nprint(numeros.map(op))` };
  } },
  { id: 'funciones-43', difficulty: 'maestro', title: L('Ordenar manualmente con función auxiliar', 'Sorting manually with a helper function'), build: () => {
    const n = randInt(3, 5);
    const arr = Array.from({ length: n }, () => randInt(1, 50));
    return { prompt: L(`Crea una función que reciba una lista y devuelva su valor mínimo, recorriéndola y comparando a mano (sin usar la función que lo calcula ni ordenar la lista). Muestra el resultado para <code>[${arr.join(', ')}]</code>.`, `Create a function that takes a list and returns its minimum value, going through it and comparing by hand (without using the function that computes it or sorting the list). Show the result for <code>[${arr.join(', ')}]</code>.`),
      code: `func encontrar_min(lista):\n    var minimo = lista[0]\n    for v in lista:\n        if v < minimo:\n            minimo = v\n    return minimo\nprint(encontrar_min([${arr.join(', ')}]))` };
  } },
  { id: 'funciones-44', difficulty: 'maestro', title: L('Función con clase y método combinados', 'Function with a class and method combined'), build: () => {
    const ancho = randInt(2, 10), alto = randInt(2, 10);
    return { prompt: L(`Crea una clase <code>Rectangulo</code> con ancho y alto (recibidos al crearla) y un método que devuelva su área. Crea una función que reciba un rectángulo y devuelva el texto <code>Área: </code> seguido del área. Crea un rectángulo de ${ancho} × ${alto} y muestra lo que devuelve esa función.`, `Create a class <code>Rectangulo</code> with width and height (received when created) and a method that returns its area. Create a function that takes a rectangle and returns the text <code>Área: </code> followed by the area. Create a ${ancho} × ${alto} rectangle and show what that function returns.`),
      code: `class Rectangulo:\n    var ancho\n    var alto\n    func _init(a, h):\n        self.ancho = a\n        self.alto = h\n    func area():\n        return self.ancho * self.alto\nfunc describir(r):\n    return "Área: " + str(r.area())\nvar rect = Rectangulo.new(${ancho}, ${alto})\nprint(describir(rect))` };
  } },
  { id: 'funciones-45', difficulty: 'maestro', title: L('Recursión con dos parámetros acumuladores', 'Recursion with two accumulator parameters'), build: () => {
    const n = randInt(3, 8);
    return { prompt: L(`Crea una función recursiva con acumulador que calcule la suma de 1 hasta n: el acumulador (por defecto 0) va sumando n en cada llamada; caso base: n es 0 devuelve el acumulador. Muestra el resultado para ${n}.`, `Create a recursive function with an accumulator that computes the sum from 1 to n: the accumulator (default 0) adds n on each call; base case: n is 0 returns the accumulator. Show the result for ${n}.`),
      code: `func suma_hasta(n, acumulado = 0):\n    if n == 0:\n        return acumulado\n    return suma_hasta(n - 1, acumulado + n)\nprint(suma_hasta(${n}))` };
  } },
  { id: 'funciones-46', difficulty: 'maestro', title: L('Pipeline de funciones con map y filter', 'Function pipeline with map and filter'), build: () => {
    const n = randInt(5, 7);
    const arr = Array.from({ length: n }, () => randInt(-10, 10));
    return { prompt: L(`Crea una función que diga si un número es positivo y otra que devuelva el cuadrado de un número. Guarda la lista <code>[${arr.join(', ')}]</code> y muestra los cuadrados de los valores positivos solamente (primero filtrando y luego transformando).`, `Create a function that tells whether a number is positive and another that returns the square of a number. Store the list <code>[${arr.join(', ')}]</code> and show the squares of the positive values only (first filtering and then transforming).`),
      code: `func es_positivo(n):\n    return n > 0\nfunc cuadrado(n):\n    return n * n\nvar numeros = [${arr.join(', ')}]\nprint(numeros.filter(es_positivo).map(cuadrado))` };
  } },
  { id: 'funciones-47', difficulty: 'maestro', title: L('Torres de Hanoi (contar movimientos)', 'Towers of Hanoi (counting moves)'), build: () => {
    const n = randInt(3, 6);
    return { prompt: L(`Crea una función recursiva que devuelva el número mínimo de movimientos para resolver la Torre de Hanoi con n discos (con 0 discos son 0 movimientos; si no, el doble de lo que cuestan n - 1 discos, más 1). Muestra el resultado para ${n} discos.`, `Create a recursive function that returns the minimum number of moves to solve the Tower of Hanoi with n disks (with 0 disks it is 0 moves; otherwise, double the cost of n - 1 disks, plus 1). Show the result for ${n} disks.`),
      code: `func hanoi(n):\n    if n == 0:\n        return 0\n    return 2 * hanoi(n - 1) + 1\nprint(hanoi(${n}))` };
  } },
  { id: 'funciones-48', difficulty: 'maestro', title: L('Validación en cadena con early return', 'Chained validation with early return'), build: () => {
    const nombre = pickRandom(['', 'Ana', 'Kai']); const edad = randInt(-5, 90);
    return { prompt: L(`Crea una función que valide un nombre y una edad y devuelva (con retornos tempranos): <code>"Nombre vacío"</code> si el nombre está vacío, <code>"Edad inválida"</code> si la edad es menor que 0 o mayor que 120, o <code>"Válido"</code> si ambos están bien. Muestra el resultado con <code>"${nombre}"</code> y ${edad}.`, `Create a function that validates a name and an age and returns (with early returns): <code>"Nombre vacío"</code> if the name is empty, <code>"Edad inválida"</code> if the age is below 0 or above 120, or <code>"Válido"</code> if both are fine. Show the result with <code>"${nombre}"</code> and ${edad}.`),
      code: `func validar(nombre, edad):\n    if not nombre:\n        return "Nombre vacío"\n    if edad < 0 or edad > 120:\n        return "Edad inválida"\n    return "Válido"\nprint(validar("${nombre}", ${edad}))` };
  } },
  { id: 'funciones-49', difficulty: 'maestro', title: L('Función que construye y usa una clase', 'Function that builds and uses a class'), build: () => {
    const n = randInt(3, 5);
    const nombres = ['Ana', 'Kai', 'Sol', 'Leo', 'Mia'].slice(0, n);
    return { prompt: L(`Crea una clase <code>Jugador</code> con un nombre que se recibe al crearla. Crea una función que reciba una lista de nombres y devuelva un array con un jugador por cada nombre (recorriendo la lista). Úsala con los nombres <code>${nombres.map(n => `"${n}"`).join(', ')}</code> y muestra cuántos jugadores tiene el equipo.`, `Create a class <code>Jugador</code> with a name received on creation. Create a function that takes a list of names and returns an array with one player per name (going through the list). Use it with the names <code>${nombres.map(n => `"${n}"`).join(', ')}</code> and show how many players the team has.`),
      code: `class Jugador:\n    var nombre = ""\n    func _init(n):\n        self.nombre = n\nfunc crear_equipo(nombres):\n    var equipo = []\n    for n in nombres:\n        equipo.append(Jugador.new(n))\n    return equipo\nvar equipo = crear_equipo([${nombres.map(n => `"${n}"`).join(', ')}])\nprint(equipo.size())` };
  } },
  { id: 'funciones-50', difficulty: 'maestro', title: L('Combinación de recursión, match y acumulador', 'Combining recursion, match and an accumulator'), build: () => {
    const n = randInt(4, 8);
    return { prompt: L(`Crea una función recursiva que construya un texto contando de n hasta 1: caso base n = 0 devuelve texto vacío; si n es múltiplo de 3 agrega <code>Fizz </code> en lugar del número, y si no agrega el número seguido de un espacio. Usa selección por casos con el resto de dividir entre 3. Muestra el resultado para ${n}.`, `Create a recursive function that builds a text counting from n down to 1: base case n = 0 returns an empty text; if n is a multiple of 3 add <code>Fizz </code> instead of the number, otherwise add the number followed by a space. Use case selection on the remainder of dividing by 3. Show the result for ${n}.`),
      code: `func clasificar_todos(n):\n    if n == 0:\n        return ""\n    match n % 3:\n        0:\n            return "Fizz " + clasificar_todos(n - 1)\n        _:\n            return str(n) + " " + clasificar_todos(n - 1)\nprint(clasificar_todos(${n}))` };
  } },
];

const arraysGenerators = [
  // ---- migrated originals ----
  { id: 'arrays-1', difficulty: 'facil', title: L('Crear e imprimir un array', 'Creating and printing an array'), build: () => ({
    prompt: L(`Crea una lista con los textos <code>"manzana"</code>, <code>"pera"</code> y <code>"uva"</code> y muéstrala completa.`, `Create a list with the texts <code>"manzana"</code>, <code>"pera"</code> and <code>"uva"</code> and show it whole.`),
    code: 'var frutas = ["manzana", "pera", "uva"]\nprint(frutas)' }) },
  { id: 'arrays-2', difficulty: 'facil', title: L('Acceder por índice', 'Accessing by index'), build: () => ({
    prompt: L(`Crea una lista con los números 10, 20, 30 y 40. Muestra el elemento que está en la posición 2 (las posiciones se cuentan desde 0).`, `Create a list with the numbers 10, 20, 30 and 40. Show the element at position 2 (positions are counted from 0).`),
    code: 'var numeros = [10, 20, 30, 40]\nprint(numeros[2])' }) },
  { id: 'arrays-3', difficulty: 'facil', title: L('Agregar un elemento', 'Adding an element'), build: () => ({
    prompt: L(`Crea una lista con 1, 2 y 3. Agrégale el número 4 al final y muéstrala.`, `Create a list with 1, 2 and 3. Add the number 4 at the end and show it.`),
    code: 'var lista = [1, 2, 3]\nlista.append(4)\nprint(lista)' }) },
  { id: 'arrays-5', difficulty: 'facil', title: L('Tamaño de un array', 'Size of an array'), build: () => ({
    prompt: L(`Crea una lista con cuatro colores: <code>"rojo"</code>, <code>"verde"</code>, <code>"azul"</code> y <code>"amarillo"</code>. Muestra cuántos elementos tiene.`, `Create a list with four colors: <code>"rojo"</code>, <code>"verde"</code>, <code>"azul"</code> and <code>"amarillo"</code>. Show how many elements it has.`),
    code: 'var colores = ["rojo", "verde", "azul", "amarillo"]\nprint(colores.size())' }) },
  { id: 'arrays-6', difficulty: 'facil', title: L('Verificar si contiene un valor', 'Checking whether it contains a value'), build: () => ({
    prompt: L(`Crea una lista con 5, 10 y 15. Muestra si contiene el valor 10 (<code>true</code> o <code>false</code>).`, `Create a list with 5, 10 and 15. Show whether it contains the value 10 (<code>true</code> or <code>false</code>).`),
    code: 'var numeros = [5, 10, 15]\nprint(numeros.has(10))' }) },
  { id: 'arrays-7', difficulty: 'facil', title: L('Eliminar un elemento', 'Removing an element'), build: () => ({
    prompt: L(`Crea una lista con 1, 2, 3 y 4. Elimina de ella el valor 3 (no la posición 3) y muéstrala.`, `Create a list with 1, 2, 3 and 4. Remove the value 3 from it (not position 3) and show it.`),
    code: 'var lista = [1, 2, 3, 4]\nlista.erase(3)\nprint(lista)' }) },
  { id: 'arrays-4', difficulty: 'medio', title: L('Sumar todos los elementos', 'Summing all the elements'), build: () => ({
    prompt: L(`Crea una lista con 4, 8, 15, 16 y 23, y una variable <code>suma</code> en 0. Recorre la lista sumando todos sus elementos y muestra la suma.`, `Create a list with 4, 8, 15, 16 and 23, and a variable <code>suma</code> set to 0. Go through the list adding all its elements and show the sum.`),
    code: 'var numeros = [4, 8, 15, 16, 23]\nvar suma = 0\nfor n in numeros:\n    suma += n\nprint(suma)' }) },
  { id: 'arrays-8', difficulty: 'medio', title: L('Invertir un array', 'Reversing an array'), build: () => ({
    prompt: L(`Crea una lista con 1, 2, 3, 4 y 5. Invierte su orden (modificando la misma lista) y muéstrala.`, `Create a list with 1, 2, 3, 4 and 5. Reverse its order (modifying the same list) and show it.`),
    code: 'var lista = [1, 2, 3, 4, 5]\nlista.reverse()\nprint(lista)' }) },
  { id: 'arrays-9', difficulty: 'medio', title: L('Ordenar un array', 'Sorting an array'), build: () => ({
    prompt: L(`Crea una lista con 5, 2, 8, 1 y 9. Ordénala de menor a mayor (modificando la misma lista) y muéstrala.`, `Create a list with 5, 2, 8, 1 and 9. Sort it from smallest to largest (modifying the same list) and show it.`),
    code: 'var numeros = [5, 2, 8, 1, 9]\nnumeros.sort()\nprint(numeros)' }) },
  { id: 'arrays-10', difficulty: 'dificil', title: L('Filtrar y transformar', 'Filter and transform'), build: () => ({
    prompt: L(`Crea una lista con los números del 1 al 6, una función que diga si un número es par y otra que devuelva el cuadrado de un número. Muestra los cuadrados de los números pares de la lista (primero filtrando y luego transformando).`, `Create a list with the numbers 1 to 6, a function that tells whether a number is even and another that returns the square of a number. Show the squares of the even numbers in the list (first filtering and then transforming).`),
    code: 'var numeros = [1, 2, 3, 4, 5, 6]\nfunc es_par(n):\n    return n % 2 == 0\nfunc cuadrado(n):\n    return n * n\nprint(numeros.filter(es_par).map(cuadrado))' }) },

  // ---- new facil (4) ----
  { id: 'arrays-11', difficulty: 'facil', title: L('Primer elemento', 'First element'), build: () => {
    const arr = [pickRandom(['rojo', 'sol', 'gato']), pickRandom(['verde', 'luna', 'perro']), pickRandom(['azul', 'mar', 'pez'])];
    return { prompt: L(`Crea una lista con los textos <code>"${arr[0]}"</code>, <code>"${arr[1]}"</code> y <code>"${arr[2]}"</code>. Muestra su primer elemento.`, `Create a list with the texts <code>"${arr[0]}"</code>, <code>"${arr[1]}"</code> and <code>"${arr[2]}"</code>. Show its first element.`),
      code: `var lista = ["${arr[0]}", "${arr[1]}", "${arr[2]}"]\nprint(lista[0])` };
  } },
  { id: 'arrays-12', difficulty: 'facil', title: L('Último elemento', 'Last element'), build: () => {
    const n = randInt(3, 6);
    const arr = Array.from({ length: n }, () => randInt(1, 50));
    return { prompt: L(`Crea una lista con <code>[${arr.join(', ')}]</code>. Muestra su último elemento, calculando la posición a partir del tamaño de la lista (sin escribirla a mano).`, `Create a list with <code>[${arr.join(', ')}]</code>. Show its last element, computing the position from the size of the list (without typing it by hand).`),
      code: `var numeros = [${arr.join(', ')}]\nprint(numeros[numeros.size() - 1])` };
  } },
  { id: 'arrays-13', difficulty: 'facil', title: L('Array vacío y luego con elementos', 'Empty array, then with elements'), build: () => {
    const a = randInt(1, 20), b = randInt(1, 20);
    return { prompt: L(`Crea una lista vacía. Agrégale ${a} y luego ${b}, uno por vez, y muéstrala.`, `Create an empty list. Add ${a} and then ${b} to it, one at a time, and show it.`),
      code: `var lista = []\nlista.append(${a})\nlista.append(${b})\nprint(lista)` };
  } },
  { id: 'arrays-14', difficulty: 'facil', title: L('Array vacío', 'Empty array'), build: () => {
    return { prompt: L(`Crea una lista vacía y muestra si está vacía (<code>true</code> o <code>false</code>), comparando su tamaño.`, `Create an empty list and show whether it is empty (<code>true</code> or <code>false</code>), by comparing its size.`),
      code: `var lista = []\nprint(lista.size() == 0)` };
  } },

  // ---- new medio (7) ----
  { id: 'arrays-15', difficulty: 'medio', title: L('Promedio de un array', 'Average of an array'), build: () => {
    const n = randInt(3, 5);
    const arr = Array.from({ length: n }, () => randInt(1, 20));
    return { prompt: L(`Crea una lista con <code>[${arr.join(', ')}]</code>. Calcula el promedio de sus valores: suma todo recorriendo la lista y divide entre la cantidad de elementos (división entera, como entre enteros). Muestra el resultado.`, `Create a list with <code>[${arr.join(', ')}]</code>. Compute the average of its values: add everything by going through the list and divide by the number of elements (integer division, as between integers). Show the result.`),
      code: `var numeros = [${arr.join(', ')}]\nvar suma = 0\nfor n in numeros:\n    suma += n\nprint(suma / numeros.size())` };
  } },
  { id: 'arrays-16', difficulty: 'medio', title: L('Concatenar dos arrays', 'Concatenating two arrays'), build: () => {
    const a = [randInt(1, 20), randInt(1, 20)];
    const b = [randInt(1, 20), randInt(1, 20)];
    return { prompt: L(`Crea dos listas: <code>[${a.join(', ')}]</code> y <code>[${b.join(', ')}]</code>. Muestra una lista nueva con los elementos de la primera seguidos de los de la segunda.`, `Create two lists: <code>[${a.join(', ')}]</code> and <code>[${b.join(', ')}]</code>. Show a new list with the elements of the first followed by those of the second.`),
      code: `var a = [${a.join(', ')}]\nvar b = [${b.join(', ')}]\nprint(a + b)` };
  } },
  { id: 'arrays-17', difficulty: 'medio', title: L('Insertar en una posición', 'Inserting at a position'), build: () => {
    const arr = [randInt(1, 20), randInt(1, 20), randInt(1, 20)];
    const valor = randInt(1, 20);
    return { prompt: L(`Crea una lista con <code>[${arr.join(', ')}]</code>. Inserta el valor ${valor} en la posición 1 (sin reemplazar ningún elemento) y muestra la lista.`, `Create a list with <code>[${arr.join(', ')}]</code>. Insert the value ${valor} at position 1 (without replacing any element) and show the list.`),
      code: `var lista = [${arr.join(', ')}]\nlista.insert(1, ${valor})\nprint(lista)` };
  } },
  { id: 'arrays-18', difficulty: 'medio', title: L('Duplicar un array', 'Duplicating an array'), build: () => {
    const arr = [randInt(1, 20), randInt(1, 20), randInt(1, 20)];
    return { prompt: L(`Crea una lista <code>original</code> con <code>[${arr.join(', ')}]</code>. Haz una copia independiente en <code>copia</code>, agrégale un 99 a la copia y muestra la original (debe quedar intacta).`, `Create a list <code>original</code> with <code>[${arr.join(', ')}]</code>. Make an independent copy in <code>copia</code>, add a 99 to the copy and show the original (it must remain untouched).`),
      code: `var original = [${arr.join(', ')}]\nvar copia = original.duplicate()\ncopia.append(99)\nprint(original)` };
  } },
  { id: 'arrays-19', difficulty: 'medio', title: L('Encontrar el índice de un valor', 'Finding the index of a value'), build: () => {
    const arr = [randInt(1, 20), randInt(1, 20), randInt(1, 20), randInt(1, 20)];
    const buscado = pickRandom(arr);
    return { prompt: L(`Crea una lista con <code>[${arr.join(', ')}]</code>. Muestra la posición (índice) en la que se encuentra el valor ${buscado}.`, `Create a list with <code>[${arr.join(', ')}]</code>. Show the position (index) where the value ${buscado} is found.`),
      code: `var lista = [${arr.join(', ')}]\nprint(lista.find(${buscado}))` };
  } },
  { id: 'arrays-20', difficulty: 'medio', title: L('Rebanar un array (slice)', 'Slicing an array'), build: () => {
    const arr = Array.from({ length: 6 }, () => randInt(1, 50));
    return { prompt: L(`Crea una lista con <code>[${arr.join(', ')}]</code>. Muestra un trozo de la lista: los elementos desde la posición 1 hasta la 3 (la posición 4 no se incluye).`, `Create a list with <code>[${arr.join(', ')}]</code>. Show a slice of the list: the elements from position 1 to position 3 (position 4 is not included).`),
      code: `var lista = [${arr.join(', ')}]\nprint(lista.slice(1, 4))` };
  } },
  { id: 'arrays-21', difficulty: 'medio', title: L('Contar apariciones simuladas', 'Simulated counting of occurrences'), build: () => {
    const objetivo = randInt(1, 5);
    const arr = Array.from({ length: 6 }, () => randInt(1, 5));
    return { prompt: L(`Crea una lista con <code>[${arr.join(', ')}]</code> y un contador en 0. Recorre la lista y súmale 1 al contador cada vez que aparezca el valor ${objetivo}. Muestra el contador.`, `Create a list with <code>[${arr.join(', ')}]</code> and a counter at 0. Go through the list and add 1 to the counter each time the value ${objetivo} appears. Show the counter.`),
      code: `var lista = [${arr.join(', ')}]\nvar contador = 0\nfor v in lista:\n    if v == ${objetivo}:\n        contador += 1\nprint(contador)` };
  } },

  // ---- new dificil (9) ----
  { id: 'arrays-22', difficulty: 'dificil', title: L('Array bidimensional', 'Two-dimensional array'), build: () => {
    const filas = randInt(2, 3), cols = randInt(2, 3);
    const matriz = Array.from({ length: filas }, () => Array.from({ length: cols }, () => randInt(1, 9)));
    const matrizStr = '[' + matriz.map(f => '[' + f.join(', ') + ']').join(', ') + ']';
    const fi = randInt(0, filas - 1), ci = randInt(0, cols - 1);
    return { prompt: L(`Crea la matriz <code>${matrizStr}</code> (lista de listas). Muestra el elemento de la fila ${fi}, columna ${ci} (empezando a contar desde 0).`, `Create the matrix <code>${matrizStr}</code> (a list of lists). Show the element at row ${fi}, column ${ci} (counting from 0).`),
      code: `var matriz = ${matrizStr}\nprint(matriz[${fi}][${ci}])` };
  } },
  { id: 'arrays-23', difficulty: 'dificil', title: L('Map con una función auxiliar', 'Map with a helper function'), build: () => {
    const arr = Array.from({ length: 4 }, () => randInt(1, 10));
    return { prompt: L(`Crea una función que devuelva el cubo de un número. Crea la lista <code>[${arr.join(', ')}]</code> y muestra un array nuevo con el cubo de cada elemento.`, `Create a function that returns the cube of a number. Create the list <code>[${arr.join(', ')}]</code> and show a new array with the cube of each element.`),
      code: `func al_cubo(n):\n    return n * n * n\nvar numeros = [${arr.join(', ')}]\nprint(numeros.map(al_cubo))` };
  } },
  { id: 'arrays-24', difficulty: 'dificil', title: L('Reduce para el máximo simulado', 'Reduce for a simulated maximum'), build: () => {
    const arr = Array.from({ length: 5 }, () => randInt(1, 50));
    return { prompt: L(`Crea una función que devuelva el mayor de dos números. Crea la lista <code>[${arr.join(', ')}]</code> y muestra su mayor valor, usando la función para reducir el array a un único valor.`, `Create a function that returns the larger of two numbers. Create the list <code>[${arr.join(', ')}]</code> and show its largest value, using the function to reduce the array to a single value.`),
      code: `func mayor(a, b):\n    if a > b:\n        return a\n    else:\n        return b\nvar numeros = [${arr.join(', ')}]\nprint(numeros.reduce(mayor))` };
  } },
  { id: 'arrays-25', difficulty: 'dificil', title: L('Quitar el primer elemento', 'Removing the first element'), build: () => {
    const arr = Array.from({ length: 5 }, () => randInt(1, 50));
    return { prompt: L(`Crea una lista con <code>[${arr.join(', ')}]</code>. Quita su primer elemento (obteniéndolo al mismo tiempo) y guárdalo en <code>eliminado</code>. Muestra primero ese valor y luego la lista que quedó, cada uno en su propia línea.`, `Create a list with <code>[${arr.join(', ')}]</code>. Remove its first element (getting it at the same time) and store it in <code>eliminado</code>. Show that value first and then the remaining list, each on its own line.`),
      code: `var lista = [${arr.join(', ')}]\nvar eliminado = lista.pop_front()\nprint(eliminado)\nprint(lista)` };
  } },
  { id: 'arrays-26', difficulty: 'dificil', title: L('Array de diccionarios', 'Array of dictionaries'), build: () => {
    const jugadores = [
      { nombre: pickRandom(['Ana', 'Kai']), vida: randInt(50, 100) },
      { nombre: pickRandom(['Sol', 'Leo']), vida: randInt(50, 100) },
    ];
    const arrStr = '[' + jugadores.map(j => `{"nombre": "${j.nombre}", "vida": ${j.vida}}`).join(', ') + ']';
    return { prompt: L(`Crea una lista de jugadores, donde cada jugador es un diccionario con su nombre: <code>${arrStr}</code>. Recórrela y muestra el nombre de cada jugador, uno por línea.`, `Create a list of players, where each player is a dictionary with its name: <code>${arrStr}</code>. Go through it and show each player's name, one per line.`),
      code: `var jugadores = ${arrStr}\nfor j in jugadores:\n    print(j["nombre"])` };
  } },
  { id: 'arrays-27', difficulty: 'dificil', title: L('Construir un array con bucle y condición', 'Building an array with a loop and a condition'), build: () => {
    const n = randInt(10, 20);
    return { prompt: L(`Crea una lista vacía <code>multiplos</code>. Recorre los números del 1 al ${n} y agrega a la lista solo los múltiplos de 3. Muestra la lista.`, `Create an empty list <code>multiplos</code>. Go through the numbers from 1 to ${n} and add only the multiples of 3 to the list. Show the list.`),
      code: `var multiplos = []\nfor i in range(1, ${n + 1}):\n    if i % 3 == 0:\n        multiplos.append(i)\nprint(multiplos)` };
  } },
  { id: 'arrays-28', difficulty: 'dificil', title: L('Comparar dos arrays elemento a elemento', 'Comparing two arrays element by element'), build: () => {
    const n = randInt(3, 4);
    const a = Array.from({ length: n }, () => randInt(1, 10));
    const b = a.map((v, i) => i === 0 ? v + 1 : v);
    return { prompt: L(`Crea dos listas, <code>a = [${a.join(', ')}]</code> y <code>b = [${b.join(', ')}]</code>. Cuenta en cuántas posiciones sus elementos son distintos, comparando posición por posición. Muestra el total.`, `Create two lists, <code>a = [${a.join(', ')}]</code> and <code>b = [${b.join(', ')}]</code>. Count in how many positions their elements differ, comparing position by position. Show the total.`),
      code: `var a = [${a.join(', ')}]\nvar b = [${b.join(', ')}]\nvar diferencias = 0\nfor i in range(a.size()):\n    if a[i] != b[i]:\n        diferencias += 1\nprint(diferencias)` };
  } },
  { id: 'arrays-29', difficulty: 'dificil', title: L('Unir un array de textos', 'Joining an array of strings'), build: () => {
    const palabras = ['sol', 'luna', 'mar', 'cielo', 'viento'].sort(() => Math.random() - 0.5).slice(0, 3);
    return { prompt: L(`Crea la lista de palabras <code>[${palabras.map(p => `"${p}"`).join(', ')}]</code>. Muestra todas las palabras unidas en un solo texto, separadas por una coma y un espacio.`, `Create the list of words <code>[${palabras.map(p => `"${p}"`).join(', ')}]</code>. Show all the words joined into a single text, separated by a comma and a space.`),
      code: `var palabras = [${palabras.map(p => `"${p}"`).join(', ')}]\nprint(palabras.join(", "))` };
  } },
  { id: 'arrays-30', difficulty: 'dificil', title: L('Verificar si todos cumplen una condición', 'Checking whether all meet a condition'), build: () => {
    const arr = Array.from({ length: 4 }, () => randInt(1, 20));
    return { prompt: L(`Crea una lista con <code>[${arr.join(', ')}]</code> y una variable <code>todos_positivos</code> en <code>true</code>. Recorre la lista y, si encuentras algún valor que sea 0 o negativo, cambia la variable a <code>false</code>. Muestra la variable.`, `Create a list with <code>[${arr.join(', ')}]</code> and a variable <code>todos_positivos</code> set to <code>true</code>. Go through the list and, if you find any value that is 0 or negative, change the variable to <code>false</code>. Show the variable.`),
      code: `var numeros = [${arr.join(', ')}]\nvar todos_positivos = true\nfor n in numeros:\n    if n <= 0:\n        todos_positivos = false\nprint(todos_positivos)` };
  } },

  // ---- new experto (10) ----
  { id: 'arrays-31', difficulty: 'experto', title: L('Pipeline filter + map + reduce', 'Filter + map + reduce pipeline'), build: () => {
    const arr = Array.from({ length: 6 }, () => randInt(-10, 10));
    arr[randInt(0, 5)] = randInt(1, 10);   // al menos un positivo: si el filter queda vacío, reduce() falla
    return { prompt: L(`Crea tres funciones: una que diga si un número es positivo, una que devuelva su cuadrado y una que sume dos números. Crea la lista <code>[${arr.join(', ')}]</code> y muestra la suma de los cuadrados de sus valores positivos (filtrando, transformando y reduciendo).`, `Create three functions: one that tells whether a number is positive, one that returns its square and one that adds two numbers. Create the list <code>[${arr.join(', ')}]</code> and show the sum of the squares of its positive values (filtering, transforming and reducing).`),
      code: `func es_positivo(n):\n    return n > 0\nfunc cuadrado(n):\n    return n * n\nfunc sumar(a, b):\n    return a + b\nvar numeros = [${arr.join(', ')}]\nprint(numeros.filter(es_positivo).map(cuadrado).reduce(sumar))` };
  } },
  { id: 'arrays-32', difficulty: 'experto', title: L('Array de arrays con acumulación', 'Array of arrays with accumulation'), build: () => {
    const grupos = [
      Array.from({ length: 2 }, () => randInt(1, 10)),
      Array.from({ length: 2 }, () => randInt(1, 10)),
      Array.from({ length: 2 }, () => randInt(1, 10)),
    ];
    const grupoStr = '[' + grupos.map(g => '[' + g.join(', ') + ']').join(', ') + ']';
    return { prompt: L(`Crea una lista de grupos (lista de listas): <code>${grupoStr}</code>, y una variable <code>total</code> en 0. Recorre cada grupo y cada uno de sus valores sumándolos a <code>total</code>. Muestra el total.`, `Create a list of groups (a list of lists): <code>${grupoStr}</code>, and a variable <code>total</code> set to 0. Go through each group and each of its values adding them to <code>total</code>. Show the total.`),
      code: `var grupos = ${grupoStr}\nvar total = 0\nfor grupo in grupos:\n    for valor in grupo:\n        total += valor\nprint(total)` };
  } },
  { id: 'arrays-33', difficulty: 'experto', title: L('Buscar el segundo mayor', 'Finding the second largest'), build: () => {
    const arr = Array.from({ length: 5 }, () => randInt(1, 99));
    return { prompt: L(`Crea una lista con <code>[${arr.join(', ')}]</code>. Ordénala de mayor a menor y muestra su segundo elemento (el segundo mayor).`, `Create a list with <code>[${arr.join(', ')}]</code>. Sort it from largest to smallest and show its second element (the second largest).`),
      code: `var numeros = [${arr.join(', ')}]\nnumeros.sort()\nnumeros.reverse()\nprint(numeros[1])` };
  } },
  { id: 'arrays-34', difficulty: 'experto', title: L('Construir diccionario de frecuencias', 'Building a frequency dictionary'), build: () => {
    const arr = Array.from({ length: 6 }, () => pickRandom(['a', 'b', 'c']));
    return { prompt: L(`Crea la lista de letras <code>[${arr.map(l => `"${l}"`).join(', ')}]</code>. Cuenta cuántas veces aparece cada letra usando un diccionario (letra → cantidad) y recorriendo la lista. Muestra el diccionario.`, `Create the list of letters <code>[${arr.map(l => `"${l}"`).join(', ')}]</code>. Count how many times each letter appears using a dictionary (letter → count) and going through the list. Show the dictionary.`),
      code: `var letras = [${arr.map(l => `"${l}"`).join(', ')}]\nvar frecuencia = {}\nfor letra in letras:\n    if frecuencia.has(letra):\n        frecuencia[letra] += 1\n    else:\n        frecuencia[letra] = 1\nprint(frecuencia)` };
  } },
  { id: 'arrays-35', difficulty: 'experto', title: L('Array con objetos y método de clase', 'Array with objects and a class method'), build: () => {
    const vidas = [randInt(1, 100), randInt(1, 100), randInt(1, 100)];
    return { prompt: L(`Crea una clase <code>Enemigo</code> con una vida (recibida al crearla) y un método que diga si está vivo (vida mayor que 0). Crea una lista de tres enemigos con vidas ${vidas[0]}, ${vidas[1]} y ${vidas[2]}, y cuenta cuántos están vivos recorriéndola. Muestra el total.`, `Create a class <code>Enemigo</code> with a health value (received on creation) and a method that tells whether it is alive (health greater than 0). Create a list of three enemies with health ${vidas[0]}, ${vidas[1]} and ${vidas[2]}, and count how many are alive by going through it. Show the total.`),
      code: `class Enemigo:\n    var vida\n    func _init(v):\n        self.vida = v\n    func esta_vivo():\n        return self.vida > 0\nvar enemigos = [Enemigo.new(${vidas[0]}), Enemigo.new(${vidas[1]}), Enemigo.new(${vidas[2]})]\nvar vivos = 0\nfor e in enemigos:\n    if e.esta_vivo():\n        vivos += 1\nprint(vivos)` };
  } },
  { id: 'arrays-36', difficulty: 'experto', title: L('Dividir un array en dos según condición', 'Splitting an array in two by a condition'), build: () => {
    const arr = Array.from({ length: 6 }, () => randInt(1, 30));
    return { prompt: L(`Crea una lista con <code>[${arr.join(', ')}]</code> y dos listas vacías, <code>menores</code> y <code>mayores</code>. Recorre la lista: si el valor es menor que 15 va a <code>menores</code>; si no, a <code>mayores</code>. Muestra primero <code>menores</code> y luego <code>mayores</code>.`, `Create a list with <code>[${arr.join(', ')}]</code> and two empty lists, <code>menores</code> and <code>mayores</code>. Go through the list: if the value is less than 15 it goes to <code>menores</code>; otherwise to <code>mayores</code>. Show <code>menores</code> first and then <code>mayores</code>.`),
      code: `var numeros = [${arr.join(', ')}]\nvar menores = []\nvar mayores = []\nfor n in numeros:\n    if n < 15:\n        menores.append(n)\n    else:\n        mayores.append(n)\nprint(menores)\nprint(mayores)` };
  } },
  { id: 'arrays-37', difficulty: 'experto', title: L('Aplanar un array de arrays', 'Flattening an array of arrays'), build: () => {
    const grupos = [Array.from({ length: 2 }, () => randInt(1, 9)), Array.from({ length: 2 }, () => randInt(1, 9))];
    const grupoStr = '[' + grupos.map(g => '[' + g.join(', ') + ']').join(', ') + ']';
    return { prompt: L(`Crea una lista de grupos <code>${grupoStr}</code> y una lista vacía <code>plano</code>. Recorre los grupos y sus valores, agregando cada valor individual a <code>plano</code>. Muestra <code>plano</code>.`, `Create a list of groups <code>${grupoStr}</code> and an empty list <code>plano</code>. Go through the groups and their values, adding each individual value to <code>plano</code>. Show <code>plano</code>.`),
      code: `var grupos = ${grupoStr}\nvar plano = []\nfor grupo in grupos:\n    for valor in grupo:\n        plano.append(valor)\nprint(plano)` };
  } },
  { id: 'arrays-38', difficulty: 'experto', title: L('Encontrar posiciones que cumplen condición', 'Finding positions that meet a condition'), build: () => {
    const arr = Array.from({ length: 6 }, () => randInt(1, 20));
    const umbral = randInt(5, 15);
    return { prompt: L(`Crea una lista con <code>[${arr.join(', ')}]</code> y una lista vacía <code>posiciones</code>. Recorre las posiciones de la lista y guarda en <code>posiciones</code> el índice de cada valor mayor que ${umbral}. Muestra <code>posiciones</code>.`, `Create a list with <code>[${arr.join(', ')}]</code> and an empty list <code>posiciones</code>. Go through the positions of the list and store in <code>posiciones</code> the index of each value greater than ${umbral}. Show <code>posiciones</code>.`),
      code: `var numeros = [${arr.join(', ')}]\nvar posiciones = []\nfor i in range(numeros.size()):\n    if numeros[i] > ${umbral}:\n        posiciones.append(i)\nprint(posiciones)` };
  } },
  { id: 'arrays-39', difficulty: 'experto', title: L('Array con señal al superar un límite', 'Array with a signal when a limit is exceeded'), build: () => {
    const arr = Array.from({ length: 5 }, () => randInt(1, 30));
    const limite = randInt(50, 90);
    return { prompt: L(`Crea una señal <code>limite_superado</code> conectada a una función que muestre <code>¡Alerta!</code>. Crea la lista <code>[${arr.join(', ')}]</code> y recórrela acumulando una suma; si en algún momento la suma supera ${limite}, emite la señal.`, `Create a signal <code>limite_superado</code> connected to a function that shows <code>¡Alerta!</code>. Create the list <code>[${arr.join(', ')}]</code> and go through it accumulating a sum; if at any point the sum exceeds ${limite}, emit the signal.`),
      code: `signal limite_superado\nfunc on_limite():\n    print("¡Alerta!")\nlimite_superado.connect(on_limite)\nvar numeros = [${arr.join(', ')}]\nvar suma = 0\nfor n in numeros:\n    suma += n\n    if suma > ${limite}:\n        limite_superado.emit()` };
  } },
  { id: 'arrays-40', difficulty: 'experto', title: L('Array tipado', 'Typed array'), build: () => {
    const arr = Array.from({ length: 4 }, () => randInt(1, 20));
    return { prompt: L(`Crea una lista tipada de enteros (<code>Array[int]</code>) con <code>[${arr.join(', ')}]</code>. Recórrela y muestra la suma de todos sus valores.`, `Create a typed list of integers (<code>Array[int]</code>) with <code>[${arr.join(', ')}]</code>. Go through it and show the sum of all its values.`),
      code: `var numeros: Array[int] = [${arr.join(', ')}]\nvar suma = 0\nfor n in numeros:\n    suma += n\nprint(suma)` };
  } },

  // ---- new maestro (10) ----
  { id: 'arrays-41', difficulty: 'maestro', title: L('Ordenamiento burbuja manual', 'Manual bubble sort'), build: () => {
    const arr = Array.from({ length: 5 }, () => randInt(1, 50));
    return { prompt: L(`Crea una lista con <code>[${arr.join(', ')}]</code> y ordénala con un ordenamiento burbuja hecho a mano: dos bucles anidados que comparan cada elemento con su vecino y los intercambian (con una variable temporal) cuando están en mal orden. Muestra la lista al final.`, `Create a list with <code>[${arr.join(', ')}]</code> and sort it with a hand-made bubble sort: two nested loops that compare each element with its neighbor and swap them (with a temporary variable) when they are out of order. Show the list at the end.`),
      code: `var numeros = [${arr.join(', ')}]\nfor i in range(numeros.size()):\n    for j in range(0, numeros.size() - 1):\n        if numeros[j] > numeros[j + 1]:\n            var temp = numeros[j]\n            numeros[j] = numeros[j + 1]\n            numeros[j + 1] = temp\nprint(numeros)` };
  } },
  { id: 'arrays-42', difficulty: 'maestro', title: L('Búsqueda binaria manual', 'Manual binary search'), build: () => {
    const size = 7;
    const arr = Array.from({ length: size }, (_, i) => i * 2 + randInt(0, 1)).sort((a, b) => a - b);
    const objetivo = pickRandom(arr);
    return { prompt: L(`Crea la lista ya ordenada <code>[${arr.join(', ')}]</code> y el objetivo ${objetivo}. Implementa una búsqueda binaria: mantén los límites izquierdo y derecho de la zona de búsqueda y mira el elemento del medio; si es el objetivo, guarda su posición y termina; si es menor que el objetivo, descarta la mitad izquierda; si no, descarta la derecha. Si no lo encuentras, el resultado es -1. Muestra la posición encontrada.`, `Create the already sorted list <code>[${arr.join(', ')}]</code> and the target ${objetivo}. Implement a binary search: keep the left and right bounds of the search zone and look at the middle element; if it is the target, store its position and stop; if it is less than the target, discard the left half; otherwise discard the right half. If you do not find it, the result is -1. Show the position found.`),
      code: `var numeros = [${arr.join(', ')}]\nvar objetivo = ${objetivo}\nvar izq = 0\nvar der = numeros.size() - 1\nvar encontrado = -1\nwhile izq <= der:\n    var medio = (izq + der) / 2\n    if numeros[medio] == objetivo:\n        encontrado = medio\n        break\n    elif numeros[medio] < objetivo:\n        izq = medio + 1\n    else:\n        der = medio - 1\nprint(encontrado)` };
  } },
  { id: 'arrays-43', difficulty: 'maestro', title: L('Agrupar objetos por categoría', 'Grouping objects by category'), build: () => {
    const items = [
      { nombre: pickRandom(['espada', 'arco']), tipo: 'arma' },
      { nombre: pickRandom(['poción', 'elixir']), tipo: 'consumible' },
      { nombre: pickRandom(['escudo', 'casco']), tipo: 'armadura' },
    ];
    const itemsStr = '[' + items.map(i => `{"nombre": "${i.nombre}", "tipo": "${i.tipo}"}`).join(', ') + ']';
    return { prompt: L(`Guarda la lista de diccionarios <code>${itemsStr}</code> (cada uno con un nombre y un tipo). Crea un diccionario que agrupe los nombres por tipo (tipo → lista de nombres): recorre los items y, si el tipo ya existe, agrega el nombre a su lista; si no, crea la lista con ese nombre. Muestra el diccionario.`, `Store the list of dictionaries <code>${itemsStr}</code> (each with a name and a type). Create a dictionary that groups the names by type (type → list of names): go through the items and, if the type already exists, add the name to its list; otherwise create the list with that name. Show the dictionary.`),
      code: `var items = ${itemsStr}\nvar grupos = {}\nfor item in items:\n    if grupos.has(item["tipo"]):\n        grupos[item["tipo"]].append(item["nombre"])\n    else:\n        grupos[item["tipo"]] = [item["nombre"]]\nprint(grupos)` };
  } },
  { id: 'arrays-44', difficulty: 'maestro', title: L('Eliminar duplicados manualmente', 'Removing duplicates manually'), build: () => {
    const base = Array.from({ length: 4 }, () => randInt(1, 5));
    const arr = [...base, ...base];
    return { prompt: L(`Crea una lista con <code>[${arr.join(', ')}]</code> y una lista vacía <code>unicos</code>. Recorre la lista y agrega cada valor a <code>unicos</code> solo si todavía no está allí. Muestra <code>unicos</code>.`, `Create a list with <code>[${arr.join(', ')}]</code> and an empty list <code>unicos</code>. Go through the list and add each value to <code>unicos</code> only if it is not already there. Show <code>unicos</code>.`),
      code: `var numeros = [${arr.join(', ')}]\nvar unicos = []\nfor valor in numeros:\n    if not unicos.has(valor):\n        unicos.append(valor)\nprint(unicos)` };
  } },
  { id: 'arrays-45', difficulty: 'maestro', title: L('Pipeline completo con clase, filter y reduce', 'Full pipeline with a class, filter and reduce'), build: () => {
    const vidas = [randInt(1, 100), randInt(1, 100), randInt(1, 100), randInt(1, 100)];
    return { prompt: L(`Crea una clase <code>Personaje</code> con una vida (recibida al crearla). Crea tres funciones: una que diga si un personaje está vivo, otra que devuelva su vida y otra que sume dos números. Crea una lista de cuatro personajes con vidas ${vidas[0]}, ${vidas[1]}, ${vidas[2]} y ${vidas[3]}. Muestra la suma de la vida de los personajes vivos (filtrando, transformando y reduciendo).`, `Create a class <code>Personaje</code> with a health value (received on creation). Create three functions: one that tells whether a character is alive, another that returns its health and another that adds two numbers. Create a list of four characters with health ${vidas[0]}, ${vidas[1]}, ${vidas[2]} and ${vidas[3]}. Show the sum of the health of the living characters (filtering, transforming and reducing).`),
      code: `class Personaje:\n    var vida\n    func _init(v):\n        self.vida = v\nfunc esta_vivo(p):\n    return p.vida > 0\nfunc obtener_vida(p):\n    return p.vida\nfunc sumar(a, b):\n    return a + b\nvar personajes = [Personaje.new(${vidas[0]}), Personaje.new(${vidas[1]}), Personaje.new(${vidas[2]}), Personaje.new(${vidas[3]})]\nprint(personajes.filter(esta_vivo).map(obtener_vida).reduce(sumar))` };
  } },
  { id: 'arrays-46', difficulty: 'maestro', title: L('Matriz transpuesta manual', 'Manual transposed matrix'), build: () => {
    const matriz = [[randInt(1, 9), randInt(1, 9)], [randInt(1, 9), randInt(1, 9)]];
    const matrizStr = '[' + matriz.map(f => '[' + f.join(', ') + ']').join(', ') + ']';
    return { prompt: L(`Crea la matriz <code>${matrizStr}</code> (2×2) y calcula su transpuesta (las filas pasan a ser columnas), partiendo de otra matriz 2×2 llena de ceros y recorriendo ambas posiciones con dos bucles anidados. Muestra la transpuesta.`, `Create the matrix <code>${matrizStr}</code> (2×2) and compute its transpose (rows become columns), starting from another 2×2 matrix filled with zeros and going through both positions with two nested loops. Show the transpose.`),
      code: `var matriz = ${matrizStr}\nvar transpuesta = [[0, 0], [0, 0]]\nfor i in range(2):\n    for j in range(2):\n        transpuesta[j][i] = matriz[i][j]\nprint(transpuesta)` };
  } },
  { id: 'arrays-47', difficulty: 'maestro', title: L('Simulación de cola con arrays', 'Queue simulation with arrays'), build: () => {
    const arr = Array.from({ length: 4 }, () => randInt(1, 20));
    return { prompt: L(`Crea la cola <code>[${arr.join(', ')}]</code>. Simula atenderla: mientras queden elementos, muestra <code>Atendiendo: </code> seguido del primero de la cola y quítalo de ella.`, `Create the queue <code>[${arr.join(', ')}]</code>. Simulate serving it: while elements remain, show <code>Atendiendo: </code> followed by the first one in the queue and remove it from it.`),
      code: `var cola = [${arr.join(', ')}]\nwhile cola.size() > 0:\n    print("Atendiendo: " + str(cola[0]))\n    cola.pop_front()` };
  } },
  { id: 'arrays-48', difficulty: 'maestro', title: L('Contar frecuencia y encontrar el más repetido', 'Counting frequency and finding the most repeated'), build: () => {
    const opciones = ['espada', 'escudo', 'poción'];
    const arr = Array.from({ length: 6 }, () => pickRandom(opciones));
    return { prompt: L(`Crea la lista de objetos <code>[${arr.map(o => `"${o}"`).join(', ')}]</code>. Cuenta cuántas veces aparece cada objeto usando un diccionario y luego recorre sus claves para encontrar el objeto más repetido (si hay empate, gana el que apareció primero). Muestra ese objeto.`, `Create the list of objects <code>[${arr.map(o => `"${o}"`).join(', ')}]</code>. Count how many times each object appears using a dictionary and then go through its keys to find the most repeated object (in case of a tie, the one that appeared first wins). Show that object.`),
      code: `var objetos = [${arr.map(o => `"${o}"`).join(', ')}]\nvar frecuencia = {}\nfor o in objetos:\n    if frecuencia.has(o):\n        frecuencia[o] += 1\n    else:\n        frecuencia[o] = 1\nvar mas_comun = ""\nvar maximo = 0\nfor clave in frecuencia.keys():\n    if frecuencia[clave] > maximo:\n        maximo = frecuencia[clave]\n        mas_comun = clave\nprint(mas_comun)` };
  } },
  { id: 'arrays-49', difficulty: 'maestro', title: L('Sistema de inventario con clases y arrays', 'Inventory system with classes and arrays'), build: () => {
    const items = [
      { nombre: pickRandom(['espada', 'poción']), peso: randInt(1, 10) },
      { nombre: pickRandom(['escudo', 'mapa']), peso: randInt(1, 10) },
    ];
    return { prompt: L(`Crea una clase <code>Item</code> con un nombre y un peso (recibidos al crearla). Crea un inventario con dos items: <code>"${items[0].nombre}"</code> (peso ${items[0].peso}) y <code>"${items[1].nombre}"</code> (peso ${items[1].peso}). Crea una función que reciba un inventario y devuelva su peso total, recorriéndolo. Muestra el peso total.`, `Create a class <code>Item</code> with a name and a weight (received on creation). Create an inventory with two items: <code>"${items[0].nombre}"</code> (weight ${items[0].peso}) and <code>"${items[1].nombre}"</code> (weight ${items[1].peso}). Create a function that takes an inventory and returns its total weight, going through it. Show the total weight.`),
      code: `class Item:\n    var nombre\n    var peso\n    func _init(n, p):\n        self.nombre = n\n        self.peso = p\nvar inventario = [Item.new("${items[0].nombre}", ${items[0].peso}), Item.new("${items[1].nombre}", ${items[1].peso})]\nfunc peso_total(inv):\n    var total = 0\n    for item in inv:\n        total += item.peso\n    return total\nprint(peso_total(inventario))` };
  } },
  { id: 'arrays-50', difficulty: 'maestro', title: L('Generar y filtrar una tabla de multiplicar', 'Generating and filtering a multiplication table'), build: () => {
    const tabla = randInt(2, 9);
    const umbral = randInt(20, 60);
    return { prompt: L(`Crea una lista vacía <code>resultados</code>. Recorre los números del 1 al 10 calculando ${tabla} × i y agrega a la lista solo los resultados mayores que ${umbral}. Muestra la lista.`, `Create an empty list <code>resultados</code>. Go through the numbers from 1 to 10 computing ${tabla} × i and add to the list only the results greater than ${umbral}. Show the list.`),
      code: `var resultados = []\nfor i in range(1, 11):\n    var v = ${tabla} * i\n    if v > ${umbral}:\n        resultados.append(v)\nprint(resultados)` };
  } },
];

const diccionariosGenerators = [
  // ---- migrated originals ----
  { id: 'diccionarios-1', difficulty: 'facil', title: L('Crear e imprimir un diccionario', 'Creating and printing a dictionary'), build: () => ({
    prompt: L(`Crea un diccionario <code>persona</code> con el nombre <code>"Ana"</code> y la edad 25, y muéstralo completo.`, `Create a dictionary <code>persona</code> with the name <code>"Ana"</code> and the age 25, and show it whole.`),
    code: 'var persona = {"nombre": "Ana", "edad": 25}\nprint(persona)' }) },
  { id: 'diccionarios-3', difficulty: 'facil', title: L('Acceder a una clave', 'Accessing a key'), build: () => ({
    prompt: L(`Crea un diccionario <code>persona</code> con el nombre <code>"Leo"</code> y la edad 30. Muestra el valor guardado bajo la clave del nombre.`, `Create a dictionary <code>persona</code> with the name <code>"Leo"</code> and the age 30. Show the value stored under the name key.`),
    code: 'var persona = {"nombre": "Leo", "edad": 30}\nprint(persona["nombre"])' }) },
  { id: 'diccionarios-5', difficulty: 'facil', title: L('Verificar si existe una clave', 'Checking whether a key exists'), build: () => ({
    prompt: L(`Crea un diccionario de stock con <code>"manzana"</code>: 5 y <code>"pera"</code>: 3. Muestra si existe la clave <code>"manzana"</code> (<code>true</code> o <code>false</code>).`, `Create a stock dictionary with <code>"manzana"</code>: 5 and <code>"pera"</code>: 3. Show whether the key <code>"manzana"</code> exists (<code>true</code> or <code>false</code>).`),
    code: 'var stock = {"manzana": 5, "pera": 3}\nprint(stock.has("manzana"))' }) },
  { id: 'diccionarios-6', difficulty: 'facil', title: L('Tamaño de un diccionario', 'Size of a dictionary'), build: () => ({
    prompt: L(`Crea un diccionario de colores con <code>"rojo"</code>: 1, <code>"verde"</code>: 2 y <code>"azul"</code>: 3. Muestra cuántas claves tiene.`, `Create a colors dictionary with <code>"rojo"</code>: 1, <code>"verde"</code>: 2 and <code>"azul"</code>: 3. Show how many keys it has.`),
    code: 'var colores = {"rojo": 1, "verde": 2, "azul": 3}\nprint(colores.size())' }) },
  { id: 'diccionarios-2', difficulty: 'medio', title: L('Modificar un valor', 'Changing a value'), build: () => ({
    prompt: L(`Crea un diccionario de puntajes con <code>"jugador1"</code>: 100 y <code>"jugador2"</code>: 80. Cambia el valor de <code>"jugador1"</code> a 150 y muestra el diccionario.`, `Create a scores dictionary with <code>"jugador1"</code>: 100 and <code>"jugador2"</code>: 80. Change the value of <code>"jugador1"</code> to 150 and show the dictionary.`),
    code: 'var puntajes = {"jugador1": 100, "jugador2": 80}\npuntajes["jugador1"] = 150\nprint(puntajes)' }) },
  { id: 'diccionarios-4', difficulty: 'medio', title: L('Agregar una nueva clave', 'Adding a new key'), build: () => ({
    prompt: L(`Crea un diccionario <code>persona</code> que solo tenga el nombre <code>"Sol"</code>. Agrégale la clave <code>"edad"</code> con valor 22 y muestra el diccionario.`, `Create a dictionary <code>persona</code> that only has the name <code>"Sol"</code>. Add the key <code>"edad"</code> with value 22 and show the dictionary.`),
    code: 'var persona = {"nombre": "Sol"}\npersona["edad"] = 22\nprint(persona)' }) },
  { id: 'diccionarios-7', difficulty: 'medio', title: L('Recorrer claves', 'Looping over keys'), build: () => ({
    prompt: L(`Crea un diccionario de precios con <code>"pan"</code>: 2, <code>"leche"</code>: 3 y <code>"huevo"</code>: 4. Recorre sus claves y muestra cada una, una por línea.`, `Create a price dictionary with <code>"pan"</code>: 2, <code>"leche"</code>: 3 and <code>"huevo"</code>: 4. Go through its keys and show each one, one per line.`),
    code: 'var precios = {"pan": 2, "leche": 3, "huevo": 4}\nfor clave in precios.keys():\n    print(clave)' }) },
  { id: 'diccionarios-8', difficulty: 'medio', title: L('Recorrer valores', 'Looping over values'), build: () => ({
    prompt: L(`Crea un diccionario de notas con <code>"mate"</code>: 8, <code>"lengua"</code>: 9 y <code>"arte"</code>: 7, y una variable <code>suma</code> en 0. Recorre solo los valores del diccionario sumándolos y muestra la suma.`, `Create a grades dictionary with <code>"mate"</code>: 8, <code>"lengua"</code>: 9 and <code>"arte"</code>: 7, and a variable <code>suma</code> set to 0. Go through only the dictionary values adding them up and show the sum.`),
    code: 'var notas = {"mate": 8, "lengua": 9, "arte": 7}\nvar suma = 0\nfor v in notas.values():\n    suma += v\nprint(suma)' }) },
  { id: 'diccionarios-10', difficulty: 'medio', title: L('Diccionario anidado', 'Nested dictionary'), build: () => ({
    prompt: L(`Crea un diccionario <code>jugador</code> con el nombre <code>"Kai"</code> y, dentro de él, un diccionario <code>"stats"</code> con vida 100 y nivel 5. Muestra el nivel accediendo desde <code>jugador</code>.`, `Create a dictionary <code>jugador</code> with the name <code>"Kai"</code> and, inside it, a <code>"stats"</code> dictionary with health 100 and level 5. Show the level by accessing it from <code>jugador</code>.`),
    code: 'var jugador = {"nombre": "Kai", "stats": {"vida": 100, "nivel": 5}}\nprint(jugador["stats"]["nivel"])' }) },
  { id: 'diccionarios-9', difficulty: 'dificil', title: L('Eliminar una clave', 'Removing a key'), build: () => ({
    prompt: L(`Crea un diccionario de inventario con <code>"espada"</code>: 1, <code>"poción"</code>: 3 y <code>"mapa"</code>: 1. Elimina la clave <code>"mapa"</code> y muestra el diccionario.`, `Create an inventory dictionary with <code>"espada"</code>: 1, <code>"poción"</code>: 3 and <code>"mapa"</code>: 1. Remove the key <code>"mapa"</code> and show the dictionary.`),
    code: 'var inventario = {"espada": 1, "poción": 3, "mapa": 1}\ninventario.erase("mapa")\nprint(inventario)' }) },

  // ---- new facil (6) ----
  { id: 'diccionarios-11', difficulty: 'facil', title: L('Diccionario numérico', 'Numeric dictionary'), build: () => {
    const a = randInt(1, 100), b = randInt(1, 100);
    return { prompt: L(`Crea un diccionario de puntos con <code>"jugador1"</code>: ${a} y <code>"jugador2"</code>: ${b}. Muestra el puntaje de <code>"jugador2"</code>.`, `Create a points dictionary with <code>"jugador1"</code>: ${a} and <code>"jugador2"</code>: ${b}. Show the score of <code>"jugador2"</code>.`),
      code: `var puntos = {"jugador1": ${a}, "jugador2": ${b}}\nprint(puntos["jugador2"])` };
  } },
  { id: 'diccionarios-12', difficulty: 'facil', title: L('Diccionario con clave numérica', 'Dictionary with a numeric key'), build: () => {
    const nombre = pickRandom(['Espada', 'Escudo', 'Poción']);
    return { prompt: L(`Crea un diccionario de objetos cuyas claves son números: <code>1</code> → <code>"${nombre}"</code> y <code>2</code> → <code>"Mapa"</code>. Muestra el objeto de la clave 1.`, `Create an objects dictionary whose keys are numbers: <code>1</code> → <code>"${nombre}"</code> and <code>2</code> → <code>"Mapa"</code>. Show the object under key 1.`),
      code: `var objetos = {1: "${nombre}", 2: "Mapa"}\nprint(objetos[1])` };
  } },
  { id: 'diccionarios-13', difficulty: 'facil', title: L('Diccionario vacío', 'Empty dictionary'), build: () => {
    const clave = pickRandom(['nombre', 'vida', 'nivel']);
    const valor = randInt(1, 20);
    return { prompt: L(`Crea un diccionario vacío <code>datos</code>. Agrégale la clave <code>"${clave}"</code> con el valor <code>${valor}</code> y muestra el diccionario.`, `Create an empty dictionary <code>datos</code>. Add the key <code>"${clave}"</code> with the value <code>${valor}</code> and show the dictionary.`),
      code: `var datos = {}\ndatos["${clave}"] = ${valor}\nprint(datos)` };
  } },
  { id: 'diccionarios-14', difficulty: 'facil', title: L('Verificar clave inexistente', 'Checking a nonexistent key'), build: () => {
    return { prompt: L(`Crea un diccionario de stock con <code>"pan"</code>: 2 y <code>"leche"</code>: 5. Muestra si existe la clave <code>"huevo"</code> (<code>true</code> o <code>false</code>).`, `Create a stock dictionary with <code>"pan"</code>: 2 and <code>"leche"</code>: 5. Show whether the key <code>"huevo"</code> exists (<code>true</code> or <code>false</code>).`),
      code: `var stock = {"pan": 2, "leche": 5}\nprint(stock.has("huevo"))` };
  } },
  { id: 'diccionarios-15', difficulty: 'facil', title: L('Diccionario con booleanos', 'Dictionary with booleans'), build: () => {
    const activo = pickRandom([true, false]);
    return { prompt: L(`Crea un diccionario de configuración con <code>"sonido"</code>: <code>true</code> y <code>"musica"</code>: <code>${activo}</code>. Muestra el valor de <code>"musica"</code>.`, `Create a settings dictionary with <code>"sonido"</code>: <code>true</code> and <code>"musica"</code>: <code>${activo}</code>. Show the value of <code>"musica"</code>.`),
      code: `var config = {"sonido": true, "musica": ${activo}}\nprint(config["musica"])` };
  } },
  { id: 'diccionarios-16', difficulty: 'facil', title: L('Tamaño de un diccionario pequeño', 'Size of a small dictionary'), build: () => {
    const n = randInt(1, 4);
    const claves = ['a', 'b', 'c', 'd'].slice(0, n);
    const dictStr = '{' + claves.map(c => `"${c}": ${randInt(1, 20)}`).join(', ') + '}';
    return { prompt: L(`Crea el diccionario <code>datos = ${dictStr}</code>. Muestra cuántas claves tiene.`, `Create the dictionary <code>datos = ${dictStr}</code>. Show how many keys it has.`),
      code: `var datos = ${dictStr}\nprint(datos.size())` };
  } },

  // ---- new medio (5) ----
  { id: 'diccionarios-17', difficulty: 'medio', title: L('Sumar valores de un diccionario', 'Summing dictionary values'), build: () => {
    const precios = { manzana: randInt(1, 10), pera: randInt(1, 10), uva: randInt(1, 10) };
    return { prompt: L(`Crea un diccionario de precios con <code>"manzana"</code>: ${precios.manzana}, <code>"pera"</code>: ${precios.pera} y <code>"uva"</code>: ${precios.uva}, y una variable <code>total</code> en 0. Recorre solo los valores sumándolos y muestra el total.`, `Create a price dictionary with <code>"manzana"</code>: ${precios.manzana}, <code>"pera"</code>: ${precios.pera} and <code>"uva"</code>: ${precios.uva}, and a variable <code>total</code> set to 0. Go through only the values adding them up and show the total.`),
      code: `var precios = {"manzana": ${precios.manzana}, "pera": ${precios.pera}, "uva": ${precios.uva}}\nvar total = 0\nfor v in precios.values():\n    total += v\nprint(total)` };
  } },
  { id: 'diccionarios-18', difficulty: 'medio', title: L('Incrementar un valor existente', 'Incrementing an existing value'), build: () => {
    const inicio = randInt(1, 20); const suma = randInt(1, 10);
    return { prompt: L(`Crea un diccionario de inventario con <code>"oro"</code>: ${inicio}. Aumenta ese valor en ${suma} y muestra el diccionario.`, `Create an inventory dictionary with <code>"oro"</code>: ${inicio}. Increase that value by ${suma} and show the dictionary.`),
      code: `var inventario = {"oro": ${inicio}}\ninventario["oro"] += ${suma}\nprint(inventario)` };
  } },
  { id: 'diccionarios-19', difficulty: 'medio', title: L('Duplicar un diccionario', 'Duplicating a dictionary'), build: () => {
    const a = randInt(1, 20);
    return { prompt: L(`Crea un diccionario <code>original</code> con <code>"vida"</code>: ${a}. Haz una copia independiente en <code>copia</code>, cambia la vida de la copia a 0 y muestra <code>original</code> (debe quedar intacto).`, `Create a dictionary <code>original</code> with <code>"vida"</code>: ${a}. Make an independent copy in <code>copia</code>, change the copy's health to 0 and show <code>original</code> (it must remain untouched).`),
      code: `var original = {"vida": ${a}}\nvar copia = original.duplicate()\ncopia["vida"] = 0\nprint(original)` };
  } },
  { id: 'diccionarios-20', difficulty: 'medio', title: L('Recorrer clave y valor juntos', 'Looping over keys and values together'), build: () => {
    const precios = { pan: randInt(1, 5), leche: randInt(1, 5) };
    return { prompt: L(`Crea un diccionario de precios con <code>"pan"</code>: ${precios.pan} y <code>"leche"</code>: ${precios.leche}. Recorre sus claves y muestra cada producto con su precio, con el formato <code>pan: $${precios.pan}</code>.`, `Create a price dictionary with <code>"pan"</code>: ${precios.pan} and <code>"leche"</code>: ${precios.leche}. Go through its keys and show each product with its price, in the format <code>pan: $${precios.pan}</code>.`),
      code: `var precios = {"pan": ${precios.pan}, "leche": ${precios.leche}}\nfor clave in precios.keys():\n    print(clave, ": $", precios[clave])` };
  } },
  { id: 'diccionarios-21', difficulty: 'medio', title: L('Diccionario con arrays como valores', 'Dictionary with arrays as values'), build: () => {
    const a = randInt(1, 20), b = randInt(1, 20);
    return { prompt: L(`Crea un diccionario <code>equipo</code> con la lista <code>"jugadores"</code> (<code>"Ana"</code>, <code>"Kai"</code>) y la lista <code>"puntos"</code> (${a} y ${b}). Muestra el segundo puntaje (el de la posición 1 de la lista de puntos).`, `Create a dictionary <code>equipo</code> with the list <code>"jugadores"</code> (<code>"Ana"</code>, <code>"Kai"</code>) and the list <code>"puntos"</code> (${a} and ${b}). Show the second score (the one at position 1 of the points list).`),
      code: `var equipo = {"jugadores": ["Ana", "Kai"], "puntos": [${a}, ${b}]}\nprint(equipo["puntos"][1])` };
  } },

  // ---- new dificil (9) ----
  { id: 'diccionarios-22', difficulty: 'dificil', title: L('Contador de frecuencia con diccionario', 'Frequency counter with a dictionary'), build: () => {
    const arr = Array.from({ length: 6 }, () => pickRandom(['rojo', 'azul', 'verde']));
    return { prompt: L(`Crea la lista de colores <code>[${arr.map(c => `"${c}"`).join(', ')}]</code>. Cuenta cuántas veces aparece cada color usando un diccionario (color → cantidad) y recorriendo la lista. Muestra el diccionario.`, `Create the list of colors <code>[${arr.map(c => `"${c}"`).join(', ')}]</code>. Count how many times each color appears using a dictionary (color → count) and going through the list. Show the dictionary.`),
      code: `var colores = [${arr.map(c => `"${c}"`).join(', ')}]\nvar frecuencia = {}\nfor color in colores:\n    if frecuencia.has(color):\n        frecuencia[color] += 1\n    else:\n        frecuencia[color] = 1\nprint(frecuencia)` };
  } },
  { id: 'diccionarios-23', difficulty: 'dificil', title: L('Buscar la clave de un valor máximo', 'Finding the key of the maximum value'), build: () => {
    const notas = { Ana: randInt(1, 10), Kai: randInt(1, 10), Sol: randInt(1, 10) };
    return { prompt: L(`Crea un diccionario de notas con <code>"Ana"</code>: ${notas.Ana}, <code>"Kai"</code>: ${notas.Kai} y <code>"Sol"</code>: ${notas.Sol}. Encuentra el nombre con la nota más alta recorriendo las claves (guardando el mejor nombre y su nota). Muestra ese nombre.`, `Create a grades dictionary with <code>"Ana"</code>: ${notas.Ana}, <code>"Kai"</code>: ${notas.Kai} and <code>"Sol"</code>: ${notas.Sol}. Find the name with the highest grade by going through the keys (keeping the best name and its grade). Show that name.`),
      code: `var notas = {"Ana": ${notas.Ana}, "Kai": ${notas.Kai}, "Sol": ${notas.Sol}}\nvar mejor = ""\nvar maximo = -1\nfor clave in notas.keys():\n    if notas[clave] > maximo:\n        maximo = notas[clave]\n        mejor = clave\nprint(mejor)` };
  } },
  { id: 'diccionarios-24', difficulty: 'dificil', title: L('Diccionario con función de acceso seguro', 'Dictionary with a safe access function'), build: () => {
    const stock = { manzana: randInt(1, 10) };
    const buscado = pickRandom(['manzana', 'pera']);
    return { prompt: L(`Crea una función que reciba un diccionario y una clave, y devuelva el valor de esa clave, o 0 si la clave no existe. Crea un diccionario de stock con <code>"manzana"</code>: ${stock.manzana} y muestra lo que devuelve la función para la clave <code>"${buscado}"</code>.`, `Create a function that takes a dictionary and a key, and returns the value of that key, or 0 if the key does not exist. Create a stock dictionary with <code>"manzana"</code>: ${stock.manzana} and show what the function returns for the key <code>"${buscado}"</code>.`),
      code: `func obtener(dic, clave):\n    if dic.has(clave):\n        return dic[clave]\n    return 0\nvar stock = {"manzana": ${stock.manzana}}\nprint(obtener(stock, "${buscado}"))` };
  } },
  { id: 'diccionarios-25', difficulty: 'dificil', title: L('Fusionar dos diccionarios', 'Merging two dictionaries'), build: () => {
    const a = randInt(1, 20), b = randInt(1, 20);
    return { prompt: L(`Crea un diccionario <code>base</code> con <code>"vida"</code>: ${a} y otro <code>extra</code> con <code>"mana"</code>: ${b}. Recorriendo las claves de <code>extra</code>, copia cada una (con su valor) dentro de <code>base</code>. Muestra <code>base</code>.`, `Create a dictionary <code>base</code> with <code>"vida"</code>: ${a} and another one <code>extra</code> with <code>"mana"</code>: ${b}. Going through the keys of <code>extra</code>, copy each one (with its value) into <code>base</code>. Show <code>base</code>.`),
      code: `var base = {"vida": ${a}}\nvar extra = {"mana": ${b}}\nfor clave in extra.keys():\n    base[clave] = extra[clave]\nprint(base)` };
  } },
  { id: 'diccionarios-26', difficulty: 'dificil', title: L('Diccionario de listas acumuladas', 'Dictionary of accumulated lists'), build: () => {
    const alumnos = [
      { nombre: pickRandom(['Ana', 'Kai']), curso: 'A' },
      { nombre: pickRandom(['Sol', 'Leo']), curso: 'B' },
      { nombre: pickRandom(['Mia', 'Tom']), curso: 'A' },
    ];
    const arrStr = '[' + alumnos.map(a => `{"nombre": "${a.nombre}", "curso": "${a.curso}"}`).join(', ') + ']';
    return { prompt: L(`Crea la lista de alumnos <code>${arrStr}</code> (cada alumno es un diccionario con su nombre y su curso). Crea un diccionario que agrupe los nombres por curso (curso → lista de nombres): si el curso ya existe, agrega el nombre a su lista; si no, crea la lista con ese nombre. Muestra el diccionario.`, `Create the list of students <code>${arrStr}</code> (each student is a dictionary with a name and a course). Create a dictionary that groups the names by course (course → list of names): if the course already exists, add the name to its list; otherwise create the list with that name. Show the dictionary.`),
      code: `var alumnos = ${arrStr}\nvar por_curso = {}\nfor a in alumnos:\n    if por_curso.has(a["curso"]):\n        por_curso[a["curso"]].append(a["nombre"])\n    else:\n        por_curso[a["curso"]] = [a["nombre"]]\nprint(por_curso)` };
  } },
  { id: 'diccionarios-27', difficulty: 'dificil', title: L('Diccionario con valores calculados', 'Dictionary with computed values'), build: () => {
    const n = randInt(3, 5);
    return { prompt: L(`Crea un diccionario que asocie cada número del 1 al ${n} con su cuadrado (la clave es el número y el valor es su cuadrado). Muéstralo.`, `Create a dictionary that associates each number from 1 to ${n} with its square (the key is the number and the value is its square). Show it.`),
      code: `var cuadrados = {}\nfor i in range(1, ${n + 1}):\n    cuadrados[i] = i * i\nprint(cuadrados)` };
  } },
  { id: 'diccionarios-28', difficulty: 'dificil', title: L('Verificar todas las claves requeridas', 'Checking all required keys'), build: () => {
    const config = { volumen: randInt(0, 100), dificultad: pickRandom(['facil', 'dificil']) };
    return { prompt: L(`Crea un diccionario de configuración con <code>"volumen"</code>: ${config.volumen} y <code>"dificultad"</code>: <code>"${config.dificultad}"</code>, y la lista de claves requeridas <code>"volumen"</code>, <code>"dificultad"</code> e <code>"idioma"</code>. Recorre las requeridas y, por cada una que falte en la configuración, muestra <code>Falta: </code> seguido de la clave.`, `Create a settings dictionary with <code>"volumen"</code>: ${config.volumen} and <code>"dificultad"</code>: <code>"${config.dificultad}"</code>, and the list of required keys <code>"volumen"</code>, <code>"dificultad"</code> and <code>"idioma"</code>. Go through the required ones and, for each one missing from the settings, show <code>Falta: </code> followed by the key.`),
      code: `var config = {"volumen": ${config.volumen}, "dificultad": "${config.dificultad}"}\nvar requeridas = ["volumen", "dificultad", "idioma"]\nfor clave in requeridas:\n    if not config.has(clave):\n        print("Falta: " + clave)` };
  } },
  { id: 'diccionarios-29', difficulty: 'dificil', title: L('Diccionario dentro de un array, buscando por clave', 'Dictionary inside an array, searching by key'), build: () => {
    const items = [
      { nombre: pickRandom(['espada', 'arco']), precio: randInt(10, 100) },
      { nombre: pickRandom(['escudo', 'poción']), precio: randInt(10, 100) },
    ];
    const buscado = items[0].nombre;
    return { prompt: L(`Crea una lista de ítems, donde cada ítem es un diccionario con nombre y precio: <code>"${items[0].nombre}"</code> (${items[0].precio}) y <code>"${items[1].nombre}"</code> (${items[1].precio}). Recorre la lista y muestra el precio del ítem cuyo nombre sea <code>"${buscado}"</code>.`, `Create a list of items, where each item is a dictionary with a name and a price: <code>"${items[0].nombre}"</code> (${items[0].precio}) and <code>"${items[1].nombre}"</code> (${items[1].precio}). Go through the list and show the price of the item whose name is <code>"${buscado}"</code>.`),
      code: `var items = [{"nombre": "${items[0].nombre}", "precio": ${items[0].precio}}, {"nombre": "${items[1].nombre}", "precio": ${items[1].precio}}]\nfor item in items:\n    if item["nombre"] == "${buscado}":\n        print(item["precio"])` };
  } },
  { id: 'diccionarios-30', difficulty: 'dificil', title: L('Diccionario con clase como valor', 'Dictionary with a class as a value'), build: () => {
    const vida = randInt(50, 100);
    return { prompt: L(`Crea una clase <code>Jugador</code> con una vida (recibida al crearla). Crea un diccionario <code>equipo</code> con la clave <code>"principal"</code> apuntando a un jugador con vida ${vida}. Muestra la vida del jugador principal, accediendo desde el diccionario.`, `Create a class <code>Jugador</code> with a health value (received on creation). Create a dictionary <code>equipo</code> with the key <code>"principal"</code> pointing to a player with health ${vida}. Show the main player's health, accessing it from the dictionary.`),
      code: `class Jugador:\n    var vida\n    func _init(v):\n        self.vida = v\nvar equipo = {"principal": Jugador.new(${vida})}\nprint(equipo["principal"].vida)` };
  } },

  // ---- new experto (10) ----
  { id: 'diccionarios-31', difficulty: 'experto', title: L('Diccionario con match sobre sus valores', 'Dictionary with match on its values'), build: () => {
    const nivel = randInt(1, 3);
    return { prompt: L(`Crea un diccionario <code>jugador</code> con <code>"nivel"</code>: ${nivel}. Con selección por casos sobre ese nivel muestra: 1 → <code>Novato</code>, 2 → <code>Intermedio</code>, 3 → <code>Experto</code>.`, `Create a dictionary <code>jugador</code> with <code>"nivel"</code>: ${nivel}. Using case selection on that level show: 1 → <code>Novato</code>, 2 → <code>Intermedio</code>, 3 → <code>Experto</code>.`),
      code: `var jugador = {"nivel": ${nivel}}\nmatch jugador["nivel"]:\n    1:\n        print("Novato")\n    2:\n        print("Intermedio")\n    3:\n        print("Experto")` };
  } },
  { id: 'diccionarios-32', difficulty: 'experto', title: L('Diccionario anidado con modificación', 'Nested dictionary with modification'), build: () => {
    const vida = randInt(50, 100); const dano = randInt(1, 40);
    return { prompt: L(`Crea un diccionario <code>jugador</code> con el nombre <code>"Kai"</code> y un diccionario anidado <code>"stats"</code> con <code>"vida"</code>: ${vida}. Réstale ${dano} a esa vida (la que está dentro de <code>"stats"</code>) y muéstrala.`, `Create a dictionary <code>jugador</code> with the name <code>"Kai"</code> and a nested dictionary <code>"stats"</code> with <code>"vida"</code>: ${vida}. Subtract ${dano} from that health (the one inside <code>"stats"</code>) and show it.`),
      code: `var jugador = {"nombre": "Kai", "stats": {"vida": ${vida}}}\njugador["stats"]["vida"] -= ${dano}\nprint(jugador["stats"]["vida"])` };
  } },
  { id: 'diccionarios-33', difficulty: 'experto', title: L('Convertir diccionario a array de pares', 'Converting a dictionary to an array of pairs'), build: () => {
    const precios = { pan: randInt(1, 10), leche: randInt(1, 10) };
    return { prompt: L(`Crea un diccionario de precios con <code>"pan"</code>: ${precios.pan} y <code>"leche"</code>: ${precios.leche}, y una lista vacía <code>pares</code>. Recorre las claves del diccionario y agrega a la lista una pareja <code>[clave, precio]</code> por cada una. Muestra la lista.`, `Create a price dictionary with <code>"pan"</code>: ${precios.pan} and <code>"leche"</code>: ${precios.leche}, and an empty list <code>pares</code>. Go through the dictionary keys and add a <code>[key, price]</code> pair to the list for each one. Show the list.`),
      code: `var precios = {"pan": ${precios.pan}, "leche": ${precios.leche}}\nvar pares = []\nfor clave in precios.keys():\n    pares.append([clave, precios[clave]])\nprint(pares)` };
  } },
  { id: 'diccionarios-34', difficulty: 'experto', title: L('Función que retorna un diccionario resumen', 'Function that returns a summary dictionary'), build: () => {
    const arr = Array.from({ length: 5 }, () => randInt(1, 30));
    return { prompt: L(`Crea una función que reciba una lista y devuelva un diccionario con la suma de sus valores (clave <code>"suma"</code>, calculada recorriéndola) y su cantidad de elementos (clave <code>"cantidad"</code>), en ese orden. Muestra lo que devuelve para <code>[${arr.join(', ')}]</code>.`, `Create a function that takes a list and returns a dictionary with the sum of its values (key <code>"suma"</code>, computed by going through it) and its number of elements (key <code>"cantidad"</code>), in that order. Show what it returns for <code>[${arr.join(', ')}]</code>.`),
      code: `func resumen(lista):\n    var suma = 0\n    for v in lista:\n        suma += v\n    return {"suma": suma, "cantidad": lista.size()}\nvar numeros = [${arr.join(', ')}]\nprint(resumen(numeros))` };
  } },
  { id: 'diccionarios-35', difficulty: 'experto', title: L('Diccionario con claves dinámicas en bucle', 'Dictionary with dynamic keys in a loop'), build: () => {
    const nombres = ['Ana', 'Kai', 'Sol'];
    const edades = nombres.map(() => randInt(5, 80));
    return { prompt: L(`Crea la lista de nombres <code>[${nombres.map(n => `"${n}"`).join(', ')}]</code> y la lista de edades <code>[${edades.join(', ')}]</code> (la posición i de cada lista corresponde a la misma persona). Crea un diccionario que asocie cada nombre con su edad. Muestra el diccionario.`, `Create the list of names <code>[${nombres.map(n => `"${n}"`).join(', ')}]</code> and the list of ages <code>[${edades.join(', ')}]</code> (position i of each list refers to the same person). Create a dictionary that associates each name with its age. Show the dictionary.`),
      code: `var nombres = [${nombres.map(n => `"${n}"`).join(', ')}]\nvar edades = [${edades.join(', ')}]\nvar personas = {}\nfor i in range(nombres.size()):\n    personas[nombres[i]] = edades[i]\nprint(personas)` };
  } },
  { id: 'diccionarios-36', difficulty: 'experto', title: L('Contar claves que cumplen una condición', 'Counting keys that meet a condition'), build: () => {
    const stock = { manzana: randInt(0, 20), pera: randInt(0, 20), uva: randInt(0, 20) };
    return { prompt: L(`Crea un diccionario de stock con <code>"manzana"</code>: ${stock.manzana}, <code>"pera"</code>: ${stock.pera} y <code>"uva"</code>: ${stock.uva}. Cuenta cuántos productos están agotados (valor 0) recorriendo solo los valores. Muestra el total.`, `Create a stock dictionary with <code>"manzana"</code>: ${stock.manzana}, <code>"pera"</code>: ${stock.pera} and <code>"uva"</code>: ${stock.uva}. Count how many products are sold out (value 0) by going through only the values. Show the total.`),
      code: `var stock = {"manzana": ${stock.manzana}, "pera": ${stock.pera}, "uva": ${stock.uva}}\nvar agotados = 0\nfor v in stock.values():\n    if v == 0:\n        agotados += 1\nprint(agotados)` };
  } },
  { id: 'diccionarios-37', difficulty: 'experto', title: L('Diccionario tipado', 'Typed dictionary'), build: () => {
    const a = randInt(1, 20), b = randInt(1, 20);
    return { prompt: L(`Crea un diccionario tipado (<code>Dictionary</code>) <code>puntos</code> con <code>"jugador1"</code>: ${a} y <code>"jugador2"</code>: ${b}. Muestra la suma de sus valores, calculada recorriéndolo.`, `Create a typed dictionary (<code>Dictionary</code>) <code>puntos</code> with <code>"jugador1"</code>: ${a} and <code>"jugador2"</code>: ${b}. Show the sum of its values, computed by going through it.`),
      code: `var puntos: Dictionary = {"jugador1": ${a}, "jugador2": ${b}}\nvar suma = 0\nfor v in puntos.values():\n    suma += v\nprint(suma)` };
  } },
  { id: 'diccionarios-38', difficulty: 'experto', title: L('Diccionario con señal al vaciarse', 'Dictionary with a signal when it runs out'), build: () => {
    const stock = { pociones: randInt(1, 5) };
    return { prompt: L(`Crea una señal <code>agotado</code> conectada a una función que muestre <code>¡Sin pociones!</code>. Crea un diccionario de stock con <code>"pociones"</code>: ${stock.pociones}. Gasta todas las pociones (réstale ${stock.pociones}) y, si quedan 0 o menos, emite la señal.`, `Create a signal <code>agotado</code> connected to a function that shows <code>¡Sin pociones!</code>. Create a stock dictionary with <code>"pociones"</code>: ${stock.pociones}. Use up all the potions (subtract ${stock.pociones}) and, if 0 or fewer remain, emit the signal.`),
      code: `signal agotado\nfunc on_agotado():\n    print("¡Sin pociones!")\nagotado.connect(on_agotado)\nvar stock = {"pociones": ${stock.pociones}}\nstock["pociones"] -= ${stock.pociones}\nif stock["pociones"] <= 0:\n    agotado.emit()` };
  } },
  { id: 'diccionarios-39', difficulty: 'experto', title: L('Diccionario con enum como clave de acceso', 'Dictionary with an enum as the access key'), build: () => {
    const idx = randInt(0, 1);
    return { prompt: L(`Crea una enumeración <code>Dificultad</code> con FACIL y DIFICIL (en ese orden) y un diccionario de tiempos: <code>0</code> → 60 y <code>1</code> → 30. Guarda la dificultad actual con el valor numérico ${idx} y muestra su tiempo.`, `Create an enum <code>Dificultad</code> with FACIL and DIFICIL (in that order) and a times dictionary: <code>0</code> → 60 and <code>1</code> → 30. Store the current difficulty with the numeric value ${idx} and show its time.`),
      code: `enum Dificultad { FACIL, DIFICIL }\nvar tiempos = {0: 60, 1: 30}\nvar actual = ${idx}\nprint(tiempos[actual])` };
  } },
  { id: 'diccionarios-40', difficulty: 'experto', title: L('Actualizar diccionario dentro de una función', 'Updating a dictionary inside a function'), build: () => {
    const vida = randInt(1, 50);
    return { prompt: L(`Crea una función que reciba un personaje (un diccionario) y una cantidad, y le sume esa cantidad a su vida, sin devolver nada (los diccionarios se pasan por referencia). Crea un personaje con vida ${vida}, cúralo 20 con la función y muestra su vida.`, `Create a function that takes a character (a dictionary) and an amount, and adds that amount to its health, returning nothing (dictionaries are passed by reference). Create a character with health ${vida}, heal it 20 with the function and show its health.`),
      code: `func curar(personaje, cantidad):\n    personaje["vida"] += cantidad\nvar p = {"vida": ${vida}}\ncurar(p, 20)\nprint(p["vida"])` };
  } },

  // ---- new maestro (10) ----
  { id: 'diccionarios-41', difficulty: 'maestro', title: L('Sistema de inventario completo', 'Complete inventory system'), build: () => {
    const objetos = { espada: randInt(1, 5), pocion: randInt(1, 10), escudo: randInt(1, 3) };
    return { prompt: L(`Crea un inventario con <code>"espada"</code>: ${objetos.espada}, <code>"pocion"</code>: ${objetos.pocion} y <code>"escudo"</code>: ${objetos.escudo}. Crea una función que reciba el inventario y un ítem: devuelve <code>false</code> si el ítem no existe o su cantidad es 0 o menos; si no, le resta 1 y devuelve <code>true</code>. Muestra el resultado de usar una <code>"pocion"</code> y luego cuántas pociones quedan, cada uno en su propia línea.`, `Create an inventory with <code>"espada"</code>: ${objetos.espada}, <code>"pocion"</code>: ${objetos.pocion} and <code>"escudo"</code>: ${objetos.escudo}. Create a function that takes the inventory and an item: it returns <code>false</code> if the item does not exist or its quantity is 0 or less; otherwise it subtracts 1 and returns <code>true</code>. Show the result of using a <code>"pocion"</code> and then how many potions remain, each on its own line.`),
      code: `var inventario = {"espada": ${objetos.espada}, "pocion": ${objetos.pocion}, "escudo": ${objetos.escudo}}\nfunc usar(inventario, item):\n    if not inventario.has(item) or inventario[item] <= 0:\n        return false\n    inventario[item] -= 1\n    return true\nprint(usar(inventario, "pocion"))\nprint(inventario["pocion"])` };
  } },
  { id: 'diccionarios-42', difficulty: 'maestro', title: L('Ordenar claves manualmente por valor', 'Manually sorting keys by value'), build: () => {
    const notas = { Ana: randInt(1, 10), Kai: randInt(1, 10), Sol: randInt(1, 10) };
    return { prompt: L(`Crea un diccionario de notas con <code>"Ana"</code>: ${notas.Ana}, <code>"Kai"</code>: ${notas.Kai} y <code>"Sol"</code>: ${notas.Sol}, y la lista de sus nombres (las claves). Ordena esa lista de mayor a menor nota con un ordenamiento burbuja hecho a mano (dos bucles anidados que comparan las notas de nombres vecinos y los intercambian). Muestra la lista ordenada.`, `Create a grades dictionary with <code>"Ana"</code>: ${notas.Ana}, <code>"Kai"</code>: ${notas.Kai} and <code>"Sol"</code>: ${notas.Sol}, and the list of their names (the keys). Sort that list from highest to lowest grade with a hand-made bubble sort (two nested loops that compare the grades of neighboring names and swap them). Show the sorted list.`),
      code: `var notas = {"Ana": ${notas.Ana}, "Kai": ${notas.Kai}, "Sol": ${notas.Sol}}\nvar orden = notas.keys()\nfor i in range(orden.size()):\n    for j in range(0, orden.size() - 1):\n        if notas[orden[j]] < notas[orden[j + 1]]:\n            var temp = orden[j]\n            orden[j] = orden[j + 1]\n            orden[j + 1] = temp\nprint(orden)` };
  } },
  { id: 'diccionarios-43', difficulty: 'maestro', title: L('Diccionario de diccionarios (base de datos simple)', 'Dictionary of dictionaries (simple database)'), build: () => {
    const p1 = { nombre: pickRandom(['Ana', 'Kai']), vida: randInt(50, 100) };
    const p2 = { nombre: pickRandom(['Sol', 'Leo']), vida: randInt(50, 100) };
    return { prompt: L(`Crea un diccionario <code>jugadores</code> con <code>"p1"</code> (nombre <code>"${p1.nombre}"</code>, vida ${p1.vida}) y <code>"p2"</code> (nombre <code>"${p2.nombre}"</code>, vida ${p2.vida}), cada uno a su vez un diccionario. Suma la vida de todos recorriendo las claves del diccionario externo. Muestra el total.`, `Create a dictionary <code>jugadores</code> with <code>"p1"</code> (name <code>"${p1.nombre}"</code>, health ${p1.vida}) and <code>"p2"</code> (name <code>"${p2.nombre}"</code>, health ${p2.vida}), each one itself a dictionary. Add up everyone's health by going through the keys of the outer dictionary. Show the total.`),
      code: `var jugadores = {"p1": {"nombre": "${p1.nombre}", "vida": ${p1.vida}}, "p2": {"nombre": "${p2.nombre}", "vida": ${p2.vida}}}\nvar total = 0\nfor clave in jugadores.keys():\n    total += jugadores[clave]["vida"]\nprint(total)` };
  } },
  { id: 'diccionarios-44', difficulty: 'maestro', title: L('Sistema de votación con diccionario', 'Voting system with a dictionary'), build: () => {
    const votos = Array.from({ length: 6 }, () => pickRandom(['A', 'B', 'C']));
    return { prompt: L(`Crea la lista de votos <code>[${votos.map(v => `"${v}"`).join(', ')}]</code>. Cuenta los votos de cada opción con un diccionario y luego encuentra la opción con más votos (si hay empate, gana la que apareció primero). Muestra la ganadora.`, `Create the list of votes <code>[${votos.map(v => `"${v}"`).join(', ')}]</code>. Count the votes for each option with a dictionary and then find the option with the most votes (in case of a tie, the one that appeared first wins). Show the winner.`),
      code: `var votos = [${votos.map(v => `"${v}"`).join(', ')}]\nvar conteo = {}\nfor v in votos:\n    if conteo.has(v):\n        conteo[v] += 1\n    else:\n        conteo[v] = 1\nvar ganador = ""\nvar maximo = 0\nfor clave in conteo.keys():\n    if conteo[clave] > maximo:\n        maximo = conteo[clave]\n        ganador = clave\nprint(ganador)` };
  } },
  { id: 'diccionarios-45', difficulty: 'maestro', title: L('Clase que usa un diccionario interno', 'Class that uses an internal dictionary'), build: () => {
    const items = { oro: randInt(1, 100), plata: randInt(1, 100) };
    return { prompt: L(`Crea una clase <code>Billetera</code> con un diccionario de monedas (<code>"oro"</code>: ${items.oro} y <code>"plata"</code>: ${items.plata}) y un método que devuelva el total sumando sus valores. Crea una billetera y muestra su total.`, `Create a class <code>Billetera</code> with a dictionary of coins (<code>"oro"</code>: ${items.oro} and <code>"plata"</code>: ${items.plata}) and a method that returns the total by adding up its values. Create a wallet and show its total.`),
      code: `class Billetera:\n    var monedas = {"oro": ${items.oro}, "plata": ${items.plata}}\n    func total():\n        var suma = 0\n        for v in self.monedas.values():\n            suma += v\n        return suma\nvar b = Billetera.new()\nprint(b.total())` };
  } },
  { id: 'diccionarios-46', difficulty: 'maestro', title: L('Fusionar múltiples diccionarios con prioridad', 'Merging multiple dictionaries with priority'), build: () => {
    const base = { volumen: randInt(0, 100), dificultad: 'normal' };
    const usuario = { volumen: randInt(0, 100) };
    return { prompt: L(`Crea un diccionario <code>base</code> con <code>"volumen"</code>: ${base.volumen} y <code>"dificultad"</code>: <code>"normal"</code>, y otro <code>usuario</code> con <code>"volumen"</code>: ${usuario.volumen}. Crea una copia de <code>base</code> y sobrescribe en ella cada clave que defina el usuario (el usuario tiene prioridad). Muestra la copia final.`, `Create a dictionary <code>base</code> with <code>"volumen"</code>: ${base.volumen} and <code>"dificultad"</code>: <code>"normal"</code>, and another one <code>usuario</code> with <code>"volumen"</code>: ${usuario.volumen}. Create a copy of <code>base</code> and overwrite in it each key the user defines (the user takes priority). Show the final copy.`),
      code: `var base = {"volumen": ${base.volumen}, "dificultad": "normal"}\nvar usuario = {"volumen": ${usuario.volumen}}\nvar final = base.duplicate()\nfor clave in usuario.keys():\n    final[clave] = usuario[clave]\nprint(final)` };
  } },
  { id: 'diccionarios-47', difficulty: 'maestro', title: L('Validación de esquema con match', 'Schema validation with match'), build: () => {
    const tipo = pickRandom(['espada', 'pocion', 'mapa']);
    return { prompt: L(`Crea una función que reciba un tipo de objeto y devuelva <code>"arma"</code> si es <code>"espada"</code>, <code>"consumible"</code> si es <code>"pocion"</code>, o <code>"desconocido"</code> en cualquier otro caso (con selección por casos). Muestra lo que devuelve para <code>"${tipo}"</code>.`, `Create a function that takes an object type and returns <code>"arma"</code> if it is <code>"espada"</code>, <code>"consumible"</code> if it is <code>"pocion"</code>, or <code>"desconocido"</code> in any other case (using case selection). Show what it returns for <code>"${tipo}"</code>.`),
      code: `func validar_tipo(tipo):\n    match tipo:\n        "espada":\n            return "arma"\n        "pocion":\n            return "consumible"\n        _:\n            return "desconocido"\nvar item = "${tipo}"\nprint(validar_tipo(item))` };
  } },
  { id: 'diccionarios-48', difficulty: 'maestro', title: L('Diccionario con array de instancias', 'Dictionary with an array of instances'), build: () => {
    const vidas = [randInt(1, 100), randInt(1, 100)];
    return { prompt: L(`Crea una clase <code>Enemigo</code> con una vida (recibida al crearla). Crea un diccionario <code>sala</code> con la clave <code>"enemigos"</code> que contenga una lista de dos enemigos con vidas ${vidas[0]} y ${vidas[1]}. Cuenta cuántos están vivos (vida mayor que 0) recorriendo esa lista. Muestra el total.`, `Create a class <code>Enemigo</code> with a health value (received on creation). Create a dictionary <code>sala</code> with the key <code>"enemigos"</code> holding a list of two enemies with health ${vidas[0]} and ${vidas[1]}. Count how many are alive (health greater than 0) by going through that list. Show the total.`),
      code: `class Enemigo:\n    var vida\n    func _init(v):\n        self.vida = v\nvar sala = {"enemigos": [Enemigo.new(${vidas[0]}), Enemigo.new(${vidas[1]})]}\nvar vivos = 0\nfor e in sala["enemigos"]:\n    if e.vida > 0:\n        vivos += 1\nprint(vivos)` };
  } },
  { id: 'diccionarios-49', difficulty: 'maestro', title: L('Estadísticas completas desde un diccionario', 'Complete statistics from a dictionary'), build: () => {
    const notas = { Ana: randInt(1, 10), Kai: randInt(1, 10), Sol: randInt(1, 10), Leo: randInt(1, 10) };
    return { prompt: L(`Crea un diccionario de notas con <code>"Ana"</code>: ${notas.Ana}, <code>"Kai"</code>: ${notas.Kai}, <code>"Sol"</code>: ${notas.Sol} y <code>"Leo"</code>: ${notas.Leo}. Crea una función que reciba un diccionario de notas y devuelva otro con las claves <code>"promedio"</code> (suma de los valores dividida entre la cantidad, calculada con un recorrido) y <code>"cantidad"</code>, en ese orden. Muestra lo que devuelve.`, `Create a grades dictionary with <code>"Ana"</code>: ${notas.Ana}, <code>"Kai"</code>: ${notas.Kai}, <code>"Sol"</code>: ${notas.Sol} and <code>"Leo"</code>: ${notas.Leo}. Create a function that takes a grades dictionary and returns another one with the keys <code>"promedio"</code> (sum of the values divided by their count, computed with a loop) and <code>"cantidad"</code>, in that order. Show what it returns.`),
      code: `var notas = {"Ana": ${notas.Ana}, "Kai": ${notas.Kai}, "Sol": ${notas.Sol}, "Leo": ${notas.Leo}}\nfunc estadisticas(dic):\n    var suma = 0\n    for v in dic.values():\n        suma += v\n    return {"promedio": suma / dic.size(), "cantidad": dic.size()}\nprint(estadisticas(notas))` };
  } },
  { id: 'diccionarios-50', difficulty: 'maestro', title: L('Sistema de crafteo con diccionarios anidados', 'Crafting system with nested dictionaries'), build: () => {
    const madera = randInt(5, 20), piedra = randInt(1, 10);
    return { prompt: L(`Crea una receta <code>{"nombre": "Hacha", "materiales": {"madera": 3, "piedra": 1}}</code> y un inventario con <code>"madera"</code>: ${madera} y <code>"piedra"</code>: ${piedra}. Crea una función que reciba el inventario y la receta y devuelva <code>true</code> solo si hay suficiente de cada material (<code>false</code> si falta alguno o no alcanza). Muestra el resultado.`, `Create a recipe <code>{"nombre": "Hacha", "materiales": {"madera": 3, "piedra": 1}}</code> and an inventory with <code>"madera"</code>: ${madera} and <code>"piedra"</code>: ${piedra}. Create a function that takes the inventory and the recipe and returns <code>true</code> only if there is enough of each material (<code>false</code> if any is missing or insufficient). Show the result.`),
      code: `var receta = {"nombre": "Hacha", "materiales": {"madera": 3, "piedra": 1}}\nvar inventario = {"madera": ${madera}, "piedra": ${piedra}}\nfunc puede_craftear(inventario, receta):\n    for material in receta["materiales"].keys():\n        if not inventario.has(material) or inventario[material] < receta["materiales"][material]:\n            return false\n    return true\nprint(puede_craftear(inventario, receta))` };
  } },
];

const tipadoGenerators = [
  // ---- migrated originals ----
  { id: 'tipado-1', difficulty: 'facil', title: L('Variable tipada', 'Typed variable'), build: () => ({
    prompt: L(`Declara una variable <code>edad</code> indicando su tipo entero de forma explícita, con el valor 12, y muéstrala.`, `Declare a variable <code>edad</code> explicitly stating its integer type, with the value 12, and show it.`),
    code: 'var edad: int = 12\nprint(edad)' }) },
  { id: 'tipado-2', difficulty: 'facil', title: L('Constante simple', 'Simple constant'), build: () => ({
    prompt: L(`Declara una constante <code>PI</code> con el valor 3 y muéstrala.`, `Declare a constant <code>PI</code> with the value 3 and show it.`),
    code: 'const PI = 3\nprint(PI)' }) },
  { id: 'tipado-3', difficulty: 'medio', title: L('Función con tipos', 'Function with types'), build: () => ({
    prompt: L(`Crea una función con tipos declarados (recibe un entero y devuelve un entero) que duplique el número. Muestra el resultado con 9.`, `Create a function with declared types (it takes an integer and returns an integer) that doubles the number. Show the result with 9.`),
    code: 'func doblar(n: int) -> int:\n    return n * 2\nprint(doblar(9))' }) },
  { id: 'tipado-4', difficulty: 'medio', title: L('Enum con nombre', 'Named enum'), build: () => ({
    prompt: L(`Crea una enumeración <code>Color</code> con ROJO, VERDE y AZUL (en ese orden). Muestra el valor numérico de VERDE.`, `Create an enum <code>Color</code> with ROJO, VERDE and AZUL (in that order). Show the numeric value of VERDE.`),
    code: 'enum Color { ROJO, VERDE, AZUL }\nprint(Color.VERDE)' }) },
  { id: 'tipado-6', difficulty: 'medio', title: L('Constante inmutable', 'Immutable constant'), build: () => ({
    prompt: L(`Crea una constante <code>LIMITE</code> con valor 5 y muéstrala (una constante no se puede reasignar, así que solo léela).`, `Create a constant <code>LIMITE</code> with value 5 and show it (a constant cannot be reassigned, so just read it).`),
    code: 'const LIMITE = 5\nprint(LIMITE)' }) },
  { id: 'tipado-5', difficulty: 'dificil', title: L('Enum anónimo con valor inicial', 'Anonymous enum with an initial value'), build: () => ({
    prompt: L(`Crea una enumeración sin nombre con <code>A = 10</code> y, a continuación, <code>B</code> y <code>C</code> sin asignarles valor (siguen la numeración). Muestra B y luego C, cada uno en su propia línea.`, `Create an unnamed enum with <code>A = 10</code> and, after it, <code>B</code> and <code>C</code> without assigning them a value (they continue the numbering). Show B and then C, each on its own line.`),
    code: 'enum { A = 10, B, C }\nprint(B)\nprint(C)' }) },

  // ---- new facil (4) ----
  { id: 'tipado-11', difficulty: 'facil', title: L('Variable de tipo float', 'Float variable'), build: () => {
    const n = randFloat1(1, 50);
    return { prompt: L(`Declara una variable <code>altura</code> indicando su tipo decimal (float) de forma explícita, con el valor ${n}, y muéstrala.`, `Declare a variable <code>altura</code> explicitly stating its decimal (float) type, with the value ${n}, and show it.`),
      code: `var altura: float = ${n}\nprint(altura)` };
  } },
  { id: 'tipado-12', difficulty: 'facil', title: L('Variable de tipo String', 'String variable'), build: () => {
    const n = pickRandom(['Ana', 'Kai', 'Sol']);
    return { prompt: L(`Declara una variable <code>nombre</code> indicando su tipo texto (String) de forma explícita, con el valor <code>"${n}"</code>, y muéstrala.`, `Declare a variable <code>nombre</code> explicitly stating its text (String) type, with the value <code>"${n}"</code>, and show it.`),
      code: `var nombre: String = "${n}"\nprint(nombre)` };
  } },
  { id: 'tipado-13', difficulty: 'facil', title: L('Constante de texto', 'Text constant'), build: () => {
    const n = pickRandom(['GDScript', 'Godot', 'Videojuego']);
    return { prompt: L(`Declara una constante <code>NOMBRE_JUEGO</code> con el texto <code>"${n}"</code> y muéstrala.`, `Declare a constant <code>NOMBRE_JUEGO</code> with the text <code>"${n}"</code> and show it.`),
      code: `const NOMBRE_JUEGO = "${n}"\nprint(NOMBRE_JUEGO)` };
  } },
  { id: 'tipado-14', difficulty: 'facil', title: L('Variable de tipo bool', 'Bool variable'), build: () => {
    const v = pickRandom([true, false]);
    return { prompt: L(`Declara una variable <code>activo</code> indicando su tipo booleano de forma explícita, con el valor <code>${v}</code>, y muéstrala.`, `Declare a variable <code>activo</code> explicitly stating its boolean type, with the value <code>${v}</code>, and show it.`),
      code: `var activo: bool = ${v}\nprint(activo)` };
  } },

  // ---- new medio (3) ----
  { id: 'tipado-15', difficulty: 'medio', title: L('Función con múltiples tipos', 'Function with multiple types'), build: () => {
    const a = randInt(1, 20), b = randInt(1, 20);
    return { prompt: L(`Crea una función con tipos declarados (recibe dos enteros y devuelve un entero) que sume sus argumentos. Muestra el resultado con ${a} y ${b}.`, `Create a function with declared types (it takes two integers and returns an integer) that adds its arguments. Show the result with ${a} and ${b}.`),
      code: `func sumar(a: int, b: int) -> int:\n    return a + b\nprint(sumar(${a}, ${b}))` };
  } },
  { id: 'tipado-16', difficulty: 'medio', title: L('Enum con varios valores', 'Enum with several values'), build: () => {
    const idx = randInt(0, 2);
    return { prompt: L(`Crea una enumeración <code>Estado</code> con IDLE, CORRIENDO y SALTANDO (en ese orden) y guarda el estado actual con el valor numérico ${idx}. Muestra si el estado actual es CORRIENDO (<code>true</code> o <code>false</code>).`, `Create an enum <code>Estado</code> with IDLE, CORRIENDO and SALTANDO (in that order) and store the current state with the numeric value ${idx}. Show whether the current state is CORRIENDO (<code>true</code> or <code>false</code>).`),
      code: `enum Estado { IDLE, CORRIENDO, SALTANDO }\nvar actual = ${idx}\nprint(actual == Estado.CORRIENDO)` };
  } },
  { id: 'tipado-17', difficulty: 'medio', title: L('Constante usada en cálculo', 'Constant used in a calculation'), build: () => {
    const radio = randInt(1, 20);
    return { prompt: L(`Crea una constante <code>PI</code> con el valor 3 y un radio de ${radio}. Muestra el área aproximada del círculo (PI × radio × radio).`, `Create a constant <code>PI</code> with the value 3 and a radius of ${radio}. Show the approximate area of the circle (PI × radius × radius).`),
      code: `const PI = 3\nvar radio = ${radio}\nprint(PI * radio * radio)` };
  } },

  // ---- new dificil (5) ----
  { id: 'tipado-18', difficulty: 'dificil', title: L('Array tipado con elementos', 'Typed array with elements'), build: () => {
    const arr = Array.from({ length: 4 }, () => randInt(1, 20));
    return { prompt: L(`Declara una lista tipada de enteros (<code>Array[int]</code>) con <code>[${arr.join(', ')}]</code> y muestra cuántos elementos tiene.`, `Declare a typed list of integers (<code>Array[int]</code>) with <code>[${arr.join(', ')}]</code> and show how many elements it has.`),
      code: `var numeros: Array[int] = [${arr.join(', ')}]\nprint(numeros.size())` };
  } },
  { id: 'tipado-19', difficulty: 'dificil', title: L('Función con tipo de retorno String', 'Function with a String return type'), build: () => {
    const n = randInt(1, 100);
    return { prompt: L(`Crea una función con tipos declarados (recibe un entero y devuelve un texto) que devuelva <code>El número es </code> seguido del número. Muestra el resultado con ${n}.`, `Create a function with declared types (it takes an integer and returns a text) that returns <code>El número es </code> followed by the number. Show the result with ${n}.`),
      code: `func describir(n: int) -> String:\n    return "El número es " + str(n)\nprint(describir(${n}))` };
  } },
  { id: 'tipado-20', difficulty: 'dificil', title: L('Enum usado en match', 'Enum used in match'), build: () => {
    const idx = randInt(0, 2);
    return { prompt: L(`Crea una enumeración <code>Color</code> con ROJO, VERDE y AZUL (en ese orden) y guarda el color actual con el valor numérico ${idx}. Con selección por casos usando los nombres de la enumeración, muestra <code>Rojo</code>, <code>Verde</code> o <code>Azul</code> según corresponda.`, `Create an enum <code>Color</code> with ROJO, VERDE and AZUL (in that order) and store the current color with the numeric value ${idx}. Using case selection with the enum names, show <code>Rojo</code>, <code>Verde</code> or <code>Azul</code> as appropriate.`),
      code: `enum Color { ROJO, VERDE, AZUL }\nvar actual = ${idx}\nmatch actual:\n    Color.ROJO:\n        print("Rojo")\n    Color.VERDE:\n        print("Verde")\n    Color.AZUL:\n        print("Azul")` };
  } },
  { id: 'tipado-21', difficulty: 'dificil', title: L('Constante en un array', 'Constant in an array'), build: () => {
    const n = randInt(1, 10);
    return { prompt: L(`Crea una constante <code>MULTIPLICADOR</code> con valor 3 y la lista <code>[${n}, ${n + 1}, ${n + 2}]</code>. Muestra un array nuevo con cada elemento multiplicado por la constante (aplicando una función a todos los valores).`, `Create a constant <code>MULTIPLICADOR</code> with value 3 and the list <code>[${n}, ${n + 1}, ${n + 2}]</code>. Show a new array with each element multiplied by the constant (applying a function to all the values).`),
      code: `const MULTIPLICADOR = 3\nfunc escalar(n):\n    return n * MULTIPLICADOR\nvar numeros = [${n}, ${n + 1}, ${n + 2}]\nprint(numeros.map(escalar))` };
  } },
  { id: 'tipado-22', difficulty: 'dificil', title: L('Diccionario tipado con función', 'Typed dictionary with a function'), build: () => {
    const a = randInt(1, 30), b = randInt(1, 30);
    return { prompt: L(`Declara un diccionario tipado <code>config</code> con <code>"volumen"</code>: ${a} y <code>"brillo"</code>: ${b}. Crea una función con tipos declarados (recibe un diccionario y devuelve un entero) que sume sus valores recorriéndolo. Muestra el resultado.`, `Declare a typed dictionary <code>config</code> with <code>"volumen"</code>: ${a} and <code>"brillo"</code>: ${b}. Create a function with declared types (it takes a dictionary and returns an integer) that adds up its values by going through it. Show the result.`),
      code: `var config: Dictionary = {"volumen": ${a}, "brillo": ${b}}\nfunc total(dic: Dictionary) -> int:\n    var suma = 0\n    for v in dic.values():\n        suma += v\n    return suma\nprint(total(config))` };
  } },

  // ---- new experto (6) ----
  { id: 'tipado-23', difficulty: 'experto', title: L('Enum anónimo con aritmética', 'Anonymous enum with arithmetic'), build: () => {
    return { prompt: L(`Crea una enumeración sin nombre con <code>PRIMERO = 5</code> y, a continuación, <code>SEGUNDO</code> y <code>TERCERO</code> sin asignarles valor (siguen la numeración). Muestra la suma de los tres valores en una sola instrucción de impresión.`, `Create an unnamed enum with <code>PRIMERO = 5</code> and, after it, <code>SEGUNDO</code> and <code>TERCERO</code> without assigning them a value (they continue the numbering). Show the sum of the three values in a single print instruction.`),
      code: `enum { PRIMERO = 5, SEGUNDO, TERCERO }\nprint(PRIMERO + SEGUNDO + TERCERO)` };
  } },
  { id: 'tipado-24', difficulty: 'experto', title: L('Función tipada dentro de una clase', 'Typed function inside a class'), build: () => {
    const a = randInt(2, 10), h = randInt(2, 10);
    return { prompt: L(`Crea una clase <code>Rectangulo</code> con ancho y alto (enteros con tipo declarado) asignados al crearla, y un método con tipo de retorno entero que devuelva el área. Crea un rectángulo de ${a} × ${h} y muestra su área.`, `Create a class <code>Rectangulo</code> with width and height (integers with declared type) assigned on creation, and a method with an integer return type that returns the area. Create a ${a} × ${h} rectangle and show its area.`),
      code: `class Rectangulo:\n    var ancho: int\n    var alto: int\n    func _init(a: int, h: int):\n        self.ancho = a\n        self.alto = h\n    func area() -> int:\n        return self.ancho * self.alto\nvar rect = Rectangulo.new(${a}, ${h})\nprint(rect.area())` };
  } },
  { id: 'tipado-25', difficulty: 'experto', title: L('Enum comparado con match múltiple', 'Enum compared with multiple match'), build: () => {
    const idx = randInt(0, 3);
    return { prompt: L(`Crea una enumeración <code>Rareza</code> con COMUN, RARO, EPICO y LEGENDARIO (en ese orden) y guarda el ítem con el valor numérico ${idx}. Con selección por casos que agrupe valores: COMUN y RARO muestran <code>Normal</code>; EPICO y LEGENDARIO muestran <code>Especial</code>.`, `Create an enum <code>Rareza</code> with COMUN, RARO, EPICO and LEGENDARIO (in that order) and store the item with the numeric value ${idx}. Using case selection that groups values: COMUN and RARO show <code>Normal</code>; EPICO and LEGENDARIO show <code>Especial</code>.`),
      code: `enum Rareza { COMUN, RARO, EPICO, LEGENDARIO }\nvar item = ${idx}\nmatch item:\n    Rareza.COMUN, Rareza.RARO:\n        print("Normal")\n    Rareza.EPICO, Rareza.LEGENDARIO:\n        print("Especial")` };
  } },
  { id: 'tipado-26', difficulty: 'experto', title: L('Constante compartida entre funciones', 'Constant shared between functions'), build: () => {
    const n = randInt(1, 20);
    return { prompt: L(`Crea una constante <code>BONUS</code> con valor 10, una función que devuelva un número más el bonus y otra que devuelva el número sin cambios. Muestra el resultado de ambas para ${n}, cada uno en su propia línea (primero el que lleva bonus).`, `Create a constant <code>BONUS</code> with value 10, a function that returns a number plus the bonus and another that returns the number unchanged. Show the result of both for ${n}, each on its own line (first the one with the bonus).`),
      code: `const BONUS = 10\nfunc con_bonus(n):\n    return n + BONUS\nfunc sin_bonus(n):\n    return n\nprint(con_bonus(${n}))\nprint(sin_bonus(${n}))` };
  } },
  { id: 'tipado-27', difficulty: 'experto', title: L('Array tipado filtrado', 'Filtered typed array'), build: () => {
    const arr = Array.from({ length: 5 }, () => randInt(-10, 10));
    return { prompt: L(`Declara una lista tipada de enteros (<code>Array[int]</code>) con <code>[${arr.join(', ')}]</code>. Crea una función con tipos declarados que diga si un entero es positivo. Muestra solo los valores positivos de la lista, usando la función como filtro.`, `Declare a typed list of integers (<code>Array[int]</code>) with <code>[${arr.join(', ')}]</code>. Create a function with declared types that tells whether an integer is positive. Show only the positive values of the list, using the function as a filter.`),
      code: `var numeros: Array[int] = [${arr.join(', ')}]\nfunc es_positivo(n: int) -> bool:\n    return n > 0\nprint(numeros.filter(es_positivo))` };
  } },
  { id: 'tipado-28', difficulty: 'experto', title: L('Clase con enum interno usado en método', 'Class with an inner enum used in a method'), build: () => {
    const idx = randInt(0, 1);
    return { prompt: L(`Crea una enumeración <code>Clase</code> con GUERRERO y MAGO (en ese orden). Crea una clase <code>Personaje</code> con una clase (entero, recibida al crearla) y un método que devuelva <code>"Guerrero"</code> o <code>"Mago"</code> según corresponda. Crea un personaje con el valor numérico ${idx} y muestra lo que devuelve su método.`, `Create an enum <code>Clase</code> with GUERRERO and MAGO (in that order). Create a class <code>Personaje</code> with a class value (integer, received on creation) and a method that returns <code>"Guerrero"</code> or <code>"Mago"</code> as appropriate. Create a character with the numeric value ${idx} and show what its method returns.`),
      code: `enum Clase { GUERRERO, MAGO }\nclass Personaje:\n    var clase: int\n    func _init(c: int):\n        self.clase = c\n    func describir():\n        if self.clase == Clase.GUERRERO:\n            return "Guerrero"\n        else:\n            return "Mago"\nvar p = Personaje.new(${idx})\nprint(p.describir())` };
  } },

  // ---- new maestro (6) ----
  { id: 'tipado-29', difficulty: 'maestro', title: L('Sistema de rareza con enum, match y función tipada', 'Rarity system with enum, match and a typed function'), build: () => {
    const idx = randInt(0, 3);
    return { prompt: L(`Crea una enumeración <code>Rareza</code> con COMUN, RARO, EPICO y LEGENDARIO (en ese orden) y una función con tipos declarados que reciba una rareza y devuelva su color con selección por casos: <code>"gris"</code>, <code>"azul"</code>, <code>"morado"</code> y <code>"dorado"</code> respectivamente. Guarda el ítem con el valor numérico ${idx} y muestra su color.`, `Create an enum <code>Rareza</code> with COMUN, RARO, EPICO and LEGENDARIO (in that order) and a function with declared types that takes a rarity and returns its color using case selection: <code>"gris"</code>, <code>"azul"</code>, <code>"morado"</code> and <code>"dorado"</code> respectively. Store the item with the numeric value ${idx} and show its color.`),
      code: `enum Rareza { COMUN, RARO, EPICO, LEGENDARIO }\nfunc color_de(r: int) -> String:\n    match r:\n        Rareza.COMUN:\n            return "gris"\n        Rareza.RARO:\n            return "azul"\n        Rareza.EPICO:\n            return "morado"\n        Rareza.LEGENDARIO:\n            return "dorado"\nvar item = ${idx}\nprint(color_de(item))` };
  } },
  { id: 'tipado-30', difficulty: 'maestro', title: L('Clase con constante de clase y validación tipada', 'Class with a class constant and typed validation'), build: () => {
    const vida = randInt(1, 150);
    return { prompt: L(`Crea una constante <code>VIDA_MAXIMA</code> con valor 100 y una clase <code>Personaje</code> con una vida entera que, al crearla, se limite a la vida máxima (el menor entre el valor recibido y la constante). Crea un personaje con vida ${vida} y muestra su vida.`, `Create a constant <code>VIDA_MAXIMA</code> with value 100 and a class <code>Personaje</code> with an integer health that, on creation, is capped at the maximum health (the lesser of the received value and the constant). Create a character with health ${vida} and show its health.`),
      code: `const VIDA_MAXIMA = 100\nclass Personaje:\n    var vida: int\n    func _init(v: int):\n        self.vida = min(v, VIDA_MAXIMA)\nvar p = Personaje.new(${vida})\nprint(p.vida)` };
  } },
  { id: 'tipado-31', difficulty: 'maestro', title: L('Pipeline tipado completo', 'Complete typed pipeline'), build: () => {
    const arr = Array.from({ length: 5 }, () => randInt(1, 20));
    arr[randInt(0, 4)] = randInt(1, 10) * 2;   // al menos un par: si el filter queda vacío, reduce() falla
    return { prompt: L(`Declara una lista tipada de enteros (<code>Array[int]</code>) con <code>[${arr.join(', ')}]</code>. Crea tres funciones con tipos declarados: una que diga si un entero es par, otra que devuelva su cuadrado y otra que sume dos enteros. Muestra la suma de los cuadrados de los números pares (filtrando, transformando y reduciendo).`, `Declare a typed list of integers (<code>Array[int]</code>) with <code>[${arr.join(', ')}]</code>. Create three functions with declared types: one that tells whether an integer is even, another that returns its square and another that adds two integers. Show the sum of the squares of the even numbers (filtering, transforming and reducing).`),
      code: `var numeros: Array[int] = [${arr.join(', ')}]\nfunc es_par(n: int) -> bool:\n    return n % 2 == 0\nfunc cuadrado(n: int) -> int:\n    return n * n\nfunc sumar(a: int, b: int) -> int:\n    return a + b\nprint(numeros.filter(es_par).map(cuadrado).reduce(sumar))` };
  } },
  { id: 'tipado-32', difficulty: 'maestro', title: L('Enum anónimo usado como índice de array', 'Anonymous enum used as an array index'), build: () => {
    const nombres = ['Lunes', 'Martes', 'Miércoles'];
    return { prompt: L(`Crea una enumeración sin nombre con <code>LUN = 0</code> y, a continuación, <code>MAR</code> y <code>MIE</code>, y la lista de días <code>["${nombres[0]}", "${nombres[1]}", "${nombres[2]}"]</code>. Muestra el día que corresponde a MAR, usando la constante de la enumeración como posición en la lista.`, `Create an unnamed enum with <code>LUN = 0</code> and, after it, <code>MAR</code> and <code>MIE</code>, and the list of days <code>["${nombres[0]}", "${nombres[1]}", "${nombres[2]}"]</code>. Show the day that corresponds to MAR, using the enum constant as the position in the list.`),
      code: `enum { LUN = 0, MAR, MIE }\nvar dias = ["${nombres[0]}", "${nombres[1]}", "${nombres[2]}"]\nprint(dias[MAR])` };
  } },
  { id: 'tipado-33', difficulty: 'maestro', title: L('Señal global combinada con una clase tipada', 'Global signal combined with a typed class'), build: () => {
    const vida = randInt(1, 20); const dano = randInt(15, 30);
    return { prompt: L(`Crea una señal <code>murio</code> conectada a una función que muestre <code>Personaje derrotado</code>. Crea una clase <code>Personaje</code> con una vida entera y un método que reste una cantidad a su vida y devuelva la vida resultante. Crea un personaje con vida ${vida}; si al recibir ${dano} de daño su vida queda en 0 o menos, emite la señal.`, `Create a signal <code>murio</code> connected to a function that shows <code>Personaje derrotado</code>. Create a class <code>Personaje</code> with an integer health and a method that subtracts an amount from its health and returns the resulting health. Create a character with health ${vida}; if after taking ${dano} damage its health is 0 or less, emit the signal.`),
      code: `signal murio\nfunc on_murio():\n    print("Personaje derrotado")\nmurio.connect(on_murio)\nclass Personaje:\n    var vida: int\n    func _init(v: int):\n        self.vida = v\n    func recibir_dano(cantidad: int):\n        self.vida -= cantidad\n        return self.vida\nvar p = Personaje.new(${vida})\nif p.recibir_dano(${dano}) <= 0:\n    murio.emit()` };
  } },
  { id: 'tipado-34', difficulty: 'maestro', title: L('Función genérica con validación de tipo simulada', 'Generic function with simulated type validation'), build: () => {
    const n = randInt(-20, 20);
    return { prompt: L(`Crea una función con tipos declarados (recibe un entero y devuelve un texto) que devuelva <code>"cero"</code>, <code>"positivo"</code> o <code>"negativo"</code> según corresponda, con varias ramas y retornos. Muestra el resultado para ${n}.`, `Create a function with declared types (it takes an integer and returns a text) that returns <code>"cero"</code>, <code>"positivo"</code> or <code>"negativo"</code> as appropriate, with several branches and returns. Show the result for ${n}.`),
      code: `func clasificar_tipado(n: int) -> String:\n    if n == 0:\n        return "cero"\n    elif n > 0:\n        return "positivo"\n    else:\n        return "negativo"\nprint(clasificar_tipado(${n}))` };
  } },
];

const clasesGenerators = [
  // ---- migrated originals ----
  { id: 'clases-1', difficulty: 'facil', title: L('Clase con un campo', 'Class with one field'), build: () => ({
    prompt: L(`Crea una clase <code>Punto</code> con una propiedad <code>x</code> que valga 0 por defecto. Crea un objeto de esa clase y muestra su <code>x</code>.`, `Create a class <code>Punto</code> with a property <code>x</code> that defaults to 0. Create an object of that class and show its <code>x</code>.`),
    code: 'class Punto:\n    var x = 0\nvar p = Punto.new()\nprint(p.x)' }) },
  { id: 'clases-2', difficulty: 'facil', title: L('Constructor _init', 'The _init constructor'), build: () => ({
    prompt: L(`Crea una clase <code>Jugador</code> con un nombre que se recibe al crearla. Crea un jugador llamado <code>"Ana"</code> y muestra su nombre.`, `Create a class <code>Jugador</code> with a name received on creation. Create a player named <code>"Ana"</code> and show its name.`),
    code: 'class Jugador:\n    var nombre = ""\n    func _init(n):\n        self.nombre = n\nvar j = Jugador.new("Ana")\nprint(j.nombre)' }) },
  { id: 'clases-3', difficulty: 'medio', title: L('Método que modifica un campo', 'Method that modifies a field'), build: () => ({
    prompt: L(`Crea una clase <code>Contador</code> con un valor que empieza en 0 y un método que lo aumente en 1. Crea un contador, llama al método tres veces y muestra su valor.`, `Create a class <code>Contador</code> with a value that starts at 0 and a method that increases it by 1. Create a counter, call the method three times and show its value.`),
    code: 'class Contador:\n    var valor = 0\n    func sumar():\n        self.valor += 1\nvar c = Contador.new()\nc.sumar()\nc.sumar()\nc.sumar()\nprint(c.valor)' }) },
  { id: 'clases-4', difficulty: 'medio', title: L('Método con retorno', 'Method with a return value'), build: () => ({
    prompt: L(`Crea una clase <code>Rectangulo</code> con ancho y alto (recibidos al crearla) y un método que devuelva su área. Crea un rectángulo de 4 × 5 y muestra su área.`, `Create a class <code>Rectangulo</code> with width and height (received on creation) and a method that returns its area. Create a 4 × 5 rectangle and show its area.`),
    code: 'class Rectangulo:\n    var ancho\n    var alto\n    func _init(a, h):\n        self.ancho = a\n        self.alto = h\n    func area():\n        return self.ancho * self.alto\nvar r = Rectangulo.new(4, 5)\nprint(r.area())' }) },
  { id: 'clases-5', difficulty: 'dificil', title: L('Herencia con extends', 'Inheritance with extends'), build: () => ({
    prompt: L(`Crea una clase <code>Animal</code> con un método <code>hablar</code> que devuelva <code>"..."</code>, y una clase <code>Gato</code> que herede de ella y cambie ese método para devolver <code>"Miau"</code>. Crea un gato y muestra lo que dice.`, `Create a class <code>Animal</code> with a method <code>hablar</code> that returns <code>"..."</code>, and a class <code>Gato</code> that inherits from it and overrides that method to return <code>"Miau"</code>. Create a cat and show what it says.`),
    code: 'class Animal:\n    func hablar():\n        return "..."\nclass Gato:\n    extends Animal\n    func hablar():\n        return "Miau"\nvar g = Gato.new()\nprint(g.hablar())' }) },
  { id: 'clases-6', difficulty: 'dificil', title: L('Herencia con campo heredado', 'Inheritance with an inherited field'), build: () => ({
    prompt: L(`Crea una clase <code>Personaje</code> con una vida de 100, y una clase <code>Heroe</code> que herede de ella y tenga un método que diga si está vivo (vida mayor que 0). Crea un héroe y muestra su vida y luego si está vivo, cada uno en su línea.`, `Create a class <code>Personaje</code> with a health of 100, and a class <code>Heroe</code> that inherits from it and has a method that tells whether it is alive (health greater than 0). Create a hero and show its health and then whether it is alive, each on its own line.`),
    code: 'class Personaje:\n    var vida = 100\nclass Heroe:\n    extends Personaje\n    func esta_vivo():\n        return self.vida > 0\nvar h = Heroe.new()\nprint(h.vida)\nprint(h.esta_vivo())' }) },

  // ---- new facil (4) ----
  { id: 'clases-11', difficulty: 'facil', title: L('Clase con campo numérico', 'Class with a numeric field'), build: () => {
    const n = randInt(1, 100);
    return { prompt: L(`Crea una clase <code>Nivel</code> con una propiedad <code>valor</code> que valga ${n} por defecto. Crea un objeto y muestra su valor.`, `Create a class <code>Nivel</code> with a property <code>valor</code> that defaults to ${n}. Create an object and show its value.`),
      code: `class Nivel:\n    var valor = ${n}\nvar n = Nivel.new()\nprint(n.valor)` };
  } },
  { id: 'clases-12', difficulty: 'facil', title: L('Clase con dos campos', 'Class with two fields'), build: () => {
    const nombre = pickRandom(['Kai', 'Ana', 'Sol']); const nivel = randInt(1, 50);
    return { prompt: L(`Crea una clase <code>Personaje</code> con un nombre <code>"${nombre}"</code> y un nivel ${nivel} por defecto. Crea un personaje y muestra su nombre y luego su nivel, cada uno en su línea.`, `Create a class <code>Personaje</code> with a name <code>"${nombre}"</code> and a level ${nivel} by default. Create a character and show its name and then its level, each on its own line.`),
      code: `class Personaje:\n    var nombre = "${nombre}"\n    var nivel = ${nivel}\nvar p = Personaje.new()\nprint(p.nombre)\nprint(p.nivel)` };
  } },
  { id: 'clases-13', difficulty: 'facil', title: L('Modificar un campo directamente', 'Modifying a field directly'), build: () => {
    const inicio = randInt(1, 20); const nuevo = randInt(21, 50);
    return { prompt: L(`Crea una clase <code>Contador</code> con un valor inicial de ${inicio}. Crea un contador, cambia su valor directamente a ${nuevo} y muéstralo.`, `Create a class <code>Contador</code> with an initial value of ${inicio}. Create a counter, change its value directly to ${nuevo} and show it.`),
      code: `class Contador:\n    var valor = ${inicio}\nvar c = Contador.new()\nc.valor = ${nuevo}\nprint(c.valor)` };
  } },
  { id: 'clases-14', difficulty: 'facil', title: L('Método simple sin parámetros', 'Simple method without parameters'), build: () => {
    const msg = pickRandom(['¡Hola!', '¡A jugar!', '¡Buena suerte!']);
    return { prompt: L(`Crea una clase <code>Saludador</code> con un método que devuelva el texto <code>"${msg}"</code>. Crea un objeto y muestra lo que devuelve el método.`, `Create a class <code>Saludador</code> with a method that returns the text <code>"${msg}"</code>. Create an object and show what the method returns.`),
      code: `class Saludador:\n    func saludar():\n        return "${msg}"\nvar s = Saludador.new()\nprint(s.saludar())` };
  } },

  // ---- new medio (4) ----
  { id: 'clases-15', difficulty: 'medio', title: L('Método con parámetro', 'Method with a parameter'), build: () => {
    const inicio = randInt(1, 20), inc = randInt(1, 10);
    return { prompt: L(`Crea una clase <code>Contador</code> con un valor inicial de ${inicio} y un método que reciba una cantidad y se la sume al valor. Crea un contador, súmale ${inc} y muestra su valor.`, `Create a class <code>Contador</code> with an initial value of ${inicio} and a method that takes an amount and adds it to the value. Create a counter, add ${inc} to it and show its value.`),
      code: `class Contador:\n    var valor = ${inicio}\n    func sumar(cantidad):\n        self.valor += cantidad\nvar c = Contador.new()\nc.sumar(${inc})\nprint(c.valor)` };
  } },
  { id: 'clases-16', difficulty: 'medio', title: L('Dos instancias independientes', 'Two independent instances'), build: () => {
    const a = randInt(1, 50), b = randInt(1, 50);
    return { prompt: L(`Crea una clase <code>Jugador</code> cuya vida se recibe al crearla (por defecto 100). Crea dos jugadores con vidas ${a} y ${b}. Muestra la vida del primero y luego la del segundo.`, `Create a class <code>Jugador</code> whose health is received on creation (default 100). Create two players with health ${a} and ${b}. Show the first one's health and then the second one's.`),
      code: `class Jugador:\n    var vida = 100\n    func _init(v):\n        self.vida = v\nvar j1 = Jugador.new(${a})\nvar j2 = Jugador.new(${b})\nprint(j1.vida)\nprint(j2.vida)` };
  } },
  { id: 'clases-17', difficulty: 'medio', title: L('Método que usa condicionales', 'Method that uses conditionals'), build: () => {
    const vida = randInt(0, 100);
    return { prompt: L(`Crea una clase <code>Personaje</code> con una vida (recibida al crearla) y un método que devuelva <code>"Vivo"</code> si la vida es mayor que 0, o <code>"Muerto"</code> si no. Crea un personaje con vida ${vida} y muestra lo que devuelve el método.`, `Create a class <code>Personaje</code> with a health value (received on creation) and a method that returns <code>"Vivo"</code> if health is greater than 0, or <code>"Muerto"</code> otherwise. Create a character with health ${vida} and show what the method returns.`),
      code: `class Personaje:\n    var vida\n    func _init(v):\n        self.vida = v\n    func estado():\n        if self.vida > 0:\n            return "Vivo"\n        else:\n            return "Muerto"\nvar p = Personaje.new(${vida})\nprint(p.estado())` };
  } },
  { id: 'clases-18', difficulty: 'medio', title: L('Clase con campo de tipo array', 'Class with an array field'), build: () => {
    const items = ['espada', 'escudo', 'poción'];
    return { prompt: L(`Crea una clase <code>Mochila</code> con una lista de objetos que empiece con <code>"${items[0]}"</code> y <code>"${items[1]}"</code>. Crea una mochila, agrégale <code>"${items[2]}"</code> a su lista y muestra la lista.`, `Create a class <code>Mochila</code> with a list of objects that starts with <code>"${items[0]}"</code> and <code>"${items[1]}"</code>. Create a backpack, add <code>"${items[2]}"</code> to its list and show the list.`),
      code: `class Mochila:\n    var objetos = ["${items[0]}", "${items[1]}"]\nvar m = Mochila.new()\nm.objetos.append("${items[2]}")\nprint(m.objetos)` };
  } },

  // ---- new dificil (4) ----
  { id: 'clases-19', difficulty: 'dificil', title: L('Herencia con método que llama al del padre parcialmente', 'Inheritance with a method that partially calls the parent\'s'), build: () => {
    const vida = randInt(1, 100);
    return { prompt: L(`Crea una clase <code>Animal</code> con una vida de ${vida} y un método que devuelva <code>Vida: </code> seguido de la vida. Crea una clase <code>Perro</code> que herede de ella y tenga un método que devuelva <code>"Guau"</code>. Crea un perro y muestra primero su descripción y luego su ladrido, cada uno en su línea.`, `Create a class <code>Animal</code> with a health of ${vida} and a method that returns <code>Vida: </code> followed by the health. Create a class <code>Perro</code> that inherits from it and has a method that returns <code>"Guau"</code>. Create a dog and show first its description and then its bark, each on its own line.`),
      code: `class Animal:\n    var vida = ${vida}\n    func describir():\n        return "Vida: " + str(self.vida)\nclass Perro:\n    extends Animal\n    func ladrar():\n        return "Guau"\nvar p = Perro.new()\nprint(p.describir())\nprint(p.ladrar())` };
  } },
  { id: 'clases-20', difficulty: 'dificil', title: L('Clase con método que usa un bucle', 'Class with a method that uses a loop'), build: () => {
    const n = randInt(3, 8);
    return { prompt: L(`Crea una clase <code>Calculadora</code> con un método que reciba un número n y devuelva la suma de 1 a n, calculándola con un bucle. Crea una calculadora y muestra lo que devuelve para ${n}.`, `Create a class <code>Calculadora</code> with a method that takes a number n and returns the sum from 1 to n, computing it with a loop. Create a calculator and show what it returns for ${n}.`),
      code: `class Calculadora:\n    func sumar_hasta(n):\n        var total = 0\n        for i in range(1, n + 1):\n            total += i\n        return total\nvar c = Calculadora.new()\nprint(c.sumar_hasta(${n}))` };
  } },
  { id: 'clases-21', difficulty: 'dificil', title: L('Clase con array de instancias de otra clase', 'Class with an array of instances of another class'), build: () => {
    const vidas = [randInt(1, 100), randInt(1, 100)];
    return { prompt: L(`Crea una clase <code>Enemigo</code> con una vida (recibida al crearla). Crea una lista con dos enemigos de vidas ${vidas[0]} y ${vidas[1]}, y suma la vida de todos recorriendo la lista. Muestra el total.`, `Create a class <code>Enemigo</code> with a health value (received on creation). Create a list with two enemies with health ${vidas[0]} and ${vidas[1]}, and add up everyone's health by going through the list. Show the total.`),
      code: `class Enemigo:\n    var vida\n    func _init(v):\n        self.vida = v\nvar enemigos = [Enemigo.new(${vidas[0]}), Enemigo.new(${vidas[1]})]\nvar total = 0\nfor e in enemigos:\n    total += e.vida\nprint(total)` };
  } },
  { id: 'clases-22', difficulty: 'dificil', title: L('Herencia de tres niveles', 'Three-level inheritance'), build: () => {
    const vida = randInt(1, 100);
    return { prompt: L(`Crea una cadena de herencia: una clase <code>Ser</code> con una vida de ${vida}; una clase <code>Animal</code> que herede de <code>Ser</code> y tenga un método que devuelva <code>"Animal"</code>; y una clase <code>Gato</code> que herede de <code>Animal</code> y tenga un método que devuelva <code>"Miau"</code>. Crea un gato y muestra su vida, su tipo y su sonido, cada uno en su línea.`, `Create an inheritance chain: a class <code>Ser</code> with a health of ${vida}; a class <code>Animal</code> that inherits from <code>Ser</code> and has a method that returns <code>"Animal"</code>; and a class <code>Gato</code> that inherits from <code>Animal</code> and has a method that returns <code>"Miau"</code>. Create a cat and show its health, its type and its sound, each on its own line.`),
      code: `class Ser:\n    var vida = ${vida}\nclass Animal:\n    extends Ser\n    func tipo():\n        return "Animal"\nclass Gato:\n    extends Animal\n    func sonido():\n        return "Miau"\nvar g = Gato.new()\nprint(g.vida)\nprint(g.tipo())\nprint(g.sonido())` };
  } },

  // ---- new experto (6) ----
  { id: 'clases-23', difficulty: 'experto', title: L('Clase con método que usa otro método propio', 'Class with a method that uses another of its own methods'), build: () => {
    const ancho = randInt(2, 10), alto = randInt(2, 10);
    return { prompt: L(`Crea una clase <code>Rectangulo</code> con ancho y alto (recibidos al crearla), un método que devuelva su área y otro que devuelva su perímetro. Crea un rectángulo de ${ancho} × ${alto} y muestra primero su área y luego su perímetro, cada uno en su línea.`, `Create a class <code>Rectangulo</code> with width and height (received on creation), a method that returns its area and another that returns its perimeter. Create a ${ancho} × ${alto} rectangle and show first its area and then its perimeter, each on its own line.`),
      code: `class Rectangulo:\n    var ancho\n    var alto\n    func _init(a, h):\n        self.ancho = a\n        self.alto = h\n    func area():\n        return self.ancho * self.alto\n    func perimetro():\n        return 2 * self.ancho + 2 * self.alto\nvar r = Rectangulo.new(${ancho}, ${alto})\nprint(r.area())\nprint(r.perimetro())` };
  } },
  { id: 'clases-24', difficulty: 'experto', title: L('Clase con campo diccionario', 'Class with a dictionary field'), build: () => {
    const vida = randInt(50, 100), mana = randInt(10, 50);
    return { prompt: L(`Crea una clase <code>Personaje</code> con un diccionario de estadísticas (<code>"vida"</code>: ${vida} y <code>"mana"</code>: ${mana}) y un método que devuelva la suma de sus valores. Crea un personaje y muestra ese total.`, `Create a class <code>Personaje</code> with a stats dictionary (<code>"vida"</code>: ${vida} and <code>"mana"</code>: ${mana}) and a method that returns the sum of its values. Create a character and show that total.`),
      code: `class Personaje:\n    var stats = {"vida": ${vida}, "mana": ${mana}}\n    func total():\n        var suma = 0\n        for v in self.stats.values():\n            suma += v\n        return suma\nvar p = Personaje.new()\nprint(p.total())` };
  } },
  { id: 'clases-25', difficulty: 'experto', title: L('Polimorfismo simple con array de distintas clases', 'Simple polymorphism with an array of different classes'), build: () => {
    return { prompt: L(`Crea una clase <code>Animal</code> con un método que devuelva <code>"..."</code>, y dos clases que heredan de ella: <code>Gato</code> (devuelve <code>"Miau"</code>) y <code>Perro</code> (devuelve <code>"Guau"</code>). Crea una lista con un gato y un perro (en ese orden) y muestra el sonido de cada uno recorriéndola.`, `Create a class <code>Animal</code> with a method that returns <code>"..."</code>, and two classes that inherit from it: <code>Gato</code> (returns <code>"Miau"</code>) and <code>Perro</code> (returns <code>"Guau"</code>). Create a list with a cat and a dog (in that order) and show each one's sound by going through it.`),
      code: `class Animal:\n    func sonido():\n        return "..."\nclass Gato:\n    extends Animal\n    func sonido():\n        return "Miau"\nclass Perro:\n    extends Animal\n    func sonido():\n        return "Guau"\nvar animales = [Gato.new(), Perro.new()]\nfor a in animales:\n    print(a.sonido())` };
  } },
  { id: 'clases-26', difficulty: 'experto', title: L('Clase usada dentro de una función', 'Class used inside a function'), build: () => {
    const n = randInt(3, 5);
    return { prompt: L(`Crea una clase <code>Jugador</code> con una vida de 100. Crea una función que reciba un número n y devuelva un array con n jugadores (construido con un bucle). Muestra cuántos jugadores devuelve para n = ${n}.`, `Create a class <code>Jugador</code> with a health of 100. Create a function that takes a number n and returns an array with n players (built with a loop). Show how many players it returns for n = ${n}.`),
      code: `class Jugador:\n    var vida = 100\nfunc crear_equipo(n):\n    var equipo = []\n    for i in range(n):\n        equipo.append(Jugador.new())\n    return equipo\nprint(crear_equipo(${n}).size())` };
  } },
  { id: 'clases-27', difficulty: 'experto', title: L('Clase con método que retorna otra instancia', 'Class with a method that returns another instance'), build: () => {
    const x = randInt(1, 10), y = randInt(1, 10);
    return { prompt: L(`Crea una clase <code>Punto</code> con coordenadas x e y (recibidas al crearla) y un método que devuelva un punto nuevo con las mismas coordenadas (una copia). Crea un punto en (${x}, ${y}), haz su copia y muestra la x y luego la y de la copia, cada una en su línea.`, `Create a class <code>Punto</code> with x and y coordinates (received on creation) and a method that returns a new point with the same coordinates (a copy). Create a point at (${x}, ${y}), make its copy and show the copy's x and then its y, each on its own line.`),
      code: `class Punto:\n    var x\n    var y\n    func _init(px, py):\n        self.x = px\n        self.y = py\n    func duplicar():\n        return Punto.new(self.x, self.y)\nvar p1 = Punto.new(${x}, ${y})\nvar p2 = p1.duplicar()\nprint(p2.x)\nprint(p2.y)` };
  } },
  { id: 'clases-28', difficulty: 'experto', title: L('Clase con validación en el constructor', 'Class with validation in the constructor'), build: () => {
    const v = randInt(-20, 150);
    return { prompt: L(`Crea una clase <code>Personaje</code> con una vida que, al crearla, se limite al rango de 0 a 100 (si el valor recibido es menor que 0 queda en 0; si es mayor que 100 queda en 100). Crea un personaje con vida ${v} y muestra su vida.`, `Create a class <code>Personaje</code> with a health value that, on creation, is limited to the range 0 to 100 (if the received value is below 0 it becomes 0; if it is above 100 it becomes 100). Create a character with health ${v} and show its health.`),
      code: `class Personaje:\n    var vida\n    func _init(v):\n        self.vida = max(0, min(v, 100))\nvar p = Personaje.new(${v})\nprint(p.vida)` };
  } },

  // ---- new maestro (6) ----
  { id: 'clases-29', difficulty: 'maestro', title: L('Sistema de combate entre dos clases', 'Combat system between two classes'), build: () => {
    const vidaA = randInt(50, 100), vidaB = randInt(50, 100), dano = randInt(10, 30);
    return { prompt: L(`Crea una clase <code>Luchador</code> con un nombre y una vida (recibidos al crearla) y un método que ataque a otro luchador restándole una cantidad de vida. Crea a <code>"A"</code> con vida ${vidaA} y a <code>"B"</code> con vida ${vidaB}. Haz que A ataque a B con un daño de ${dano} y muestra la vida de B.`, `Create a class <code>Luchador</code> with a name and a health value (received on creation) and a method that attacks another fighter by subtracting an amount of health. Create <code>"A"</code> with health ${vidaA} and <code>"B"</code> with health ${vidaB}. Make A attack B with ${dano} damage and show B's health.`),
      code: `class Luchador:\n    var nombre\n    var vida\n    func _init(n, v):\n        self.nombre = n\n        self.vida = v\n    func atacar(objetivo, dano):\n        objetivo.vida -= dano\nvar a = Luchador.new("A", ${vidaA})\nvar b = Luchador.new("B", ${vidaB})\na.atacar(b, ${dano})\nprint(b.vida)` };
  } },
  { id: 'clases-30', difficulty: 'maestro', title: L('Herencia con sobrescritura parcial y llamada condicional', 'Inheritance with partial overriding and a conditional call'), build: () => {
    const idx = randInt(0, 1);
    const clase = idx === 0 ? 'Mago' : 'Guerrero';
    return { prompt: L(`Crea una clase <code>Personaje</code> con un método de ataque que devuelva <code>"Ataque básico"</code>. Crea una clase <code>Mago</code> que herede de ella y cambie el ataque para devolver <code>"Bola de fuego"</code>, y una clase <code>Guerrero</code> que herede sin cambiarlo. Crea un objeto de la clase <code>${clase}</code> y muestra su ataque.`, `Create a class <code>Personaje</code> with an attack method that returns <code>"Ataque básico"</code>. Create a class <code>Mago</code> that inherits from it and overrides the attack to return <code>"Bola de fuego"</code>, and a class <code>Guerrero</code> that inherits without overriding it. Create an object of class <code>${clase}</code> and show its attack.`),
      code: `class Personaje:\n    func atacar():\n        return "Ataque básico"\nclass Mago:\n    extends Personaje\n    func atacar():\n        return "Bola de fuego"\nclass Guerrero:\n    extends Personaje\nvar p = ${clase}.new()\nprint(p.atacar())` };
  } },
  { id: 'clases-31', difficulty: 'maestro', title: L('Clase con acumulador y filtro sobre instancias', 'Class with an accumulator and a filter over instances'), build: () => {
    const vidas = [randInt(1, 100), randInt(1, 100), randInt(1, 100), randInt(1, 100)];
    return { prompt: L(`Crea una clase <code>Enemigo</code> con una vida (recibida al crearla) y una función que diga si un enemigo está vivo (vida mayor que 0). Crea una lista de cuatro enemigos con vidas ${vidas[0]}, ${vidas[1]}, ${vidas[2]} y ${vidas[3]}. Muestra cuántos están vivos (filtrando la lista).`, `Create a class <code>Enemigo</code> with a health value (received on creation) and a function that tells whether an enemy is alive (health greater than 0). Create a list of four enemies with health ${vidas[0]}, ${vidas[1]}, ${vidas[2]} and ${vidas[3]}. Show how many are alive (filtering the list).`),
      code: `class Enemigo:\n    var vida\n    func _init(v):\n        self.vida = v\nfunc esta_vivo(e):\n    return e.vida > 0\nvar enemigos = [Enemigo.new(${vidas[0]}), Enemigo.new(${vidas[1]}), Enemigo.new(${vidas[2]}), Enemigo.new(${vidas[3]})]\nprint(enemigos.filter(esta_vivo).size())` };
  } },
  { id: 'clases-32', difficulty: 'maestro', title: L('Sistema de niveles con match dentro de un método', 'Level system with match inside a method'), build: () => {
    const exp = randInt(0, 300);
    return { prompt: L(`Crea una clase <code>Personaje</code> con una experiencia (recibida al crearla) y un método que devuelva su nivel según los cientos de experiencia (división entera entre 100): 0 → nivel 1, 1 → nivel 2, cualquier otro valor → nivel 3. Usa selección por casos. Crea un personaje con experiencia ${exp} y muestra su nivel.`, `Create a class <code>Personaje</code> with an experience value (received on creation) and a method that returns its level according to the hundreds of experience (integer division by 100): 0 → level 1, 1 → level 2, any other value → level 3. Use case selection. Create a character with experience ${exp} and show its level.`),
      code: `class Personaje:\n    var experiencia\n    func _init(e):\n        self.experiencia = e\n    func nivel():\n        match self.experiencia / 100:\n            0:\n                return 1\n            1:\n                return 2\n            _:\n                return 3\nvar p = Personaje.new(${exp})\nprint(p.nivel())` };
  } },
  { id: 'clases-33', difficulty: 'maestro', title: L('Composición: una clase que contiene instancias de otra', 'Composition: a class that contains instances of another'), build: () => {
    const nombres = ['Ana', 'Kai', 'Sol'];
    return { prompt: L(`Crea una clase <code>Jugador</code> con un nombre (recibido al crearla) y una clase <code>Equipo</code> con una lista de miembros, un método para agregar un jugador y otro que muestre el nombre de cada miembro recorriendo la lista. Crea un equipo, agrégale a <code>"${nombres[0]}"</code> y a <code>"${nombres[1]}"</code>, y muestra la lista de miembros.`, `Create a class <code>Jugador</code> with a name (received on creation) and a class <code>Equipo</code> with a list of members, a method to add a player and another that shows each member's name by going through the list. Create a team, add <code>"${nombres[0]}"</code> and <code>"${nombres[1]}"</code> to it, and show the list of members.`),
      code: `class Jugador:\n    var nombre\n    func _init(n):\n        self.nombre = n\nclass Equipo:\n    var miembros = []\n    func agregar(j):\n        self.miembros.append(j)\n    func listar():\n        for m in self.miembros:\n            print(m.nombre)\nvar e = Equipo.new()\ne.agregar(Jugador.new("${nombres[0]}"))\ne.agregar(Jugador.new("${nombres[1]}"))\ne.listar()` };
  } },
  { id: 'clases-34', difficulty: 'maestro', title: L('Clase con método recursivo', 'Class with a recursive method'), build: () => {
    const n = randInt(3, 7);
    return { prompt: L(`Crea una clase <code>Matematica</code> con un método recursivo que calcule el factorial de un número (caso base: si es 1 o menos, devuelve 1; si no, lo multiplica por el factorial del anterior). Crea un objeto y muestra el factorial de ${n}.`, `Create a class <code>Matematica</code> with a recursive method that computes the factorial of a number (base case: if it is 1 or less, return 1; otherwise multiply it by the factorial of the previous one). Create an object and show the factorial of ${n}.`),
      code: `class Matematica:\n    func factorial(n):\n        if n <= 1:\n            return 1\n        return n * self.factorial(n - 1)\nvar m = Matematica.new()\nprint(m.factorial(${n}))` };
  } },
];

const senalesGenerators = [
  // ---- migrated originals ----
  { id: 'senales-1', difficulty: 'facil', title: L('Declarar y emitir', 'Declaring and emitting'), build: () => ({
    prompt: L(`Declara una señal <code>saludo</code> y una función que muestre <code>Hola!</code>. Conecta la función a la señal y emítela.`, `Declare a signal <code>saludo</code> and a function that shows <code>Hola!</code>. Connect the function to the signal and emit it.`),
    code: 'signal saludo\nfunc on_saludo():\n    print("Hola!")\nsaludo.connect(on_saludo)\nsaludo.emit()' }) },
  { id: 'senales-2', difficulty: 'medio', title: L('Señal con argumento', 'Signal with an argument'), build: () => ({
    prompt: L(`Declara una señal <code>puntos_sumados</code> que lleve una cantidad, y una función que reciba esa cantidad y muestre <code>Sumaste 50 puntos</code> (con la cantidad que llegue). Conéctala y emite la señal con 50.`, `Declare a signal <code>puntos_sumados</code> that carries an amount, and a function that receives that amount and shows <code>Sumaste 50 puntos</code> (with the amount received). Connect it and emit the signal with 50.`),
    code: 'signal puntos_sumados\nfunc on_puntos(cantidad):\n    print("Sumaste ", cantidad, " puntos")\npuntos_sumados.connect(on_puntos)\npuntos_sumados.emit(50)' }) },
  { id: 'senales-3', difficulty: 'medio', title: L('Dos escuchas para la misma señal', 'Two listeners for the same signal'), build: () => ({
    prompt: L(`Declara una señal <code>aviso</code> y dos funciones: una que muestre <code>Escucha 1</code> y otra que muestre <code>Escucha 2</code>. Conecta ambas a la señal (en ese orden) y emítela una sola vez.`, `Declare a signal <code>aviso</code> and two functions: one that shows <code>Escucha 1</code> and another that shows <code>Escucha 2</code>. Connect both to the signal (in that order) and emit it just once.`),
    code: 'signal aviso\nfunc f1():\n    print("Escucha 1")\nfunc f2():\n    print("Escucha 2")\naviso.connect(f1)\naviso.connect(f2)\naviso.emit()' }) },
  { id: 'senales-4', difficulty: 'dificil', title: L('Señal disparada condicionalmente', 'Conditionally triggered signal'), build: () => ({
    prompt: L(`Declara una señal <code>murio</code> y una variable <code>vida</code> con valor 10. Crea una función que reciba un daño, se lo reste a la vida y emita la señal si la vida llega a 0 o menos. Conecta la señal a una función que muestre <code>Game Over</code>. Aplica un daño de 15.`, `Declare a signal <code>murio</code> and a variable <code>vida</code> with value 10. Create a function that takes damage, subtracts it from the health and emits the signal if health reaches 0 or less. Connect the signal to a function that shows <code>Game Over</code>. Apply 15 damage.`),
    code: 'signal murio\nvar vida = 10\nfunc on_murio():\n    print("Game Over")\nmurio.connect(on_murio)\nfunc recibir_dano(cantidad):\n    vida -= cantidad\n    if vida <= 0:\n        murio.emit()\nrecibir_dano(15)' }) },

  // ---- new facil (3) ----
  { id: 'senales-5', difficulty: 'facil', title: L('Señal sin escuchas', 'Signal with no listeners'), build: () => {
    return { prompt: L(`Declara una señal <code>alerta</code> y emítela sin haberla conectado a nada (no debe mostrar nada ni dar error). Después muestra <code>Fin</code>.`, `Declare a signal <code>alerta</code> and emit it without having connected it to anything (it must show nothing and cause no error). Then show <code>Fin</code>.`),
      code: `signal alerta\nalerta.emit()\nprint("Fin")` };
  } },
  { id: 'senales-6', difficulty: 'facil', title: L('Emitir una señal con texto', 'Emitting a signal with text'), build: () => {
    const msg = pickRandom(['Nivel completado', 'Nuevo récord', 'Objeto encontrado']);
    return { prompt: L(`Declara una señal <code>evento</code> y una función que muestre <code>${msg}</code>. Conecta la función a la señal y emítela.`, `Declare a signal <code>evento</code> and a function that shows <code>${msg}</code>. Connect the function to the signal and emit it.`),
      code: `signal evento\nfunc on_evento():\n    print("${msg}")\nevento.connect(on_evento)\nevento.emit()` };
  } },
  { id: 'senales-7', difficulty: 'facil', title: L('Señal con un número', 'Signal with a number'), build: () => {
    const n = randInt(1, 100);
    return { prompt: L(`Declara una señal <code>numero_recibido</code> que lleve un número y una función que muestre el doble del número recibido. Conéctala y emite la señal con ${n}.`, `Declare a signal <code>numero_recibido</code> that carries a number and a function that shows double the received number. Connect it and emit the signal with ${n}.`),
      code: `signal numero_recibido\nfunc on_numero(n):\n    print(n * 2)\nnumero_recibido.connect(on_numero)\nnumero_recibido.emit(${n})` };
  } },

  // ---- new medio (2) ----
  { id: 'senales-8', difficulty: 'medio', title: L('Señal con dos argumentos', 'Signal with two arguments'), build: () => {
    const nombre = pickRandom(['Ana', 'Kai']); const puntos = randInt(1, 100);
    return { prompt: L(`Declara una señal <code>jugador_gano</code> que lleve un nombre y unos puntos, y una función que muestre <code>${nombre} ganó con ${puntos} puntos</code> con los valores recibidos. Conéctala y emite la señal con <code>"${nombre}"</code> y ${puntos}.`, `Declare a signal <code>jugador_gano</code> that carries a name and some points, and a function that shows <code>${nombre} ganó con ${puntos} puntos</code> using the received values. Connect it and emit the signal with <code>"${nombre}"</code> and ${puntos}.`),
      code: `signal jugador_gano\nfunc on_gano(nombre, puntos):\n    print(nombre, " ganó con ", puntos, " puntos")\njugador_gano.connect(on_gano)\njugador_gano.emit("${nombre}", ${puntos})` };
  } },
  { id: 'senales-9', difficulty: 'medio', title: L('Emitir una señal dentro de un for', 'Emitting a signal inside a for loop'), build: () => {
    const n = randInt(3, 5);
    return { prompt: L(`Declara una señal <code>contador_actualizado</code> que lleve un valor, y una función que muestre <code>Contador: </code> seguido del valor. Conéctala y emite la señal con los números del 1 al ${n}, uno por vuelta de un bucle.`, `Declare a signal <code>contador_actualizado</code> that carries a value, and a function that shows <code>Contador: </code> followed by the value. Connect it and emit the signal with the numbers from 1 to ${n}, one per loop turn.`),
      code: `signal contador_actualizado\nfunc on_contador(valor):\n    print("Contador: " + str(valor))\ncontador_actualizado.connect(on_contador)\nfor i in range(1, ${n + 1}):\n    contador_actualizado.emit(i)` };
  } },

  // ---- new dificil (3) ----
  { id: 'senales-10', difficulty: 'dificil', title: L('Señal disparada según una condición compleja', 'Signal triggered by a complex condition'), build: () => {
    const hp = randInt(0, 100); const escudo = pickRandom([true, false]);
    return { prompt: L(`Declara una señal <code>peligro</code> conectada a una función que muestre <code>¡Cuidado!</code>. Guarda hp = ${hp} y escudo = <code>${escudo}</code>. Emite la señal solo si el hp es menor que 30 <b>y además</b> no hay escudo.`, `Declare a signal <code>peligro</code> connected to a function that shows <code>¡Cuidado!</code>. Store hp = ${hp} and shield = <code>${escudo}</code>. Emit the signal only if hp is below 30 <b>and</b> there is no shield.`),
      code: `signal peligro\nfunc on_peligro():\n    print("¡Cuidado!")\npeligro.connect(on_peligro)\nvar hp = ${hp}\nvar escudo = ${escudo}\nif hp < 30 and not escudo:\n    peligro.emit()` };
  } },
  { id: 'senales-11', difficulty: 'dificil', title: L('Señal que recorre un array antes de emitir', 'Signal that loops over an array before emitting'), build: () => {
    const arr = Array.from({ length: 5 }, () => randInt(1, 20));
    const umbral = randInt(30, 60);
    return { prompt: L(`Declara una señal <code>limite_alcanzado</code> que lleve un total, conectada a una función que muestre <code>Total alcanzado: </code> seguido del total. Guarda la lista <code>[${arr.join(', ')}]</code> y recórrela sumando valores; apenas la suma supere ${umbral}, emite la señal con esa suma y deja de recorrer.`, `Declare a signal <code>limite_alcanzado</code> that carries a total, connected to a function that shows <code>Total alcanzado: </code> followed by the total. Store the list <code>[${arr.join(', ')}]</code> and go through it adding values; as soon as the sum exceeds ${umbral}, emit the signal with that sum and stop going through the list.`),
      code: `signal limite_alcanzado\nfunc on_limite(total):\n    print("Total alcanzado: " + str(total))\nlimite_alcanzado.connect(on_limite)\nvar numeros = [${arr.join(', ')}]\nvar suma = 0\nfor n in numeros:\n    suma += n\n    if suma > ${umbral}:\n        limite_alcanzado.emit(suma)\n        break` };
  } },
  { id: 'senales-12', difficulty: 'dificil', title: L('Señal con match dentro del handler', 'Signal with match inside the handler'), build: () => {
    const nivel = randInt(1, 3);
    return { prompt: L(`Declara una señal <code>cambio_nivel</code> que lleve un número, y una función que, con selección por casos, muestre <code>Fácil</code>, <code>Medio</code> o <code>Difícil</code> si el número es 1, 2 o 3. Conéctala y emite la señal con ${nivel}.`, `Declare a signal <code>cambio_nivel</code> that carries a number, and a function that, using case selection, shows <code>Fácil</code>, <code>Medio</code> or <code>Difícil</code> if the number is 1, 2 or 3. Connect it and emit the signal with ${nivel}.`),
      code: `signal cambio_nivel\nfunc on_cambio(n):\n    match n:\n        1:\n            print("Fácil")\n        2:\n            print("Medio")\n        3:\n            print("Difícil")\ncambio_nivel.connect(on_cambio)\ncambio_nivel.emit(${nivel})` };
  } },

  // ---- new experto (4) ----
  { id: 'senales-13', difficulty: 'experto', title: L('Señal que actualiza una instancia de clase', 'Signal that updates a class instance'), build: () => {
    const dano = randInt(10, 40);
    return { prompt: L(`Declara una señal <code>atacado</code> que lleve una cantidad. Crea una clase <code>Personaje</code> con una vida de 100 y un método que le reste una cantidad, y crea un personaje <code>p</code>. Crea una función conectada a la señal que le aplique ese daño a <code>p</code> (usando <code>p</code> como variable global). Emite la señal con ${dano} y muestra la vida de <code>p</code>.`, `Declare a signal <code>atacado</code> that carries an amount. Create a class <code>Personaje</code> with a health of 100 and a method that subtracts an amount from it, and create a character <code>p</code>. Create a function connected to the signal that applies that damage to <code>p</code> (using <code>p</code> as a global variable). Emit the signal with ${dano} and show <code>p</code>'s health.`),
      code: `signal atacado\nclass Personaje:\n    var vida = 100\n    func recibir(cantidad):\n        self.vida -= cantidad\nvar p = Personaje.new()\nfunc on_atacado(cantidad):\n    p.recibir(cantidad)\natacado.connect(on_atacado)\natacado.emit(${dano})\nprint(p.vida)` };
  } },
  { id: 'senales-14', difficulty: 'experto', title: L('Señal que actualiza un diccionario', 'Signal that updates a dictionary'), build: () => {
    const inicial = randInt(0, 50);
    return { prompt: L(`Declara una señal <code>moneda_ganada</code> que lleve una cantidad y un diccionario <code>jugador</code> con <code>"oro"</code>: ${inicial}. Crea una función conectada a la señal que sume esa cantidad al oro del jugador. Emite la señal con 25 y muestra el oro del jugador.`, `Declare a signal <code>moneda_ganada</code> that carries an amount and a dictionary <code>jugador</code> with <code>"oro"</code>: ${inicial}. Create a function connected to the signal that adds that amount to the player's gold. Emit the signal with 25 and show the player's gold.`),
      code: `signal moneda_ganada\nvar jugador = {"oro": ${inicial}}\nfunc on_moneda(cantidad):\n    jugador["oro"] += cantidad\nmoneda_ganada.connect(on_moneda)\nmoneda_ganada.emit(25)\nprint(jugador["oro"])` };
  } },
  { id: 'senales-15', difficulty: 'experto', title: L('Cadena de señales (una emite a otra)', 'Signal chain (one emits another)'), build: () => {
    return { prompt: L(`Declara dos señales, <code>fase1</code> y <code>fase2</code>. Crea una función conectada a <code>fase1</code> que muestre <code>Fase 1 completa</code> y luego emita <code>fase2</code>, y otra conectada a <code>fase2</code> que muestre <code>Fase 2 iniciada</code>. Emite <code>fase1</code>.`, `Declare two signals, <code>fase1</code> and <code>fase2</code>. Create a function connected to <code>fase1</code> that shows <code>Fase 1 completa</code> and then emits <code>fase2</code>, and another connected to <code>fase2</code> that shows <code>Fase 2 iniciada</code>. Emit <code>fase1</code>.`),
      code: `signal fase1\nsignal fase2\nfunc iniciar_fase2():\n    print("Fase 1 completa")\n    fase2.emit()\nfunc on_fase2():\n    print("Fase 2 iniciada")\nfase1.connect(iniciar_fase2)\nfase2.connect(on_fase2)\nfase1.emit()` };
  } },
  { id: 'senales-16', difficulty: 'experto', title: L('Señal con acumulador entre varias emisiones', 'Signal with an accumulator across several emissions'), build: () => {
    const emisiones = [randInt(1, 20), randInt(1, 20), randInt(1, 20)];
    return { prompt: L(`Declara una señal <code>dano_recibido</code> que lleve una cantidad y una variable global <code>vida_total = 100</code>. Crea una función conectada a la señal que reste el daño y muestre <code>Vida: </code> seguido de la vida restante. Emite la señal tres veces seguidas con daños de ${emisiones[0]}, ${emisiones[1]} y ${emisiones[2]}.`, `Declare a signal <code>dano_recibido</code> that carries an amount and a global variable <code>vida_total = 100</code>. Create a function connected to the signal that subtracts the damage and shows <code>Vida: </code> followed by the remaining health. Emit the signal three times in a row with damages of ${emisiones[0]}, ${emisiones[1]} and ${emisiones[2]}.`),
      code: `signal dano_recibido\nvar vida_total = 100\nfunc on_dano(cantidad):\n    vida_total -= cantidad\n    print("Vida: " + str(vida_total))\ndano_recibido.connect(on_dano)\ndano_recibido.emit(${emisiones[0]})\ndano_recibido.emit(${emisiones[1]})\ndano_recibido.emit(${emisiones[2]})` };
  } },

  // ---- new maestro (4) ----
  { id: 'senales-17', difficulty: 'maestro', title: L('Sistema de eventos con múltiples señales y clase', 'Event system with multiple signals and a class'), build: () => {
    const vida = randInt(30, 100); const dano = randInt(31, 100);
    return { prompt: L(`Declara una señal <code>murio</code> conectada a una función que muestre <code>Game Over</code>. Crea una clase <code>Personaje</code> con una vida (recibida al crearla) y un método que reste una cantidad y devuelva la vida resultante. Crea un personaje con vida ${vida}; si al recibir ${dano} de daño su vida queda en 0 o menos, emite la señal.`, `Declare a signal <code>murio</code> connected to a function that shows <code>Game Over</code>. Create a class <code>Personaje</code> with a health value (received on creation) and a method that subtracts an amount and returns the resulting health. Create a character with health ${vida}; if after taking ${dano} damage its health is 0 or less, emit the signal.`),
      code: `signal murio\nfunc on_murio():\n    print("Game Over")\nmurio.connect(on_murio)\nclass Personaje:\n    var vida\n    func _init(v):\n        self.vida = v\n    func recibir_dano(cantidad):\n        self.vida -= cantidad\n        return self.vida\nvar p = Personaje.new(${vida})\nif p.recibir_dano(${dano}) <= 0:\n    murio.emit()` };
  } },
  { id: 'senales-18', difficulty: 'maestro', title: L('Señal que recorre un array de jugadores', 'Signal that loops over an array of players'), build: () => {
    const vidas = [randInt(1, 100), randInt(1, 100), randInt(1, 100)];
    return { prompt: L(`Declara una señal <code>todos_muertos</code> conectada a una función que muestre <code>Fin de la partida</code>. Guarda la lista de vidas <code>[${vidas.join(', ')}]</code> y recórrela para saber si alguien sigue vivo (vida mayor que 0). Si nadie está vivo, emite la señal.`, `Declare a signal <code>todos_muertos</code> connected to a function that shows <code>Fin de la partida</code>. Store the list of health values <code>[${vidas.join(', ')}]</code> and go through it to find out whether anyone is still alive (health greater than 0). If nobody is alive, emit the signal.`),
      code: `signal todos_muertos\nfunc on_todos():\n    print("Fin de la partida")\ntodos_muertos.connect(on_todos)\nvar vidas = [${vidas.join(', ')}]\nvar alguien_vivo = false\nfor v in vidas:\n    if v > 0:\n        alguien_vivo = true\nif not alguien_vivo:\n    todos_muertos.emit()` };
  } },
  { id: 'senales-19', difficulty: 'maestro', title: L('Máquina de estados simple con señales', 'Simple state machine with signals'), build: () => {
    const estadoInicial = pickRandom(['idle', 'corriendo']);
    return { prompt: L(`Declara una señal <code>cambio_estado</code> que lleve un texto y una variable global <code>estado = "${estadoInicial}"</code>. Crea una función conectada a la señal que cambie el estado al nuevo valor y muestre <code>Nuevo estado: </code> seguido del estado. Emite la señal con <code>"saltando"</code>.`, `Declare a signal <code>cambio_estado</code> that carries a text and a global variable <code>estado = "${estadoInicial}"</code>. Create a function connected to the signal that changes the state to the new value and shows <code>Nuevo estado: </code> followed by the state. Emit the signal with <code>"saltando"</code>.`),
      code: `signal cambio_estado\nvar estado = "${estadoInicial}"\nfunc on_cambio(nuevo):\n    estado = nuevo\n    print("Nuevo estado: " + estado)\ncambio_estado.connect(on_cambio)\ncambio_estado.emit("saltando")` };
  } },
  { id: 'senales-20', difficulty: 'maestro', title: L('Señal con múltiples escuchas y efectos distintos', 'Signal with multiple listeners and different effects'), build: () => {
    const puntos = randInt(10, 100);
    return { prompt: L(`Declara una señal <code>puntos_ganados</code> que lleve unos puntos, y dos variables globales <code>total = 0</code> y <code>eventos = 0</code>. Crea dos funciones: una que sume los puntos recibidos al total y otra que sume 1 a los eventos. Conecta ambas a la señal y emítela con ${puntos}. Muestra el total y luego los eventos, cada uno en su línea.`, `Declare a signal <code>puntos_ganados</code> that carries some points, and two global variables <code>total = 0</code> and <code>eventos = 0</code>. Create two functions: one that adds the received points to the total and another that adds 1 to the events. Connect both to the signal and emit it with ${puntos}. Show the total and then the events, each on its own line.`),
      code: `signal puntos_ganados\nvar total = 0\nvar eventos = 0\nfunc acumular(p):\n    total += p\nfunc contar(p):\n    eventos += 1\npuntos_ganados.connect(acumular)\npuntos_ganados.connect(contar)\npuntos_ganados.emit(${puntos})\nprint(total)\nprint(eventos)` };
  } },
];

const EXERCISES = {
  variables: { label: 'Variables', generators: variablesGenerators },
  condicionales: { label: L('Condicionales', 'Conditionals'), generators: condicionalesGenerators },
  bucles: { label: L('Bucles', 'Loops'), generators: buclesGenerators },
  funciones: { label: L('Funciones', 'Functions'), generators: funcionesGenerators },
  funciones2d: { label: L('Funciones 2D', '2D functions'), generators: funciones2dGenerators },
  vector2: { label: L('Vector2 y matemática', 'Vector2 and math'), generators: vector2Generators },
  godot4: { label: L('Godot 4: tipos y arranque', 'Godot 4: types and startup'), generators: godot4Generators },
  arrays: { label: 'Arrays', generators: arraysGenerators },
  diccionarios: { label: L('Diccionarios', 'Dictionaries'), generators: diccionariosGenerators },
  tipado: { label: L('Tipado, const y enum', 'Typing, const and enum'), generators: tipadoGenerators },
  clases: { label: L('Clases', 'Classes'), generators: clasesGenerators },
  senales: { label: L('Señales', 'Signals'), generators: senalesGenerators },
};

const DIFFICULTY_LABEL = { facil: L('🟢 Fácil', '🟢 Easy'), medio: L('🟡 Medio', '🟡 Medium'), dificil: L('🔴 Difícil', '🔴 Hard'), experto: L('🟣 Experto', '🟣 Expert'), maestro: L('⚫ Maestro', '⚫ Master') };

const exerciseModeEl = document.getElementById('exerciseMode');
const predictOptionsEl = document.getElementById('predictOptions');
const exerciseTopicEl = document.getElementById('exerciseTopic');
const exerciseDifficultyEl = document.getElementById('exerciseDifficulty');
const exerciseBtnEl = document.getElementById('exerciseBtn');
const quickExerciseBtnEl = document.getElementById('quickExerciseBtn');
const exercisePanelEl = document.getElementById('exercisePanel');
const exerciseTopicLabelEl = document.getElementById('exerciseTopicLabel');
const exerciseDiffLabelEl = document.getElementById('exerciseDiffLabel');
const exerciseTitleEl = document.getElementById('exerciseTitle');
const exerciseSolvedBadgeEl = document.getElementById('exerciseSolvedBadge');
const exercisePromptEl = document.getElementById('exercisePrompt');
const exerciseResultEl = document.getElementById('exerciseResult');
const verifyBtnEl = document.getElementById('verifyBtn');
const closeExerciseBtnEl = document.getElementById('closeExerciseBtn');
const statProgressTextEl = document.getElementById('statProgressText');
const statStreakEl = document.getElementById('statStreak');
const resetProgressBtnEl = document.getElementById('resetProgressBtn');
const favBtnEl = document.getElementById('favBtn');
const favoritesListEl = document.getElementById('favoritesList');

// ---- progress / streak persistence ----
const LS_SOLVED = 'gdconsola_solved_v1';
const LS_STREAK = 'gdconsola_streak_v1';
const LS_BEST = 'gdconsola_best_streak_v1';

// ---- favoritos ⭐: ejercicios guardados para practicarlos después ----
// Cada favorito guarda el ejercicio tal cual (los de "escribir" son aleatorios: así se vuelve
// a abrir EL MISMO y no otra variante). Es independiente del progreso: "reiniciar progreso" no los borra.
const LS_FAVORITES = L('gdconsola_favorites_v1', 'gdconsola_favorites_en_v1');   // favoritos separados por idioma
const FAV_KEY = '__fav__';   // valor de la opción "⭐ Favoritos" del selector de temas
function loadFavorites() {
  try {
    const list = JSON.parse(localStorage.getItem(LS_FAVORITES) || '[]');
    return Array.isArray(list) ? list.filter(f => f && f.key && f.mode && f.exercise) : [];
  } catch (e) { return []; }
}
let favorites = loadFavorites();
let lastFavKey = null;
function saveFavorites() {
  try { localStorage.setItem(LS_FAVORITES, JSON.stringify(favorites)); } catch (e) { /* storage unavailable */ }
}
function hashStr(str) {
  let h = 5381;
  for (let i = 0; i < str.length; i++) h = ((h << 5) + h + str.charCodeAt(i)) | 0;
  return (h >>> 0).toString(36);
}
// "escribir" genera variantes al azar de un mismo ejercicio (mismo id): se distinguen por su código
function exerciseFavKey(mode, ex) {
  return mode === 'write' ? `${mode}:${ex.id}:${hashStr(ex.code || ex.prompt || '')}` : `${mode}:${ex.id}`;
}
function favoritesFor(mode) { return favorites.filter(f => f.mode === mode); }

function lsGetSet(key) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? new Set(JSON.parse(raw)) : new Set();
  } catch (e) { return new Set(); }
}
function lsSaveSet(key, set) {
  try { localStorage.setItem(key, JSON.stringify(Array.from(set))); } catch (e) { /* storage unavailable */ }
}
function lsGetNum(key) {
  try { return parseInt(localStorage.getItem(key) || '0', 10) || 0; } catch (e) { return 0; }
}
function lsSaveNum(key, val) {
  try { localStorage.setItem(key, String(val)); } catch (e) { /* storage unavailable */ }
}

// ---- guardar también EN QUÉ ejercicio estabas (tema, dificultad, modo, y
// el ejercicio ya generado tal cual, para no "re-tirar los dados" al volver) ----
const LS_EXERCISE_STATE = L('gdconsola_exercise_state_v1', 'gdconsola_exercise_state_en_v1');

function saveExerciseState() {
  try {
    if (!currentExercise || !exercisePanelEl.classList.contains('visible')) {
      localStorage.removeItem(LS_EXERCISE_STATE);
      return;
    }
    const dataset = activeDataset();
    const topic = dataset[currentTopicKey];
    localStorage.setItem(LS_EXERCISE_STATE, JSON.stringify({
      mode: exerciseMode,
      topicKey: currentTopicKey,
      topicLabel: topic ? topic.label : '',
      difficultyFilter: exerciseDifficultyEl.value,
      exercise: currentExercise,
      solutionViewed,
    }));
  } catch (e) { /* storage unavailable */ }
}

function clearExerciseState() {
  try { localStorage.removeItem(LS_EXERCISE_STATE); } catch (e) { /* storage unavailable */ }
}

// El ejercicio guardado pudo calcularse con una versión anterior del intérprete (otro formato
// de salida, por ejemplo 5 en vez de 5.0). Lo refrescamos para que "Verificar" compare con lo
// que imprime el intérprete actual: en "escribir" se recalcula lo esperado y en "error"/"predice"
// se toma la versión vigente del ejercicio.
function refreshSavedExercise(mode, ex) {
  try {
    if (mode === 'write') {
      if (ex.code) return { ...ex, expected: computeExpected(ex.code) };
    } else {
      const bank = mode === 'bug' ? EXERCISES_BUG : EXERCISES_PREDICT;
      for (const topic of Object.values(bank)) {
        const fresh = topic.items.find(it => it.id === ex.id);
        if (fresh) return fresh;
      }
    }
  } catch (e) { /* si algo falla, usamos el ejercicio tal como se guardó */ }
  return ex;
}

// Vuelve a mostrar el mismo ejercicio (con el mismo enunciado/respuesta
// esperada) que estaba abierto cuando se cerró la página, en vez de perderlo.
function restoreExerciseState() {
  let saved;
  try {
    const raw = localStorage.getItem(LS_EXERCISE_STATE);
    if (!raw) return false;
    saved = JSON.parse(raw);
  } catch (e) { return false; }
  if (!saved || !saved.exercise) return false;

  exerciseMode = saved.mode || 'write';
  exerciseModeEl.value = exerciseMode;
  refreshTopicOptions();
  exerciseTopicEl.value = saved.topicKey || '';
  exerciseDifficultyEl.value = saved.difficultyFilter || '';
  currentTopicKey = saved.topicKey;
  currentExercise = refreshSavedExercise(exerciseMode, saved.exercise);
  lastExerciseKey = saved.exercise.id;
  solutionViewed = !!saved.solutionViewed;

  exerciseTopicLabelEl.textContent = saved.topicLabel || '';
  exerciseDiffLabelEl.textContent = DIFFICULTY_LABEL[currentExercise.difficulty] || '';
  exerciseDiffLabelEl.className = 'exercise-diff-pill ' + currentExercise.difficulty;
  exerciseTitleEl.textContent = currentExercise.title;
  exercisePromptEl.innerHTML = currentExercise.prompt;
  exerciseResultEl.className = 'exercise-result';
  exerciseResultEl.textContent = '';
  updateSolvedBadge();
  exercisePanelEl.classList.add('visible');

  if (exerciseMode === 'predict') {
    codeEl.readOnly = true;
    runBtn.disabled = true;
    verifyBtnEl.style.display = 'none';
    codeEl.value = solutionViewed ? predictSolutionCode(currentExercise) : currentExercise.code; // código fijo y de solo lectura
    updateGutter();
    updateHighlight();
    renderPredictOptions();
    if (solutionViewed) { revealPredictAnswer(); runBtn.disabled = false; }
  } else {
    codeEl.readOnly = false;
    runBtn.disabled = false;
    verifyBtnEl.style.display = '';
    predictOptionsEl.style.display = 'none';
    predictOptionsEl.innerHTML = '';
    // el código en sí (lo que el usuario había escrito) ya se restauró aparte
  }
  updateFavButton();
  updateSolutionButtons();
  return true;
}

let solvedIds = lsGetSet(LS_SOLVED);
let currentStreak = lsGetNum(LS_STREAK);
let bestStreak = lsGetNum(LS_BEST);

let exerciseMode = 'write';

function activeDataset() {
  if (exerciseMode === 'bug') return EXERCISES_BUG;
  if (exerciseMode === 'predict') return EXERCISES_PREDICT;
  return EXERCISES;
}

function topicPoolMeta(topicKey, dataset) {
  const t = (dataset || activeDataset())[topicKey];
  if (!t) return [];
  if (t.generators) return t.generators.map(g => ({ id: g.id, difficulty: g.difficulty }));
  return t.items.map(it => ({ id: it.id, difficulty: it.difficulty }));
}

function allExerciseItems() {
  const out = [];
  for (const dataset of [EXERCISES, EXERCISES_BUG, EXERCISES_PREDICT]) {
    for (const topicKey of Object.keys(dataset)) {
      for (const item of topicPoolMeta(topicKey, dataset)) out.push({ topicKey, item });
    }
  }
  return out;
}

function refreshTopicOptions() {
  const prevValue = exerciseTopicEl.value;
  exerciseTopicEl.innerHTML = '';
  const optAll = document.createElement('option');
  optAll.value = '';
  optAll.textContent = L('Ejercicios: elegir tema', 'Exercises: choose a topic');
  exerciseTopicEl.appendChild(optAll);
  const favCount = favoritesFor(exerciseMode).length;
  const optFav = document.createElement('option');
  optFav.value = FAV_KEY;
  optFav.textContent = L(`⭐ Favoritos (${favCount})`, `⭐ Favorites (${favCount})`);
  optFav.disabled = favCount === 0;
  exerciseTopicEl.appendChild(optFav);
  const dataset = activeDataset();
  for (const key of Object.keys(dataset)) {
    const meta = topicPoolMeta(key, dataset);
    const solvedCount = meta.filter(it => solvedIds.has(it.id)).length;
    const opt = document.createElement('option');
    opt.value = key;
    opt.textContent = `${dataset[key].label} (${solvedCount}/${meta.length})`;
    exerciseTopicEl.appendChild(opt);
  }
  exerciseTopicEl.value = prevValue;
}

function renderFavoritesList() {
  favoritesListEl.innerHTML = '';
  if (!favorites.length) {
    const empty = document.createElement('div');
    empty.className = 'favorites-empty';
    empty.textContent = L('Todavía no guardaste ejercicios.', 'You haven\'t saved any exercises yet.');
    favoritesListEl.appendChild(empty);
    return;
  }

  const modeLabels = { write: L('Escribir código', 'Write code'), bug: L('Encuentra el error', 'Find the bug'), predict: L('Predice la salida', 'Predict the output') };
  favorites.forEach((favorite, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'favorite-item';
    button.dataset.favoriteIndex = String(index);
    const title = document.createElement('span');
    title.className = 'favorite-item-title';
    title.textContent = favorite.exercise.title || L('Ejercicio sin título', 'Untitled exercise');
    const meta = document.createElement('span');
    meta.className = 'favorite-item-meta';
    meta.textContent = `${favorite.topicLabel || 'Favorito'} · ${modeLabels[favorite.mode] || favorite.mode}`;
    button.append(title, meta);
    favoritesListEl.appendChild(button);
  });
}

function openFavoriteByIndex(index) {
  const favorite = favorites[index];
  if (!favorite) return;
  exerciseMode = favorite.mode;
  exerciseModeEl.value = exerciseMode;
  refreshTopicOptions();
  exerciseTopicEl.value = FAV_KEY;
  exerciseDifficultyEl.value = '';
  currentTopicKey = favorite.topicKey;
  lastExerciseKey = favorite.exercise.id;
  lastFavKey = favorite.key;
  currentExercise = refreshSavedExercise(exerciseMode, favorite.exercise);
  presentCurrentExercise(favorite.topicLabel || '');
}

favoritesListEl.addEventListener('click', (event) => {
  const button = event.target.closest('[data-favorite-index]');
  if (button) openFavoriteByIndex(Number(button.dataset.favoriteIndex));
});
document.getElementById('favoritesToggleBtn').addEventListener('click', renderFavoritesList);

function refreshStats() {
  const all = allExerciseItems();
  const solvedCount = all.filter(({ item }) => solvedIds.has(item.id)).length;
  statProgressTextEl.textContent = `✓ ${solvedCount}/${all.length}`;
  statStreakEl.textContent = `🔥 ${currentStreak}`;
  refreshTopicOptions();
}

function resetProgress() {
  solvedIds = new Set();
  currentStreak = 0;
  bestStreak = 0;
  lsSaveSet(LS_SOLVED, solvedIds);
  lsSaveNum(LS_STREAK, 0);
  lsSaveNum(LS_BEST, 0);
  refreshStats();
  if (currentExercise) updateSolvedBadge();
}

resetProgressBtnEl.addEventListener('click', () => {
  if (confirm(L('¿Reiniciar todo el progreso, la racha y los ejercicios resueltos? Esta acción no se puede deshacer.', 'Reset all progress, streak and solved exercises? This cannot be undone.'))) {
    resetProgress();
  }
});

refreshStats();

let currentExercise = null;
let currentTopicKey = null;
let lastExerciseKey = null;
let solutionViewed = false;   // true si en este ejercicio ya se abrió "Ver solución" (entonces no cuenta como resuelto)

function updateSolvedBadge() {
  if (currentExercise && solvedIds.has(currentExercise.id)) {
    exerciseSolvedBadgeEl.style.display = '';
  } else {
    exerciseSolvedBadgeEl.style.display = 'none';
  }
}

function setExerciseResult(className, text) {
  exerciseResultEl.className = className;
  exerciseResultEl.textContent = '';
  const span = document.createElement('span');
  span.className = 'exercise-result-text';
  span.textContent = text;
  exerciseResultEl.appendChild(span);
  if (text) {
    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'exercise-result-close';
    closeBtn.setAttribute('aria-label', 'Cerrar');
    closeBtn.textContent = '✕';
    closeBtn.addEventListener('click', () => {
      exerciseResultEl.className = 'exercise-result';
      exerciseResultEl.textContent = '';
    });
    exerciseResultEl.appendChild(closeBtn);
  }
}

function renderPredictOptions() {
  predictOptionsEl.innerHTML = '';
  predictOptionsEl.style.display = '';
  predictOptionsEl.classList.remove('answered');
  currentExercise.options.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'btn predict-option-btn';
    btn.textContent = opt;
    btn.addEventListener('click', () => answerPredict(i, btn));
    predictOptionsEl.appendChild(btn);
  });
}

function answerPredict(selectedIndex, btnEl) {
  if (!currentExercise || predictOptionsEl.classList.contains('answered')) return;
  predictOptionsEl.classList.add('answered');
  const buttons = Array.from(predictOptionsEl.querySelectorAll('button'));
  buttons.forEach(b => b.disabled = true);
  const correct = selectedIndex === currentExercise.answerIndex;
  buttons[currentExercise.answerIndex].classList.add('correct');
  if (!correct) btnEl.classList.add('incorrect');

  if (correct) {
    const alreadySolved = solvedIds.has(currentExercise.id);
    setExerciseResult('exercise-result show pass', alreadySolved
      ? L('✓ ¡Correcto! (ya lo habías resuelto antes)', '✓ Correct! (you had already solved it before)')
      : L('✓ ¡Correcto!', '✓ Correct!'));
    if (!alreadySolved) {
      solvedIds.add(currentExercise.id);
      lsSaveSet(LS_SOLVED, solvedIds);
    }
    currentStreak += 1;
    if (currentStreak > bestStreak) { bestStreak = currentStreak; lsSaveNum(LS_BEST, bestStreak); }
    lsSaveNum(LS_STREAK, currentStreak);
  } else {
    setExerciseResult('exercise-result show fail', L('✗ No — la respuesta correcta era: ', '✗ No — the correct answer was: ') + currentExercise.options[currentExercise.answerIndex]);
    currentStreak = 0;
    lsSaveNum(LS_STREAK, currentStreak);
  }
  updateSolvedBadge();
  refreshStats();
}

// ---- "Ver solución": carga la solución del ejercicio actual en el editor ----
// (para los 3 modos: escribir -> el código de referencia; error -> el código
// corregido de BUG_SOLUTIONS; predice -> el código con su salida como comentario)
const solutionBtnEls = [document.getElementById('exerciseSolutionBtn')].filter(Boolean);

function updateSolutionButtons() {
  solutionBtnEls.forEach(b => { if (b) b.disabled = !currentExercise; });
  closeExerciseBtnEl.disabled = !currentExercise;   // sin ejercicio abierto no hay nada que cerrar
}

function predictSolutionCode(ex) {
  const salida = ex.options[ex.answerIndex].split('\n').map(l => '# ' + l).join('\n');
  return ex.code + L('\n\n# Salida:\n', '\n\n# Output:\n') + salida;
}

// marca la opción correcta y bloquea las demás, sin puntuar
function revealPredictAnswer() {
  if (!currentExercise || !currentExercise.options) return;
  predictOptionsEl.classList.add('answered');
  const buttons = Array.from(predictOptionsEl.querySelectorAll('button'));
  buttons.forEach(b => { b.disabled = true; });
  if (buttons[currentExercise.answerIndex]) buttons[currentExercise.answerIndex].classList.add('correct');
}

function solutionCodeFor(ex) {
  if (exerciseMode === 'predict') return predictSolutionCode(ex);
  if (exerciseMode === 'bug') return (typeof BUG_SOLUTIONS !== 'undefined' && BUG_SOLUTIONS[ex.id]) || '';
  return ex.code || '';   // escribir: el generador guarda su código de referencia
}

function showSolution() {
  if (!currentExercise) return;
  const code = solutionCodeFor(currentExercise);
  if (!code) {
    setExerciseResult('exercise-result show fail', L('Este ejercicio no tiene una solución disponible. Pide uno nuevo en el menú 🎲 Ejercicios.', 'This exercise has no solution available. Get a new one from the 🎲 Exercises menu.'));
    return;
  }
  // ver la solución es "rendirse" en este ejercicio: corta la racha (salvo que ya estuviera resuelto)
  if (!solutionViewed && !solvedIds.has(currentExercise.id) && currentStreak !== 0) {
    currentStreak = 0;
    lsSaveNum(LS_STREAK, currentStreak);
    refreshStats();
  }
  solutionViewed = true;

  if (exerciseMode === 'predict') {
    // el código de "predice" es fijo y de solo lectura: no hay código del estudiante que proteger
    setEditorValue(code, 0, true);
    clearConsole();
    hideOutput();
    revealPredictAnswer();
    runBtn.disabled = false;   // el código sigue siendo de solo lectura, pero se puede ejecutar
    setExerciseResult('exercise-result show info',
      L('💡 La salida correcta es: ', '💡 The correct output is: ') + currentExercise.options[currentExercise.answerIndex] +
      L('\n(Como la viste, este ejercicio no cuenta como resuelto.)', '\n(Since you saw it, this exercise doesn\'t count as solved.)'));
  } else {
    // tu código se queda en el editor; la solución se abre en el panel de abajo para comparar
    showSolutionPanel(code);
    setExerciseResult('exercise-result show info', exerciseMode === 'bug'
      ? L('💡 Arriba está tu código y abajo el corregido: compáralos. Este ejercicio ya no cuenta como resuelto.', '💡 Your code is above and the fixed one below: compare them. This exercise no longer counts as solved.')
      : L('💡 Arriba está tu código y abajo la solución: compáralos. Este ejercicio ya no cuenta como resuelto.', '💡 Your code is above and the solution below: compare them. This exercise no longer counts as solved.'));
  }
  saveExerciseState();
}

function pickExercise() {
  // con "⭐ Favoritos" elegido se reparten tus ejercicios guardados (si no hay ninguno, cae al sorteo normal)
  if (exerciseTopicEl.value === FAV_KEY && favoritesFor(exerciseMode).length) { pickFavorite(); return; }
  const dataset = activeDataset();
  let topicKey = exerciseTopicEl.value;
  if (!topicKey || !dataset[topicKey]) {
    const keys = Object.keys(dataset);
    topicKey = keys[Math.floor(Math.random() * keys.length)];
    exerciseTopicEl.value = topicKey;
  }
  const topic = dataset[topicKey];
  const diffFilter = exerciseDifficultyEl.value;
  let poolMeta = topicPoolMeta(topicKey, dataset).filter(it => !diffFilter || it.difficulty === diffFilter);
  if (poolMeta.length === 0) poolMeta = topicPoolMeta(topicKey, dataset); // fallback if a topic has no items at that difficulty

  // prefer exercises not yet solved, when possible
  const unsolved = poolMeta.filter(it => !solvedIds.has(it.id));
  const candidates = unsolved.length > 0 ? unsolved : poolMeta;

  let idx = Math.floor(Math.random() * candidates.length);
  let pickedMeta = candidates[idx];
  if (candidates.length > 1 && pickedMeta.id === lastExerciseKey) {
    idx = (idx + 1) % candidates.length;
    pickedMeta = candidates[idx];
  }
  lastExerciseKey = pickedMeta.id;
  currentTopicKey = topicKey;

  if (topic.generators) {
    const genMeta = topic.generators.find(g => g.id === pickedMeta.id);
    let built, expected;
    try {
      built = genMeta.build();
      expected = computeExpected(built.code);
    } catch (e) {
      console.error(L('Error generando ejercicio procedural', 'Error generating procedural exercise'), genMeta.id, e);
      built = { prompt: L('Hubo un problema generando este ejercicio. Pide uno nuevo en el menú 🎲 Ejercicios (Nuevo ejercicio).', 'There was a problem generating this exercise. Ask for a new one in the 🎲 Exercises menu (New exercise).'), code: '' };
      expected = '';
    }
    currentExercise = { id: genMeta.id, difficulty: genMeta.difficulty, title: genMeta.title, prompt: built.prompt, expected, code: built.code };
  } else {
    currentExercise = topic.items.find(it => it.id === pickedMeta.id);
  }

  presentCurrentExercise(topic.label);
}


// muestra en el panel el ejercicio que está en currentExercise (sorteado o favorito)
function presentCurrentExercise(topicLabel) {
  solutionViewed = false;
  exerciseTopicLabelEl.textContent = topicLabel;
  exerciseDiffLabelEl.textContent = DIFFICULTY_LABEL[currentExercise.difficulty];
  exerciseDiffLabelEl.className = 'exercise-diff-pill ' + currentExercise.difficulty;
  exerciseTitleEl.textContent = currentExercise.title;
  exercisePromptEl.innerHTML = currentExercise.prompt;
  exerciseResultEl.className = 'exercise-result';
  exerciseResultEl.textContent = '';
  updateSolvedBadge();
  exercisePanelEl.classList.add('visible');
  clearConsole();
  hideOutput();

  if (exerciseMode === 'predict') {
    codeEl.readOnly = true;
    runBtn.disabled = true;
    verifyBtnEl.style.display = 'none';
    setEditorValue(currentExercise.code, 0, true);
    renderPredictOptions();
  } else {
    codeEl.readOnly = false;
    runBtn.disabled = false;
    verifyBtnEl.style.display = '';
    predictOptionsEl.style.display = 'none';
    predictOptionsEl.innerHTML = '';
    const starterCode = exerciseMode === 'bug' ? currentExercise.code : '';
    setEditorValue(starterCode, 0, true);
    codeEl.focus();
  }
  updateFavButton();
  updateSolutionButtons();
  saveExerciseState();
}

function pickFavorite() {
  const diffFilter = exerciseDifficultyEl.value;
  let pool = favoritesFor(exerciseMode);
  const filtered = pool.filter(f => !diffFilter || f.exercise.difficulty === diffFilter);
  if (filtered.length) pool = filtered;   // si ninguno tiene esa dificultad, se usan todos
  let pick = pool[Math.floor(Math.random() * pool.length)];
  if (pool.length > 1 && pick.key === lastFavKey) pick = pool[(pool.indexOf(pick) + 1) % pool.length];
  lastFavKey = pick.key;
  lastExerciseKey = pick.exercise.id;
  currentTopicKey = pick.topicKey;
  currentExercise = refreshSavedExercise(exerciseMode, pick.exercise);
  presentCurrentExercise(pick.topicLabel || '');
}

// ---- estrella ----
function isFavorite() {
  if (!currentExercise) return false;
  const key = exerciseFavKey(exerciseMode, currentExercise);
  return favorites.some(f => f.key === key);
}
function updateFavButton() {
  const on = isFavorite();
  favBtnEl.textContent = on ? '⭐' : '☆';
  favBtnEl.classList.toggle('on', on);
  favBtnEl.setAttribute('aria-pressed', String(on));
  const label = on ? L('Quitar de favoritos', 'Remove from favorites') : L('Guardar en favoritos', 'Save to favorites');
  favBtnEl.title = label;
  favBtnEl.setAttribute('aria-label', label);
}
function toggleFavorite() {
  if (!currentExercise) return;
  if (exerciseMode === 'write' && !currentExercise.code) return;   // un ejercicio que no se pudo generar no sirve de favorito
  const key = exerciseFavKey(exerciseMode, currentExercise);
  const i = favorites.findIndex(f => f.key === key);
  if (i >= 0) {
    favorites.splice(i, 1);
  } else {
    favorites.push({
      key,
      mode: exerciseMode,
      topicKey: currentTopicKey,
      topicLabel: exerciseTopicLabelEl.textContent,
      exercise: JSON.parse(JSON.stringify(currentExercise)),
    });
  }
  saveFavorites();
  updateFavButton();
  refreshTopicOptions();   // actualiza el contador de "⭐ Favoritos (n)"
  renderFavoritesList();
}
favBtnEl.addEventListener('click', toggleFavorite);

function verifyExercise() {
  if (!currentExercise) return;
  clearConsole();
  const code = codeEl.value;
  const lines = [];
  const interp = new Interpreter((msg, isErr) => {
    printLine(msg, isErr ? 'stderr' : 'stdout');
    if (!isErr) lines.push(msg);
  });
  try {
    interp.run(code);
  } catch (e) {
    printLine(e.message, 'error');
    setExerciseResult('exercise-result show fail', L('✗ Tu código tiene un error — revisa la salida de la consola.', '✗ Your code has an error — check the console output.'));
    currentStreak = 0;
    lsSaveNum(LS_STREAK, currentStreak);
    refreshStats();
    return;
  }
  const actual = lines.join('\n').trim();
  const expected = currentExercise.expected.trim();
  if (actual === expected && solutionViewed) {
    setExerciseResult('exercise-result show info', L('✓ La salida coincide. Como viste la solución, este ejercicio no cuenta como resuelto: pide uno nuevo en el menú 🎲 Ejercicios.', '✓ The output matches. Since you saw the solution, this exercise doesn\'t count as solved: get a new one from the 🎲 Exercises menu.'));
    return;
  }
  if (actual === expected) {
    const alreadySolved = solvedIds.has(currentExercise.id);
    setExerciseResult('exercise-result show pass', alreadySolved
      ? L('✓ ¡Correcto! (ya lo habías resuelto antes)', '✓ Correct! (you had already solved it before)')
      : L('✓ ¡Correcto! La salida coincide.', '✓ Correct! The output matches.'));
    if (!alreadySolved) {
      solvedIds.add(currentExercise.id);
      lsSaveSet(LS_SOLVED, solvedIds);
    }
    currentStreak += 1;
    if (currentStreak > bestStreak) { bestStreak = currentStreak; lsSaveNum(LS_BEST, bestStreak); }
    lsSaveNum(LS_STREAK, currentStreak);
    updateSolvedBadge();
    refreshStats();
  } else {
    setExerciseResult('exercise-result show fail', L('✗ Aún no — tu salida fue:\n', '✗ Not yet — your output was:\n') + (actual || L('(sin salida)', '(no output)')) + L('\n\nSe esperaba:\n', '\n\nExpected:\n') + expected);
    currentStreak = 0;
    lsSaveNum(LS_STREAK, currentStreak);
    refreshStats();
  }
}

exerciseModeEl.addEventListener('change', () => {
  exerciseMode = exerciseModeEl.value;
  exerciseTopicEl.value = '';
  refreshTopicOptions();
  if (exercisePanelEl.classList.contains('visible')) {
    pickExercise();
  }
});

exerciseBtnEl.addEventListener('click', pickExercise);
quickExerciseBtnEl.addEventListener('click', pickExercise);
verifyBtnEl.addEventListener('click', verifyExercise);
function closeExercisePanel() {
  exercisePanelEl.classList.remove('visible');
  currentExercise = null;
  solutionViewed = false;
  updateSolutionButtons();
  codeEl.readOnly = false;
  runBtn.disabled = false;
  predictOptionsEl.style.display = 'none';
  verifyBtnEl.style.display = 'none';
  hideOutput();
  clearExerciseState();
}

closeExerciseBtnEl.addEventListener('click', closeExercisePanel);
solutionBtnEls.forEach(b => b.addEventListener('click', showSolution));
document.getElementById('solutionRunBtn').addEventListener('click', () => {
  // ejecuta la solución sin tocar el editor: la ejecución usa codeEl, así que se hace de forma temporal
  const mine = codeEl.value;
  codeEl.value = solutionText;
  try { executeCode(); } finally { codeEl.value = mine; }
});
document.getElementById('solutionUseBtn').addEventListener('click', () => {
  if (!solutionText) return;
  setEditorValue(solutionText, 0, true);
  hideOutput();
});

restoreExerciseState();
updateSolutionButtons();

