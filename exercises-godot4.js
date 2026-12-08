// ---- banco de ejercicios: "Godot 4: tipos y arranque" ----
// int contra float (y cómo se imprimen), inferencia de tipo con :=, variables
// tipadas, _ready(), @export, @onready y campos de clase sin "self.".
//
// Se carga ANTES de exercises-bug.js / exercises-predict.js / exercises.js, que
// lo registran como tema "godot4" en cada modo. Los resultados se eligen para
// que los decimales sean exactos (mitades, cuartos, etc.).

const godot4Generators = [
  // ---------------- fácil ----------------
  { id: 'g4-1', difficulty: 'facil', title: L('División entre enteros', 'Integer division'), build: () => {
    const a = randInt(11, 99), b = randInt(2, 9);
    return { prompt: L(`Muestra el resultado de dividir ${a} entre ${b}. Entre dos enteros la división trunca: no hay decimales.`, `Show the result of dividing ${a} by ${b}. Between two integers the division truncates: there are no decimals.`),
      code: `print(${a} / ${b})` };
  } },
  { id: 'g4-2', difficulty: 'facil', title: L('División con un float', 'Division with a float'), build: () => {
    const b = pickRandom([2, 4, 5, 8]), a = randInt(3, 40);
    return { prompt: L(`Muestra el resultado de dividir ${a} entre ${b}, pero haciendo que la división sea decimal (si uno de los dos es float, el resultado también lo es).`, `Show the result of dividing ${a} by ${b}, but making the division decimal (if either one is a float, the result is a float too).`),
      code: `print(${a} / ${b}.0)` };
  } },
  { id: 'g4-3', difficulty: 'facil', title: L('Convertir a float', 'Convert to float'), build: () => {
    const n = randInt(2, 90);
    return { prompt: L(`Muestra el número ${n} convertido a float. Un float siempre se imprime con decimal.`, `Show the number ${n} converted to a float. A float is always printed with a decimal.`),
      code: `print(float(${n}))` };
  } },
  { id: 'g4-4', difficulty: 'facil', title: L('Tipo deducido con :=', 'Type inferred with :='), build: () => {
    const n = randInt(2, 30);
    return { prompt: L(`Guarda ${n} en una variable <code>x</code> dejando que Godot deduzca el tipo, y muestra el doble de su valor.`, `Store ${n} in a variable <code>x</code> letting Godot infer the type, and show double its value.`),
      code: `var x := ${n}\nprint(x * 2)` };
  } },
  { id: 'g4-5', difficulty: 'facil', title: L('int o float', 'int or float'), build: () => {
    const n = randInt(2, 30);
    return { prompt: L(`Muestra el tipo de dato del número ${n} y luego el del número ${n}.0, cada uno en su propia línea.`, `Show the data type of the number ${n} and then that of the number ${n}.0, each on its own line.`),
      code: `print(typeof(${n}))\nprint(typeof(${n}.0))` };
  } },

  // ---------------- medio ----------------
  { id: 'g4-6', difficulty: 'medio', title: L('Variable float con un entero', 'Float variable with an integer'), build: () => {
    const n = randInt(2, 90);
    return { prompt: L(`Declara una variable <code>x</code> de tipo float explícito con el valor ${n} (escrito como entero) y muéstrala. El entero se convierte a float al guardarse.`, `Declare a variable <code>x</code> with an explicit float type and the value ${n} (written as an integer) and show it. The integer is converted to a float when stored.`),
      code: `var x: float = ${n}\nprint(x)` };
  } },
  { id: 'g4-7', difficulty: 'medio', title: L('int por float', 'int times float'), build: () => {
    const a = randInt(2, 9), b = pickRandom([1.5, 2.5, 0.5, 4.5]);
    return { prompt: L(`Muestra el producto de ${a} por ${b}. Un int por un float da un float.`, `Show the product of ${a} and ${b}. An int times a float gives a float.`),
      code: `print(${a} * ${b})` };
  } },
  { id: 'g4-8', difficulty: 'medio', title: L('round devuelve float', 'round returns a float'), build: () => {
    const x = pickRandom([7.6, 3.2, 9.5, 12.4, 5.5, 8.7]);
    return { prompt: L(`Guarda ${x} en una variable <code>x</code>. Muestra su redondeo como float y luego su redondeo como entero, cada uno en su línea.`, `Store ${x} in a variable <code>x</code>. Show its rounding as a float and then its rounding as an integer, each on its own line.`),
      code: `var x = ${x}\nprint(round(x))\nprint(roundi(x))` };
  } },
  { id: 'g4-9', difficulty: 'medio', title: L('La función _ready', 'The _ready function'), build: () => {
    const a = pickRandom(['inicio', 'cargando', 'hola']), b = pickRandom(['listo', 'preparado', 'a jugar']);
    return { prompt: L(`Crea la función especial que Godot ejecuta sola al iniciar el nodo y haz que muestre <code>${b}</code>. Fuera de la función, muestra <code>${a}</code>. Godot llama a esa función al final del script.`, `Create the special function that Godot runs on its own when the node starts and make it show <code>${b}</code>. Outside the function, show <code>${a}</code>. Godot calls that function at the end of the script.`),
      code: `func _ready():\n    print("${b}")\nprint("${a}")` };
  } },
  { id: 'g4-10', difficulty: 'medio', title: L('Variable exportada', 'Exported variable'), build: () => {
    const n = randInt(50, 500);
    return { prompt: L(`Declara una variable <code>velocidad</code> con valor ${n} que aparecería editable en el Inspector de Godot y muéstrala.`, `Declare a variable <code>velocidad</code> with value ${n} that would appear editable in Godot's Inspector and show it.`),
      code: `@export var velocidad = ${n}\nprint(velocidad)` };
  } },

  // ---------------- difícil ----------------
  { id: 'g4-11', difficulty: 'dificil', title: L('@onready y _ready', '@onready and _ready'), build: () => {
    const n = randInt(2, 40);
    return { prompt: L(`Crea una variable <code>base</code> con ${n} y otra <code>doble</code> que se inicialice, al estar el nodo listo, con el doble de <code>base</code>. Crea la función de inicio que muestre <code>doble</code>.`, `Create a variable <code>base</code> with ${n} and another one <code>doble</code> that is initialized, once the node is ready, with double <code>base</code>. Create the start-up function that shows <code>doble</code>.`),
      code: `var base = ${n}\n@onready var doble = base * 2\nfunc _ready():\n    print(doble)` };
  } },
  { id: 'g4-12', difficulty: 'dificil', title: L('Campo de clase sin self', 'Class field without self'), build: () => {
    const a = randInt(2, 9), b = randInt(2, 9);
    return { prompt: L(`Crea una clase <code>Contador</code> con un valor <code>n</code> en 0 y un método que le sume una cantidad (dentro de la clase no hace falta escribir <code>self.</code>). Crea un contador <code>c</code>, súmale ${a} y luego ${b}, y muestra su valor.`, `Create a class <code>Contador</code> with a value <code>n</code> at 0 and a method that adds an amount to it (inside the class you do not need to write <code>self.</code>). Create a counter <code>c</code>, add ${a} and then ${b}, and show its value.`),
      code: `class Contador:\n    var n = 0\n    func sumar(k):\n        n += k\nvar c = Contador.new()\nc.sumar(${a})\nc.sumar(${b})\nprint(c.n)` };
  } },
  { id: 'g4-13', difficulty: 'dificil', title: L('Promedio decimal', 'Decimal average'), build: () => {
    const a = randInt(2, 9), b = randInt(2, 9);
    let c = randInt(1, 9);
    while ((a + b + c) % 3 !== 0) c++;   // la suma es múltiplo de 3: el promedio sale exacto
    return { prompt: L(`Crea una función que reciba tres números y devuelva su promedio con decimales. Muestra el resultado con ${a}, ${b} y ${c}.`, `Create a function that takes three numbers and returns their average with decimals. Show the result with ${a}, ${b} and ${c}.`),
      code: `func promedio(a, b, c):\n    return (a + b + c) / 3.0\nprint(promedio(${a}, ${b}, ${c}))` };
  } },
  { id: 'g4-14', difficulty: 'dificil', title: L('Parámetro y retorno float', 'Float parameter and return'), build: () => {
    const n = randInt(2, 40) * 2 + 1;
    return { prompt: L(`Crea una función con tipos declarados (recibe un float y devuelve un float) que devuelva la mitad del número. Muestra el resultado con ${n} (el entero se convierte a float al entrar).`, `Create a function with declared types (it takes a float and returns a float) that returns half the number. Show the result with ${n} (the integer is converted to a float on entry).`),
      code: `func mitad(n: float) -> float:\n    return n / 2\nprint(mitad(${n}))` };
  } },

  // ---------------- experto ----------------
  { id: 'g4-15', difficulty: 'experto', title: L('Sumar precios decimales', 'Adding decimal prices'), build: () => {
    const precios = Array.from({ length: 4 }, () => pickRandom([0.5, 1.5, 2.5, 3.0, 4.0, 1.0, 2.0]));
    return { prompt: L(`Crea una variable <code>total</code> que empiece en 0.0 (decimal) y recorre la lista <code>[${precios.join(', ')}]</code> sumando cada precio. Muestra el total.`, `Create a variable <code>total</code> that starts at 0.0 (decimal) and go through the list <code>[${precios.join(', ')}]</code> adding each price. Show the total.`),
      code: `var total := 0.0\nfor p in [${precios.join(', ')}]:\n    total += p\nprint(total)` };
  } },
  { id: 'g4-16', difficulty: 'experto', title: L('Porcentaje', 'Percentage'), build: () => {
    const total = pickRandom([2, 4, 5, 8, 10, 20, 25, 40, 50]), parte = randInt(1, total - 1);
    return { prompt: L(`Crea una función con tipos declarados (recibe dos enteros, parte y total, y devuelve un float) que calcule el porcentaje que representa la parte del total (con decimales). Muestra el resultado con parte = ${parte} y total = ${total}.`, `Create a function with declared types (it takes two integers, part and total, and returns a float) that computes the percentage the part represents of the total (with decimals). Show the result with part = ${parte} and total = ${total}.`),
      code: `func porcentaje(parte: int, total: int) -> float:\n    return parte * 100.0 / total\nprint(porcentaje(${parte}, ${total}))` };
  } },
  { id: 'g4-17', difficulty: 'experto', title: L('Campo float en una clase', 'Float field in a class'), build: () => {
    const v0 = randInt(2, 9) * 10, n = randInt(5, 30);
    return { prompt: L(`Crea una clase <code>Jugador</code> con una vida de tipo float que empiece en ${v0} y un método que le sume una cantidad. Crea un jugador, cúralo ${n} y muestra su vida.`, `Create a class <code>Jugador</code> with a float health that starts at ${v0} and a method that adds an amount to it. Create a player, heal it ${n} and show its health.`),
      code: `class Jugador:\n    var vida: float = ${v0}\n    func curar(n):\n        vida += n\nvar j = Jugador.new()\nj.curar(${n})\nprint(j.vida)` };
  } },
  { id: 'g4-18', difficulty: 'experto', title: L('Anotaciones y arranque juntos', 'Annotations and startup together'), build: () => {
    const v = randInt(2, 9) * 50;
    return { prompt: L(`Declara una variable exportada <code>vel</code> con ${v} y otra <code>doble</code> que se inicialice al estar el nodo listo con el doble de <code>vel</code>. Crea la función de inicio que muestre <code>doble</code> y, al final del script, un <code>print("script")</code>. Piensa en qué orden saldrá cada cosa.`, `Declare an exported variable <code>vel</code> with ${v} and another one <code>doble</code> initialized once the node is ready with double <code>vel</code>. Create the start-up function that shows <code>doble</code> and, at the end of the script, a <code>print("script")</code>. Think about the order in which each thing will appear.`),
      code: `@export var vel := ${v}\n@onready var doble = vel * 2\nfunc _ready():\n    print(doble)\nprint("script")` };
  } },

  // ---------------- maestro ----------------
  { id: 'g4-19', difficulty: 'maestro', title: L('Mover con delta', 'Moving with delta'), build: () => {
    const v = randInt(2, 9) * 10, frames = randInt(3, 8);
    return { prompt: L(`Crea una variable <code>x</code> decimal en 0 y una velocidad ${v}. Simula ${frames} frames con un bucle: en cada uno, <code>x</code> aumenta en velocidad × delta, con delta = 0.5. Muestra <code>x</code>.`, `Create a decimal variable <code>x</code> at 0 and a speed of ${v}. Simulate ${frames} frames with a loop: on each one, <code>x</code> increases by speed × delta, with delta = 0.5. Show <code>x</code>.`),
      code: `var x: float = 0\nvar vel := ${v}\nfor i in range(${frames}):\n    x += vel * 0.5\nprint(x)` };
  } },
  { id: 'g4-20', difficulty: 'maestro', title: L('El parámetro tapa al campo', 'The parameter shadows the field'), build: () => {
    const n = randInt(2, 9) * 10;
    return { prompt: L(`Crea una clase <code>Enemigo</code> con una vida (que por defecto es 0) y un inicializador cuyo parámetro se llama igual que la propiedad (aquí sí hace falta distinguirlos con <code>self.</code>). Crea un enemigo con vida ${n} y muestra su vida.`, `Create a class <code>Enemigo</code> with a health value (0 by default) and an initializer whose parameter has the same name as the property (here you do need to tell them apart with <code>self.</code>). Create an enemy with health ${n} and show its health.`),
      code: `class Enemigo:\n    var vida = 0\n    func _init(vida):\n        self.vida = vida\nvar e = Enemigo.new(${n})\nprint(e.vida)` };
  } },
];

// ---------------- modo "Encuentra el error" ----------------
const BUG_GODOT4 = {
  label: L('Godot 4: tipos y arranque', 'Godot 4: types and startup'),
  items: [
    { id: 'bug-g4-1', difficulty: 'facil', title: L('El promedio sin decimales', 'The average without decimals'), prompt: L('Se quiere el promedio de 7 y 8, que es <code>7.5</code>, pero entre dos enteros <code>/</code> trunca. Corrígelo.', 'You want the average of 7 and 8, which is <code>7.5</code>, but between two integers <code>/</code> truncates. Fix it.'), code: 'print((7 + 8) / 2)', expected: '7.5' },
    { id: 'bug-g4-2', difficulty: 'medio', title: L('float() demasiado tarde', 'float() too late'), prompt: L('Se quiere imprimir <code>3.5</code>, pero la división entre enteros ocurre antes de convertir a float. Corrígelo.', 'You want to print <code>3.5</code>, but the integer division happens before converting to float. Fix it.'), code: 'print(float(7 / 2))', expected: '3.5' },
    { id: 'bug-g4-3', difficulty: 'medio', title: L('Nunca se llama a _ready', '_ready is never called'), prompt: L('Debería imprimir <code>listo</code> sola, al arrancar, pero la función no tiene el nombre que Godot espera. Corrígelo.', 'It should print <code>listo</code> on its own, at startup, but the function does not have the name Godot expects. Fix it.'), code: 'func ready():\n    print("listo")', expected: 'listo' },
    { id: 'bug-g4-4', difficulty: 'dificil', title: L('% con decimales', '% with decimals'), prompt: L('Se quiere el resto de dividir 7.5 entre 2 (<code>1.5</code>), pero <code>%</code> solo funciona con enteros. Corrígelo.', 'You want the remainder of dividing 7.5 by 2 (<code>1.5</code>), but <code>%</code> only works with integers. Fix it.'), code: 'print(7.5 % 2)', expected: '1.5' },
  ]
};

// ---------------- modo "Predice la salida" ----------------
const PREDICT_GODOT4 = {
  label: L('Godot 4: tipos y arranque', 'Godot 4: types and startup'),
  items: [
    { id: 'predict-g4-1', difficulty: 'facil', title: L('División entera', 'Integer division'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'print(7 / 2)', options: ['3.5', '3', '4', '3.0'], answerIndex: 1 },
    { id: 'predict-g4-2', difficulty: 'facil', title: L('División con float', 'Division with a float'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'print(7 / 2.0)', options: ['3', '3.0', '3.5', '4'], answerIndex: 2 },
    { id: 'predict-g4-3', difficulty: 'medio', title: L('El tipo de un cociente', 'The type of a quotient'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'print(typeof(10 / 4))\nprint(typeof(10 / 4.0))', options: ['int\nint', 'int\nfloat', 'float\nfloat', 'float\nint'], answerIndex: 1 },
    { id: 'predict-g4-4', difficulty: 'medio', title: L('Un entero guardado en un float', 'An integer stored in a float'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'var x: float = 3\nprint(x)', options: ['3', '3.0', 'Error', 'null'], answerIndex: 1 },
    { id: 'predict-g4-5', difficulty: 'dificil', title: L('Orden de _ready', 'Order of _ready'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'func _ready():\n    print("B")\nprint("A")', options: ['A\nB', 'B\nA', 'A', 'B'], answerIndex: 0 },
    { id: 'predict-g4-6', difficulty: 'dificil', title: L('@onready llega tarde', '@onready arrives late'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: '@onready var x = 5\nfunc _ready():\n    print(x)\nprint(x)', options: ['5\n5', 'null\n5', '5\nnull', 'null\nnull'], answerIndex: 1 },
    { id: 'predict-g4-7', difficulty: 'dificil', title: L('Campo sin self', 'Field without self'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'class Contador:\n    var n = 0\n    func inc():\n        n += 1\nvar c = Contador.new()\nc.inc()\nc.inc()\nprint(c.n)', options: ['0', '1', '2', 'Error'], answerIndex: 2 },
    { id: 'predict-g4-8', difficulty: 'experto', title: L('% y fmod', '% and fmod'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'print(10 % 4)\nprint(fmod(10.5, 4))', options: ['2\n2.5', '2.0\n2.5', '2\n2', '2.5\n2'], answerIndex: 0 },
  ]
};
