// ---- banco de ejercicios: "Godot 4: tipos y arranque" ----
// int contra float (y cómo se imprimen), inferencia de tipo con :=, variables
// tipadas, _ready(), @export, @onready y campos de clase sin "self.".
//
// Se carga ANTES de exercises-bug.js / exercises-predict.js / exercises.js, que
// lo registran como tema "godot4" en cada modo. Los resultados se eligen para
// que los decimales sean exactos (mitades, cuartos, etc.).

const godot4Generators = [
  // ---------------- fácil ----------------
  { id: 'g4-1', difficulty: 'facil', title: 'Integer division', build: () => {
    const a = randInt(11, 99), b = randInt(2, 9);
    return { prompt: `Show the result of dividing ${a} by ${b}. Between two integers the division truncates: there are no decimals.`,
      code: `print(${a} / ${b})` };
  } },
  { id: 'g4-2', difficulty: 'facil', title: 'Division with a float', build: () => {
    const b = pickRandom([2, 4, 5, 8]), a = randInt(3, 40);
    return { prompt: `Show the result of dividing ${a} by ${b}, but making the division decimal (if either one is a float, the result is a float too).`,
      code: `print(${a} / ${b}.0)` };
  } },
  { id: 'g4-3', difficulty: 'facil', title: 'Convert to float', build: () => {
    const n = randInt(2, 90);
    return { prompt: `Show the number ${n} converted to a float. A float is always printed with a decimal.`,
      code: `print(float(${n}))` };
  } },
  { id: 'g4-4', difficulty: 'facil', title: 'Type inferred with :=', build: () => {
    const n = randInt(2, 30);
    return { prompt: `Store ${n} in a variable <code>x</code> letting Godot infer the type, and show double its value.`,
      code: `var x := ${n}\nprint(x * 2)` };
  } },
  { id: 'g4-5', difficulty: 'facil', title: 'int or float', build: () => {
    const n = randInt(2, 30);
    return { prompt: `Show the data type of the number ${n} and then that of the number ${n}.0, each on its own line.`,
      code: `print(typeof(${n}))\nprint(typeof(${n}.0))` };
  } },

  // ---------------- medio ----------------
  { id: 'g4-6', difficulty: 'medio', title: 'Float variable with an integer', build: () => {
    const n = randInt(2, 90);
    return { prompt: `Declare a variable <code>x</code> with an explicit float type and the value ${n} (written as an integer) and show it. The integer is converted to a float when stored.`,
      code: `var x: float = ${n}\nprint(x)` };
  } },
  { id: 'g4-7', difficulty: 'medio', title: 'int times float', build: () => {
    const a = randInt(2, 9), b = pickRandom([1.5, 2.5, 0.5, 4.5]);
    return { prompt: `Show the product of ${a} and ${b}. An int times a float gives a float.`,
      code: `print(${a} * ${b})` };
  } },
  { id: 'g4-8', difficulty: 'medio', title: 'round returns a float', build: () => {
    const x = pickRandom([7.6, 3.2, 9.5, 12.4, 5.5, 8.7]);
    return { prompt: `Store ${x} in a variable <code>x</code>. Show its rounding as a float and then its rounding as an integer, each on its own line.`,
      code: `var x = ${x}\nprint(round(x))\nprint(roundi(x))` };
  } },
  { id: 'g4-9', difficulty: 'medio', title: 'The _ready function', build: () => {
    const a = pickRandom(['start', 'cargando', 'hello']), b = pickRandom(['ready', 'set', 'go']);
    return { prompt: `Create the special function that Godot runs on its own when the node starts and make it show <code>${b}</code>. Outside the function, show <code>${a}</code>. Godot calls that function at the end of the script.`,
      code: `func _ready():\n    print("${b}")\nprint("${a}")` };
  } },
  { id: 'g4-10', difficulty: 'medio', title: 'Exported variable', build: () => {
    const n = randInt(50, 500);
    return { prompt: `Declare a variable <code>speed</code> with value ${n} that would appear editable in Godot's Inspector and show it.`,
      code: `@export var speed = ${n}\nprint(speed)` };
  } },

  // ---------------- difícil ----------------
  { id: 'g4-11', difficulty: 'dificil', title: '@onready and _ready', build: () => {
    const n = randInt(2, 40);
    return { prompt: `Create a variable <code>base</code> with ${n} and another one <code>twice</code> that is initialized, once the node is ready, with double <code>base</code>. Create the start-up function that shows <code>twice</code>.`,
      code: `var base = ${n}\n@onready var twice = base * 2\nfunc _ready():\n    print(twice)` };
  } },
  { id: 'g4-12', difficulty: 'dificil', title: 'Class field without self', build: () => {
    const a = randInt(2, 9), b = randInt(2, 9);
    return { prompt: `Create a class <code>Counter</code> with a value <code>n</code> at 0 and a method that adds an amount to it (inside the class you do not need to write <code>self.</code>). Create a counter <code>c</code>, add ${a} and then ${b}, and show its value.`,
      code: `class Counter:\n    var n = 0\n    func add(k):\n        n += k\nvar c = Counter.new()\nc.add(${a})\nc.add(${b})\nprint(c.n)` };
  } },
  { id: 'g4-13', difficulty: 'dificil', title: 'Decimal average', build: () => {
    const a = randInt(2, 9), b = randInt(2, 9);
    let c = randInt(1, 9);
    while ((a + b + c) % 3 !== 0) c++;   // la suma es múltiplo de 3: el promedio sale exacto
    return { prompt: `Create a function that takes three numbers and returns their average with decimals. Show the result with ${a}, ${b} and ${c}.`,
      code: `func average(a, b, c):\n    return (a + b + c) / 3.0\nprint(average(${a}, ${b}, ${c}))` };
  } },
  { id: 'g4-14', difficulty: 'dificil', title: 'Float parameter and return', build: () => {
    const n = randInt(2, 40) * 2 + 1;
    return { prompt: `Create a function with declared types (it takes a float and returns a float) that returns half the number. Show the result with ${n} (the integer is converted to a float on entry).`,
      code: `func half(n: float) -> float:\n    return n / 2\nprint(half(${n}))` };
  } },

  // ---------------- experto ----------------
  { id: 'g4-15', difficulty: 'experto', title: 'Adding decimal prices', build: () => {
    const precios = Array.from({ length: 4 }, () => pickRandom([0.5, 1.5, 2.5, 3.0, 4.0, 1.0, 2.0]));
    return { prompt: `Create a variable <code>total</code> that starts at 0.0 (decimal) and go through the list <code>[${precios.join(', ')}]</code> adding each price. Show the total.`,
      code: `var total := 0.0\nfor p in [${precios.join(', ')}]:\n    total += p\nprint(total)` };
  } },
  { id: 'g4-16', difficulty: 'experto', title: 'Percentage', build: () => {
    const total = pickRandom([2, 4, 5, 8, 10, 20, 25, 40, 50]), parte = randInt(1, total - 1);
    return { prompt: `Create a function with declared types (it takes two integers, part and total, and returns a float) that computes the percentage the part represents of the total (with decimals). Show the result with part = ${parte} and total = ${total}.`,
      code: `func percentage(part: int, total: int) -> float:\n    return part * 100.0 / total\nprint(percentage(${parte}, ${total}))` };
  } },
  { id: 'g4-17', difficulty: 'experto', title: 'Float field in a class', build: () => {
    const v0 = randInt(2, 9) * 10, n = randInt(5, 30);
    return { prompt: `Create a class <code>Player</code> with a float health that starts at ${v0} and a method that adds an amount to it. Create a player, heal it ${n} and show its health.`,
      code: `class Player:\n    var health: float = ${v0}\n    func heal(n):\n        health += n\nvar j = Player.new()\nj.heal(${n})\nprint(j.health)` };
  } },
  { id: 'g4-18', difficulty: 'experto', title: 'Annotations and startup together', build: () => {
    const v = randInt(2, 9) * 50;
    return { prompt: `Declare an exported variable <code>vel</code> with ${v} and another one <code>twice</code> initialized once the node is ready with double <code>vel</code>. Create the start-up function that shows <code>twice</code> and, at the end of the script, a <code>print("script")</code>. Think about the order in which each thing will appear.`,
      code: `@export var vel := ${v}\n@onready var twice = vel * 2\nfunc _ready():\n    print(twice)\nprint("script")` };
  } },

  // ---------------- maestro ----------------
  { id: 'g4-19', difficulty: 'maestro', title: 'Moving with delta', build: () => {
    const v = randInt(2, 9) * 10, frames = randInt(3, 8);
    return { prompt: `Create a decimal variable <code>x</code> at 0 and a speed of ${v}. Simulate ${frames} frames with a loop: on each one, <code>x</code> increases by speed × delta, with delta = 0.5. Show <code>x</code>.`,
      code: `var x: float = 0\nvar vel := ${v}\nfor i in range(${frames}):\n    x += vel * 0.5\nprint(x)` };
  } },
  { id: 'g4-20', difficulty: 'maestro', title: 'The parameter shadows the field', build: () => {
    const n = randInt(2, 9) * 10;
    return { prompt: `Create a class <code>Enemy</code> with a health value (0 by default) and an initializer whose parameter has the same name as the property (here you do need to tell them apart with <code>self.</code>). Create an enemy with health ${n} and show its health.`,
      code: `class Enemy:\n    var health = 0\n    func _init(health):\n        self.health = health\nvar e = Enemy.new(${n})\nprint(e.health)` };
  } },
];

// ---------------- modo "Encuentra el error" ----------------
const BUG_GODOT4 = {
  label: 'Godot 4: types and startup',
  items: [
    { id: 'bug-g4-1', difficulty: 'facil', title: 'The average without decimals', prompt: 'You want the average of 7 and 8, which is <code>7.5</code>, but between two integers <code>/</code> truncates. Fix it.', code: 'print((7 + 8) / 2)', expected: '7.5' },
    { id: 'bug-g4-2', difficulty: 'medio', title: 'float() too late', prompt: 'You want to print <code>3.5</code>, but the integer division happens before converting to float. Fix it.', code: 'print(float(7 / 2))', expected: '3.5' },
    { id: 'bug-g4-3', difficulty: 'medio', title: '_ready is never called', prompt: 'It should print <code>ready</code> on its own, at startup, but the function does not have the name Godot expects. Fix it.', code: 'func ready():\n    print("ready")', expected: 'ready' },
    { id: 'bug-g4-4', difficulty: 'dificil', title: '% with decimals', prompt: 'You want the remainder of dividing 7.5 by 2 (<code>1.5</code>), but <code>%</code> only works with integers. Fix it.', code: 'print(7.5 % 2)', expected: '1.5' },
  ]
};

// ---------------- modo "Predice la salida" ----------------
const PREDICT_GODOT4 = {
  label: 'Godot 4: types and startup',
  items: [
    { id: 'predict-g4-1', difficulty: 'facil', title: 'Integer division', prompt: 'What does this code print?', code: 'print(7 / 2)', options: ['3.5', '3', '4', '3.0'], answerIndex: 1 },
    { id: 'predict-g4-2', difficulty: 'facil', title: 'Division with a float', prompt: 'What does this code print?', code: 'print(7 / 2.0)', options: ['3', '3.0', '3.5', '4'], answerIndex: 2 },
    { id: 'predict-g4-3', difficulty: 'medio', title: 'The type of a quotient', prompt: 'What does this code print?', code: 'print(typeof(10 / 4))\nprint(typeof(10 / 4.0))', options: ['int\nint', 'int\nfloat', 'float\nfloat', 'float\nint'], answerIndex: 1 },
    { id: 'predict-g4-4', difficulty: 'medio', title: 'An integer stored in a float', prompt: 'What does this code print?', code: 'var x: float = 3\nprint(x)', options: ['3', '3.0', 'Error', 'null'], answerIndex: 1 },
    { id: 'predict-g4-5', difficulty: 'dificil', title: 'Order of _ready', prompt: 'What does this code print?', code: 'func _ready():\n    print("B")\nprint("A")', options: ['A\nB', 'B\nA', 'A', 'B'], answerIndex: 0 },
    { id: 'predict-g4-6', difficulty: 'dificil', title: '@onready arrives late', prompt: 'What does this code print?', code: '@onready var x = 5\nfunc _ready():\n    print(x)\nprint(x)', options: ['5\n5', 'null\n5', '5\nnull', 'null\nnull'], answerIndex: 1 },
    { id: 'predict-g4-7', difficulty: 'dificil', title: 'Field without self', prompt: 'What does this code print?', code: 'class Counter:\n    var n = 0\n    func inc():\n        n += 1\nvar c = Counter.new()\nc.inc()\nc.inc()\nprint(c.n)', options: ['0', '1', '2', 'Error'], answerIndex: 2 },
    { id: 'predict-g4-8', difficulty: 'experto', title: '% and fmod', prompt: 'What does this code print?', code: 'print(10 % 4)\nprint(fmod(10.5, 4))', options: ['2\n2.5', '2.0\n2.5', '2\n2', '2.5\n2'], answerIndex: 0 },
  ]
};
