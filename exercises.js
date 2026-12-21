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
  { id: 'variables-1', difficulty: 'facil', title: 'Declare and print', build: () => ({
    prompt: `Store the text <code>"Hello GDScript"</code> in a variable and show it in the console.`,
    code: 'var message = "Hello GDScript"\nprint(message)' }) },
  { id: 'variables-2', difficulty: 'facil', title: 'Sum of two variables', build: () => ({
    prompt: `Store the numbers 8 and 15 in two variables and show their sum.`,
    code: 'var a = 8\nvar b = 15\nprint(a + b)' }) },
  { id: 'variables-3', difficulty: 'facil', title: 'Swapping values', build: () => ({
    prompt: `Store 3 in a variable <code>x</code> and 9 in another one <code>y</code>. First show the value of <code>y</code>, then the value of <code>x</code>, each on its own line.`,
    code: 'var x = 3\nvar y = 9\nprint(y)\nprint(x)' }) },
  { id: 'variables-6', difficulty: 'facil', title: 'Simple multiplication', build: () => ({
    prompt: `Store the numbers 6 and 7 in two variables and show their product.`,
    code: 'var a = 6\nvar b = 7\nprint(a * b)' }) },
  { id: 'variables-7', difficulty: 'facil', title: 'Compound assignment', build: () => ({
    prompt: `Store 10 in a variable, increase its value by 5 (on the same variable) and show the result.`,
    code: 'var counter = 10\ncounter += 5\nprint(counter)' }) },
  { id: 'variables-9', difficulty: 'facil', title: 'Absolute value', build: () => ({
    prompt: `Store -15 in a variable and show its absolute value (the number without its sign).`,
    code: 'var n = -15\nprint(abs(n))' }) },
  // ---- migrated originals (medio: 4) ----
  { id: 'variables-4', difficulty: 'medio', title: 'Concatenating text', build: () => ({
    prompt: `Store the name <code>"Luna"</code> and the age 12 in two variables. Show, on a single line, exactly <code>Luna has 12 years</code>, building the sentence from those variables.`,
    code: 'var name = "Luna"\nvar age = 12\nprint(name, " has ", age, " years")' }) },
  { id: 'variables-5', difficulty: 'medio', title: 'Data type', build: () => ({
    prompt: `Store the number <code>3.5</code> in a variable and show its data type (use the engine function that reports the type of a value).`,
    code: 'var value = 3.5\nprint(typeof(value))' }) },
  { id: 'variables-8', difficulty: 'medio', title: 'Type conversion', build: () => ({
    prompt: `Store the text <code>"42"</code> in a variable. Convert it to an integer, add 8 to it and show the result.`,
    code: 'var text = "42"\nprint(int(text) + 8)' }) },
  { id: 'variables-10', difficulty: 'medio', title: 'Combined booleans', build: () => ({
    prompt: `Store <code>true</code> in a variable <code>activo</code> and 5 in <code>level</code>. Show whether the character is active <b>and also</b> its level is greater than 3.`,
    code: 'var activo = true\nvar level = 5\nprint(activo and level > 3)' }) },

  // ---- new facil (4) ----
  { id: 'variables-11', difficulty: 'facil', title: 'Subtracting variables', build: () => {
    const a = randInt(20, 60), b = randInt(1, 19);
    return { prompt: `Store ${a} and ${b} in two variables and show the first minus the second.`,
      code: `var a = ${a}\nvar b = ${b}\nprint(a - b)` };
  } },
  { id: 'variables-12', difficulty: 'facil', title: 'Length of a string', build: () => {
    const palabra = pickRandom(['dragon', 'sword', 'castle', 'adventure', 'map']);
    return { prompt: `Store the word <code>"${palabra}"</code> in a variable and show how many characters it has.`,
      code: `var word = "${palabra}"\nprint(word.length())` };
  } },
  { id: 'variables-13', difficulty: 'facil', title: 'Direct boolean', build: () => {
    const val = pickRandom([true, false]);
    return { prompt: `Store the boolean value <code>${val}</code> in a variable and show it.`,
      code: `var on = ${val}\nprint(on)` };
  } },
  { id: 'variables-14', difficulty: 'facil', title: 'Smaller of two', build: () => {
    const a = randInt(1, 50), b = randInt(1, 50);
    return { prompt: `Store ${a} and ${b} in two variables and show the smaller one.`,
      code: `var a = ${a}\nvar b = ${b}\nprint(min(a, b))` };
  } },

  // ---- new medio (6) ----
  { id: 'variables-15', difficulty: 'medio', title: 'Integer division', build: () => {
    const a = randInt(20, 99), b = randInt(2, 9);
    return { prompt: `Store ${a} and ${b} (two integers) and show the result of dividing the first by the second. Notice what happens to the decimals: between integers, the result is truncated.`,
      code: `var a = ${a}\nvar b = ${b}\nprint(a / b)` };
  } },
  { id: 'variables-16', difficulty: 'medio', title: 'Rounding a value', build: () => {
    const n = randFloat1(1, 20);
    return { prompt: `Store ${n} in a variable and show that number rounded to the nearest integer.`,
      code: `var n = ${n}\nprint(round(n))` };
  } },
  { id: 'variables-17', difficulty: 'medio', title: 'Chained compound assignments', build: () => {
    const inicio = randInt(2, 10), suma = randInt(2, 8), mult = randInt(2, 4);
    return { prompt: `Store ${inicio} in a variable. Add ${suma} to it and then multiply the result by ${mult}, always modifying the same variable. Show the final result.`,
      code: `var value = ${inicio}\nvalue += ${suma}\nvalue *= ${mult}\nprint(value)` };
  } },
  { id: 'variables-18', difficulty: 'medio', title: 'Ternary expression', build: () => {
    const n = randInt(-10, 10);
    return { prompt: `Store ${n} in a variable. In a single line of code, show <code>positive</code> if the number is 0 or greater, or <code>negative</code> if it is less than 0.`,
      code: `var n = ${n}\nprint("positive" if n >= 0 else "negative")` };
  } },
  { id: 'variables-19', difficulty: 'medio', title: 'Converting a string to a float', build: () => {
    const texto = randFloat1(1, 50).toString();
    const suma = randInt(1, 10);
    return { prompt: `Store the text <code>"${texto}"</code> in a variable. Convert it to a decimal number, add ${suma} to it and show the result.`,
      code: `var text = "${texto}"\nprint(float(text) + ${suma})` };
  } },
  { id: 'variables-20', difficulty: 'medio', title: 'Greater than or equal comparison', build: () => {
    const puntaje = randInt(0, 100), meta = randInt(0, 100);
    return { prompt: `Store ${puntaje} as the score and ${meta} as the goal. Show whether the score reaches or exceeds the goal (<code>true</code> or <code>false</code>).`,
      code: `var score = ${puntaje}\nvar goal = ${meta}\nprint(score >= goal)` };
  } },

  // ---- new dificil (10) ----
  { id: 'variables-21', difficulty: 'dificil', title: 'Nested ternary', build: () => {
    const n = randInt(0, 100);
    return { prompt: `Store ${n} in a variable. In a single line of code, show <code>height</code> if it is greater than 70, <code>medium</code> if it is greater than 30, or <code>low</code> otherwise.`,
      code: `var n = ${n}\nprint("high" if n > 70 else ("medium" if n > 30 else "low"))` };
  } },
  { id: 'variables-22', difficulty: 'dificil', title: 'Formatting with %', build: () => {
    const nombre = pickRandom(['Ana', 'Kai', 'Sol']);
    const puntos = randInt(1, 999);
    return { prompt: `Store the name <code>"${nombre}"</code> and the points ${puntos}. Show exactly <code>${nombre} has ${puntos} points</code>, building the text with GDScript's placeholder formatting (values inserted into a string).`,
      code: `var name = "${nombre}"\nvar points = ${puntos}\nprint("%s has %d points" % [name, points])` };
  } },
  { id: 'variables-23', difficulty: 'dificil', title: 'Unpacking an array into variables', build: () => {
    const a = randInt(1, 50), b = randInt(1, 50);
    return { prompt: `Unpack an array holding the values ${a} and ${b} into two variables, <code>x</code> and <code>y</code>, in a single line of code. Show the sum of both.`,
      code: `var x, y = [${a}, ${b}]\nprint(x + y)` };
  } },
  { id: 'variables-24', difficulty: 'dificil', title: 'Combined logic with not', build: () => {
    const a = pickRandom([true, false]), b = pickRandom([true, false]);
    return { prompt: `Store ${a} and ${b} (two booleans). Evaluate: "not a, and b, or not b" (respect precedence: <code>not</code> first, then <code>and</code>, finally <code>or</code>) and show the result.`,
      code: `var a = ${a}\nvar b = ${b}\nprint(not a and b or not b)` };
  } },
  { id: 'variables-25', difficulty: 'dificil', title: 'Truncating a float to an integer', build: () => {
    const n = randFloat1(1, 99);
    return { prompt: `Store ${n} (a decimal) and show its conversion to an integer. Notice whether the decimal part is rounded or simply dropped.`,
      code: `var n = ${n}\nprint(int(n))` };
  } },
  { id: 'variables-26', difficulty: 'dificil', title: 'Chaining string methods', build: () => {
    const frase = pickRandom(['hello world', 'gdscript is great', 'godot engine']);
    return { prompt: `Store the phrase <code>"${frase}"</code> in a variable. Show its first 5 characters, but in uppercase.`,
      code: `var sentence = "${frase}"\nprint(sentence.to_upper().substr(0, 5))` };
  } },
  { id: 'variables-27', difficulty: 'dificil', title: 'Comparing different types', build: () => {
    const n = randInt(1, 20);
    return { prompt: `Store the number ${n} in a variable, and that same value written as text (<code>"${n}"</code>) in another one. Show whether both variables have the same data type.`,
      code: `var n = ${n}\nvar text = "${n}"\nprint(typeof(n) == typeof(text))` };
  } },
  { id: 'variables-28', difficulty: 'dificil', title: 'Splitting and rejoining a string', build: () => {
    const frase = pickRandom(['one two three', 'sun moon star', 'red green blue']);
    return { prompt: `Store the phrase <code>"${frase}"</code>. Split it into words, store those words in a variable <code>parts</code> and show the words joined with hyphens (<code>-</code>) instead of spaces.`,
      code: `var sentence = "${frase}"\nvar parts = sentence.split(" ")\nprint(parts.join("-"))` };
  } },
  { id: 'variables-29', difficulty: 'dificil', title: 'Maximum of a set', build: () => {
    const a = randInt(1, 30), b = randInt(1, 30), c = randInt(1, 30);
    return { prompt: `Store ${a}, ${b} and ${c} in three variables and show the largest of the three.`,
      code: `var a = ${a}\nvar b = ${b}\nvar c = ${c}\nprint(max(a, b, c))` };
  } },
  { id: 'variables-30', difficulty: 'dificil', title: 'Operator precedence', build: () => {
    const a = randInt(2, 9), b = randInt(2, 9), c = randInt(2, 9);
    return { prompt: `Store ${a}, ${b} and ${c} in three variables. Compute <i>a + b × c − (a modulo b)</i> and show the result, respecting operator precedence.`,
      code: `var a = ${a}\nvar b = ${b}\nvar c = ${c}\nprint(a + b * c - a % b)` };
  } },

  // ---- new experto (10) ----
  { id: 'variables-31', difficulty: 'experto', title: 'Nested dictionary in a variable', build: () => {
    const nombre = pickRandom(['Rex', 'Nova', 'Zeta']);
    const nivel = randInt(1, 20);
    return { prompt: `Create a dictionary <code>hero</code> with the name <code>"${nombre}"</code> and, inside it, another dictionary of stats holding the level ${nivel}. Show the level by accessing it from <code>hero</code>.`,
      code: `var hero = {"name": "${nombre}", "stats": {"level": ${nivel}}}\nprint(hero["stats"]["level"])` };
  } },
  { id: 'variables-32', difficulty: 'experto', title: 'Array inside an array', build: () => {
    const a = randInt(1, 9), b = randInt(1, 9);
    return { prompt: `Create a table (an array of arrays) with two rows: the first with <code>1, 2</code> and the second with <code>${a}, ${b}</code>. Show the value in the second row, second column.`,
      code: `var board = [[1, 2], [${a}, ${b}]]\nprint(board[1][1])` };
  } },
  { id: 'variables-33', difficulty: 'experto', title: 'Storing a function in a variable', build: () => {
    const a = randInt(1, 9), b = randInt(1, 9), c = randInt(1, 9);
    return { prompt: `Create a function that doubles a number and store it in a variable (without calling it). Use it to show a new array with every value of <code>[${a}, ${b}, ${c}]</code> doubled.`,
      code: `func double(n):\n    return n * 2\nvar operation = double\nvar numbers = [${a}, ${b}, ${c}]\nprint(numbers.map(operation))` };
  } },
  { id: 'variables-34', difficulty: 'experto', title: 'Mixed conversion with strings', build: () => {
    const flag = pickRandom([true, false]);
    const val = randFloat1(1, 9);
    return { prompt: `Store the boolean <code>${flag}</code> and the number <code>${val}</code> in two variables. Show both as text on a single line, separated by <code> / </code>.`,
      code: `var activo = ${flag}\nvar measure = ${val}\nprint(str(activo) + " / " + str(measure))` };
  } },
  { id: 'variables-35', difficulty: 'experto', title: 'Evaluation order with reassignment', build: () => {
    const inicio = randInt(1, 10);
    return { prompt: `Store ${inicio} in <code>x</code> and show it. Then add <code>x</code> to itself, store the result in <code>x</code> and show it. Finally multiply <code>x</code> by itself, store the result and show it. Three lines should appear.`,
      code: `var x = ${inicio}\nprint(x)\nx = x + x\nprint(x)\nx = x * x\nprint(x)` };
  } },
  { id: 'variables-36', difficulty: 'experto', title: 'String with a line break', build: () => {
    const a = pickRandom(['Fire', 'Ice', 'Lightning']);
    const b = pickRandom(['Attack', 'Defense', 'Speed']);
    return { prompt: `Store in a variable a two-line text: <code>${a}</code> and <code>${b}</code>, separated by a line break (written <code>\\n</code> inside the text). Show it with a single print instruction.`,
      code: `var line = "${a}\\n${b}"\nprint(line)` };
  } },
  { id: 'variables-37', difficulty: 'experto', title: 'Absolute value of a difference', build: () => {
    const a = randInt(1, 100), b = randInt(1, 100);
    return { prompt: `Store ${a} and ${b} in two variables. Show the distance between them (the difference, always positive, no matter which one is bigger).`,
      code: `var a = ${a}\nvar b = ${b}\nprint(abs(a - b))` };
  } },
  { id: 'variables-38', difficulty: 'experto', title: 'Chained comparison with and/or', build: () => {
    const edad = randInt(0, 100);
    const tieneEntrada = pickRandom([true, false]);
    return { prompt: `Store the age ${edad} and whether they have a ticket: <code>${tieneEntrada}</code>. Show whether they may enter: they must be an adult <b>or</b> have a ticket, <b>and also</b> be younger than 90.`,
      code: `var age = ${edad}\nvar has_entry = ${tieneEntrada}\nprint((age >= 18 or has_entry) and age < 90)` };
  } },
  { id: 'variables-39', difficulty: 'experto', title: 'Replacing text', build: () => {
    const opciones = [
      { original: 'cat black', buscar: 'black', reemplazo: 'white' },
      { original: 'brown dog', buscar: 'brown', reemplazo: 'gray' },
      { original: 'blue bird', buscar: 'blue', reemplazo: 'red' },
    ];
    const { original, buscar, reemplazo } = pickRandom(opciones);
    return { prompt: `Store the text <code>"${original}"</code> and show that same text with <code>"${buscar}"</code> replaced by <code>"${reemplazo}"</code>.`,
      code: `var text = "${original}"\nprint(text.replace("${buscar}", "${reemplazo}"))` };
  } },
  { id: 'variables-40', difficulty: 'experto', title: 'Combined floor and ceiling', build: () => {
    const n = randFloat1(1, 50);
    return { prompt: `Store ${n} in a variable. Show the difference between rounding it up and rounding it down.`,
      code: `var n = ${n}\nprint(ceil(n) - floor(n))` };
  } },

  // ---- new maestro (10) ----
  { id: 'variables-41', difficulty: 'maestro', title: 'Chain of conversions', build: () => {
    const n = randInt(1, 50);
    return { prompt: `Store ${n} in a variable. Convert it to a decimal, then to text and finally back to an integer; show the result.`,
      code: `var n = ${n}\nprint(int(str(float(n))))` };
  } },
  { id: 'variables-42', difficulty: 'maestro', title: 'Dictionary with an array and method access', build: () => {
    const items = pickRandom([['sword', 'shield'], ['potion', 'map'], ['bow', 'arrow']]);
    return { prompt: `Create a dictionary <code>backpack</code> with a list of items (<code>"${items[0]}"</code> and <code>"${items[1]}"</code>) and a weight of 5. Show the number of items plus the weight.`,
      code: `var backpack = {"items": ["${items[0]}", "${items[1]}"], "weight": 5}\nprint(backpack["items"].size() + backpack["weight"])` };
  } },
  { id: 'variables-43', difficulty: 'maestro', title: 'Ternary inside a format string', build: () => {
    const vida = randInt(0, 100);
    return { prompt: `Store ${vida} as health. Show <code>State: alive</code> if it is greater than 0, or <code>State: dead</code> otherwise, building the text with placeholder formatting.`,
      code: `var health = ${vida}\nprint("State: %s" % ["alive" if health > 0 else "dead"])` };
  } },
  { id: 'variables-44', difficulty: 'maestro', title: 'Reassigning using its own value', build: () => {
    const base = randInt(1, 20);
    return { prompt: `Store ${base} as the score. Double it and subtract 1, modifying the same variable. Show <code>Final score: </code> followed by the value.`,
      code: `var score = ${base}\nscore = score * 2 - 1\nprint("Final score: " + str(score))` };
  } },
  { id: 'variables-45', difficulty: 'maestro', title: 'Multiple combined boolean conditions', build: () => {
    const a = randInt(0, 20), b = randInt(0, 20), c = randInt(0, 20);
    return { prompt: `Store ${a}, ${b} and ${c}. Show whether either of these two situations holds: (a is greater than b <b>and</b> b is greater than c) <b>or</b> (a equals c <b>and</b> a is not greater than b).`,
      code: `var a = ${a}\nvar b = ${b}\nvar c = ${c}\nprint((a > b and b > c) or (a == c and not (a > b)))` };
  } },
  { id: 'variables-46', difficulty: 'maestro', title: 'Unpacking and recombining values', build: () => {
    const a = randInt(1, 20), b = randInt(1, 20), c = randInt(1, 20);
    return { prompt: `Unpack an array holding the values ${a}, ${b} and ${c} into three variables <code>x</code>, <code>y</code>, <code>z</code> in a single line. Show their average as an integer division.`,
      code: `var x, y, z = [${a}, ${b}, ${c}]\nprint((x + y + z) / 3)` };
  } },
  { id: 'variables-47', difficulty: 'maestro', title: 'Nested string with multiple formatting', build: () => {
    const nombre = pickRandom(['Iris', 'Draco', 'Nyx']);
    const nivel = randInt(1, 99);
    const clase = pickRandom(['Mage', 'Warrior', 'Archer']);
    return { prompt: `Store the name <code>"${nombre}"</code>, the level ${nivel} and the class <code>"${clase}"</code>. Show exactly <code>${nombre} (Nv. ${nivel}) - ${clase}</code>, building the text with placeholder formatting.`,
      code: `var name = "${nombre}"\nvar level = ${nivel}\nvar class_type = "${clase}"\nprint("%s (Nv. %d) - %s" % [name, level, class_type])` };
  } },
  { id: 'variables-48', difficulty: 'maestro', title: 'Filtering with a function stored in a variable', build: () => {
    const vals = [randInt(-10, -1), randInt(1, 10), randInt(-10, -1), randInt(1, 10)];
    return { prompt: `Create a function that tells whether a number is positive and store it in a variable. Use it to filter the array <code>[${vals.join(', ')}]</code> and show only the positive ones.`,
      code: `func es_positive(n):\n    return n > 0\nvar checker = es_positive\nvar numbers = [${vals.join(', ')}]\nprint(numbers.filter(checker))` };
  } },
  { id: 'variables-49', difficulty: 'maestro', title: 'Chaining substr, to_upper and length', build: () => {
    const frase = pickRandom(['the dragon flies high', 'the princess reads books', 'the mage casts spells']);
    return { prompt: `Store the phrase <code>"${frase}"</code>. Take 6 characters starting at position 3, convert them to uppercase and show how many characters that result has.`,
      code: `var sentence = "${frase}"\nprint(sentence.substr(3, 6).to_upper().length())` };
  } },
  { id: 'variables-50', difficulty: 'maestro', title: 'Three variables, two ternary conditions', build: () => {
    const hp = randInt(0, 100), mp = randInt(0, 100);
    return { prompt: `Store ${hp} as HP and ${mp} as MP. With a single print instruction show the status of both in this format: <code>HP:ok MP:low</code>, where each status is <code>low</code> if the value is below 30 and <code>ok</code> otherwise (there is a space before <code>MP</code> and none after the colons).`,
      code: `var hp = ${hp}\nvar mp = ${mp}\nprint("HP:", "low" if hp < 30 else "ok", " MP:", "low" if mp < 30 else "ok")` };
  } },
];

const condicionalesGenerators = [
  // ---- migrated originals ----
  { id: 'condicionales-mayor-menor', difficulty: 'facil', title: 'Comparing with a number', build: () => {
    const num = randInt(1, 50); const umbral = randInt(1, 50);
    return { prompt: `Store ${num} in a variable. Show <code>Greater</code> if it is greater than ${umbral}, or <code>Less or equal</code> otherwise.`,
      code: `var num = ${num}\nif num > ${umbral}:\n    print("Greater")\nelse:\n    print("Less or equal")` };
  } },
  { id: 'condicionales-signo', difficulty: 'medio', title: 'Positive, negative or zero', build: () => {
    const num = pickRandom([0, randInt(-30, -1), randInt(1, 30)]);
    return { prompt: `Store ${num} in a variable. Show <code>Positive</code>, <code>Negative</code> or <code>Zero</code> as appropriate.`,
      code: `var num = ${num}\nif num > 0:\n    print("Positive")\nelif num < 0:\n    print("Negative")\nelse:\n    print("Zero")` };
  } },
  { id: 'condicionales-par-impar', difficulty: 'facil', title: 'Even or odd', build: () => {
    const num = randInt(1, 100);
    return { prompt: `Store ${num} in a variable. Show <code>Even</code> if the number is even, or <code>Odd</code> if not.`,
      code: `var num = ${num}\nif num % 2 == 0:\n    print("Even")\nelse:\n    print("Odd")` };
  } },
  { id: 'condicionales-rango-edad', difficulty: 'medio', title: 'Age range', build: () => {
    const edad = randInt(1, 90);
    return { prompt: `Store the age ${edad}. Show <code>Child</code> (under 13), <code>Teen</code> (under 18), <code>Adult</code> (under 65) or <code>Senior</code> (everyone else).`,
      code: `var age = ${edad}\nif age < 13:\n    print("Child")\nelif age < 18:\n    print("Teen")\nelif age < 65:\n    print("Adult")\nelse:\n    print("Senior")` };
  } },
  { id: 'condicionales-nota-aprobatoria', difficulty: 'facil', title: 'Passing grade', build: () => {
    const nota = randFloat1(2, 10);
    return { prompt: `Store the grade ${nota}. Show <code>Passed</code> if it is 6 or more, or <code>Failed</code> otherwise.`,
      code: `var grade = ${nota}\nif grade >= 6:\n    print("Passed")\nelse:\n    print("Failed")` };
  } },
  { id: 'condicionales-multiplo', difficulty: 'medio', title: 'Multiple of 3 and 5', build: () => {
    const num = pickRandom([15, 30, 45, 60, randInt(1, 60)]);
    return { prompt: `Store ${num} in a variable. Show <code>FizzBuzz</code> if it is a multiple of both 3 <b>and</b> 5, or <code>No</code> otherwise.`,
      code: `var num = ${num}\nif num % 3 == 0 and num % 5 == 0:\n    print("FizzBuzz")\nelse:\n    print("No")` };
  } },
  { id: 'condicionales-comparar-strings', difficulty: 'facil', title: 'Comparing strings', build: () => {
    const nombres = ['Ana', 'Leo', 'Sol', 'Kai', 'Mia', 'Tom'];
    const nombre = pickRandom(nombres); const objetivo = pickRandom(nombres);
    return { prompt: `Store the name <code>"${nombre}"</code>. Show <code>Match</code> if it equals <code>"${objetivo}"</code>, or <code>No match</code> otherwise.`,
      code: `var name = "${nombre}"\nif name == "${objetivo}":\n    print("Match")\nelse:\n    print("No match")` };
  } },
  { id: 'condicionales-validar-rango', difficulty: 'medio', title: 'Validating a range', build: () => {
    const x = pickRandom([randInt(1, 100), randInt(-20, 0), randInt(101, 130)]);
    return { prompt: `Store ${x} in a variable. Show <code>In range</code> if it is between 1 and 100 (both included), or <code>Out of range</code> otherwise.`,
      code: `var x = ${x}\nif x >= 1 and x <= 100:\n    print("In range")\nelse:\n    print("Out of range")` };
  } },
  { id: 'condicionales-negar', difficulty: 'dificil', title: 'Negating a condition', build: () => {
    const n = pickRandom([0, 0, randInt(1, 20)]);
    return { prompt: `Store ${n} in a variable. Show <code>It is zero</code> if the value counts as "falsy" in a condition (0 does), or <code>It is not zero</code> otherwise. Take advantage of that in the condition, without explicitly comparing to 0.`,
      code: `var n = ${n}\nif not n:\n    print("It is zero")\nelse:\n    print("It is not zero")` };
  } },
  { id: 'condicionales-categoria-nota', difficulty: 'medio', title: 'Grade category', build: () => {
    const nota = randInt(0, 100);
    return { prompt: `Store the grade ${nota}. Show the letter <code>A</code> (90 or more), <code>B</code> (80 or more), <code>C</code> (70 or more) or <code>D</code> (below 70).`,
      code: `var grade = ${nota}\nif grade >= 90:\n    print("A")\nelif grade >= 80:\n    print("B")\nelif grade >= 70:\n    print("C")\nelse:\n    print("D")` };
  } },

  // ---- new facil (6) ----
  { id: 'condicionales-11', difficulty: 'facil', title: 'Is of legal age', build: () => {
    const edad = randInt(1, 99);
    return { prompt: `Store the age ${edad}. Show <code>Adult</code> if it is 18 or more, or <code>Minor</code> otherwise.`,
      code: `var age = ${edad}\nif age >= 18:\n    print("Adult")\nelse:\n    print("Minor")` };
  } },
  { id: 'condicionales-12', difficulty: 'facil', title: 'Correct password', build: () => {
    const opciones = ['1234', 'key', 'abcd', 'admin'];
    const real = pickRandom(opciones); const ingresada = pickRandom(opciones);
    return { prompt: `Store the real password <code>"${real}"</code> and the entered password <code>"${ingresada}"</code>. Show <code>Access granted</code> if they are equal, or <code>Access denied</code> otherwise.`,
      code: `var real = "${real}"\nvar entered = "${ingresada}"\nif real == entered:\n    print("Access granted")\nelse:\n    print("Access denied")` };
  } },
  { id: 'condicionales-13', difficulty: 'facil', title: 'Number inside an array', build: () => {
    const lista = [randInt(1, 20), randInt(1, 20), randInt(1, 20)];
    const buscado = pickRandom([...lista, randInt(21, 30)]);
    return { prompt: `Store the list <code>[${lista.join(', ')}]</code> and the sought value ${buscado}. Show <code>Is there</code> if the value appears in the list, or <code>Is not there</code> otherwise.`,
      code: `var list = [${lista.join(', ')}]\nvar wanted = ${buscado}\nif list.has(wanted):\n    print("Is there")\nelse:\n    print("Is not there")` };
  } },
  { id: 'condicionales-14', difficulty: 'facil', title: 'Health depleted', build: () => {
    const vida = randInt(0, 20);
    return { prompt: `Store the health ${vida}. Show <code>Game Over</code> if it is 0 or less, or <code>Keep playing</code> otherwise.`,
      code: `var health = ${vida}\nif health <= 0:\n    print("Game Over")\nelse:\n    print("Keep playing")` };
  } },
  { id: 'condicionales-15', difficulty: 'facil', title: 'Freezing temperature', build: () => {
    const temp = randInt(-10, 30);
    return { prompt: `Store the temperature ${temp}. Show <code>It freezes</code> if it is 0 or less, or <code>It does not freeze</code> otherwise.`,
      code: `var temp = ${temp}\nif temp <= 0:\n    print("It freezes")\nelse:\n    print("It does not freeze")` };
  } },
  { id: 'condicionales-16', difficulty: 'facil', title: 'Divisible by 4', build: () => {
    const num = randInt(1, 100);
    return { prompt: `Store ${num} in a variable. Show <code>Divisible</code> if it is divisible by 4, or <code>Not divisible</code> otherwise.`,
      code: `var num = ${num}\nif num % 4 == 0:\n    print("Divisible")\nelse:\n    print("Not divisible")` };
  } },

  // ---- new medio (5) ----
  { id: 'condicionales-17', difficulty: 'medio', title: 'Classifying a triangle by its sides', build: () => {
    const tipo = pickRandom(['equilateral', 'isosceles', 'scalene']);
    let a, b, c;
    if (tipo === 'equilateral') { a = b = c = randInt(2, 10); }
    else if (tipo === 'isosceles') { a = b = randInt(2, 10); c = a + randInt(1, 3); }
    else { a = randInt(2, 6); b = a + randInt(1, 3); c = b + randInt(1, 3); }
    return { prompt: `Store the sides of a triangle: ${a}, ${b} and ${c}. Show <code>Equilateral</code> (all three equal), <code>Isosceles</code> (at least two equal) or <code>Scalene</code> (all different).`,
      code: `var a = ${a}\nvar b = ${b}\nvar c = ${c}\nif a == b and b == c:\n    print("Equilateral")\nelif a == b or b == c or a == c:\n    print("Isosceles")\nelse:\n    print("Scalene")` };
  } },
  { id: 'condicionales-18', difficulty: 'medio', title: 'Leap year', build: () => {
    const anio = pickRandom([2000, 2020, 2024, 1900, 2023, 2100, randInt(1900, 2100)]);
    return { prompt: `Store the year ${anio}. Show <code>Leap year</code> or <code>Not a leap year</code> following the calendar rule: it is a leap year if divisible by 4, except those divisible by 100, which only are if also divisible by 400.`,
      code: `var anio = ${anio}\nif (anio % 4 == 0 and anio % 100 != 0) or anio % 400 == 0:\n    print("Leap year")\nelse:\n    print("Not a leap year")` };
  } },
  { id: 'condicionales-19', difficulty: 'medio', title: 'Quantity discount', build: () => {
    const cantidad = randInt(1, 30);
    return { prompt: `Store the quantity ${cantidad}. Show <code>20% discount</code> if they buy 10 or more, <code>10% discount</code> if they buy 5 or more, or <code>No discount</code> otherwise.`,
      code: `var amount = ${cantidad}\nif amount >= 10:\n    print("20% discount")\nelif amount >= 5:\n    print("10% discount")\nelse:\n    print("No discount")` };
  } },
  { id: 'condicionales-20', difficulty: 'medio', title: 'Simplified BMI range', build: () => {
    const imc = randInt(15, 35);
    return { prompt: `Store the BMI ${imc}. Show <code>Underweight</code> (under 18), <code>Normal</code> (under 25), <code>Overweight</code> (under 30) or <code>Obesity</code> (everything else).`,
      code: `var bmi = ${imc}\nif bmi < 18:\n    print("Underweight")\nelif bmi < 25:\n    print("Normal")\nelif bmi < 30:\n    print("Overweight")\nelse:\n    print("Obesity")` };
  } },
  { id: 'condicionales-21', difficulty: 'medio', title: 'Both positive', build: () => {
    const a = randInt(-10, 10); const b = randInt(-10, 10);
    return { prompt: `Store ${a} and ${b}. Show <code>Both positive</code> if both are greater than 0, or <code>Not both positive</code> otherwise.`,
      code: `var a = ${a}\nvar b = ${b}\nif a > 0 and b > 0:\n    print("Both positive")\nelse:\n    print("Not both positive")` };
  } },

  // ---- new dificil (9) ----
  { id: 'condicionales-22', difficulty: 'dificil', title: 'Weekday or weekend', build: () => {
    const dia = randInt(1, 7);
    return { prompt: `Store the day ${dia} (1 = Monday ... 7 = Sunday). Show <code>Weekend</code> if it is Saturday or Sunday, or <code>Workday</code> otherwise.`,
      code: `var day = ${dia}\nif day == 6 or day == 7:\n    print("Weekend")\nelse:\n    print("Workday")` };
  } },
  { id: 'condicionales-23', difficulty: 'dificil', title: 'Match with numbers', build: () => {
    const n = randInt(1, 5);
    return { prompt: `Store ${n} in a variable. Show <code>One</code>, <code>Two</code> or <code>Three</code> if it is 1, 2 or 3 respectively, and <code>Other</code> for any other value. Practice GDScript's case-selection structure.`,
      code: `var n = ${n}\nmatch n:\n    1:\n        print("One")\n    2:\n        print("Two")\n    3:\n        print("Three")\n    _:\n        print("Other")` };
  } },
  { id: 'condicionales-24', difficulty: 'dificil', title: 'Match with several values per case', build: () => {
    const dia = randInt(1, 7);
    return { prompt: `Store the day ${dia}. For 1 to 5 show <code>Week</code>; for 6 and 7 show <code>Weekend</code>. Use the case-selection structure, grouping values into a single case.`,
      code: `var day = ${dia}\nmatch day:\n    1, 2, 3, 4, 5:\n        print("Week")\n    6, 7:\n        print("Weekend")` };
  } },
  { id: 'condicionales-25', difficulty: 'dificil', title: 'Condition with mixed parentheses', build: () => {
    const a = randInt(0, 20); const b = randInt(0, 20); const c = randInt(0, 20);
    return { prompt: `Store ${a}, ${b} and ${c}. Show <code>Meets</code> if (a <b>or</b> b is greater than 10) <b>and also</b> c is greater than 5, or <code>Does not meet</code> otherwise.`,
      code: `var a = ${a}\nvar b = ${b}\nvar c = ${c}\nif (a > 10 or b > 10) and c > 5:\n    print("Meets")\nelse:\n    print("Does not meet")` };
  } },
  { id: 'condicionales-26', difficulty: 'dificil', title: 'Classifying a character', build: () => {
    const c = pickRandom(['a', 'e', 'b', 'z', 'o', 'x']);
    const vocales = ['a', 'e', 'i', 'o', 'u'];
    return { prompt: `Store the letter <code>"${c}"</code>. Show <code>Vowel</code> if it is a lowercase vowel (a, e, i, o, u), or <code>Consonant</code> otherwise.`,
      code: `var letter = "${c}"\nif letter == "a" or letter == "e" or letter == "i" or letter == "o" or letter == "u":\n    print("Vowel")\nelse:\n    print("Consonant")` };
  } },
  { id: 'condicionales-27', difficulty: 'dificil', title: 'Nested condition (if inside if)', build: () => {
    const edad = randInt(1, 90); const tienePermiso = pickRandom([true, false]);
    return { prompt: `Store the age ${edad} and whether they have permission: <code>${tienePermiso}</code>. If they are an adult (18 or more), show <code>Can enter</code> when they have permission or <code>Needs permission</code> when they do not. If they are a minor, show <code>Cannot enter</code>.`,
      code: `var age = ${edad}\nvar has_permission = ${tienePermiso}\nif age >= 18:\n    if has_permission:\n        print("Can enter")\n    else:\n        print("Needs permission")\nelse:\n    print("Cannot enter")` };
  } },
  { id: 'condicionales-28', difficulty: 'dificil', title: 'Comparing string lengths', build: () => {
    const a = pickRandom(['sun', 'moon', 'stars', 'sky']);
    const b = pickRandom(['sun', 'moon', 'stars', 'sky']);
    return { prompt: `Store two texts: <code>a = "${a}"</code> and <code>b = "${b}"</code>. Show <code>a is longer</code>, <code>b is longer</code> or <code>Equal</code>, depending on which has more characters.`,
      code: `var a = "${a}"\nvar b = "${b}"\nif a.length() > b.length():\n    print("a is longer")\nelif b.length() > a.length():\n    print("b is longer")\nelse:\n    print("Equal")` };
  } },
  { id: 'condicionales-29', difficulty: 'dificil', title: 'Match with a simulated range', build: () => {
    const nota = randInt(0, 10);
    return { prompt: `Store the grade ${nota}. Using case selection: from 0 to 4 show <code>Failed</code>; 5 or 6, <code>Enough</code>; any other value, <code>Good</code>.`,
      code: `var grade = ${nota}\nmatch grade:\n    0, 1, 2, 3, 4:\n        print("Failed")\n    5, 6:\n        print("Enough")\n    _:\n        print("Good")` };
  } },
  { id: 'condicionales-30', difficulty: 'dificil', title: 'Checking key and minimum level', build: () => {
    const nivel = randInt(1, 30); const clave = pickRandom(['gold', 'silver', 'bronze']);
    return { prompt: `Store the level ${nivel} and the key <code>"${clave}"</code>. Show <code>VIP access</code> if the key is <code>"gold"</code> <b>and</b> the level is 10 or more, or <code>Normal access</code> otherwise.`,
      code: `var level = ${nivel}\nvar key = "${clave}"\nif key == "gold" and level >= 10:\n    print("VIP access")\nelse:\n    print("Normal access")` };
  } },

  // ---- new experto (10) ----
  { id: 'condicionales-31', difficulty: 'experto', title: 'Classifying with a dictionary and match', build: () => {
    const opcion = randInt(1, 4);
    return { prompt: `Create a dictionary of options: 1 → <code>Sword</code>, 2 → <code>Shield</code>, 3 → <code>Potion</code>, 4 → <code>Map</code>. Store the option ${opcion}. Using case selection: if it is 1 or 2 show <code>Equipped: </code> followed by the name; in any other case show <code>Item: </code> followed by the name.`,
      code: `var options = {1: "Sword", 2: "Shield", 3: "Potion", 4: "Map"}\nvar option = ${opcion}\nmatch option:\n    1, 2:\n        print("Equipped: " + options[option])\n    _:\n        print("Item: " + options[option])` };
  } },
  { id: 'condicionales-32', difficulty: 'experto', title: 'Validating within an array of ranges', build: () => {
    const valores = [randInt(1, 100), randInt(1, 100), randInt(1, 100)];
    return { prompt: `Store the list <code>[${valores.join(', ')}]</code>. Create a second, empty list of valid values and add only those that are 50 or more. Show the list of valid values at the end.`,
      code: `var values = [${valores.join(', ')}]\nvar valid = []\nfor v in values:\n    if v >= 50:\n        valid.append(v)\nprint(valid)` };
  } },
  { id: 'condicionales-33', difficulty: 'experto', title: 'Condition with enum', build: () => {
    const idx = randInt(0, 2);
    return { prompt: `Create an enum with the states <code>IDLE</code>, <code>CORRIENDO</code> and <code>SALTANDO</code> (in that order) and store the current state with the numeric value ${idx}. Show <code>Moving</code> if the state is CORRIENDO or SALTANDO, or <code>Idle</code> otherwise. Compare against the enum names, not bare numbers.`,
      code: `enum State { IDLE, CORRIENDO, SALTANDO }\nvar current = ${idx}\nif current == State.CORRIENDO or current == State.SALTANDO:\n    print("Moving")\nelse:\n    print("Idle")` };
  } },
  { id: 'condicionales-34', difficulty: 'experto', title: 'Conditional inside a function', build: () => {
    const n = randInt(-20, 20);
    return { prompt: `Create a function that takes a number and returns <code>zero</code>, <code>positive</code> or <code>negative</code> as appropriate. Show what it returns for ${n}.`,
      code: `func classify(n):\n    if n == 0:\n        return "zero"\n    elif n > 0:\n        return "positive"\n    else:\n        return "negative"\nprint(classify(${n}))` };
  } },
  { id: 'condicionales-35', difficulty: 'experto', title: 'Checking a dictionary key before using it', build: () => {
    const stock = { manzana: randInt(0, 10), pera: randInt(0, 10) };
    const buscado = pickRandom(['apple', 'pear', 'grape']);
    return { prompt: `Create a stock dictionary with <code>apple</code>: ${stock.manzana} and <code>pear</code>: ${stock.pera}, and store the sought product <code>"${buscado}"</code>. If the product exists in the stock, show its quantity; otherwise show <code>Does not exist</code>.`,
      code: `var stock = {"apple": ${stock.manzana}, "pear": ${stock.pera}}\nvar product = "${buscado}"\nif stock.has(product):\n    print(stock[product])\nelse:\n    print("Does not exist")` };
  } },
  { id: 'condicionales-36', difficulty: 'experto', title: 'Condition with array size', build: () => {
    const n = randInt(1, 6);
    const items = Array.from({ length: n }, () => randInt(1, 20));
    return { prompt: `Store the list <code>[${items.join(', ')}]</code>. Show <code>Inventory full</code> if it has 5 or more elements, or <code>There is space</code> otherwise.`,
      code: `var items = [${items.join(', ')}]\nif items.size() >= 5:\n    print("Inventory full")\nelse:\n    print("There is space")` };
  } },
  { id: 'condicionales-37', difficulty: 'experto', title: 'Condition combining functions', build: () => {
    const n = randInt(1, 50);
    return { prompt: `Create a function that tells whether a number is even. Store ${n} in a variable. Show <code>Even and greater than 10</code> if the number is even <b>and also</b> greater than 10, or <code>Does not meet</code> otherwise.`,
      code: `func is_even(n):\n    return n % 2 == 0\nvar num = ${n}\nif is_even(num) and num > 10:\n    print("Even and greater than 10")\nelse:\n    print("Does not meet")` };
  } },
  { id: 'condicionales-38', difficulty: 'experto', title: 'Match with damage types', build: () => {
    const tipo = pickRandom(['fire', 'water', 'plant']);
    return { prompt: `Store the type <code>"${tipo}"</code>. Using case selection show: <code>fire</code> → <code>Weak against water</code>; <code>water</code> → <code>Weak against plant</code>; <code>plant</code> → <code>Weak against fire</code>.`,
      code: `var type = "${tipo}"\nmatch type:\n    "fire":\n        print("Weak against water")\n    "water":\n        print("Weak against plant")\n    "plant":\n        print("Weak against fire")` };
  } },
  { id: 'condicionales-39', difficulty: 'experto', title: 'Double condition with different variables', build: () => {
    const hp = randInt(0, 100); const mp = randInt(0, 100); const escudo = pickRandom([true, false]);
    return { prompt: `Store hp = ${hp}, mp = ${mp} and shield = <code>${escudo}</code>. Show <code>Survives</code> if hp is greater than 0 <b>and also</b> (mp is greater than 20 <b>or</b> there is a shield), or <code>Defeated</code> otherwise.`,
      code: `var hp = ${hp}\nvar mp = ${mp}\nvar shield = ${escudo}\nif hp > 0 and (mp > 20 or shield):\n    print("Survives")\nelse:\n    print("Defeated")` };
  } },
  { id: 'condicionales-40', difficulty: 'experto', title: 'Classifying an empty string', build: () => {
    const texto = pickRandom(['', 'hello', '', 'world']);
    return { prompt: `Store the text <code>"${texto}"</code>. Show <code>Empty</code> if the text has no content, or <code>Has contents</code> if it does. Take advantage of the fact that an empty text counts as "falsy" in a condition.`,
      code: `var text = "${texto}"\nif not text:\n    print("Empty")\nelse:\n    print("Has contents")` };
  } },

  // ---- new maestro (10) ----
  { id: 'condicionales-41', difficulty: 'maestro', title: 'Rank system with match and a function', build: () => {
    const puntos = randInt(0, 3000);
    return { prompt: `Create a function that takes some points and returns its rank based on thousands of points (integer division by 1000): 0 → <code>Bronze</code>, 1 → <code>Silver</code>, 2 → <code>Gold</code>, any other value → <code>Platinum</code>. Use case selection. Show the rank for ${puntos} points.`,
      code: `func interval(points):\n    match points / 1000:\n        0:\n            return "Bronze"\n        1:\n            return "Silver"\n        2:\n            return "Gold"\n        _:\n            return "Platinum"\nprint(interval(${puntos}))` };
  } },
  { id: 'condicionales-42', difficulty: 'maestro', title: 'Filtering and classifying in a single pass', build: () => {
    const n = randInt(3, 6);
    const nums = Array.from({ length: n }, () => randInt(-10, 10));
    return { prompt: `Store the list <code>[${nums.join(', ')}]</code>. Create two empty lists: one for even, positive numbers and another for odd, negative numbers. Go through the list sorting the values (those that meet neither condition are ignored). Show the even-positive list first and then the odd-negative one.`,
      code: `var numbers = [${nums.join(', ')}]\nvar evens_pos = []\nvar odds_neg = []\nfor n in numbers:\n    if n % 2 == 0 and n > 0:\n        evens_pos.append(n)\n    elif n % 2 != 0 and n < 0:\n        odds_neg.append(n)\nprint(evens_pos)\nprint(odds_neg)` };
  } },
  { id: 'condicionales-43', difficulty: 'maestro', title: 'Condition with a class and method', build: () => {
    const vida = randInt(0, 100);
    return { prompt: `Create a class <code>Character</code> with a health of ${vida} and a method that tells whether it is alive (health greater than 0). Create a character and show <code>Alive</code> or <code>Dead</code> as appropriate.`,
      code: `class Character:\n    var health = ${vida}\n    func is_alive():\n        return self.health > 0\nvar p = Character.new()\nif p.is_alive():\n    print("Alive")\nelse:\n    print("Dead")` };
  } },
  { id: 'condicionales-44', difficulty: 'maestro', title: 'Nested match inside a for', build: () => {
    const n = randInt(3, 5);
    const vals = Array.from({ length: n }, () => randInt(1, 3));
    return { prompt: `Store the list <code>[${vals.join(', ')}]</code>. Go through it and, for each value, use case selection: if it is 1, 2 or 3 show <code>One</code>, <code>Two</code> or <code>Three</code> respectively (other values show nothing).`,
      code: `var values = [${vals.join(', ')}]\nfor v in values:\n    match v:\n        1:\n            print("One")\n        2:\n            print("Two")\n        3:\n            print("Three")` };
  } },
  { id: 'condicionales-45', difficulty: 'maestro', title: 'Combining condition, dictionary and formatting', build: () => {
    const jugador = { nombre: pickRandom(['Kai', 'Mia', 'Leo']), vida: randInt(0, 100) };
    return { prompt: `Create a player dictionary with the name <code>"${jugador.nombre}"</code> and health ${jugador.vida}. If its health is greater than 50, show <code>${jugador.nombre} is fine</code>; otherwise show <code>${jugador.nombre} needs help</code>. Build the text with the name stored in the dictionary.`,
      code: `var player = {"name": "${jugador.nombre}", "health": ${jugador.vida}}\nif player["health"] > 50:\n    print("%s is fine" % player["name"])\nelse:\n    print("%s needs help" % player["name"])` };
  } },
  { id: 'condicionales-46', difficulty: 'maestro', title: 'Triple condition with break', build: () => {
    const objetivo = randInt(1, 20);
    const lista = [randInt(1, 20), randInt(1, 20), objetivo, randInt(1, 20)];
    return { prompt: `Store the list <code>[${lista.join(', ')}]</code> and the target ${objetivo}. Go through the list; as soon as you find a value equal to the target, show <code>Found</code> and stop going through it. If the value does not appear, nothing is shown.`,
      code: `var list = [${lista.join(', ')}]\nvar target = ${objetivo}\nfor v in list:\n    if v == target:\n        print("Found")\n        break` };
  } },
  { id: 'condicionales-47', difficulty: 'maestro', title: 'Inheritance with a condition on the method', build: () => {
    const esGato = pickRandom([true, false]);
    const clase = esGato ? 'Cat' : 'Dog';
    return { prompt: `Create a class <code>Animal</code> with a method <code>sound</code> that returns <code>"..."</code>, and two classes that inherit from it: <code>Cat</code> (sound <code>"Miau"</code>) and <code>Dog</code> (sound <code>"Guau"</code>). Create an object of class <code>${clase}</code>. Show <code>It is a cat</code> if its sound is <code>"Miau"</code>, or <code>It is not a cat</code> otherwise.`,
      code: `class Animal:\n    func sound():\n        return "..."\nclass Cat:\n    extends Animal\n    func sound():\n        return "Miau"\nclass Dog:\n    extends Animal\n    func sound():\n        return "Guau"\nvar a = ${clase}.new()\nif a.sound() == "Miau":\n    print("It is a cat")\nelse:\n    print("It is not a cat")` };
  } },
  { id: 'condicionales-48', difficulty: 'maestro', title: 'Compound validation with reduce', build: () => {
    const n = randInt(3, 5);
    const nums = Array.from({ length: n }, () => randInt(1, 20));
    return { prompt: `Store the list <code>[${nums.join(', ')}]</code>. Create a function that adds two numbers and use it to reduce the list to a single total (the sum of all its elements). Show <code>Height</code> if the total is greater than 30, or <code>Low</code> otherwise.`,
      code: `var numbers = [${nums.join(', ')}]\nfunc add(a, b):\n    return a + b\nvar total = numbers.reduce(add)\nif total > 30:\n    print("Height")\nelse:\n    print("Low")` };
  } },
  { id: 'condicionales-49', difficulty: 'maestro', title: 'Signal emitted under a compound condition', build: () => {
    const vida = randInt(1, 20); const dano = randInt(1, 25);
    return { prompt: `Create a signal <code>died</code> and a global variable <code>health = ${vida}</code>. Create a function that shows <code>Game Over</code> and connect it to the signal. Create another function that takes damage and subtracts it from the health: if health reaches 0 or less, emit the signal; otherwise show <code>Health left: </code> followed by the health. Call it with a damage of ${dano}.`,
      code: `signal died\nvar health = ${vida}\nfunc on_died():\n    print("Game Over")\ndied.connect(on_died)\nfunc take_damage(amount):\n    health -= amount\n    if health <= 0:\n        died.emit()\n    else:\n        print("Health left: " + str(health))\ntake_damage(${dano})` };
  } },
  { id: 'condicionales-50', difficulty: 'maestro', title: 'Full character classification', build: () => {
    const clase = pickRandom(['Mage', 'Warrior', 'Archer']);
    const nivel = randInt(1, 50);
    return { prompt: `Store the class <code>"${clase}"</code> and the level ${nivel}. Using case selection show: <code>Mage</code> → <code>Magic attack</code>; <code>Warrior</code> → <code>Melee attack</code>; <code>Archer</code> → <code>Ranged attack</code>. Then, separately, show <code>Veteran</code> if the level is 30 or more, or <code>Rookie</code> otherwise.`,
      code: `var class_type = "${clase}"\nvar level = ${nivel}\nmatch class_type:\n    "Mage":\n        print("Magic attack")\n    "Warrior":\n        print("Melee attack")\n    "Archer":\n        print("Ranged attack")\nif level >= 30:\n    print("Veteran")\nelse:\n    print("Rookie")` };
  } },
];

const buclesGenerators = [
  // ---- migrated originals ----
  { id: 'bucles-1', difficulty: 'facil', title: 'Count from 1 to 5', build: () => ({
    prompt: `With a loop, show the numbers from 1 to 5, each on its own line.`,
    code: 'for i in range(1, 6):\n    print(i)' }) },
  { id: 'bucles-4', difficulty: 'facil', title: 'Even numbers with while', build: () => ({
    prompt: `With a loop that repeats while a condition holds, show the even numbers from 2 to 10 (2, 4, 6, 8, 10), each on its own line.`,
    code: 'var i = 2\nwhile i <= 10:\n    print(i)\n    i += 2' }) },
  { id: 'bucles-10', difficulty: 'facil', title: 'Looping over a string', build: () => ({
    prompt: `Store the word <code>"sun"</code> in a variable and show each letter on its own line, going through it with a loop.`,
    code: 'var word = "sun"\nfor letter in word:\n    print(letter)' }) },
  { id: 'bucles-2', difficulty: 'medio', title: 'Sum from 1 to 10', build: () => ({
    prompt: `Compute the sum of the numbers from 1 to 10 by accumulating it in a variable <code>sum</code> with a loop. Show only the final result.`,
    code: 'var sum = 0\nfor i in range(1, 11):\n    sum += i\nprint(sum)' }) },
  { id: 'bucles-3', difficulty: 'medio', title: 'Times table of 3', build: () => ({
    prompt: `Show the multiplication table of 3, from 1 to 5, one line per multiplication, in the format <code>3 x 1 = 3</code>.`,
    code: 'for i in range(1, 6):\n    print(3, " x ", i, " = ", 3*i)' }) },
  { id: 'bucles-5', difficulty: 'medio', title: 'Skipping multiples of 3', build: () => ({
    prompt: `Go through the numbers from 1 to 10 and show all of them except the multiples of 3, each on its own line (skip the multiples inside the loop).`,
    code: 'for i in range(1, 11):\n    if i % 3 == 0:\n        continue\n    print(i)' }) },
  { id: 'bucles-6', difficulty: 'medio', title: 'Countdown', build: () => ({
    prompt: `Show a countdown from 5 to 1, each number on its own line.`,
    code: 'for i in range(5, 0, -1):\n    print(i)' }) },
  { id: 'bucles-8', difficulty: 'medio', title: 'Nested loop', build: () => ({
    prompt: `With two nested loops (the outer one goes through 1 and 2; the inner one also goes through 1 and 2), show each combination in the format <code>1-1</code>, <code>1-2</code>, <code>2-1</code>, <code>2-2</code>, one per line.`,
    code: 'for i in range(1, 3):\n    for j in range(1, 3):\n        print(i, "-", j)' }) },
  { id: 'bucles-9', difficulty: 'medio', title: 'Filtering with continue', build: () => ({
    prompt: `Go through the numbers from 1 to 10 and show only the even ones, each on its own line (skip the odd ones inside the loop).`,
    code: 'for i in range(1, 11):\n    if i % 2 != 0:\n        continue\n    print(i)' }) },
  { id: 'bucles-7', difficulty: 'dificil', title: 'Sum with while and break', build: () => ({
    prompt: `Add the numbers from 0 to 4 into a variable <code>sum</code>, using an infinite loop that you break out of manually when the counter reaches 5. Show the sum at the end.`,
    code: 'var i = 0\nvar sum = 0\nwhile true:\n    sum += i\n    i += 1\n    if i >= 5:\n        break\nprint(sum)' }) },

  // ---- new facil (7) ----
  { id: 'bucles-11', difficulty: 'facil', title: 'Custom range', build: () => {
    const a = randInt(1, 5), b = randInt(a + 3, a + 10);
    return { prompt: `Show the numbers from ${a} up to ${b}, not including ${b}, each on its own line.`,
      code: `for i in range(${a}, ${b}):\n    print(i)` };
  } },
  { id: 'bucles-12', difficulty: 'facil', title: 'Repeating a message N times', build: () => {
    const n = randInt(3, 8);
    return { prompt: `Show the word <code>Hello</code> exactly ${n} times, one per line.`,
      code: `for i in range(${n}):\n    print("Hello")` };
  } },
  { id: 'bucles-13', difficulty: 'facil', title: 'Looping over a simple array', build: () => {
    const items = [pickRandom(['red', 'green', 'blue']), pickRandom(['sun', 'moon']), pickRandom(['cat', 'dog'])];
    return { prompt: `Store the list <code>["${items[0]}", "${items[1]}", "${items[2]}"]</code> and show each element on its own line.`,
      code: `var list = ["${items[0]}", "${items[1]}", "${items[2]}"]\nfor v in list:\n    print(v)` };
  } },
  { id: 'bucles-14', difficulty: 'facil', title: 'Counting by 2s', build: () => {
    const tope = randInt(6, 10) * 2;
    return { prompt: `Show the even numbers from 0 to ${tope} (included), each on its own line, without checking one by one which ones are even.`,
      code: `for i in range(0, ${tope + 1}, 2):\n    print(i)` };
  } },
  { id: 'bucles-15', difficulty: 'facil', title: 'Simple decreasing while', build: () => {
    const inicio = randInt(3, 8);
    return { prompt: `Store ${inicio} in a variable <code>i</code>. While <code>i</code> is greater than 0, show it and subtract 1, so a countdown down to 1 is displayed.`,
      code: `var i = ${inicio}\nwhile i > 0:\n    print(i)\n    i -= 1` };
  } },
  { id: 'bucles-16', difficulty: 'facil', title: 'Looping over array indices with for', build: () => {
    const n = randInt(3, 6);
    const arr = Array.from({ length: n }, () => randInt(1, 9));
    return { prompt: `Store the list <code>[${arr.join(', ')}]</code> and show each position (index) of the list, one per line, starting at 0.`,
      code: `var numbers = [${arr.join(', ')}]\nfor i in range(numbers.size()):\n    print(i)` };
  } },
  { id: 'bucles-17', difficulty: 'facil', title: 'Printing small squares', build: () => {
    const tope = randInt(3, 6);
    return { prompt: `Show the square of each number from 1 to ${tope}, one per line.`,
      code: `for i in range(1, ${tope + 1}):\n    print(i * i)` };
  } },

  // ---- new medio (4) ----
  { id: 'bucles-18', difficulty: 'medio', title: 'Running product', build: () => {
    const tope = randInt(3, 6);
    return { prompt: `Compute the product of all the numbers from 1 to ${tope} by accumulating it in a variable that starts at 1. Show the result at the end.`,
      code: `var product = 1\nfor i in range(1, ${tope + 1}):\n    product *= i\nprint(product)` };
  } },
  { id: 'bucles-19', difficulty: 'medio', title: 'Counting how many are above a threshold', build: () => {
    const n = randInt(4, 7);
    const arr = Array.from({ length: n }, () => randInt(1, 30));
    const umbral = randInt(5, 25);
    return { prompt: `Store the list <code>[${arr.join(', ')}]</code>. Count how many of its values are greater than ${umbral} and show the total.`,
      code: `var numbers = [${arr.join(', ')}]\nvar counter = 0\nfor n in numbers:\n    if n > ${umbral}:\n        counter += 1\nprint(counter)` };
  } },
  { id: 'bucles-20', difficulty: 'medio', title: 'While with a compound condition', build: () => {
    const limite = randInt(15, 30);
    return { prompt: `Start with <code>i = 1</code> and <code>sum = 0</code>. While the sum is less than ${limite}, add <code>i</code> to it and move <code>i</code> forward by one. When it ends, show the sum.`,
      code: `var i = 1\nvar sum = 0\nwhile sum < ${limite}:\n    sum += i\n    i += 1\nprint(sum)` };
  } },
  { id: 'bucles-21', difficulty: 'medio', title: 'Looping over dictionary keys', build: () => {
    const precios = { pan: randInt(1, 5), leche: randInt(1, 5), huevo: randInt(1, 5) };
    return { prompt: `Create a price dictionary: <code>bread</code> ${precios.pan}, <code>milk</code> ${precios.leche} and <code>egg</code> ${precios.huevo}. Go through its keys and show each product with its price, in the format <code>bread: ${precios.pan}</code>.`,
      code: `var prices = {"bread": ${precios.pan}, "milk": ${precios.leche}, "egg": ${precios.huevo}}\nfor key in prices.keys():\n    print(key, ": ", prices[key])` };
  } },

  // ---- new dificil (9) ----
  { id: 'bucles-22', difficulty: 'dificil', title: 'Nested loop with multiplication', build: () => {
    const n = randInt(2, 4);
    return { prompt: `With two nested loops that go from 1 to ${n}, show each multiplication in the format <code>1*2=2</code> (no spaces), one per line.`,
      code: `for i in range(1, ${n + 1}):\n    for j in range(1, ${n + 1}):\n        print(i, "*", j, "=", i*j)` };
  } },
  { id: 'bucles-23', difficulty: 'dificil', title: 'Break inside a for', build: () => {
    const objetivo = randInt(3, 8);
    return { prompt: `Go through the numbers from 1 to 19 showing them one per line, but stop the loop when you reach ${objetivo} (that number must not be shown).`,
      code: `for i in range(1, 20):\n    if i == ${objetivo}:\n        break\n    print(i)` };
  } },
  { id: 'bucles-24', difficulty: 'dificil', title: 'Sum of even numbers only with while', build: () => {
    const tope = randInt(10, 20);
    return { prompt: `Start with <code>i = 1</code> and <code>sum = 0</code>. While <code>i</code> does not exceed ${tope}, add <code>i</code> only if it is even. Show the sum at the end.`,
      code: `var i = 1\nvar sum = 0\nwhile i <= ${tope}:\n    if i % 2 == 0:\n        sum += i\n    i += 1\nprint(sum)` };
  } },
  { id: 'bucles-25', difficulty: 'dificil', title: 'Counting vowels in a string', build: () => {
    const palabra = pickRandom(['adventure', 'library', 'mountain', 'ocean']);
    return { prompt: `Store the word <code>"${palabra}"</code> and count how many vowels (a, e, i, o, u) it has, checking it letter by letter. Show the total.`,
      code: `var word = "${palabra}"\nvar counter = 0\nfor letter in word:\n    if letter == "a" or letter == "e" or letter == "i" or letter == "o" or letter == "u":\n        counter += 1\nprint(counter)` };
  } },
  { id: 'bucles-26', difficulty: 'dificil', title: 'Nested for loop with inner break', build: () => {
    const objetivo = randInt(2, 3);
    return { prompt: `With two nested loops (the outer one goes through 1, 2 and 3; so does the inner one), show each combination in the format <code>1-1</code>, one per line. As soon as the inner loop value reaches ${objetivo}, end only the inner loop (the outer one keeps going); that combination is still shown.`,
      code: `for i in range(1, 4):\n    for j in range(1, 4):\n        print(i, "-", j)\n        if j == ${objetivo}:\n            break` };
  } },
  { id: 'bucles-27', difficulty: 'dificil', title: 'Finding the first multiple', build: () => {
    const divisor = randInt(3, 9);
    return { prompt: `Find the first positive number that is a multiple of ${divisor}, moving a counter forward by one inside an infinite loop that you break out of once you find it. Show that number.`,
      code: `var i = 0\nwhile true:\n    i += 1\n    if i % ${divisor} == 0:\n        break\nprint(i)` };
  } },
  { id: 'bucles-28', difficulty: 'dificil', title: 'Looping through an array with index and value', build: () => {
    const n = randInt(3, 5);
    const arr = Array.from({ length: n }, () => randInt(10, 99));
    return { prompt: `Store the list <code>[${arr.join(', ')}]</code>. Show each element together with its position, in the format <code>0: ${arr[0]}</code> (index, colon, space and value), one per line.`,
      code: `var list = [${arr.join(', ')}]\nfor i in range(list.size()):\n    print(i, ": ", list[i])` };
  } },
  { id: 'bucles-29', difficulty: 'dificil', title: 'Double condition with continue', build: () => {
    const n = randInt(1, 20);
    return { prompt: `Go through the numbers from 1 to 20 and show all of them, except those divisible by 2 <b>or</b> by 7 (skip them inside the loop).`,
      code: `for i in range(1, 21):\n    if i % 2 == 0 or i % 7 == 0:\n        continue\n    print(i)` };
  } },
  { id: 'bucles-30', difficulty: 'dificil', title: 'Loop with a text accumulator', build: () => {
    const letras = ['a', 'b', 'c', 'd'].slice(0, randInt(2, 4));
    return { prompt: `Create a list with the letters <code>${letras.map(l => `"${l}"`).join(', ')}</code> and an empty text variable. Go through the list joining each letter to the text, one after another. Show the resulting text.`,
      code: `var letters = [${letras.map(l => `"${l}"`).join(', ')}]\nvar result = ""\nfor letter in letters:\n    result += letter\nprint(result)` };
  } },

  // ---- new experto (10) ----
  { id: 'bucles-31', difficulty: 'experto', title: 'Full multiplication table', build: () => {
    const tabla = randInt(2, 9);
    return { prompt: `Show the multiplication table of ${tabla}, from 1 to 10, one line per multiplication, in the format <code>${tabla} x 1 = ${tabla}</code>.`,
      code: `for i in range(1, 11):\n    print(${tabla}, " x ", i, " = ", ${tabla}*i)` };
  } },
  { id: 'bucles-32', difficulty: 'experto', title: 'Looping over dictionary values', build: () => {
    const edades = { Ana: randInt(5, 80), Leo: randInt(5, 80), Sol: randInt(5, 80) };
    return { prompt: `Create an ages dictionary: <code>Ana</code> ${edades.Ana}, <code>Leo</code> ${edades.Leo} and <code>Sol</code> ${edades.Sol}. Count how many people are adults (18 or older) by going through only the values. Show the total.`,
      code: `var ages = {"Ana": ${edades.Ana}, "Leo": ${edades.Leo}, "Sol": ${edades.Sol}}\nvar adults = 0\nfor v in ages.values():\n    if v >= 18:\n        adults += 1\nprint(adults)` };
  } },
  { id: 'bucles-33', difficulty: 'experto', title: 'Fibonacci with while', build: () => {
    const n = randInt(6, 10);
    return { prompt: `Show the first ${n} numbers of the Fibonacci sequence (0, 1, 1, 2, 3, 5, ...), one per line, using a loop with a counter.`,
      code: `var a = 0\nvar b = 1\nvar counter = 0\nwhile counter < ${n}:\n    print(a)\n    var next = a + b\n    a = b\n    b = next\n    counter += 1` };
  } },
  { id: 'bucles-34', difficulty: 'experto', title: 'Loop inside a function', build: () => {
    const tope = randInt(3, 8);
    return { prompt: `Create a function that takes a number <code>n</code> and returns the sum from 1 to <code>n</code>, computing it with a loop. Show what it returns for ${tope}.`,
      code: `func add_hasta(n):\n    var total = 0\n    for i in range(1, n + 1):\n        total += i\n    return total\nprint(add_hasta(${tope}))` };
  } },
  { id: 'bucles-35', difficulty: 'experto', title: 'Finding the maximum with a loop', build: () => {
    const n = randInt(4, 6);
    const arr = Array.from({ length: n }, () => randInt(1, 99));
    return { prompt: `Store the list <code>[${arr.join(', ')}]</code>. Find its largest value by going through it (without using the function that computes it directly). Show the maximum.`,
      code: `var numbers = [${arr.join(', ')}]\nvar maximum = numbers[0]\nfor n in numbers:\n    if n > maximum:\n        maximum = n\nprint(maximum)` };
  } },
  { id: 'bucles-36', difficulty: 'experto', title: 'Nested loop generating an array of pairs', build: () => {
    const n = randInt(2, 3);
    return { prompt: `Create a list of pairs: for each combination of two numbers from 1 to ${n} (two nested loops), add the pair <code>[i, j]</code> to the list. Show the final list.`,
      code: `var evens = []\nfor i in range(1, ${n + 1}):\n    for j in range(1, ${n + 1}):\n        evens.append([i, j])\nprint(evens)` };
  } },
  { id: 'bucles-37', difficulty: 'experto', title: 'Counting words in a split text', build: () => {
    const frase = pickRandom(['the sun shines brightly', 'the moon rises at night', 'the stars are beautiful']);
    return { prompt: `Store the phrase <code>"${frase}"</code>. Count how many of its words have more than 3 letters and show the total.`,
      code: `var sentence = "${frase}"\nvar words = sentence.split(" ")\nvar long = 0\nfor p in words:\n    if p.length() > 3:\n        long += 1\nprint(long)` };
  } },
  { id: 'bucles-38', difficulty: 'experto', title: 'Loop that builds a dictionary', build: () => {
    const n = randInt(3, 5);
    const nums = Array.from({ length: n }, (_, i) => i + 1);
    return { prompt: `Create a dictionary that associates each number from 1 to ${n} with its square (the key is the number and the value is its square). Show it.`,
      code: `var squares = {}\nfor i in range(1, ${n + 1}):\n    squares[i] = i * i\nprint(squares)` };
  } },
  { id: 'bucles-39', difficulty: 'experto', title: 'Loop with an early stop condition', build: () => {
    const n = randInt(5, 8);
    const arr = Array.from({ length: n }, () => randInt(1, 15));
    const umbral = randInt(5, 12);
    return { prompt: `Store the list <code>[${arr.join(', ')}]</code>. Go through it and, on reaching the first value greater than ${umbral}, show it and stop. If none qualifies, nothing is shown.`,
      code: `var numbers = [${arr.join(', ')}]\nfor n in numbers:\n    if n > ${umbral}:\n        print(n)\n        break` };
  } },
  { id: 'bucles-40', difficulty: 'experto', title: 'Doubling array values with a loop', build: () => {
    const n = randInt(3, 5);
    const arr = Array.from({ length: n }, () => randInt(1, 20));
    return { prompt: `Store the list <code>[${arr.join(', ')}]</code>. Create a new list with the double of each value and show it.`,
      code: `var numbers = [${arr.join(', ')}]\nvar doubles = []\nfor n in numbers:\n    doubles.append(n * 2)\nprint(doubles)` };
  } },

  // ---- new maestro (10) ----
  { id: 'bucles-41', difficulty: 'maestro', title: 'Prime numbers in a range', build: () => {
    const tope = randInt(15, 30);
    return { prompt: `Show the prime numbers from 2 up to ${tope}, one per line. For each number, use a second loop to check whether it is divisible by any number greater than 1 and less than itself.`,
      code: `for n in range(2, ${tope + 1}):\n    var is_prime = true\n    for d in range(2, n):\n        if n % d == 0:\n            is_prime = false\n    if is_prime:\n        print(n)` };
  } },
  { id: 'bucles-42', difficulty: 'maestro', title: 'Matrix traversed with nested loops', build: () => {
    const filas = randInt(2, 3);
    const cols = randInt(2, 3);
    const matriz = Array.from({ length: filas }, () => Array.from({ length: cols }, () => randInt(1, 9)));
    const matrizStr = '[' + matriz.map(f => '[' + f.join(', ') + ']').join(', ') + ']';
    return { prompt: `Store the matrix <code>${matrizStr}</code> and add up all its values by going through rows and columns with nested loops. Show the total.`,
      code: `var matrix = ${matrizStr}\nvar sum = 0\nfor row in matrix:\n    for value in row:\n        sum += value\nprint(sum)` };
  } },
  { id: 'bucles-43', difficulty: 'maestro', title: 'Loop with a function and an object accumulator', build: () => {
    const n = randInt(3, 5);
    const nombres = ['Ana', 'Kai', 'Sol', 'Leo', 'Mia'].slice(0, n);
    return { prompt: `Store the list of names <code>${nombres.map(n => `"${n}"`).join(', ')}</code>. Create a function that takes a name and returns a player dictionary with that name and health 100. Go through the names and add one player for each to a list. Show how many players are in the list.`,
      code: `var names = [${nombres.map(n => `"${n}"`).join(', ')}]\nvar players = []\nfunc create_player(name):\n    return {"name": name, "health": 100}\nfor n in names:\n    players.append(create_player(n))\nprint(players.size())` };
  } },
  { id: 'bucles-44', difficulty: 'maestro', title: 'Turn simulation with while and match', build: () => {
    const turnos = randInt(3, 5);
    return { prompt: `Go through turns 1 to ${turnos} with a loop. For each turn show <code>Even turn: 2</code> or <code>Odd turn: 1</code> as appropriate (with its number).`,
      code: `var turn = 1\nwhile turn <= ${turnos}:\n    match turn % 2:\n        0:\n            print("Even turn: " + str(turn))\n        1:\n            print("Odd turn: " + str(turn))\n    turn += 1` };
  } },
  { id: 'bucles-45', difficulty: 'maestro', title: 'Filter and transform in a single loop', build: () => {
    const n = randInt(4, 6);
    const arr = Array.from({ length: n }, () => randInt(-10, 10));
    return { prompt: `Store the list <code>[${arr.join(', ')}]</code>. Create a new list with the square of each positive value (ignore negatives and zero). Show it.`,
      code: `var numbers = [${arr.join(', ')}]\nvar result = []\nfor n in numbers:\n    if n > 0:\n        result.append(n * n)\nprint(result)` };
  } },
  { id: 'bucles-46', difficulty: 'maestro', title: 'Loop with a class and accumulated instances', build: () => {
    const n = randInt(2, 4);
    return { prompt: `Create a class <code>Counter</code> with a value that starts at 0 and a method that increases it by 1. Create a counter and call that method ${n} times with a loop. Show its final value.`,
      code: `class Counter:\n    var value = 0\n    func add():\n        self.value += 1\nvar c = Counter.new()\nfor i in range(${n}):\n    c.add()\nprint(c.value)` };
  } },
  { id: 'bucles-47', difficulty: 'maestro', title: 'Loop with two exit conditions', build: () => {
    const limite = randInt(20, 40);
    return { prompt: `Start with <code>i = 1</code> and <code>sum = 0</code>. In an infinite loop, add <code>i</code> to the sum and move <code>i</code> forward by one; break out of the loop when the sum exceeds ${limite} <b>or</b> when <code>i</code> goes past 50 (whichever happens first). Show the sum at the end.`,
      code: `var i = 1\nvar sum = 0\nwhile true:\n    sum += i\n    i += 1\n    if sum > ${limite} or i > 50:\n        break\nprint(sum)` };
  } },
  { id: 'bucles-48', difficulty: 'maestro', title: 'Loop that groups by parity in a dictionary', build: () => {
    const n = randInt(4, 6);
    const arr = Array.from({ length: n }, () => randInt(1, 30));
    return { prompt: `Store the list <code>[${arr.join(', ')}]</code>. Create a dictionary with two lists, <code>evens</code> and <code>odds</code>, and place each number in the right one. Show the dictionary.`,
      code: `var numbers = [${arr.join(', ')}]\nvar groups = {"evens": [], "odds": []}\nfor n in numbers:\n    if n % 2 == 0:\n        groups["evens"].append(n)\n    else:\n        groups["odds"].append(n)\nprint(groups)` };
  } },
  { id: 'bucles-49', difficulty: 'maestro', title: 'Simulated recursion with while (power)', build: () => {
    const base = randInt(2, 4), exp = randInt(2, 5);
    return { prompt: `Compute ${base} to the power of ${exp} without using the power operator: multiply a result (starting at 1) by the base as many times as the exponent says, with a loop that counts the turns. Show the result.`,
      code: `var base = ${base}\nvar exp = ${exp}\nvar result = 1\nvar counter = 0\nwhile counter < exp:\n    result *= base\n    counter += 1\nprint(result)` };
  } },
  { id: 'bucles-50', difficulty: 'maestro', title: 'Loop combining signal, condition and accumulator', build: () => {
    const n = randInt(4, 6);
    const arr = Array.from({ length: n }, () => randInt(1, 20));
    const umbral = randInt(30, 60);
    return { prompt: `Create a signal <code>limit_reached</code> connected to a function that shows <code>Limit reached!</code>. Store the list <code>[${arr.join(', ')}]</code> and go through it adding up its values; if at any point the sum exceeds ${umbral}, emit the signal and stop going through the list.`,
      code: `signal limit_reached\nfunc on_limit():\n    print("Limit reached!")\nlimit_reached.connect(on_limit)\nvar numbers = [${arr.join(', ')}]\nvar sum = 0\nfor n in numbers:\n    sum += n\n    if sum > ${umbral}:\n        limit_reached.emit()\n        break` };
  } },
];

const funcionesGenerators = [
  // ---- migrated originals ----
  { id: 'funciones-1', difficulty: 'facil', title: 'Simple function', build: () => ({
    prompt: `Create a function that takes a name and returns the greeting in the format <code>Hello, World!</code> (<code>Hello, </code>, the name and <code>!</code>). Use it with <code>"World"</code> and show the result.`,
    code: 'func greet(name):\n    return "Hello, " + name + "!"\nprint(greet("World"))' }) },
  { id: 'funciones-2', difficulty: 'facil', title: 'Sum of two numbers', build: () => ({
    prompt: `Create a function that adds two numbers and returns the result. Show what it returns with 4 and 9.`,
    code: 'func add(a, b):\n    return a + b\nprint(add(4, 9))' }) },
  { id: 'funciones-6', difficulty: 'facil', title: 'Function without a return value', build: () => ({
    prompt: `Create a function that takes a name and prints directly <code>Bye, Tom!</code> (<code>Bye, </code>, the name and <code>!</code>); it must not return anything. Call it with <code>"Tom"</code>.`,
    code: 'func say_goodbye(name):\n    print("Bye, " + name + "!")\nsay_goodbye("Tom")' }) },
  { id: 'funciones-3', difficulty: 'medio', title: 'Is even', build: () => ({
    prompt: `Create a function that takes a number and returns <code>true</code> if it is even or <code>false</code> if not. Show its result for 10 and then for 7, each on its own line.`,
    code: 'func is_even(n):\n    return n % 2 == 0\nprint(is_even(10))\nprint(is_even(7))' }) },
  { id: 'funciones-5', difficulty: 'medio', title: 'Maximum of two', build: () => ({
    prompt: `Create a function that takes two numbers and returns the larger of the two. Show the result with 15 and 9.`,
    code: 'func greater(a, b):\n    if a > b:\n        return a\n    else:\n        return b\nprint(greater(15, 9))' }) },
  { id: 'funciones-7', difficulty: 'medio', title: 'Average of three', build: () => ({
    prompt: `Create a function that takes three numbers and returns their average. Show the result with 4, 5 and 9.`,
    code: 'func average(a, b, c):\n    return (a + b + c) / 3\nprint(average(4, 5, 9))' }) },
  { id: 'funciones-9', difficulty: 'medio', title: 'Function with an array', build: () => ({
    prompt: `Create a function that takes a list and returns <code>true</code> if it contains any even number, or <code>false</code> if not (by going through it). Show the result for <code>[1, 3, 5, 4]</code>.`,
    code: 'func contains_even(list):\n    for v in list:\n        if v % 2 == 0:\n            return true\n    return false\nprint(contains_even([1, 3, 5, 4]))' }) },
  { id: 'funciones-10', difficulty: 'medio', title: 'Function that calls another', build: () => ({
    prompt: `Create a function that returns the square of a number, and another that, using the first one, returns the sum of the squares of two numbers. Show the result with 3 and 4.`,
    code: 'func square(n):\n    return n * n\nfunc sum_squares(a, b):\n    return square(a) + square(b)\nprint(sum_squares(3, 4))' }) },
  { id: 'funciones-4', difficulty: 'dificil', title: 'Recursive factorial', build: () => ({
    prompt: `Create a recursive function that computes the factorial of a number (base case: if the number is 1 or less, return 1). Show the factorial of 6.`,
    code: 'func factorial(n):\n    if n <= 1:\n        return 1\n    return n * factorial(n - 1)\nprint(factorial(6))' }) },
  { id: 'funciones-8', difficulty: 'dificil', title: 'Recursive Fibonacci', build: () => ({
    prompt: `Create a recursive function that computes the n-th Fibonacci number (base case: if n is 1 or less, return n). Show the one at position 7.`,
    code: 'func fib(n):\n    if n <= 1:\n        return n\n    return fib(n - 1) + fib(n - 2)\nprint(fib(7))' }) },

  // ---- new facil (7) ----
  { id: 'funciones-11', difficulty: 'facil', title: 'Subtracting two numbers', build: () => {
    const a = randInt(10, 50), b = randInt(1, 9);
    return { prompt: `Create a function that takes two numbers and returns their difference (first minus second). Show the result with ${a} and ${b}.`,
      code: `func subtract(a, b):\n    return a - b\nprint(subtract(${a}, ${b}))` };
  } },
  { id: 'funciones-12', difficulty: 'facil', title: 'Doubling a number', build: () => {
    const n = randInt(1, 50);
    return { prompt: `Create a function that returns double a number. Show the result with ${n}.`,
      code: `func double(n):\n    return n * 2\nprint(double(${n}))` };
  } },
  { id: 'funciones-13', difficulty: 'facil', title: 'Function that prints a greeting with age', build: () => {
    const nombre = pickRandom(['Ana', 'Kai', 'Sol']); const edad = randInt(5, 80);
    return { prompt: `Create a function that takes a name and an age and prints directly (returning nothing) a sentence in this format: <code>${nombre} has ${edad} years</code>. Call it with <code>"${nombre}"</code> and ${edad}.`,
      code: `func present(name, age):\n    print(name, " has ", age, " years")\npresent("${nombre}", ${edad})` };
  } },
  { id: 'funciones-14', difficulty: 'facil', title: 'Function without parameters', build: () => {
    const msg = pickRandom(['Welcome!', 'Good luck!', 'Let\'s play!']);
    return { prompt: `Create a function with no parameters that returns the text <code>"${msg}"</code>. Show what it returns.`,
      code: `func message():\n    return "${msg}"\nprint(message())` };
  } },
  { id: 'funciones-15', difficulty: 'facil', title: 'Is negative', build: () => {
    const n = randInt(-20, 20);
    return { prompt: `Create a function that takes a number and returns <code>true</code> if it is negative, or <code>false</code> if not. Show the result with ${n}.`,
      code: `func is_negative(n):\n    return n < 0\nprint(is_negative(${n}))` };
  } },
  { id: 'funciones-16', difficulty: 'facil', title: 'Parameter with a default value', build: () => {
    const n = randInt(1, 20);
    return { prompt: `Create a function that adds an amount to a number, where the amount is optional and defaults to 1. Call it with only the number ${n} (without passing the amount) and show the result.`,
      code: `func increment(n, amount = 1):\n    return n + amount\nprint(increment(${n}))` };
  } },
  { id: 'funciones-17', difficulty: 'facil', title: 'Concatenating two strings', build: () => {
    const a = pickRandom(['Hello', 'Hello', 'Greetings']); const b = pickRandom(['world', 'friend', 'folks']);
    return { prompt: `Create a function that takes two texts and returns them joined with a space in between. Show the result with <code>"${a}"</code> and <code>"${b}"</code>.`,
      code: `func join_words(a, b):\n    return a + " " + b\nprint(join_words("${a}", "${b}"))` };
  } },

  // ---- new medio (5) ----
  { id: 'funciones-18', difficulty: 'medio', title: 'Counting elements that meet a condition', build: () => {
    const n = randInt(4, 6);
    const arr = Array.from({ length: n }, () => randInt(1, 30));
    const umbral = randInt(5, 25);
    return { prompt: `Create a function that takes a list and a threshold, and returns how many values in the list are greater than the threshold (going through it with a loop). Show the result for <code>[${arr.join(', ')}]</code> with the threshold ${umbral}.`,
      code: `func count_greater(list, threshold):\n    var total = 0\n    for v in list:\n        if v > threshold:\n            total += 1\n    return total\nprint(count_greater([${arr.join(', ')}], ${umbral}))` };
  } },
  { id: 'funciones-19', difficulty: 'medio', title: 'Function with a return type', build: () => {
    const n = randInt(1, 20);
    return { prompt: `Create a function with declared types: it takes an integer and returns an integer, the triple of the value. Show the result with ${n}.`,
      code: `func triple(n: int) -> int:\n    return n * 3\nprint(triple(${n}))` };
  } },
  { id: 'funciones-20', difficulty: 'medio', title: 'Function that returns an array', build: () => {
    const n = randInt(3, 5);
    return { prompt: `Create a function that takes a number n and returns an array with the squares of the numbers from 1 to n (building it with a loop). Show the result for ${n}.`,
      code: `func interval_squares(n):\n    var result = []\n    for i in range(1, n + 1):\n        result.append(i * i)\n    return result\nprint(interval_squares(${n}))` };
  } },
  { id: 'funciones-21', difficulty: 'medio', title: 'Boolean function with and', build: () => {
    const n = randInt(1, 100);
    return { prompt: `Create a function that takes a number and returns <code>true</code> if it is a multiple of both 2 and 3, or <code>false</code> if not. Show the result with ${n}.`,
      code: `func es_multiple_both(n):\n    return n % 2 == 0 and n % 3 == 0\nprint(es_multiple_both(${n}))` };
  } },
  { id: 'funciones-22', difficulty: 'medio', title: 'Function with multiple returns', build: () => {
    const n = randInt(-10, 100);
    return { prompt: `Create a function that takes a number and returns <code>"negative"</code> if it is less than 0, <code>"zero"</code> if it is 0, or <code>"positive"</code> otherwise (with several returns). Show the result with ${n}.`,
      code: `func classify(n):\n    if n < 0:\n        return "negative"\n    elif n == 0:\n        return "zero"\n    else:\n        return "positive"\nprint(classify(${n}))` };
  } },

  // ---- new dificil (8) ----
  { id: 'funciones-23', difficulty: 'dificil', title: 'Recursive sum of digits', build: () => {
    const n = randInt(10, 999);
    return { prompt: `Create a recursive function that returns the sum of the digits of an integer (base case: a number below 10 returns itself; otherwise, add its last digit to the sum of the digits of the rest of the number; remember that division between integers truncates). Show the result for ${n}.`,
      code: `func sum_digits(n):\n    if n < 10:\n        return n\n    return n % 10 + sum_digits(n / 10)\nprint(sum_digits(${n}))` };
  } },
  { id: 'funciones-24', difficulty: 'dificil', title: 'Recursive power', build: () => {
    const base = randInt(2, 5), exp = randInt(2, 6);
    return { prompt: `Create a recursive function that computes a power: a base raised to an exponent (base case: exponent 0 returns 1; otherwise multiply the base by the same power with an exponent one lower). Show ${base} to the power of ${exp}.`,
      code: `func power(base, exp):\n    if exp == 0:\n        return 1\n    return base * power(base, exp - 1)\nprint(power(${base}, ${exp}))` };
  } },
  { id: 'funciones-25', difficulty: 'dificil', title: 'Function that modifies a received array', build: () => {
    const arr = [randInt(1, 20), randInt(1, 20), randInt(1, 20)];
    return { prompt: `Create a function that takes a list and appends the number 100 to its end (returning nothing). Create the list <code>[${arr.join(', ')}]</code>, call the function with it and show the list (arrays are passed by reference, so the original is modified).`,
      code: `func add_bonus(list):\n    list.append(100)\nvar numbers = [${arr.join(', ')}]\nadd_bonus(numbers)\nprint(numbers)` };
  } },
  { id: 'funciones-26', difficulty: 'dificil', title: 'Recursive greatest common divisor', build: () => {
    const a = randInt(12, 60), b = randInt(4, 30);
    return { prompt: `Create a recursive function that computes the greatest common divisor of two numbers (base case: if the second is 0, return the first; otherwise repeat with the second number and the remainder of dividing the first by the second). Show the result for ${a} and ${b}.`,
      code: `func gcd(a, b):\n    if b == 0:\n        return a\n    return gcd(b, a % b)\nprint(gcd(${a}, ${b}))` };
  } },
  { id: 'funciones-27', difficulty: 'dificil', title: 'Function with combined default parameters', build: () => {
    const n = randInt(1, 20);
    return { prompt: `Create a function that takes a number, a multiplier (default 2) and an extra (default 0), and returns <i>number × multiplier + extra</i>. Show the result calling it with only ${n}, and then with ${n} and multiplier 3, each on its own line.`,
      code: `func calculate(n, multiplier = 2, extra = 0):\n    return n * multiplier + extra\nprint(calculate(${n}))\nprint(calculate(${n}, 3))` };
  } },
  { id: 'funciones-28', difficulty: 'dificil', title: 'Function that uses map', build: () => {
    const n = randInt(3, 5);
    const arr = Array.from({ length: n }, () => randInt(1, 10));
    return { prompt: `Create a function that returns the square of a number. Store the list <code>[${arr.join(', ')}]</code> and show a new array with the square of each element, applying the function to all the values.`,
      code: `func square(n):\n    return n * n\nvar numbers = [${arr.join(', ')}]\nprint(numbers.map(square))` };
  } },
  { id: 'funciones-29', difficulty: 'dificil', title: 'Function with an inner match', build: () => {
    const n = randInt(1, 4);
    return { prompt: `Create a function that takes a number and returns <code>"Monday"</code>, <code>"Tuesday"</code> or <code>"Wednesday"</code> if it is 1, 2 or 3 (using case selection), or <code>"Another day"</code> in any other case. Show the result with ${n}.`,
      code: `func name_day(n):\n    match n:\n        1:\n            return "Monday"\n        2:\n            return "Tuesday"\n        3:\n            return "Wednesday"\n        _:\n            return "Another day"\nprint(name_day(${n}))` };
  } },
  { id: 'funciones-30', difficulty: 'dificil', title: 'Filtering with a helper function', build: () => {
    const n = randInt(4, 6);
    const arr = Array.from({ length: n }, () => randInt(-10, 10));
    return { prompt: `Create a function that tells whether a number is positive. Store the list <code>[${arr.join(', ')}]</code> and show a new array with only the positive values, using the function as a filter.`,
      code: `func es_positive(n):\n    return n > 0\nvar numbers = [${arr.join(', ')}]\nprint(numbers.filter(es_positive))` };
  } },

  // ---- new experto (10) ----
  { id: 'funciones-31', difficulty: 'experto', title: 'Reduce with a custom function', build: () => {
    const n = randInt(3, 5);
    const arr = Array.from({ length: n }, () => randInt(1, 10));
    return { prompt: `Create a function that multiplies two numbers. Store the list <code>[${arr.join(', ')}]</code> and show the product of all its elements, using the function to reduce the array to a single value.`,
      code: `func multiply(a, b):\n    return a * b\nvar numbers = [${arr.join(', ')}]\nprint(numbers.reduce(multiply))` };
  } },
  { id: 'funciones-32', difficulty: 'experto', title: 'Recursive function that counts occurrences', build: () => {
    const n = randInt(8, 20);
    return { prompt: `Create a recursive function that counts how many even numbers there are between 1 and n (base case: n less than or equal to 0 returns 0; otherwise add 1 if n is even, or 0 if not, plus the result for n - 1). Show the result for ${n}.`,
      code: `func count_evens(n):\n    if n <= 0:\n        return 0\n    return (1 if n % 2 == 0 else 0) + count_evens(n - 1)\nprint(count_evens(${n}))` };
  } },
  { id: 'funciones-33', difficulty: 'experto', title: 'Function that returns a dictionary', build: () => {
    const nombre = pickRandom(['Kai', 'Ana', 'Sol']); const vida = randInt(50, 100);
    return { prompt: `Create a function that takes a name and a health value and returns a player dictionary with the keys <code>name</code> and <code>health</code>. Create a player with <code>"${nombre}"</code> and health ${vida}, and show its name.`,
      code: `func create_player(name, health):\n    return {"name": name, "health": health}\nvar j = create_player("${nombre}", ${vida})\nprint(j["name"])` };
  } },
  { id: 'funciones-34', difficulty: 'experto', title: 'Function with an enum as a parameter', build: () => {
    const idx = randInt(0, 2);
    return { prompt: `Create an enum <code>Color</code> with RED, GREEN and BLUE (in that order). Create a function that takes a color and returns <code>"Red"</code>, <code>"Green"</code> or <code>"Blue"</code>, using case selection with the enum names. Show the result for the numeric value ${idx}.`,
      code: `enum Color { RED, GREEN, BLUE }\nfunc name_color(c):\n    match c:\n        Color.RED:\n            return "Red"\n        Color.GREEN:\n            return "Green"\n        Color.BLUE:\n            return "Blue"\nprint(name_color(${idx}))` };
  } },
  { id: 'funciones-35', difficulty: 'experto', title: 'Two simulated mutually recursive functions', build: () => {
    const n = randInt(1, 15);
    return { prompt: `Create two functions that call each other (mutual recursion): one tells whether a number is even (if it is 0, return <code>true</code>; otherwise ask whether n - 1 is odd) and the other tells whether it is odd (if it is 0, return <code>false</code>; otherwise ask whether n - 1 is even). Show whether ${n} is even.`,
      code: `func is_even(n):\n    if n == 0:\n        return true\n    return is_odd(n - 1)\nfunc is_odd(n):\n    if n == 0:\n        return false\n    return is_even(n - 1)\nprint(is_even(${n}))` };
  } },
  { id: 'funciones-36', difficulty: 'experto', title: 'Applying a function twice with map', build: () => {
    const n = randInt(2, 12);
    return { prompt: `Create a function that doubles a number. Store the list <code>[${n}]</code> and show the result of doubling its values twice in a row, chaining the operation on the array.`,
      code: `func double(n):\n    return n * 2\nvar numbers = [${n}]\nprint(numbers.map(double).map(double))` };
  } },
  { id: 'funciones-37', difficulty: 'experto', title: 'Function with an array of arrays', build: () => {
    const filas = randInt(2, 3), cols = randInt(2, 3);
    const matriz = Array.from({ length: filas }, () => Array.from({ length: cols }, () => randInt(1, 9)));
    const matrizStr = '[' + matriz.map(f => '[' + f.join(', ') + ']').join(', ') + ']';
    return { prompt: `Create a function that takes a matrix (a list of lists) and returns the sum of all its values, going through rows and values with nested loops. Show the result for <code>${matrizStr}</code>.`,
      code: `func add_matrix(matrix):\n    var total = 0\n    for row in matrix:\n        for value in row:\n            total += value\n    return total\nprint(add_matrix(${matrizStr}))` };
  } },
  { id: 'funciones-38', difficulty: 'experto', title: 'Validator function with multiple conditions', build: () => {
    const edad = randInt(1, 90); const tieneCarnet = pickRandom([true, false]);
    return { prompt: `Create a function that takes an age and whether the person has a license, and returns <code>true</code> only if they are an adult (18 or more) and also have a license. Show the result with age ${edad} and license <code>${tieneCarnet}</code>.`,
      code: `func can_drive(age, has_license):\n    return age >= 18 and has_license\nprint(can_drive(${edad}, ${tieneCarnet}))` };
  } },
  { id: 'funciones-39', difficulty: 'experto', title: 'Function that counts with an accumulator and a double condition', build: () => {
    const n = randInt(4, 6);
    const arr = Array.from({ length: n }, () => randInt(-20, 20));
    return { prompt: `Create a function that takes a list, a minimum and a maximum, and returns how many elements of the list fall within that range (both included). Show the result for <code>[${arr.join(', ')}]</code> with minimum -5 and maximum 5.`,
      code: `func count_en_interval(list, min, max):\n    var total = 0\n    for v in list:\n        if v >= min and v <= max:\n            total += 1\n    return total\nprint(count_en_interval([${arr.join(', ')}], -5, 5))` };
  } },
  { id: 'funciones-40', difficulty: 'experto', title: 'Function with an internal signal', build: () => {
    const vida = randInt(1, 15); const dano = randInt(10, 30);
    return { prompt: `Create a signal <code>died</code> and a function connected to it that shows <code>Game over</code>. Create another function that takes a health value and an amount and returns the remaining health. Store <code>health = ${vida}</code>, update it by subtracting ${dano} with that function and, if it ends at 0 or less, emit the signal.`,
      code: `signal died\nfunc on_died():\n    print("Game over")\ndied.connect(on_died)\nfunc take_damage(health, amount):\n    return health - amount\nvar health = ${vida}\nhealth = take_damage(health, ${dano})\nif health <= 0:\n    died.emit()` };
  } },

  // ---- new maestro (10) ----
  { id: 'funciones-41', difficulty: 'maestro', title: 'Simulated memoization with a dictionary', build: () => {
    const n = randInt(5, 10);
    return { prompt: `Create an empty cache dictionary and a recursive Fibonacci function (base case: n less than or equal to 1 returns n) that first checks whether the result is already in the cache (and returns it); otherwise it should compute it, store it in the cache and return it. Show the one at position ${n}.`,
      code: `var cache = {}\nfunc fib(n):\n    if cache.has(n):\n        return cache[n]\n    if n <= 1:\n        return n\n    var result = fib(n - 1) + fib(n - 2)\n    cache[n] = result\n    return result\nprint(fib(${n}))` };
  } },
  { id: 'funciones-42', difficulty: 'maestro', title: 'Function that returns a function (Callable)', build: () => {
    const n = randInt(1, 10);
    return { prompt: `Create a function that doubles a number and another that returns the first one (the function itself, without calling it). Store in a variable what the second one returns and use it on the list <code>[${n}]</code> to show a new array with the doubled values.`,
      code: `func double(n):\n    return n * 2\nfunc get_operation():\n    return double\nvar op = get_operation()\nvar numbers = [${n}]\nprint(numbers.map(op))` };
  } },
  { id: 'funciones-43', difficulty: 'maestro', title: 'Sorting manually with a helper function', build: () => {
    const n = randInt(3, 5);
    const arr = Array.from({ length: n }, () => randInt(1, 50));
    return { prompt: `Create a function that takes a list and returns its minimum value, going through it and comparing by hand (without using the function that computes it or sorting the list). Show the result for <code>[${arr.join(', ')}]</code>.`,
      code: `func find_min(list):\n    var minimum = list[0]\n    for v in list:\n        if v < minimum:\n            minimum = v\n    return minimum\nprint(find_min([${arr.join(', ')}]))` };
  } },
  { id: 'funciones-44', difficulty: 'maestro', title: 'Function with a class and method combined', build: () => {
    const ancho = randInt(2, 10), alto = randInt(2, 10);
    return { prompt: `Create a class <code>Rectangle</code> with width and height (received when created) and a method that returns its area. Create a function that takes a rectangle and returns the text <code>Area: </code> followed by the area. Create a ${ancho} × ${alto} rectangle and show what that function returns.`,
      code: `class Rectangle:\n    var width\n    var height\n    func _init(a, h):\n        self.width = a\n        self.height = h\n    func area():\n        return self.width * self.height\nfunc describe(r):\n    return "Area: " + str(r.area())\nvar rect = Rectangle.new(${ancho}, ${alto})\nprint(describe(rect))` };
  } },
  { id: 'funciones-45', difficulty: 'maestro', title: 'Recursion with two accumulator parameters', build: () => {
    const n = randInt(3, 8);
    return { prompt: `Create a recursive function with an accumulator that computes the sum from 1 to n: the accumulator (default 0) adds n on each call; base case: n is 0 returns the accumulator. Show the result for ${n}.`,
      code: `func sum_hasta(n, accumulated = 0):\n    if n == 0:\n        return accumulated\n    return sum_hasta(n - 1, accumulated + n)\nprint(sum_hasta(${n}))` };
  } },
  { id: 'funciones-46', difficulty: 'maestro', title: 'Function pipeline with map and filter', build: () => {
    const n = randInt(5, 7);
    const arr = Array.from({ length: n }, () => randInt(-10, 10));
    return { prompt: `Create a function that tells whether a number is positive and another that returns the square of a number. Store the list <code>[${arr.join(', ')}]</code> and show the squares of the positive values only (first filtering and then transforming).`,
      code: `func es_positive(n):\n    return n > 0\nfunc square(n):\n    return n * n\nvar numbers = [${arr.join(', ')}]\nprint(numbers.filter(es_positive).map(square))` };
  } },
  { id: 'funciones-47', difficulty: 'maestro', title: 'Towers of Hanoi (counting moves)', build: () => {
    const n = randInt(3, 6);
    return { prompt: `Create a recursive function that returns the minimum number of moves to solve the Tower of Hanoi with n disks (with 0 disks it is 0 moves; otherwise, double the cost of n - 1 disks, plus 1). Show the result for ${n} disks.`,
      code: `func hanoi(n):\n    if n == 0:\n        return 0\n    return 2 * hanoi(n - 1) + 1\nprint(hanoi(${n}))` };
  } },
  { id: 'funciones-48', difficulty: 'maestro', title: 'Chained validation with early return', build: () => {
    const nombre = pickRandom(['', 'Ana', 'Kai']); const edad = randInt(-5, 90);
    return { prompt: `Create a function that validates a name and an age and returns (with early returns): <code>"Empty name"</code> if the name is empty, <code>"Invalid age"</code> if the age is below 0 or above 120, or <code>"Valid"</code> if both are fine. Show the result with <code>"${nombre}"</code> and ${edad}.`,
      code: `func validate(name, age):\n    if not name:\n        return "Empty name"\n    if age < 0 or age > 120:\n        return "Invalid age"\n    return "Valid"\nprint(validate("${nombre}", ${edad}))` };
  } },
  { id: 'funciones-49', difficulty: 'maestro', title: 'Function that builds and uses a class', build: () => {
    const n = randInt(3, 5);
    const nombres = ['Ana', 'Kai', 'Sol', 'Leo', 'Mia'].slice(0, n);
    return { prompt: `Create a class <code>Player</code> with a name received on creation. Create a function that takes a list of names and returns an array with one player per name (going through the list). Use it with the names <code>${nombres.map(n => `"${n}"`).join(', ')}</code> and show how many players the team has.`,
      code: `class Player:\n    var name = ""\n    func _init(n):\n        self.name = n\nfunc create_team(names):\n    var team = []\n    for n in names:\n        team.append(Player.new(n))\n    return team\nvar team = create_team([${nombres.map(n => `"${n}"`).join(', ')}])\nprint(team.size())` };
  } },
  { id: 'funciones-50', difficulty: 'maestro', title: 'Combining recursion, match and an accumulator', build: () => {
    const n = randInt(4, 8);
    return { prompt: `Create a recursive function that builds a text counting from n down to 1: base case n = 0 returns an empty text; if n is a multiple of 3 add <code>Fizz </code> instead of the number, otherwise add the number followed by a space. Use case selection on the remainder of dividing by 3. Show the result for ${n}.`,
      code: `func classify_all(n):\n    if n == 0:\n        return ""\n    match n % 3:\n        0:\n            return "Fizz " + classify_all(n - 1)\n        _:\n            return str(n) + " " + classify_all(n - 1)\nprint(classify_all(${n}))` };
  } },
];

const arraysGenerators = [
  // ---- migrated originals ----
  { id: 'arrays-1', difficulty: 'facil', title: 'Creating and printing an array', build: () => ({
    prompt: `Create a list with the texts <code>"apple"</code>, <code>"pear"</code> and <code>"grape"</code> and show it whole.`,
    code: 'var fruits = ["apple", "pear", "grape"]\nprint(fruits)' }) },
  { id: 'arrays-2', difficulty: 'facil', title: 'Accessing by index', build: () => ({
    prompt: `Create a list with the numbers 10, 20, 30 and 40. Show the element at position 2 (positions are counted from 0).`,
    code: 'var numbers = [10, 20, 30, 40]\nprint(numbers[2])' }) },
  { id: 'arrays-3', difficulty: 'facil', title: 'Adding an element', build: () => ({
    prompt: `Create a list with 1, 2 and 3. Add the number 4 at the end and show it.`,
    code: 'var list = [1, 2, 3]\nlist.append(4)\nprint(list)' }) },
  { id: 'arrays-5', difficulty: 'facil', title: 'Size of an array', build: () => ({
    prompt: `Create a list with four colors: <code>"red"</code>, <code>"green"</code>, <code>"blue"</code> and <code>"yellow"</code>. Show how many elements it has.`,
    code: 'var colors = ["red", "green", "blue", "yellow"]\nprint(colors.size())' }) },
  { id: 'arrays-6', difficulty: 'facil', title: 'Checking whether it contains a value', build: () => ({
    prompt: `Create a list with 5, 10 and 15. Show whether it contains the value 10 (<code>true</code> or <code>false</code>).`,
    code: 'var numbers = [5, 10, 15]\nprint(numbers.has(10))' }) },
  { id: 'arrays-7', difficulty: 'facil', title: 'Removing an element', build: () => ({
    prompt: `Create a list with 1, 2, 3 and 4. Remove the value 3 from it (not position 3) and show it.`,
    code: 'var list = [1, 2, 3, 4]\nlist.erase(3)\nprint(list)' }) },
  { id: 'arrays-4', difficulty: 'medio', title: 'Summing all the elements', build: () => ({
    prompt: `Create a list with 4, 8, 15, 16 and 23, and a variable <code>sum</code> set to 0. Go through the list adding all its elements and show the sum.`,
    code: 'var numbers = [4, 8, 15, 16, 23]\nvar sum = 0\nfor n in numbers:\n    sum += n\nprint(sum)' }) },
  { id: 'arrays-8', difficulty: 'medio', title: 'Reversing an array', build: () => ({
    prompt: `Create a list with 1, 2, 3, 4 and 5. Reverse its order (modifying the same list) and show it.`,
    code: 'var list = [1, 2, 3, 4, 5]\nlist.reverse()\nprint(list)' }) },
  { id: 'arrays-9', difficulty: 'medio', title: 'Sorting an array', build: () => ({
    prompt: `Create a list with 5, 2, 8, 1 and 9. Sort it from smallest to largest (modifying the same list) and show it.`,
    code: 'var numbers = [5, 2, 8, 1, 9]\nnumbers.sort()\nprint(numbers)' }) },
  { id: 'arrays-10', difficulty: 'dificil', title: 'Filter and transform', build: () => ({
    prompt: `Create a list with the numbers 1 to 6, a function that tells whether a number is even and another that returns the square of a number. Show the squares of the even numbers in the list (first filtering and then transforming).`,
    code: 'var numbers = [1, 2, 3, 4, 5, 6]\nfunc is_even(n):\n    return n % 2 == 0\nfunc square(n):\n    return n * n\nprint(numbers.filter(is_even).map(square))' }) },

  // ---- new facil (4) ----
  { id: 'arrays-11', difficulty: 'facil', title: 'First element', build: () => {
    const arr = [pickRandom(['red', 'sun', 'cat']), pickRandom(['green', 'moon', 'dog']), pickRandom(['blue', 'sea', 'fish'])];
    return { prompt: `Create a list with the texts <code>"${arr[0]}"</code>, <code>"${arr[1]}"</code> and <code>"${arr[2]}"</code>. Show its first element.`,
      code: `var list = ["${arr[0]}", "${arr[1]}", "${arr[2]}"]\nprint(list[0])` };
  } },
  { id: 'arrays-12', difficulty: 'facil', title: 'Last element', build: () => {
    const n = randInt(3, 6);
    const arr = Array.from({ length: n }, () => randInt(1, 50));
    return { prompt: `Create a list with <code>[${arr.join(', ')}]</code>. Show its last element, computing the position from the size of the list (without typing it by hand).`,
      code: `var numbers = [${arr.join(', ')}]\nprint(numbers[numbers.size() - 1])` };
  } },
  { id: 'arrays-13', difficulty: 'facil', title: 'Empty array, then with elements', build: () => {
    const a = randInt(1, 20), b = randInt(1, 20);
    return { prompt: `Create an empty list. Add ${a} and then ${b} to it, one at a time, and show it.`,
      code: `var list = []\nlist.append(${a})\nlist.append(${b})\nprint(list)` };
  } },
  { id: 'arrays-14', difficulty: 'facil', title: 'Empty array', build: () => {
    return { prompt: `Create an empty list and show whether it is empty (<code>true</code> or <code>false</code>), by comparing its size.`,
      code: `var list = []\nprint(list.size() == 0)` };
  } },

  // ---- new medio (7) ----
  { id: 'arrays-15', difficulty: 'medio', title: 'Average of an array', build: () => {
    const n = randInt(3, 5);
    const arr = Array.from({ length: n }, () => randInt(1, 20));
    return { prompt: `Create a list with <code>[${arr.join(', ')}]</code>. Compute the average of its values: add everything by going through the list and divide by the number of elements (integer division, as between integers). Show the result.`,
      code: `var numbers = [${arr.join(', ')}]\nvar sum = 0\nfor n in numbers:\n    sum += n\nprint(sum / numbers.size())` };
  } },
  { id: 'arrays-16', difficulty: 'medio', title: 'Concatenating two arrays', build: () => {
    const a = [randInt(1, 20), randInt(1, 20)];
    const b = [randInt(1, 20), randInt(1, 20)];
    return { prompt: `Create two lists: <code>[${a.join(', ')}]</code> and <code>[${b.join(', ')}]</code>. Show a new list with the elements of the first followed by those of the second.`,
      code: `var a = [${a.join(', ')}]\nvar b = [${b.join(', ')}]\nprint(a + b)` };
  } },
  { id: 'arrays-17', difficulty: 'medio', title: 'Inserting at a position', build: () => {
    const arr = [randInt(1, 20), randInt(1, 20), randInt(1, 20)];
    const valor = randInt(1, 20);
    return { prompt: `Create a list with <code>[${arr.join(', ')}]</code>. Insert the value ${valor} at position 1 (without replacing any element) and show the list.`,
      code: `var list = [${arr.join(', ')}]\nlist.insert(1, ${valor})\nprint(list)` };
  } },
  { id: 'arrays-18', difficulty: 'medio', title: 'Duplicating an array', build: () => {
    const arr = [randInt(1, 20), randInt(1, 20), randInt(1, 20)];
    return { prompt: `Create a list <code>original</code> with <code>[${arr.join(', ')}]</code>. Make an independent copy in <code>copy</code>, add a 99 to the copy and show the original (it must remain untouched).`,
      code: `var original = [${arr.join(', ')}]\nvar copy = original.duplicate()\ncopy.append(99)\nprint(original)` };
  } },
  { id: 'arrays-19', difficulty: 'medio', title: 'Finding the index of a value', build: () => {
    const arr = [randInt(1, 20), randInt(1, 20), randInt(1, 20), randInt(1, 20)];
    const buscado = pickRandom(arr);
    return { prompt: `Create a list with <code>[${arr.join(', ')}]</code>. Show the position (index) where the value ${buscado} is found.`,
      code: `var list = [${arr.join(', ')}]\nprint(list.find(${buscado}))` };
  } },
  { id: 'arrays-20', difficulty: 'medio', title: 'Slicing an array', build: () => {
    const arr = Array.from({ length: 6 }, () => randInt(1, 50));
    return { prompt: `Create a list with <code>[${arr.join(', ')}]</code>. Show a slice of the list: the elements from position 1 to position 3 (position 4 is not included).`,
      code: `var list = [${arr.join(', ')}]\nprint(list.slice(1, 4))` };
  } },
  { id: 'arrays-21', difficulty: 'medio', title: 'Simulated counting of occurrences', build: () => {
    const objetivo = randInt(1, 5);
    const arr = Array.from({ length: 6 }, () => randInt(1, 5));
    return { prompt: `Create a list with <code>[${arr.join(', ')}]</code> and a counter at 0. Go through the list and add 1 to the counter each time the value ${objetivo} appears. Show the counter.`,
      code: `var list = [${arr.join(', ')}]\nvar counter = 0\nfor v in list:\n    if v == ${objetivo}:\n        counter += 1\nprint(counter)` };
  } },

  // ---- new dificil (9) ----
  { id: 'arrays-22', difficulty: 'dificil', title: 'Two-dimensional array', build: () => {
    const filas = randInt(2, 3), cols = randInt(2, 3);
    const matriz = Array.from({ length: filas }, () => Array.from({ length: cols }, () => randInt(1, 9)));
    const matrizStr = '[' + matriz.map(f => '[' + f.join(', ') + ']').join(', ') + ']';
    const fi = randInt(0, filas - 1), ci = randInt(0, cols - 1);
    return { prompt: `Create the matrix <code>${matrizStr}</code> (a list of lists). Show the element at row ${fi}, column ${ci} (counting from 0).`,
      code: `var matrix = ${matrizStr}\nprint(matrix[${fi}][${ci}])` };
  } },
  { id: 'arrays-23', difficulty: 'dificil', title: 'Map with a helper function', build: () => {
    const arr = Array.from({ length: 4 }, () => randInt(1, 10));
    return { prompt: `Create a function that returns the cube of a number. Create the list <code>[${arr.join(', ')}]</code> and show a new array with the cube of each element.`,
      code: `func cubed(n):\n    return n * n * n\nvar numbers = [${arr.join(', ')}]\nprint(numbers.map(cubed))` };
  } },
  { id: 'arrays-24', difficulty: 'dificil', title: 'Reduce for a simulated maximum', build: () => {
    const arr = Array.from({ length: 5 }, () => randInt(1, 50));
    return { prompt: `Create a function that returns the larger of two numbers. Create the list <code>[${arr.join(', ')}]</code> and show its largest value, using the function to reduce the array to a single value.`,
      code: `func greater(a, b):\n    if a > b:\n        return a\n    else:\n        return b\nvar numbers = [${arr.join(', ')}]\nprint(numbers.reduce(greater))` };
  } },
  { id: 'arrays-25', difficulty: 'dificil', title: 'Removing the first element', build: () => {
    const arr = Array.from({ length: 5 }, () => randInt(1, 50));
    return { prompt: `Create a list with <code>[${arr.join(', ')}]</code>. Remove its first element (getting it at the same time) and store it in <code>removed</code>. Show that value first and then the remaining list, each on its own line.`,
      code: `var list = [${arr.join(', ')}]\nvar removed = list.pop_front()\nprint(removed)\nprint(list)` };
  } },
  { id: 'arrays-26', difficulty: 'dificil', title: 'Array of dictionaries', build: () => {
    const jugadores = [
      { nombre: pickRandom(['Ana', 'Kai']), vida: randInt(50, 100) },
      { nombre: pickRandom(['Sol', 'Leo']), vida: randInt(50, 100) },
    ];
    const arrStr = '[' + jugadores.map(j => `{"name": "${j.nombre}", "health": ${j.vida}}`).join(', ') + ']';
    return { prompt: `Create a list of players, where each player is a dictionary with its name: <code>${arrStr}</code>. Go through it and show each player's name, one per line.`,
      code: `var players = ${arrStr}\nfor j in players:\n    print(j["name"])` };
  } },
  { id: 'arrays-27', difficulty: 'dificil', title: 'Building an array with a loop and a condition', build: () => {
    const n = randInt(10, 20);
    return { prompt: `Create an empty list <code>multiples</code>. Go through the numbers from 1 to ${n} and add only the multiples of 3 to the list. Show the list.`,
      code: `var multiples = []\nfor i in range(1, ${n + 1}):\n    if i % 3 == 0:\n        multiples.append(i)\nprint(multiples)` };
  } },
  { id: 'arrays-28', difficulty: 'dificil', title: 'Comparing two arrays element by element', build: () => {
    const n = randInt(3, 4);
    const a = Array.from({ length: n }, () => randInt(1, 10));
    const b = a.map((v, i) => i === 0 ? v + 1 : v);
    return { prompt: `Create two lists, <code>a = [${a.join(', ')}]</code> and <code>b = [${b.join(', ')}]</code>. Count in how many positions their elements differ, comparing position by position. Show the total.`,
      code: `var a = [${a.join(', ')}]\nvar b = [${b.join(', ')}]\nvar differences = 0\nfor i in range(a.size()):\n    if a[i] != b[i]:\n        differences += 1\nprint(differences)` };
  } },
  { id: 'arrays-29', difficulty: 'dificil', title: 'Joining an array of strings', build: () => {
    const palabras = ['sun', 'moon', 'sea', 'sky', 'wind'].sort(() => Math.random() - 0.5).slice(0, 3);
    return { prompt: `Create the list of words <code>[${palabras.map(p => `"${p}"`).join(', ')}]</code>. Show all the words joined into a single text, separated by a comma and a space.`,
      code: `var words = [${palabras.map(p => `"${p}"`).join(', ')}]\nprint(words.join(", "))` };
  } },
  { id: 'arrays-30', difficulty: 'dificil', title: 'Checking whether all meet a condition', build: () => {
    const arr = Array.from({ length: 4 }, () => randInt(1, 20));
    return { prompt: `Create a list with <code>[${arr.join(', ')}]</code> and a variable <code>all_positive</code> set to <code>true</code>. Go through the list and, if you find any value that is 0 or negative, change the variable to <code>false</code>. Show the variable.`,
      code: `var numbers = [${arr.join(', ')}]\nvar all_positive = true\nfor n in numbers:\n    if n <= 0:\n        all_positive = false\nprint(all_positive)` };
  } },

  // ---- new experto (10) ----
  { id: 'arrays-31', difficulty: 'experto', title: 'Filter + map + reduce pipeline', build: () => {
    const arr = Array.from({ length: 6 }, () => randInt(-10, 10));
    arr[randInt(0, 5)] = randInt(1, 10);   // al menos un positivo: si el filter queda vacío, reduce() falla
    return { prompt: `Create three functions: one that tells whether a number is positive, one that returns its square and one that adds two numbers. Create the list <code>[${arr.join(', ')}]</code> and show the sum of the squares of its positive values (filtering, transforming and reducing).`,
      code: `func es_positive(n):\n    return n > 0\nfunc square(n):\n    return n * n\nfunc add(a, b):\n    return a + b\nvar numbers = [${arr.join(', ')}]\nprint(numbers.filter(es_positive).map(square).reduce(add))` };
  } },
  { id: 'arrays-32', difficulty: 'experto', title: 'Array of arrays with accumulation', build: () => {
    const grupos = [
      Array.from({ length: 2 }, () => randInt(1, 10)),
      Array.from({ length: 2 }, () => randInt(1, 10)),
      Array.from({ length: 2 }, () => randInt(1, 10)),
    ];
    const grupoStr = '[' + grupos.map(g => '[' + g.join(', ') + ']').join(', ') + ']';
    return { prompt: `Create a list of groups (a list of lists): <code>${grupoStr}</code>, and a variable <code>total</code> set to 0. Go through each group and each of its values adding them to <code>total</code>. Show the total.`,
      code: `var groups = ${grupoStr}\nvar total = 0\nfor group in groups:\n    for value in group:\n        total += value\nprint(total)` };
  } },
  { id: 'arrays-33', difficulty: 'experto', title: 'Finding the second largest', build: () => {
    const arr = Array.from({ length: 5 }, () => randInt(1, 99));
    return { prompt: `Create a list with <code>[${arr.join(', ')}]</code>. Sort it from largest to smallest and show its second element (the second largest).`,
      code: `var numbers = [${arr.join(', ')}]\nnumbers.sort()\nnumbers.reverse()\nprint(numbers[1])` };
  } },
  { id: 'arrays-34', difficulty: 'experto', title: 'Building a frequency dictionary', build: () => {
    const arr = Array.from({ length: 6 }, () => pickRandom(['a', 'b', 'c']));
    return { prompt: `Create the list of letters <code>[${arr.map(l => `"${l}"`).join(', ')}]</code>. Count how many times each letter appears using a dictionary (letter → count) and going through the list. Show the dictionary.`,
      code: `var letters = [${arr.map(l => `"${l}"`).join(', ')}]\nvar frequency = {}\nfor letter in letters:\n    if frequency.has(letter):\n        frequency[letter] += 1\n    else:\n        frequency[letter] = 1\nprint(frequency)` };
  } },
  { id: 'arrays-35', difficulty: 'experto', title: 'Array with objects and a class method', build: () => {
    const vidas = [randInt(1, 100), randInt(1, 100), randInt(1, 100)];
    return { prompt: `Create a class <code>Enemy</code> with a health value (received on creation) and a method that tells whether it is alive (health greater than 0). Create a list of three enemies with health ${vidas[0]}, ${vidas[1]} and ${vidas[2]}, and count how many are alive by going through it. Show the total.`,
      code: `class Enemy:\n    var health\n    func _init(v):\n        self.health = v\n    func is_alive():\n        return self.health > 0\nvar enemies = [Enemy.new(${vidas[0]}), Enemy.new(${vidas[1]}), Enemy.new(${vidas[2]})]\nvar alive = 0\nfor e in enemies:\n    if e.is_alive():\n        alive += 1\nprint(alive)` };
  } },
  { id: 'arrays-36', difficulty: 'experto', title: 'Splitting an array in two by a condition', build: () => {
    const arr = Array.from({ length: 6 }, () => randInt(1, 30));
    return { prompt: `Create a list with <code>[${arr.join(', ')}]</code> and two empty lists, <code>smaller</code> and <code>greater</code>. Go through the list: if the value is less than 15 it goes to <code>smaller</code>; otherwise to <code>greater</code>. Show <code>smaller</code> first and then <code>greater</code>.`,
      code: `var numbers = [${arr.join(', ')}]\nvar smaller = []\nvar greater = []\nfor n in numbers:\n    if n < 15:\n        smaller.append(n)\n    else:\n        greater.append(n)\nprint(smaller)\nprint(greater)` };
  } },
  { id: 'arrays-37', difficulty: 'experto', title: 'Flattening an array of arrays', build: () => {
    const grupos = [Array.from({ length: 2 }, () => randInt(1, 9)), Array.from({ length: 2 }, () => randInt(1, 9))];
    const grupoStr = '[' + grupos.map(g => '[' + g.join(', ') + ']').join(', ') + ']';
    return { prompt: `Create a list of groups <code>${grupoStr}</code> and an empty list <code>flat</code>. Go through the groups and their values, adding each individual value to <code>flat</code>. Show <code>flat</code>.`,
      code: `var groups = ${grupoStr}\nvar flat = []\nfor group in groups:\n    for value in group:\n        flat.append(value)\nprint(flat)` };
  } },
  { id: 'arrays-38', difficulty: 'experto', title: 'Finding positions that meet a condition', build: () => {
    const arr = Array.from({ length: 6 }, () => randInt(1, 20));
    const umbral = randInt(5, 15);
    return { prompt: `Create a list with <code>[${arr.join(', ')}]</code> and an empty list <code>positions</code>. Go through the positions of the list and store in <code>positions</code> the index of each value greater than ${umbral}. Show <code>positions</code>.`,
      code: `var numbers = [${arr.join(', ')}]\nvar positions = []\nfor i in range(numbers.size()):\n    if numbers[i] > ${umbral}:\n        positions.append(i)\nprint(positions)` };
  } },
  { id: 'arrays-39', difficulty: 'experto', title: 'Array with a signal when a limit is exceeded', build: () => {
    const arr = Array.from({ length: 5 }, () => randInt(1, 30));
    const limite = randInt(50, 90);
    return { prompt: `Create a signal <code>limit_exceeded</code> connected to a function that shows <code>Alert!</code>. Create the list <code>[${arr.join(', ')}]</code> and go through it accumulating a sum; if at any point the sum exceeds ${limite}, emit the signal.`,
      code: `signal limit_exceeded\nfunc on_limit():\n    print("Alert!")\nlimit_exceeded.connect(on_limit)\nvar numbers = [${arr.join(', ')}]\nvar sum = 0\nfor n in numbers:\n    sum += n\n    if sum > ${limite}:\n        limit_exceeded.emit()` };
  } },
  { id: 'arrays-40', difficulty: 'experto', title: 'Typed array', build: () => {
    const arr = Array.from({ length: 4 }, () => randInt(1, 20));
    return { prompt: `Create a typed list of integers (<code>Array[int]</code>) with <code>[${arr.join(', ')}]</code>. Go through it and show the sum of all its values.`,
      code: `var numbers: Array[int] = [${arr.join(', ')}]\nvar sum = 0\nfor n in numbers:\n    sum += n\nprint(sum)` };
  } },

  // ---- new maestro (10) ----
  { id: 'arrays-41', difficulty: 'maestro', title: 'Manual bubble sort', build: () => {
    const arr = Array.from({ length: 5 }, () => randInt(1, 50));
    return { prompt: `Create a list with <code>[${arr.join(', ')}]</code> and sort it with a hand-made bubble sort: two nested loops that compare each element with its neighbor and swap them (with a temporary variable) when they are out of order. Show the list at the end.`,
      code: `var numbers = [${arr.join(', ')}]\nfor i in range(numbers.size()):\n    for j in range(0, numbers.size() - 1):\n        if numbers[j] > numbers[j + 1]:\n            var temp = numbers[j]\n            numbers[j] = numbers[j + 1]\n            numbers[j + 1] = temp\nprint(numbers)` };
  } },
  { id: 'arrays-42', difficulty: 'maestro', title: 'Manual binary search', build: () => {
    const size = 7;
    const arr = Array.from({ length: size }, (_, i) => i * 2 + randInt(0, 1)).sort((a, b) => a - b);
    const objetivo = pickRandom(arr);
    return { prompt: `Create the already sorted list <code>[${arr.join(', ')}]</code> and the target ${objetivo}. Implement a binary search: keep the left and right bounds of the search zone and look at the middle element; if it is the target, store its position and stop; if it is less than the target, discard the left half; otherwise discard the right half. If you do not find it, the result is -1. Show the position found.`,
      code: `var numbers = [${arr.join(', ')}]\nvar target = ${objetivo}\nvar left = 0\nvar right = numbers.size() - 1\nvar encontrado = -1\nwhile left <= right:\n    var medium = (left + right) / 2\n    if numbers[medium] == target:\n        encontrado = medium\n        break\n    elif numbers[medium] < target:\n        left = medium + 1\n    else:\n        right = medium - 1\nprint(encontrado)` };
  } },
  { id: 'arrays-43', difficulty: 'maestro', title: 'Grouping objects by category', build: () => {
    const items = [
      { nombre: pickRandom(['sword', 'bow']), tipo: 'weapon' },
      { nombre: pickRandom(['potion', 'elixir']), tipo: 'consumable' },
      { nombre: pickRandom(['shield', 'helmet']), tipo: 'armor' },
    ];
    const itemsStr = '[' + items.map(i => `{"name": "${i.nombre}", "type": "${i.tipo}"}`).join(', ') + ']';
    return { prompt: `Store the list of dictionaries <code>${itemsStr}</code> (each with a name and a type). Create a dictionary that groups the names by type (type → list of names): go through the items and, if the type already exists, add the name to its list; otherwise create the list with that name. Show the dictionary.`,
      code: `var items = ${itemsStr}\nvar groups = {}\nfor item in items:\n    if groups.has(item["type"]):\n        groups[item["type"]].append(item["name"])\n    else:\n        groups[item["type"]] = [item["name"]]\nprint(groups)` };
  } },
  { id: 'arrays-44', difficulty: 'maestro', title: 'Removing duplicates manually', build: () => {
    const base = Array.from({ length: 4 }, () => randInt(1, 5));
    const arr = [...base, ...base];
    return { prompt: `Create a list with <code>[${arr.join(', ')}]</code> and an empty list <code>unique</code>. Go through the list and add each value to <code>unique</code> only if it is not already there. Show <code>unique</code>.`,
      code: `var numbers = [${arr.join(', ')}]\nvar unique = []\nfor value in numbers:\n    if not unique.has(value):\n        unique.append(value)\nprint(unique)` };
  } },
  { id: 'arrays-45', difficulty: 'maestro', title: 'Full pipeline with a class, filter and reduce', build: () => {
    const vidas = [randInt(1, 100), randInt(1, 100), randInt(1, 100), randInt(1, 100)];
    return { prompt: `Create a class <code>Character</code> with a health value (received on creation). Create three functions: one that tells whether a character is alive, another that returns its health and another that adds two numbers. Create a list of four characters with health ${vidas[0]}, ${vidas[1]}, ${vidas[2]} and ${vidas[3]}. Show the sum of the health of the living characters (filtering, transforming and reducing).`,
      code: `class Character:\n    var health\n    func _init(v):\n        self.health = v\nfunc is_alive(p):\n    return p.health > 0\nfunc get_health(p):\n    return p.health\nfunc add(a, b):\n    return a + b\nvar characters = [Character.new(${vidas[0]}), Character.new(${vidas[1]}), Character.new(${vidas[2]}), Character.new(${vidas[3]})]\nprint(characters.filter(is_alive).map(get_health).reduce(add))` };
  } },
  { id: 'arrays-46', difficulty: 'maestro', title: 'Manual transposed matrix', build: () => {
    const matriz = [[randInt(1, 9), randInt(1, 9)], [randInt(1, 9), randInt(1, 9)]];
    const matrizStr = '[' + matriz.map(f => '[' + f.join(', ') + ']').join(', ') + ']';
    return { prompt: `Create the matrix <code>${matrizStr}</code> (2×2) and compute its transpose (rows become columns), starting from another 2×2 matrix filled with zeros and going through both positions with two nested loops. Show the transpose.`,
      code: `var matrix = ${matrizStr}\nvar transposed = [[0, 0], [0, 0]]\nfor i in range(2):\n    for j in range(2):\n        transposed[j][i] = matrix[i][j]\nprint(transposed)` };
  } },
  { id: 'arrays-47', difficulty: 'maestro', title: 'Queue simulation with arrays', build: () => {
    const arr = Array.from({ length: 4 }, () => randInt(1, 20));
    return { prompt: `Create the queue <code>[${arr.join(', ')}]</code>. Simulate serving it: while elements remain, show <code>Serving: </code> followed by the first one in the queue and remove it from it.`,
      code: `var queue = [${arr.join(', ')}]\nwhile queue.size() > 0:\n    print("Serving: " + str(queue[0]))\n    queue.pop_front()` };
  } },
  { id: 'arrays-48', difficulty: 'maestro', title: 'Counting frequency and finding the most repeated', build: () => {
    const opciones = ['sword', 'shield', 'potion'];
    const arr = Array.from({ length: 6 }, () => pickRandom(opciones));
    return { prompt: `Create the list of objects <code>[${arr.map(o => `"${o}"`).join(', ')}]</code>. Count how many times each object appears using a dictionary and then go through its keys to find the most repeated object (in case of a tie, the one that appeared first wins). Show that object.`,
      code: `var items = [${arr.map(o => `"${o}"`).join(', ')}]\nvar frequency = {}\nfor o in items:\n    if frequency.has(o):\n        frequency[o] += 1\n    else:\n        frequency[o] = 1\nvar most_common = ""\nvar maximum = 0\nfor key in frequency.keys():\n    if frequency[key] > maximum:\n        maximum = frequency[key]\n        most_common = key\nprint(most_common)` };
  } },
  { id: 'arrays-49', difficulty: 'maestro', title: 'Inventory system with classes and arrays', build: () => {
    const items = [
      { nombre: pickRandom(['sword', 'potion']), peso: randInt(1, 10) },
      { nombre: pickRandom(['shield', 'map']), peso: randInt(1, 10) },
    ];
    return { prompt: `Create a class <code>Item</code> with a name and a weight (received on creation). Create an inventory with two items: <code>"${items[0].nombre}"</code> (weight ${items[0].peso}) and <code>"${items[1].nombre}"</code> (weight ${items[1].peso}). Create a function that takes an inventory and returns its total weight, going through it. Show the total weight.`,
      code: `class Item:\n    var name\n    var weight\n    func _init(n, p):\n        self.name = n\n        self.weight = p\nvar inventory = [Item.new("${items[0].nombre}", ${items[0].peso}), Item.new("${items[1].nombre}", ${items[1].peso})]\nfunc weight_total(inv):\n    var total = 0\n    for item in inv:\n        total += item.weight\n    return total\nprint(weight_total(inventory))` };
  } },
  { id: 'arrays-50', difficulty: 'maestro', title: 'Generating and filtering a multiplication table', build: () => {
    const tabla = randInt(2, 9);
    const umbral = randInt(20, 60);
    return { prompt: `Create an empty list <code>results</code>. Go through the numbers from 1 to 10 computing ${tabla} × i and add to the list only the results greater than ${umbral}. Show the list.`,
      code: `var results = []\nfor i in range(1, 11):\n    var v = ${tabla} * i\n    if v > ${umbral}:\n        results.append(v)\nprint(results)` };
  } },
];

const diccionariosGenerators = [
  // ---- migrated originals ----
  { id: 'diccionarios-1', difficulty: 'facil', title: 'Creating and printing a dictionary', build: () => ({
    prompt: `Create a dictionary <code>person</code> with the name <code>"Ana"</code> and the age 25, and show it whole.`,
    code: 'var person = {"name": "Ana", "age": 25}\nprint(person)' }) },
  { id: 'diccionarios-3', difficulty: 'facil', title: 'Accessing a key', build: () => ({
    prompt: `Create a dictionary <code>person</code> with the name <code>"Leo"</code> and the age 30. Show the value stored under the name key.`,
    code: 'var person = {"name": "Leo", "age": 30}\nprint(person["name"])' }) },
  { id: 'diccionarios-5', difficulty: 'facil', title: 'Checking whether a key exists', build: () => ({
    prompt: `Create a stock dictionary with <code>"apple"</code>: 5 and <code>"pear"</code>: 3. Show whether the key <code>"apple"</code> exists (<code>true</code> or <code>false</code>).`,
    code: 'var stock = {"apple": 5, "pear": 3}\nprint(stock.has("apple"))' }) },
  { id: 'diccionarios-6', difficulty: 'facil', title: 'Size of a dictionary', build: () => ({
    prompt: `Create a colors dictionary with <code>"red"</code>: 1, <code>"green"</code>: 2 and <code>"blue"</code>: 3. Show how many keys it has.`,
    code: 'var colors = {"red": 1, "green": 2, "blue": 3}\nprint(colors.size())' }) },
  { id: 'diccionarios-2', difficulty: 'medio', title: 'Changing a value', build: () => ({
    prompt: `Create a scores dictionary with <code>"player1"</code>: 100 and <code>"player2"</code>: 80. Change the value of <code>"player1"</code> to 150 and show the dictionary.`,
    code: 'var scores = {"player1": 100, "player2": 80}\nscores["player1"] = 150\nprint(scores)' }) },
  { id: 'diccionarios-4', difficulty: 'medio', title: 'Adding a new key', build: () => ({
    prompt: `Create a dictionary <code>person</code> that only has the name <code>"Sol"</code>. Add the key <code>"age"</code> with value 22 and show the dictionary.`,
    code: 'var person = {"name": "Sol"}\nperson["age"] = 22\nprint(person)' }) },
  { id: 'diccionarios-7', difficulty: 'medio', title: 'Looping over keys', build: () => ({
    prompt: `Create a price dictionary with <code>"bread"</code>: 2, <code>"milk"</code>: 3 and <code>"egg"</code>: 4. Go through its keys and show each one, one per line.`,
    code: 'var prices = {"bread": 2, "milk": 3, "egg": 4}\nfor key in prices.keys():\n    print(key)' }) },
  { id: 'diccionarios-8', difficulty: 'medio', title: 'Looping over values', build: () => ({
    prompt: `Create a grades dictionary with <code>"math"</code>: 8, <code>"language"</code>: 9 and <code>"art"</code>: 7, and a variable <code>sum</code> set to 0. Go through only the dictionary values adding them up and show the sum.`,
    code: 'var grades = {"math": 8, "language": 9, "art": 7}\nvar sum = 0\nfor v in grades.values():\n    sum += v\nprint(sum)' }) },
  { id: 'diccionarios-10', difficulty: 'medio', title: 'Nested dictionary', build: () => ({
    prompt: `Create a dictionary <code>player</code> with the name <code>"Kai"</code> and, inside it, a <code>"stats"</code> dictionary with health 100 and level 5. Show the level by accessing it from <code>player</code>.`,
    code: 'var player = {"name": "Kai", "stats": {"health": 100, "level": 5}}\nprint(player["stats"]["level"])' }) },
  { id: 'diccionarios-9', difficulty: 'dificil', title: 'Removing a key', build: () => ({
    prompt: `Create an inventory dictionary with <code>"sword"</code>: 1, <code>"potion"</code>: 3 and <code>"map"</code>: 1. Remove the key <code>"map"</code> and show the dictionary.`,
    code: 'var inventory = {"sword": 1, "potion": 3, "map": 1}\ninventory.erase("map")\nprint(inventory)' }) },

  // ---- new facil (6) ----
  { id: 'diccionarios-11', difficulty: 'facil', title: 'Numeric dictionary', build: () => {
    const a = randInt(1, 100), b = randInt(1, 100);
    return { prompt: `Create a points dictionary with <code>"player1"</code>: ${a} and <code>"player2"</code>: ${b}. Show the score of <code>"player2"</code>.`,
      code: `var points = {"player1": ${a}, "player2": ${b}}\nprint(points["player2"])` };
  } },
  { id: 'diccionarios-12', difficulty: 'facil', title: 'Dictionary with a numeric key', build: () => {
    const nombre = pickRandom(['Sword', 'Shield', 'Potion']);
    return { prompt: `Create an objects dictionary whose keys are numbers: <code>1</code> → <code>"${nombre}"</code> and <code>2</code> → <code>"Map"</code>. Show the object under key 1.`,
      code: `var items = {1: "${nombre}", 2: "Map"}\nprint(items[1])` };
  } },
  { id: 'diccionarios-13', difficulty: 'facil', title: 'Empty dictionary', build: () => {
    const clave = pickRandom(['name', 'health', 'level']);
    const valor = randInt(1, 20);
    return { prompt: `Create an empty dictionary <code>datos</code>. Add the key <code>"${clave}"</code> with the value <code>${valor}</code> and show the dictionary.`,
      code: `var datos = {}\ndatos["${clave}"] = ${valor}\nprint(datos)` };
  } },
  { id: 'diccionarios-14', difficulty: 'facil', title: 'Checking a nonexistent key', build: () => {
    return { prompt: `Create a stock dictionary with <code>"bread"</code>: 2 and <code>"milk"</code>: 5. Show whether the key <code>"egg"</code> exists (<code>true</code> or <code>false</code>).`,
      code: `var stock = {"bread": 2, "milk": 5}\nprint(stock.has("egg"))` };
  } },
  { id: 'diccionarios-15', difficulty: 'facil', title: 'Dictionary with booleans', build: () => {
    const activo = pickRandom([true, false]);
    return { prompt: `Create a settings dictionary with <code>"sound"</code>: <code>true</code> and <code>"music"</code>: <code>${activo}</code>. Show the value of <code>"music"</code>.`,
      code: `var config = {"sound": true, "music": ${activo}}\nprint(config["music"])` };
  } },
  { id: 'diccionarios-16', difficulty: 'facil', title: 'Size of a small dictionary', build: () => {
    const n = randInt(1, 4);
    const claves = ['a', 'b', 'c', 'd'].slice(0, n);
    const dictStr = '{' + claves.map(c => `"${c}": ${randInt(1, 20)}`).join(', ') + '}';
    return { prompt: `Create the dictionary <code>datos = ${dictStr}</code>. Show how many keys it has.`,
      code: `var datos = ${dictStr}\nprint(datos.size())` };
  } },

  // ---- new medio (5) ----
  { id: 'diccionarios-17', difficulty: 'medio', title: 'Summing dictionary values', build: () => {
    const precios = { manzana: randInt(1, 10), pera: randInt(1, 10), uva: randInt(1, 10) };
    return { prompt: `Create a price dictionary with <code>"apple"</code>: ${precios.manzana}, <code>"pear"</code>: ${precios.pera} and <code>"grape"</code>: ${precios.uva}, and a variable <code>total</code> set to 0. Go through only the values adding them up and show the total.`,
      code: `var prices = {"apple": ${precios.manzana}, "pear": ${precios.pera}, "grape": ${precios.uva}}\nvar total = 0\nfor v in prices.values():\n    total += v\nprint(total)` };
  } },
  { id: 'diccionarios-18', difficulty: 'medio', title: 'Incrementing an existing value', build: () => {
    const inicio = randInt(1, 20); const suma = randInt(1, 10);
    return { prompt: `Create an inventory dictionary with <code>"gold"</code>: ${inicio}. Increase that value by ${suma} and show the dictionary.`,
      code: `var inventory = {"gold": ${inicio}}\ninventory["gold"] += ${suma}\nprint(inventory)` };
  } },
  { id: 'diccionarios-19', difficulty: 'medio', title: 'Duplicating a dictionary', build: () => {
    const a = randInt(1, 20);
    return { prompt: `Create a dictionary <code>original</code> with <code>"health"</code>: ${a}. Make an independent copy in <code>copy</code>, change the copy's health to 0 and show <code>original</code> (it must remain untouched).`,
      code: `var original = {"health": ${a}}\nvar copy = original.duplicate()\ncopy["health"] = 0\nprint(original)` };
  } },
  { id: 'diccionarios-20', difficulty: 'medio', title: 'Looping over keys and values together', build: () => {
    const precios = { pan: randInt(1, 5), leche: randInt(1, 5) };
    return { prompt: `Create a price dictionary with <code>"bread"</code>: ${precios.pan} and <code>"milk"</code>: ${precios.leche}. Go through its keys and show each product with its price, in the format <code>bread: $${precios.pan}</code>.`,
      code: `var prices = {"bread": ${precios.pan}, "milk": ${precios.leche}}\nfor key in prices.keys():\n    print(key, ": $", prices[key])` };
  } },
  { id: 'diccionarios-21', difficulty: 'medio', title: 'Dictionary with arrays as values', build: () => {
    const a = randInt(1, 20), b = randInt(1, 20);
    return { prompt: `Create a dictionary <code>team</code> with the list <code>"players"</code> (<code>"Ana"</code>, <code>"Kai"</code>) and the list <code>"points"</code> (${a} and ${b}). Show the second score (the one at position 1 of the points list).`,
      code: `var team = {"players": ["Ana", "Kai"], "points": [${a}, ${b}]}\nprint(team["points"][1])` };
  } },

  // ---- new dificil (9) ----
  { id: 'diccionarios-22', difficulty: 'dificil', title: 'Frequency counter with a dictionary', build: () => {
    const arr = Array.from({ length: 6 }, () => pickRandom(['red', 'blue', 'green']));
    return { prompt: `Create the list of colors <code>[${arr.map(c => `"${c}"`).join(', ')}]</code>. Count how many times each color appears using a dictionary (color → count) and going through the list. Show the dictionary.`,
      code: `var colors = [${arr.map(c => `"${c}"`).join(', ')}]\nvar frequency = {}\nfor color in colors:\n    if frequency.has(color):\n        frequency[color] += 1\n    else:\n        frequency[color] = 1\nprint(frequency)` };
  } },
  { id: 'diccionarios-23', difficulty: 'dificil', title: 'Finding the key of the maximum value', build: () => {
    const notas = { Ana: randInt(1, 10), Kai: randInt(1, 10), Sol: randInt(1, 10) };
    return { prompt: `Create a grades dictionary with <code>"Ana"</code>: ${notas.Ana}, <code>"Kai"</code>: ${notas.Kai} and <code>"Sol"</code>: ${notas.Sol}. Find the name with the highest grade by going through the keys (keeping the best name and its grade). Show that name.`,
      code: `var grades = {"Ana": ${notas.Ana}, "Kai": ${notas.Kai}, "Sol": ${notas.Sol}}\nvar best = ""\nvar maximum = -1\nfor key in grades.keys():\n    if grades[key] > maximum:\n        maximum = grades[key]\n        best = key\nprint(best)` };
  } },
  { id: 'diccionarios-24', difficulty: 'dificil', title: 'Dictionary with a safe access function', build: () => {
    const stock = { manzana: randInt(1, 10) };
    const buscado = pickRandom(['apple', 'pear']);
    return { prompt: `Create a function that takes a dictionary and a key, and returns the value of that key, or 0 if the key does not exist. Create a stock dictionary with <code>"apple"</code>: ${stock.manzana} and show what the function returns for the key <code>"${buscado}"</code>.`,
      code: `func get(dict, key):\n    if dict.has(key):\n        return dict[key]\n    return 0\nvar stock = {"apple": ${stock.manzana}}\nprint(get(stock, "${buscado}"))` };
  } },
  { id: 'diccionarios-25', difficulty: 'dificil', title: 'Merging two dictionaries', build: () => {
    const a = randInt(1, 20), b = randInt(1, 20);
    return { prompt: `Create a dictionary <code>base</code> with <code>"health"</code>: ${a} and another one <code>extra</code> with <code>"mana"</code>: ${b}. Going through the keys of <code>extra</code>, copy each one (with its value) into <code>base</code>. Show <code>base</code>.`,
      code: `var base = {"health": ${a}}\nvar extra = {"mana": ${b}}\nfor key in extra.keys():\n    base[key] = extra[key]\nprint(base)` };
  } },
  { id: 'diccionarios-26', difficulty: 'dificil', title: 'Dictionary of accumulated lists', build: () => {
    const alumnos = [
      { nombre: pickRandom(['Ana', 'Kai']), curso: 'A' },
      { nombre: pickRandom(['Sol', 'Leo']), curso: 'B' },
      { nombre: pickRandom(['Mia', 'Tom']), curso: 'A' },
    ];
    const arrStr = '[' + alumnos.map(a => `{"name": "${a.nombre}", "course": "${a.curso}"}`).join(', ') + ']';
    return { prompt: `Create the list of students <code>${arrStr}</code> (each student is a dictionary with a name and a course). Create a dictionary that groups the names by course (course → list of names): if the course already exists, add the name to its list; otherwise create the list with that name. Show the dictionary.`,
      code: `var students = ${arrStr}\nvar by_course = {}\nfor a in students:\n    if by_course.has(a["course"]):\n        by_course[a["course"]].append(a["name"])\n    else:\n        by_course[a["course"]] = [a["name"]]\nprint(by_course)` };
  } },
  { id: 'diccionarios-27', difficulty: 'dificil', title: 'Dictionary with computed values', build: () => {
    const n = randInt(3, 5);
    return { prompt: `Create a dictionary that associates each number from 1 to ${n} with its square (the key is the number and the value is its square). Show it.`,
      code: `var squares = {}\nfor i in range(1, ${n + 1}):\n    squares[i] = i * i\nprint(squares)` };
  } },
  { id: 'diccionarios-28', difficulty: 'dificil', title: 'Checking all required keys', build: () => {
    const config = { volumen: randInt(0, 100), dificultad: pickRandom(['facil', 'dificil']) };
    return { prompt: `Create a settings dictionary with <code>"volume"</code>: ${config.volumen} and <code>"dificultad"</code>: <code>"${config.dificultad}"</code>, and the list of required keys <code>"volume"</code>, <code>"dificultad"</code> and <code>"language"</code>. Go through the required ones and, for each one missing from the settings, show <code>Missing: </code> followed by the key.`,
      code: `var config = {"volume": ${config.volumen}, "dificultad": "${config.dificultad}"}\nvar required = ["volume", "dificultad", "language"]\nfor key in required:\n    if not config.has(key):\n        print("Missing: " + key)` };
  } },
  { id: 'diccionarios-29', difficulty: 'dificil', title: 'Dictionary inside an array, searching by key', build: () => {
    const items = [
      { nombre: pickRandom(['sword', 'bow']), precio: randInt(10, 100) },
      { nombre: pickRandom(['shield', 'potion']), precio: randInt(10, 100) },
    ];
    const buscado = items[0].nombre;
    return { prompt: `Create a list of items, where each item is a dictionary with a name and a price: <code>"${items[0].nombre}"</code> (${items[0].precio}) and <code>"${items[1].nombre}"</code> (${items[1].precio}). Go through the list and show the price of the item whose name is <code>"${buscado}"</code>.`,
      code: `var items = [{"name": "${items[0].nombre}", "price": ${items[0].precio}}, {"name": "${items[1].nombre}", "price": ${items[1].precio}}]\nfor item in items:\n    if item["name"] == "${buscado}":\n        print(item["price"])` };
  } },
  { id: 'diccionarios-30', difficulty: 'dificil', title: 'Dictionary with a class as a value', build: () => {
    const vida = randInt(50, 100);
    return { prompt: `Create a class <code>Player</code> with a health value (received on creation). Create a dictionary <code>team</code> with the key <code>"main"</code> pointing to a player with health ${vida}. Show the main player's health, accessing it from the dictionary.`,
      code: `class Player:\n    var health\n    func _init(v):\n        self.health = v\nvar team = {"main": Player.new(${vida})}\nprint(team["main"].health)` };
  } },

  // ---- new experto (10) ----
  { id: 'diccionarios-31', difficulty: 'experto', title: 'Dictionary with match on its values', build: () => {
    const nivel = randInt(1, 3);
    return { prompt: `Create a dictionary <code>player</code> with <code>"level"</code>: ${nivel}. Using case selection on that level show: 1 → <code>Rookie</code>, 2 → <code>Intermediate</code>, 3 → <code>Experto</code>.`,
      code: `var player = {"level": ${nivel}}\nmatch player["level"]:\n    1:\n        print("Rookie")\n    2:\n        print("Intermediate")\n    3:\n        print("Experto")` };
  } },
  { id: 'diccionarios-32', difficulty: 'experto', title: 'Nested dictionary with modification', build: () => {
    const vida = randInt(50, 100); const dano = randInt(1, 40);
    return { prompt: `Create a dictionary <code>player</code> with the name <code>"Kai"</code> and a nested dictionary <code>"stats"</code> with <code>"health"</code>: ${vida}. Subtract ${dano} from that health (the one inside <code>"stats"</code>) and show it.`,
      code: `var player = {"name": "Kai", "stats": {"health": ${vida}}}\nplayer["stats"]["health"] -= ${dano}\nprint(player["stats"]["health"])` };
  } },
  { id: 'diccionarios-33', difficulty: 'experto', title: 'Converting a dictionary to an array of pairs', build: () => {
    const precios = { pan: randInt(1, 10), leche: randInt(1, 10) };
    return { prompt: `Create a price dictionary with <code>"bread"</code>: ${precios.pan} and <code>"milk"</code>: ${precios.leche}, and an empty list <code>evens</code>. Go through the dictionary keys and add a <code>[key, price]</code> pair to the list for each one. Show the list.`,
      code: `var prices = {"bread": ${precios.pan}, "milk": ${precios.leche}}\nvar evens = []\nfor key in prices.keys():\n    evens.append([key, prices[key]])\nprint(evens)` };
  } },
  { id: 'diccionarios-34', difficulty: 'experto', title: 'Function that returns a summary dictionary', build: () => {
    const arr = Array.from({ length: 5 }, () => randInt(1, 30));
    return { prompt: `Create a function that takes a list and returns a dictionary with the sum of its values (key <code>"sum"</code>, computed by going through it) and its number of elements (key <code>"amount"</code>), in that order. Show what it returns for <code>[${arr.join(', ')}]</code>.`,
      code: `func summary(list):\n    var sum = 0\n    for v in list:\n        sum += v\n    return {"sum": sum, "amount": list.size()}\nvar numbers = [${arr.join(', ')}]\nprint(summary(numbers))` };
  } },
  { id: 'diccionarios-35', difficulty: 'experto', title: 'Dictionary with dynamic keys in a loop', build: () => {
    const nombres = ['Ana', 'Kai', 'Sol'];
    const edades = nombres.map(() => randInt(5, 80));
    return { prompt: `Create the list of names <code>[${nombres.map(n => `"${n}"`).join(', ')}]</code> and the list of ages <code>[${edades.join(', ')}]</code> (position i of each list refers to the same person). Create a dictionary that associates each name with its age. Show the dictionary.`,
      code: `var names = [${nombres.map(n => `"${n}"`).join(', ')}]\nvar ages = [${edades.join(', ')}]\nvar people = {}\nfor i in range(names.size()):\n    people[names[i]] = ages[i]\nprint(people)` };
  } },
  { id: 'diccionarios-36', difficulty: 'experto', title: 'Counting keys that meet a condition', build: () => {
    const stock = { manzana: randInt(0, 20), pera: randInt(0, 20), uva: randInt(0, 20) };
    return { prompt: `Create a stock dictionary with <code>"apple"</code>: ${stock.manzana}, <code>"pear"</code>: ${stock.pera} and <code>"grape"</code>: ${stock.uva}. Count how many products are sold out (value 0) by going through only the values. Show the total.`,
      code: `var stock = {"apple": ${stock.manzana}, "pear": ${stock.pera}, "grape": ${stock.uva}}\nvar depleted = 0\nfor v in stock.values():\n    if v == 0:\n        depleted += 1\nprint(depleted)` };
  } },
  { id: 'diccionarios-37', difficulty: 'experto', title: 'Typed dictionary', build: () => {
    const a = randInt(1, 20), b = randInt(1, 20);
    return { prompt: `Create a typed dictionary (<code>Dictionary</code>) <code>points</code> with <code>"player1"</code>: ${a} and <code>"player2"</code>: ${b}. Show the sum of its values, computed by going through it.`,
      code: `var points: Dictionary = {"player1": ${a}, "player2": ${b}}\nvar sum = 0\nfor v in points.values():\n    sum += v\nprint(sum)` };
  } },
  { id: 'diccionarios-38', difficulty: 'experto', title: 'Dictionary with a signal when it runs out', build: () => {
    const stock = { pociones: randInt(1, 5) };
    return { prompt: `Create a signal <code>depleted</code> connected to a function that shows <code>No potions!</code>. Create a stock dictionary with <code>"potions"</code>: ${stock.pociones}. Use up all the potions (subtract ${stock.pociones}) and, if 0 or fewer remain, emit the signal.`,
      code: `signal depleted\nfunc on_depleted():\n    print("No potions!")\ndepleted.connect(on_depleted)\nvar stock = {"potions": ${stock.pociones}}\nstock["potions"] -= ${stock.pociones}\nif stock["potions"] <= 0:\n    depleted.emit()` };
  } },
  { id: 'diccionarios-39', difficulty: 'experto', title: 'Dictionary with an enum as the access key', build: () => {
    const idx = randInt(0, 1);
    return { prompt: `Create an enum <code>Dificultad</code> with EASY and HARD (in that order) and a times dictionary: <code>0</code> → 60 and <code>1</code> → 30. Store the current difficulty with the numeric value ${idx} and show its time.`,
      code: `enum Dificultad { EASY, HARD }\nvar times = {0: 60, 1: 30}\nvar current = ${idx}\nprint(times[current])` };
  } },
  { id: 'diccionarios-40', difficulty: 'experto', title: 'Updating a dictionary inside a function', build: () => {
    const vida = randInt(1, 50);
    return { prompt: `Create a function that takes a character (a dictionary) and an amount, and adds that amount to its health, returning nothing (dictionaries are passed by reference). Create a character with health ${vida}, heal it 20 with the function and show its health.`,
      code: `func heal(personaje, amount):\n    personaje["health"] += amount\nvar p = {"health": ${vida}}\nheal(p, 20)\nprint(p["health"])` };
  } },

  // ---- new maestro (10) ----
  { id: 'diccionarios-41', difficulty: 'maestro', title: 'Complete inventory system', build: () => {
    const objetos = { espada: randInt(1, 5), pocion: randInt(1, 10), escudo: randInt(1, 3) };
    return { prompt: `Create an inventory with <code>"sword"</code>: ${objetos.espada}, <code>"potion"</code>: ${objetos.pocion} and <code>"shield"</code>: ${objetos.escudo}. Create a function that takes the inventory and an item: it returns <code>false</code> if the item does not exist or its quantity is 0 or less; otherwise it subtracts 1 and returns <code>true</code>. Show the result of using a <code>"potion"</code> and then how many potions remain, each on its own line.`,
      code: `var inventory = {"sword": ${objetos.espada}, "potion": ${objetos.pocion}, "shield": ${objetos.escudo}}\nfunc use(inventory, item):\n    if not inventory.has(item) or inventory[item] <= 0:\n        return false\n    inventory[item] -= 1\n    return true\nprint(use(inventory, "potion"))\nprint(inventory["potion"])` };
  } },
  { id: 'diccionarios-42', difficulty: 'maestro', title: 'Manually sorting keys by value', build: () => {
    const notas = { Ana: randInt(1, 10), Kai: randInt(1, 10), Sol: randInt(1, 10) };
    return { prompt: `Create a grades dictionary with <code>"Ana"</code>: ${notas.Ana}, <code>"Kai"</code>: ${notas.Kai} and <code>"Sol"</code>: ${notas.Sol}, and the list of their names (the keys). Sort that list from highest to lowest grade with a hand-made bubble sort (two nested loops that compare the grades of neighboring names and swap them). Show the sorted list.`,
      code: `var grades = {"Ana": ${notas.Ana}, "Kai": ${notas.Kai}, "Sol": ${notas.Sol}}\nvar order = grades.keys()\nfor i in range(order.size()):\n    for j in range(0, order.size() - 1):\n        if grades[order[j]] < grades[order[j + 1]]:\n            var temp = order[j]\n            order[j] = order[j + 1]\n            order[j + 1] = temp\nprint(order)` };
  } },
  { id: 'diccionarios-43', difficulty: 'maestro', title: 'Dictionary of dictionaries (simple database)', build: () => {
    const p1 = { nombre: pickRandom(['Ana', 'Kai']), vida: randInt(50, 100) };
    const p2 = { nombre: pickRandom(['Sol', 'Leo']), vida: randInt(50, 100) };
    return { prompt: `Create a dictionary <code>players</code> with <code>"p1"</code> (name <code>"${p1.nombre}"</code>, health ${p1.vida}) and <code>"p2"</code> (name <code>"${p2.nombre}"</code>, health ${p2.vida}), each one itself a dictionary. Add up everyone's health by going through the keys of the outer dictionary. Show the total.`,
      code: `var players = {"p1": {"name": "${p1.nombre}", "health": ${p1.vida}}, "p2": {"name": "${p2.nombre}", "health": ${p2.vida}}}\nvar total = 0\nfor key in players.keys():\n    total += players[key]["health"]\nprint(total)` };
  } },
  { id: 'diccionarios-44', difficulty: 'maestro', title: 'Voting system with a dictionary', build: () => {
    const votos = Array.from({ length: 6 }, () => pickRandom(['A', 'B', 'C']));
    return { prompt: `Create the list of votes <code>[${votos.map(v => `"${v}"`).join(', ')}]</code>. Count the votes for each option with a dictionary and then find the option with the most votes (in case of a tie, the one that appeared first wins). Show the winner.`,
      code: `var votes = [${votos.map(v => `"${v}"`).join(', ')}]\nvar counts = {}\nfor v in votes:\n    if counts.has(v):\n        counts[v] += 1\n    else:\n        counts[v] = 1\nvar winner = ""\nvar maximum = 0\nfor key in counts.keys():\n    if counts[key] > maximum:\n        maximum = counts[key]\n        winner = key\nprint(winner)` };
  } },
  { id: 'diccionarios-45', difficulty: 'maestro', title: 'Class that uses an internal dictionary', build: () => {
    const items = { oro: randInt(1, 100), plata: randInt(1, 100) };
    return { prompt: `Create a class <code>Wallet</code> with a dictionary of coins (<code>"gold"</code>: ${items.oro} and <code>"silver"</code>: ${items.plata}) and a method that returns the total by adding up its values. Create a wallet and show its total.`,
      code: `class Wallet:\n    var coins = {"gold": ${items.oro}, "silver": ${items.plata}}\n    func total():\n        var sum = 0\n        for v in self.coins.values():\n            sum += v\n        return sum\nvar b = Wallet.new()\nprint(b.total())` };
  } },
  { id: 'diccionarios-46', difficulty: 'maestro', title: 'Merging multiple dictionaries with priority', build: () => {
    const base = { volumen: randInt(0, 100), dificultad: 'normal' };
    const usuario = { volumen: randInt(0, 100) };
    return { prompt: `Create a dictionary <code>base</code> with <code>"volume"</code>: ${base.volumen} and <code>"dificultad"</code>: <code>"normal"</code>, and another one <code>user</code> with <code>"volume"</code>: ${usuario.volumen}. Create a copy of <code>base</code> and overwrite in it each key the user defines (the user takes priority). Show the final copy.`,
      code: `var base = {"volume": ${base.volumen}, "dificultad": "normal"}\nvar user = {"volume": ${usuario.volumen}}\nvar final = base.duplicate()\nfor key in user.keys():\n    final[key] = user[key]\nprint(final)` };
  } },
  { id: 'diccionarios-47', difficulty: 'maestro', title: 'Schema validation with match', build: () => {
    const tipo = pickRandom(['sword', 'potion', 'map']);
    return { prompt: `Create a function that takes an object type and returns <code>"weapon"</code> if it is <code>"sword"</code>, <code>"consumable"</code> if it is <code>"potion"</code>, or <code>"unknown"</code> in any other case (using case selection). Show what it returns for <code>"${tipo}"</code>.`,
      code: `func validate_type(type):\n    match type:\n        "sword":\n            return "weapon"\n        "potion":\n            return "consumable"\n        _:\n            return "unknown"\nvar item = "${tipo}"\nprint(validate_type(item))` };
  } },
  { id: 'diccionarios-48', difficulty: 'maestro', title: 'Dictionary with an array of instances', build: () => {
    const vidas = [randInt(1, 100), randInt(1, 100)];
    return { prompt: `Create a class <code>Enemy</code> with a health value (received on creation). Create a dictionary <code>room</code> with the key <code>"enemies"</code> holding a list of two enemies with health ${vidas[0]} and ${vidas[1]}. Count how many are alive (health greater than 0) by going through that list. Show the total.`,
      code: `class Enemy:\n    var health\n    func _init(v):\n        self.health = v\nvar room = {"enemies": [Enemy.new(${vidas[0]}), Enemy.new(${vidas[1]})]}\nvar alive = 0\nfor e in room["enemies"]:\n    if e.health > 0:\n        alive += 1\nprint(alive)` };
  } },
  { id: 'diccionarios-49', difficulty: 'maestro', title: 'Complete statistics from a dictionary', build: () => {
    const notas = { Ana: randInt(1, 10), Kai: randInt(1, 10), Sol: randInt(1, 10), Leo: randInt(1, 10) };
    return { prompt: `Create a grades dictionary with <code>"Ana"</code>: ${notas.Ana}, <code>"Kai"</code>: ${notas.Kai}, <code>"Sol"</code>: ${notas.Sol} and <code>"Leo"</code>: ${notas.Leo}. Create a function that takes a grades dictionary and returns another one with the keys <code>"average"</code> (sum of the values divided by their count, computed with a loop) and <code>"amount"</code>, in that order. Show what it returns.`,
      code: `var grades = {"Ana": ${notas.Ana}, "Kai": ${notas.Kai}, "Sol": ${notas.Sol}, "Leo": ${notas.Leo}}\nfunc stats(dict):\n    var sum = 0\n    for v in dict.values():\n        sum += v\n    return {"average": sum / dict.size(), "amount": dict.size()}\nprint(stats(grades))` };
  } },
  { id: 'diccionarios-50', difficulty: 'maestro', title: 'Crafting system with nested dictionaries', build: () => {
    const madera = randInt(5, 20), piedra = randInt(1, 10);
    return { prompt: `Create a recipe <code>{"name": "Axe", "materials": {"wood": 3, "stone": 1}}</code> and an inventory with <code>"wood"</code>: ${madera} and <code>"stone"</code>: ${piedra}. Create a function that takes the inventory and the recipe and returns <code>true</code> only if there is enough of each material (<code>false</code> if any is missing or insufficient). Show the result.`,
      code: `var recipe = {"name": "Axe", "materials": {"wood": 3, "stone": 1}}\nvar inventory = {"wood": ${madera}, "stone": ${piedra}}\nfunc can_craft(inventory, recipe):\n    for material in recipe["materials"].keys():\n        if not inventory.has(material) or inventory[material] < recipe["materials"][material]:\n            return false\n    return true\nprint(can_craft(inventory, recipe))` };
  } },
];

const tipadoGenerators = [
  // ---- migrated originals ----
  { id: 'tipado-1', difficulty: 'facil', title: 'Typed variable', build: () => ({
    prompt: `Declare a variable <code>age</code> explicitly stating its integer type, with the value 12, and show it.`,
    code: 'var age: int = 12\nprint(age)' }) },
  { id: 'tipado-2', difficulty: 'facil', title: 'Simple constant', build: () => ({
    prompt: `Declare a constant <code>PI</code> with the value 3 and show it.`,
    code: 'const PI = 3\nprint(PI)' }) },
  { id: 'tipado-3', difficulty: 'medio', title: 'Function with types', build: () => ({
    prompt: `Create a function with declared types (it takes an integer and returns an integer) that doubles the number. Show the result with 9.`,
    code: 'func double(n: int) -> int:\n    return n * 2\nprint(double(9))' }) },
  { id: 'tipado-4', difficulty: 'medio', title: 'Named enum', build: () => ({
    prompt: `Create an enum <code>Color</code> with RED, GREEN and BLUE (in that order). Show the numeric value of GREEN.`,
    code: 'enum Color { RED, GREEN, BLUE }\nprint(Color.GREEN)' }) },
  { id: 'tipado-6', difficulty: 'medio', title: 'Immutable constant', build: () => ({
    prompt: `Create a constant <code>LIMIT</code> with value 5 and show it (a constant cannot be reassigned, so just read it).`,
    code: 'const LIMIT = 5\nprint(LIMIT)' }) },
  { id: 'tipado-5', difficulty: 'dificil', title: 'Anonymous enum with an initial value', build: () => ({
    prompt: `Create an unnamed enum with <code>A = 10</code> and, after it, <code>B</code> and <code>C</code> without assigning them a value (they continue the numbering). Show B and then C, each on its own line.`,
    code: 'enum { A = 10, B, C }\nprint(B)\nprint(C)' }) },

  // ---- new facil (4) ----
  { id: 'tipado-11', difficulty: 'facil', title: 'Float variable', build: () => {
    const n = randFloat1(1, 50);
    return { prompt: `Declare a variable <code>height</code> explicitly stating its decimal (float) type, with the value ${n}, and show it.`,
      code: `var height: float = ${n}\nprint(height)` };
  } },
  { id: 'tipado-12', difficulty: 'facil', title: 'String variable', build: () => {
    const n = pickRandom(['Ana', 'Kai', 'Sol']);
    return { prompt: `Declare a variable <code>name</code> explicitly stating its text (String) type, with the value <code>"${n}"</code>, and show it.`,
      code: `var name: String = "${n}"\nprint(name)` };
  } },
  { id: 'tipado-13', difficulty: 'facil', title: 'Text constant', build: () => {
    const n = pickRandom(['GDScript', 'Godot', 'Videogame']);
    return { prompt: `Declare a constant <code>GAME_NAME</code> with the text <code>"${n}"</code> and show it.`,
      code: `const GAME_NAME = "${n}"\nprint(GAME_NAME)` };
  } },
  { id: 'tipado-14', difficulty: 'facil', title: 'Bool variable', build: () => {
    const v = pickRandom([true, false]);
    return { prompt: `Declare a variable <code>activo</code> explicitly stating its boolean type, with the value <code>${v}</code>, and show it.`,
      code: `var activo: bool = ${v}\nprint(activo)` };
  } },

  // ---- new medio (3) ----
  { id: 'tipado-15', difficulty: 'medio', title: 'Function with multiple types', build: () => {
    const a = randInt(1, 20), b = randInt(1, 20);
    return { prompt: `Create a function with declared types (it takes two integers and returns an integer) that adds its arguments. Show the result with ${a} and ${b}.`,
      code: `func add(a: int, b: int) -> int:\n    return a + b\nprint(add(${a}, ${b}))` };
  } },
  { id: 'tipado-16', difficulty: 'medio', title: 'Enum with several values', build: () => {
    const idx = randInt(0, 2);
    return { prompt: `Create an enum <code>State</code> with IDLE, CORRIENDO and SALTANDO (in that order) and store the current state with the numeric value ${idx}. Show whether the current state is CORRIENDO (<code>true</code> or <code>false</code>).`,
      code: `enum State { IDLE, CORRIENDO, SALTANDO }\nvar current = ${idx}\nprint(current == State.CORRIENDO)` };
  } },
  { id: 'tipado-17', difficulty: 'medio', title: 'Constant used in a calculation', build: () => {
    const radio = randInt(1, 20);
    return { prompt: `Create a constant <code>PI</code> with the value 3 and a radius of ${radio}. Show the approximate area of the circle (PI × radius × radius).`,
      code: `const PI = 3\nvar radius = ${radio}\nprint(PI * radius * radius)` };
  } },

  // ---- new dificil (5) ----
  { id: 'tipado-18', difficulty: 'dificil', title: 'Typed array with elements', build: () => {
    const arr = Array.from({ length: 4 }, () => randInt(1, 20));
    return { prompt: `Declare a typed list of integers (<code>Array[int]</code>) with <code>[${arr.join(', ')}]</code> and show how many elements it has.`,
      code: `var numbers: Array[int] = [${arr.join(', ')}]\nprint(numbers.size())` };
  } },
  { id: 'tipado-19', difficulty: 'dificil', title: 'Function with a String return type', build: () => {
    const n = randInt(1, 100);
    return { prompt: `Create a function with declared types (it takes an integer and returns a text) that returns <code>The number is </code> followed by the number. Show the result with ${n}.`,
      code: `func describe(n: int) -> String:\n    return "The number is " + str(n)\nprint(describe(${n}))` };
  } },
  { id: 'tipado-20', difficulty: 'dificil', title: 'Enum used in match', build: () => {
    const idx = randInt(0, 2);
    return { prompt: `Create an enum <code>Color</code> with RED, GREEN and BLUE (in that order) and store the current color with the numeric value ${idx}. Using case selection with the enum names, show <code>Red</code>, <code>Green</code> or <code>Blue</code> as appropriate.`,
      code: `enum Color { RED, GREEN, BLUE }\nvar current = ${idx}\nmatch current:\n    Color.RED:\n        print("Red")\n    Color.GREEN:\n        print("Green")\n    Color.BLUE:\n        print("Blue")` };
  } },
  { id: 'tipado-21', difficulty: 'dificil', title: 'Constant in an array', build: () => {
    const n = randInt(1, 10);
    return { prompt: `Create a constant <code>MULTIPLIER</code> with value 3 and the list <code>[${n}, ${n + 1}, ${n + 2}]</code>. Show a new array with each element multiplied by the constant (applying a function to all the values).`,
      code: `const MULTIPLIER = 3\nfunc scale(n):\n    return n * MULTIPLIER\nvar numbers = [${n}, ${n + 1}, ${n + 2}]\nprint(numbers.map(scale))` };
  } },
  { id: 'tipado-22', difficulty: 'dificil', title: 'Typed dictionary with a function', build: () => {
    const a = randInt(1, 30), b = randInt(1, 30);
    return { prompt: `Declare a typed dictionary <code>config</code> with <code>"volume"</code>: ${a} and <code>"brightness"</code>: ${b}. Create a function with declared types (it takes a dictionary and returns an integer) that adds up its values by going through it. Show the result.`,
      code: `var config: Dictionary = {"volume": ${a}, "brightness": ${b}}\nfunc total(dict: Dictionary) -> int:\n    var sum = 0\n    for v in dict.values():\n        sum += v\n    return sum\nprint(total(config))` };
  } },

  // ---- new experto (6) ----
  { id: 'tipado-23', difficulty: 'experto', title: 'Anonymous enum with arithmetic', build: () => {
    return { prompt: `Create an unnamed enum with <code>FIRST = 5</code> and, after it, <code>SECOND</code> and <code>THIRD</code> without assigning them a value (they continue the numbering). Show the sum of the three values in a single print instruction.`,
      code: `enum { FIRST = 5, SECOND, THIRD }\nprint(FIRST + SECOND + THIRD)` };
  } },
  { id: 'tipado-24', difficulty: 'experto', title: 'Typed function inside a class', build: () => {
    const a = randInt(2, 10), h = randInt(2, 10);
    return { prompt: `Create a class <code>Rectangle</code> with width and height (integers with declared type) assigned on creation, and a method with an integer return type that returns the area. Create a ${a} × ${h} rectangle and show its area.`,
      code: `class Rectangle:\n    var width: int\n    var height: int\n    func _init(a: int, h: int):\n        self.width = a\n        self.height = h\n    func area() -> int:\n        return self.width * self.height\nvar rect = Rectangle.new(${a}, ${h})\nprint(rect.area())` };
  } },
  { id: 'tipado-25', difficulty: 'experto', title: 'Enum compared with multiple match', build: () => {
    const idx = randInt(0, 3);
    return { prompt: `Create an enum <code>Rarity</code> with COMMON, RARE, EPIC and LEGENDARY (in that order) and store the item with the numeric value ${idx}. Using case selection that groups values: COMMON and RARE show <code>Normal</code>; EPIC and LEGENDARY show <code>Special</code>.`,
      code: `enum Rarity { COMMON, RARE, EPIC, LEGENDARY }\nvar item = ${idx}\nmatch item:\n    Rarity.COMMON, Rarity.RARE:\n        print("Normal")\n    Rarity.EPIC, Rarity.LEGENDARY:\n        print("Special")` };
  } },
  { id: 'tipado-26', difficulty: 'experto', title: 'Constant shared between functions', build: () => {
    const n = randInt(1, 20);
    return { prompt: `Create a constant <code>BONUS</code> with value 10, a function that returns a number plus the bonus and another that returns the number unchanged. Show the result of both for ${n}, each on its own line (first the one with the bonus).`,
      code: `const BONUS = 10\nfunc with_bonus(n):\n    return n + BONUS\nfunc without_bonus(n):\n    return n\nprint(with_bonus(${n}))\nprint(without_bonus(${n}))` };
  } },
  { id: 'tipado-27', difficulty: 'experto', title: 'Filtered typed array', build: () => {
    const arr = Array.from({ length: 5 }, () => randInt(-10, 10));
    return { prompt: `Declare a typed list of integers (<code>Array[int]</code>) with <code>[${arr.join(', ')}]</code>. Create a function with declared types that tells whether an integer is positive. Show only the positive values of the list, using the function as a filter.`,
      code: `var numbers: Array[int] = [${arr.join(', ')}]\nfunc es_positive(n: int) -> bool:\n    return n > 0\nprint(numbers.filter(es_positive))` };
  } },
  { id: 'tipado-28', difficulty: 'experto', title: 'Class with an inner enum used in a method', build: () => {
    const idx = randInt(0, 1);
    return { prompt: `Create an enum <code>Kind</code> with WARRIOR and MAGE (in that order). Create a class <code>Character</code> with a class value (integer, received on creation) and a method that returns <code>"Warrior"</code> or <code>"Mage"</code> as appropriate. Create a character with the numeric value ${idx} and show what its method returns.`,
      code: `enum Kind { WARRIOR, MAGE }\nclass Character:\n    var class_type: int\n    func _init(c: int):\n        self.class_type = c\n    func describe():\n        if self.class_type == Kind.WARRIOR:\n            return "Warrior"\n        else:\n            return "Mage"\nvar p = Character.new(${idx})\nprint(p.describe())` };
  } },

  // ---- new maestro (6) ----
  { id: 'tipado-29', difficulty: 'maestro', title: 'Rarity system with enum, match and a typed function', build: () => {
    const idx = randInt(0, 3);
    return { prompt: `Create an enum <code>Rarity</code> with COMMON, RARE, EPIC and LEGENDARY (in that order) and a function with declared types that takes a rarity and returns its color using case selection: <code>"gray"</code>, <code>"blue"</code>, <code>"purple"</code> and <code>"golden"</code> respectively. Store the item with the numeric value ${idx} and show its color.`,
      code: `enum Rarity { COMMON, RARE, EPIC, LEGENDARY }\nfunc color_de(r: int) -> String:\n    match r:\n        Rarity.COMMON:\n            return "gray"\n        Rarity.RARE:\n            return "blue"\n        Rarity.EPIC:\n            return "purple"\n        Rarity.LEGENDARY:\n            return "golden"\nvar item = ${idx}\nprint(color_de(item))` };
  } },
  { id: 'tipado-30', difficulty: 'maestro', title: 'Class with a class constant and typed validation', build: () => {
    const vida = randInt(1, 150);
    return { prompt: `Create a constant <code>MAX_HEALTH</code> with value 100 and a class <code>Character</code> with an integer health that, on creation, is capped at the maximum health (the lesser of the received value and the constant). Create a character with health ${vida} and show its health.`,
      code: `const MAX_HEALTH = 100\nclass Character:\n    var health: int\n    func _init(v: int):\n        self.health = min(v, MAX_HEALTH)\nvar p = Character.new(${vida})\nprint(p.health)` };
  } },
  { id: 'tipado-31', difficulty: 'maestro', title: 'Complete typed pipeline', build: () => {
    const arr = Array.from({ length: 5 }, () => randInt(1, 20));
    arr[randInt(0, 4)] = randInt(1, 10) * 2;   // al menos un par: si el filter queda vacío, reduce() falla
    return { prompt: `Declare a typed list of integers (<code>Array[int]</code>) with <code>[${arr.join(', ')}]</code>. Create three functions with declared types: one that tells whether an integer is even, another that returns its square and another that adds two integers. Show the sum of the squares of the even numbers (filtering, transforming and reducing).`,
      code: `var numbers: Array[int] = [${arr.join(', ')}]\nfunc is_even(n: int) -> bool:\n    return n % 2 == 0\nfunc square(n: int) -> int:\n    return n * n\nfunc add(a: int, b: int) -> int:\n    return a + b\nprint(numbers.filter(is_even).map(square).reduce(add))` };
  } },
  { id: 'tipado-32', difficulty: 'maestro', title: 'Anonymous enum used as an array index', build: () => {
    const nombres = ['Monday', 'Tuesday', 'Wednesday'];
    return { prompt: `Create an unnamed enum with <code>MON = 0</code> and, after it, <code>TUE</code> and <code>WED</code>, and the list of days <code>["${nombres[0]}", "${nombres[1]}", "${nombres[2]}"]</code>. Show the day that corresponds to TUE, using the enum constant as the position in the list.`,
      code: `enum { MON = 0, TUE, WED }\nvar days = ["${nombres[0]}", "${nombres[1]}", "${nombres[2]}"]\nprint(days[TUE])` };
  } },
  { id: 'tipado-33', difficulty: 'maestro', title: 'Global signal combined with a typed class', build: () => {
    const vida = randInt(1, 20); const dano = randInt(15, 30);
    return { prompt: `Create a signal <code>died</code> connected to a function that shows <code>Character defeated</code>. Create a class <code>Character</code> with an integer health and a method that subtracts an amount from its health and returns the resulting health. Create a character with health ${vida}; if after taking ${dano} damage its health is 0 or less, emit the signal.`,
      code: `signal died\nfunc on_died():\n    print("Character defeated")\ndied.connect(on_died)\nclass Character:\n    var health: int\n    func _init(v: int):\n        self.health = v\n    func take_damage(amount: int):\n        self.health -= amount\n        return self.health\nvar p = Character.new(${vida})\nif p.take_damage(${dano}) <= 0:\n    died.emit()` };
  } },
  { id: 'tipado-34', difficulty: 'maestro', title: 'Generic function with simulated type validation', build: () => {
    const n = randInt(-20, 20);
    return { prompt: `Create a function with declared types (it takes an integer and returns a text) that returns <code>"zero"</code>, <code>"positive"</code> or <code>"negative"</code> as appropriate, with several branches and returns. Show the result for ${n}.`,
      code: `func classify_tipado(n: int) -> String:\n    if n == 0:\n        return "zero"\n    elif n > 0:\n        return "positive"\n    else:\n        return "negative"\nprint(classify_tipado(${n}))` };
  } },
];

const clasesGenerators = [
  // ---- migrated originals ----
  { id: 'clases-1', difficulty: 'facil', title: 'Class with one field', build: () => ({
    prompt: `Create a class <code>Point</code> with a property <code>x</code> that defaults to 0. Create an object of that class and show its <code>x</code>.`,
    code: 'class Point:\n    var x = 0\nvar p = Point.new()\nprint(p.x)' }) },
  { id: 'clases-2', difficulty: 'facil', title: 'The _init constructor', build: () => ({
    prompt: `Create a class <code>Player</code> with a name received on creation. Create a player named <code>"Ana"</code> and show its name.`,
    code: 'class Player:\n    var name = ""\n    func _init(n):\n        self.name = n\nvar j = Player.new("Ana")\nprint(j.name)' }) },
  { id: 'clases-3', difficulty: 'medio', title: 'Method that modifies a field', build: () => ({
    prompt: `Create a class <code>Counter</code> with a value that starts at 0 and a method that increases it by 1. Create a counter, call the method three times and show its value.`,
    code: 'class Counter:\n    var value = 0\n    func add():\n        self.value += 1\nvar c = Counter.new()\nc.add()\nc.add()\nc.add()\nprint(c.value)' }) },
  { id: 'clases-4', difficulty: 'medio', title: 'Method with a return value', build: () => ({
    prompt: `Create a class <code>Rectangle</code> with width and height (received on creation) and a method that returns its area. Create a 4 × 5 rectangle and show its area.`,
    code: 'class Rectangle:\n    var width\n    var height\n    func _init(a, h):\n        self.width = a\n        self.height = h\n    func area():\n        return self.width * self.height\nvar r = Rectangle.new(4, 5)\nprint(r.area())' }) },
  { id: 'clases-5', difficulty: 'dificil', title: 'Inheritance with extends', build: () => ({
    prompt: `Create a class <code>Animal</code> with a method <code>speak</code> that returns <code>"..."</code>, and a class <code>Cat</code> that inherits from it and overrides that method to return <code>"Miau"</code>. Create a cat and show what it says.`,
    code: 'class Animal:\n    func speak():\n        return "..."\nclass Cat:\n    extends Animal\n    func speak():\n        return "Miau"\nvar g = Cat.new()\nprint(g.speak())' }) },
  { id: 'clases-6', difficulty: 'dificil', title: 'Inheritance with an inherited field', build: () => ({
    prompt: `Create a class <code>Character</code> with a health of 100, and a class <code>Hero</code> that inherits from it and has a method that tells whether it is alive (health greater than 0). Create a hero and show its health and then whether it is alive, each on its own line.`,
    code: 'class Character:\n    var health = 100\nclass Hero:\n    extends Character\n    func is_alive():\n        return self.health > 0\nvar h = Hero.new()\nprint(h.health)\nprint(h.is_alive())' }) },

  // ---- new facil (4) ----
  { id: 'clases-11', difficulty: 'facil', title: 'Class with a numeric field', build: () => {
    const n = randInt(1, 100);
    return { prompt: `Create a class <code>Level</code> with a property <code>value</code> that defaults to ${n}. Create an object and show its value.`,
      code: `class Level:\n    var value = ${n}\nvar n = Level.new()\nprint(n.value)` };
  } },
  { id: 'clases-12', difficulty: 'facil', title: 'Class with two fields', build: () => {
    const nombre = pickRandom(['Kai', 'Ana', 'Sol']); const nivel = randInt(1, 50);
    return { prompt: `Create a class <code>Character</code> with a name <code>"${nombre}"</code> and a level ${nivel} by default. Create a character and show its name and then its level, each on its own line.`,
      code: `class Character:\n    var name = "${nombre}"\n    var level = ${nivel}\nvar p = Character.new()\nprint(p.name)\nprint(p.level)` };
  } },
  { id: 'clases-13', difficulty: 'facil', title: 'Modifying a field directly', build: () => {
    const inicio = randInt(1, 20); const nuevo = randInt(21, 50);
    return { prompt: `Create a class <code>Counter</code> with an initial value of ${inicio}. Create a counter, change its value directly to ${nuevo} and show it.`,
      code: `class Counter:\n    var value = ${inicio}\nvar c = Counter.new()\nc.value = ${nuevo}\nprint(c.value)` };
  } },
  { id: 'clases-14', difficulty: 'facil', title: 'Simple method without parameters', build: () => {
    const msg = pickRandom(['Hello!', 'Let\'s play!', 'Good luck!']);
    return { prompt: `Create a class <code>Greeter</code> with a method that returns the text <code>"${msg}"</code>. Create an object and show what the method returns.`,
      code: `class Greeter:\n    func greet():\n        return "${msg}"\nvar s = Greeter.new()\nprint(s.greet())` };
  } },

  // ---- new medio (4) ----
  { id: 'clases-15', difficulty: 'medio', title: 'Method with a parameter', build: () => {
    const inicio = randInt(1, 20), inc = randInt(1, 10);
    return { prompt: `Create a class <code>Counter</code> with an initial value of ${inicio} and a method that takes an amount and adds it to the value. Create a counter, add ${inc} to it and show its value.`,
      code: `class Counter:\n    var value = ${inicio}\n    func add(amount):\n        self.value += amount\nvar c = Counter.new()\nc.add(${inc})\nprint(c.value)` };
  } },
  { id: 'clases-16', difficulty: 'medio', title: 'Two independent instances', build: () => {
    const a = randInt(1, 50), b = randInt(1, 50);
    return { prompt: `Create a class <code>Player</code> whose health is received on creation (default 100). Create two players with health ${a} and ${b}. Show the first one's health and then the second one's.`,
      code: `class Player:\n    var health = 100\n    func _init(v):\n        self.health = v\nvar j1 = Player.new(${a})\nvar j2 = Player.new(${b})\nprint(j1.health)\nprint(j2.health)` };
  } },
  { id: 'clases-17', difficulty: 'medio', title: 'Method that uses conditionals', build: () => {
    const vida = randInt(0, 100);
    return { prompt: `Create a class <code>Character</code> with a health value (received on creation) and a method that returns <code>"Alive"</code> if health is greater than 0, or <code>"Dead"</code> otherwise. Create a character with health ${vida} and show what the method returns.`,
      code: `class Character:\n    var health\n    func _init(v):\n        self.health = v\n    func state():\n        if self.health > 0:\n            return "Alive"\n        else:\n            return "Dead"\nvar p = Character.new(${vida})\nprint(p.state())` };
  } },
  { id: 'clases-18', difficulty: 'medio', title: 'Class with an array field', build: () => {
    const items = ['sword', 'shield', 'potion'];
    return { prompt: `Create a class <code>Backpack</code> with a list of objects that starts with <code>"${items[0]}"</code> and <code>"${items[1]}"</code>. Create a backpack, add <code>"${items[2]}"</code> to its list and show the list.`,
      code: `class Backpack:\n    var items = ["${items[0]}", "${items[1]}"]\nvar m = Backpack.new()\nm.items.append("${items[2]}")\nprint(m.items)` };
  } },

  // ---- new dificil (4) ----
  { id: 'clases-19', difficulty: 'dificil', title: 'Inheritance with a method that partially calls the parent\'s', build: () => {
    const vida = randInt(1, 100);
    return { prompt: `Create a class <code>Animal</code> with a health of ${vida} and a method that returns <code>Health: </code> followed by the health. Create a class <code>Dog</code> that inherits from it and has a method that returns <code>"Guau"</code>. Create a dog and show first its description and then its bark, each on its own line.`,
      code: `class Animal:\n    var health = ${vida}\n    func describe():\n        return "Health: " + str(self.health)\nclass Dog:\n    extends Animal\n    func bark():\n        return "Guau"\nvar p = Dog.new()\nprint(p.describe())\nprint(p.bark())` };
  } },
  { id: 'clases-20', difficulty: 'dificil', title: 'Class with a method that uses a loop', build: () => {
    const n = randInt(3, 8);
    return { prompt: `Create a class <code>Calculator</code> with a method that takes a number n and returns the sum from 1 to n, computing it with a loop. Create a calculator and show what it returns for ${n}.`,
      code: `class Calculator:\n    func add_hasta(n):\n        var total = 0\n        for i in range(1, n + 1):\n            total += i\n        return total\nvar c = Calculator.new()\nprint(c.add_hasta(${n}))` };
  } },
  { id: 'clases-21', difficulty: 'dificil', title: 'Class with an array of instances of another class', build: () => {
    const vidas = [randInt(1, 100), randInt(1, 100)];
    return { prompt: `Create a class <code>Enemy</code> with a health value (received on creation). Create a list with two enemies with health ${vidas[0]} and ${vidas[1]}, and add up everyone's health by going through the list. Show the total.`,
      code: `class Enemy:\n    var health\n    func _init(v):\n        self.health = v\nvar enemies = [Enemy.new(${vidas[0]}), Enemy.new(${vidas[1]})]\nvar total = 0\nfor e in enemies:\n    total += e.health\nprint(total)` };
  } },
  { id: 'clases-22', difficulty: 'dificil', title: 'Three-level inheritance', build: () => {
    const vida = randInt(1, 100);
    return { prompt: `Create an inheritance chain: a class <code>Be</code> with a health of ${vida}; a class <code>Animal</code> that inherits from <code>Be</code> and has a method that returns <code>"Animal"</code>; and a class <code>Cat</code> that inherits from <code>Animal</code> and has a method that returns <code>"Miau"</code>. Create a cat and show its health, its type and its sound, each on its own line.`,
      code: `class Be:\n    var health = ${vida}\nclass Animal:\n    extends Be\n    func type():\n        return "Animal"\nclass Cat:\n    extends Animal\n    func sound():\n        return "Miau"\nvar g = Cat.new()\nprint(g.health)\nprint(g.type())\nprint(g.sound())` };
  } },

  // ---- new experto (6) ----
  { id: 'clases-23', difficulty: 'experto', title: 'Class with a method that uses another of its own methods', build: () => {
    const ancho = randInt(2, 10), alto = randInt(2, 10);
    return { prompt: `Create a class <code>Rectangle</code> with width and height (received on creation), a method that returns its area and another that returns its perimeter. Create a ${ancho} × ${alto} rectangle and show first its area and then its perimeter, each on its own line.`,
      code: `class Rectangle:\n    var width\n    var height\n    func _init(a, h):\n        self.width = a\n        self.height = h\n    func area():\n        return self.width * self.height\n    func perimeter():\n        return 2 * self.width + 2 * self.height\nvar r = Rectangle.new(${ancho}, ${alto})\nprint(r.area())\nprint(r.perimeter())` };
  } },
  { id: 'clases-24', difficulty: 'experto', title: 'Class with a dictionary field', build: () => {
    const vida = randInt(50, 100), mana = randInt(10, 50);
    return { prompt: `Create a class <code>Character</code> with a stats dictionary (<code>"health"</code>: ${vida} and <code>"mana"</code>: ${mana}) and a method that returns the sum of its values. Create a character and show that total.`,
      code: `class Character:\n    var stats = {"health": ${vida}, "mana": ${mana}}\n    func total():\n        var sum = 0\n        for v in self.stats.values():\n            sum += v\n        return sum\nvar p = Character.new()\nprint(p.total())` };
  } },
  { id: 'clases-25', difficulty: 'experto', title: 'Simple polymorphism with an array of different classes', build: () => {
    return { prompt: `Create a class <code>Animal</code> with a method that returns <code>"..."</code>, and two classes that inherit from it: <code>Cat</code> (returns <code>"Miau"</code>) and <code>Dog</code> (returns <code>"Guau"</code>). Create a list with a cat and a dog (in that order) and show each one's sound by going through it.`,
      code: `class Animal:\n    func sound():\n        return "..."\nclass Cat:\n    extends Animal\n    func sound():\n        return "Miau"\nclass Dog:\n    extends Animal\n    func sound():\n        return "Guau"\nvar animals = [Cat.new(), Dog.new()]\nfor a in animals:\n    print(a.sound())` };
  } },
  { id: 'clases-26', difficulty: 'experto', title: 'Class used inside a function', build: () => {
    const n = randInt(3, 5);
    return { prompt: `Create a class <code>Player</code> with a health of 100. Create a function that takes a number n and returns an array with n players (built with a loop). Show how many players it returns for n = ${n}.`,
      code: `class Player:\n    var health = 100\nfunc create_team(n):\n    var team = []\n    for i in range(n):\n        team.append(Player.new())\n    return team\nprint(create_team(${n}).size())` };
  } },
  { id: 'clases-27', difficulty: 'experto', title: 'Class with a method that returns another instance', build: () => {
    const x = randInt(1, 10), y = randInt(1, 10);
    return { prompt: `Create a class <code>Point</code> with x and y coordinates (received on creation) and a method that returns a new point with the same coordinates (a copy). Create a point at (${x}, ${y}), make its copy and show the copy's x and then its y, each on its own line.`,
      code: `class Point:\n    var x\n    var y\n    func _init(px, py):\n        self.x = px\n        self.y = py\n    func duplicate():\n        return Point.new(self.x, self.y)\nvar p1 = Point.new(${x}, ${y})\nvar p2 = p1.duplicate()\nprint(p2.x)\nprint(p2.y)` };
  } },
  { id: 'clases-28', difficulty: 'experto', title: 'Class with validation in the constructor', build: () => {
    const v = randInt(-20, 150);
    return { prompt: `Create a class <code>Character</code> with a health value that, on creation, is limited to the range 0 to 100 (if the received value is below 0 it becomes 0; if it is above 100 it becomes 100). Create a character with health ${v} and show its health.`,
      code: `class Character:\n    var health\n    func _init(v):\n        self.health = max(0, min(v, 100))\nvar p = Character.new(${v})\nprint(p.health)` };
  } },

  // ---- new maestro (6) ----
  { id: 'clases-29', difficulty: 'maestro', title: 'Combat system between two classes', build: () => {
    const vidaA = randInt(50, 100), vidaB = randInt(50, 100), dano = randInt(10, 30);
    return { prompt: `Create a class <code>Fighter</code> with a name and a health value (received on creation) and a method that attacks another fighter by subtracting an amount of health. Create <code>"A"</code> with health ${vidaA} and <code>"B"</code> with health ${vidaB}. Make A attack B with ${dano} damage and show B's health.`,
      code: `class Fighter:\n    var name\n    var health\n    func _init(n, v):\n        self.name = n\n        self.health = v\n    func attack(target, damage):\n        target.health -= damage\nvar a = Fighter.new("A", ${vidaA})\nvar b = Fighter.new("B", ${vidaB})\na.attack(b, ${dano})\nprint(b.health)` };
  } },
  { id: 'clases-30', difficulty: 'maestro', title: 'Inheritance with partial overriding and a conditional call', build: () => {
    const idx = randInt(0, 1);
    const clase = idx === 0 ? 'Mage' : 'Warrior';
    return { prompt: `Create a class <code>Character</code> with an attack method that returns <code>"Basic attack"</code>. Create a class <code>Mage</code> that inherits from it and overrides the attack to return <code>"Fireball"</code>, and a class <code>Warrior</code> that inherits without overriding it. Create an object of class <code>${clase}</code> and show its attack.`,
      code: `class Character:\n    func attack():\n        return "Basic attack"\nclass Mage:\n    extends Character\n    func attack():\n        return "Fireball"\nclass Warrior:\n    extends Character\nvar p = ${clase}.new()\nprint(p.attack())` };
  } },
  { id: 'clases-31', difficulty: 'maestro', title: 'Class with an accumulator and a filter over instances', build: () => {
    const vidas = [randInt(1, 100), randInt(1, 100), randInt(1, 100), randInt(1, 100)];
    return { prompt: `Create a class <code>Enemy</code> with a health value (received on creation) and a function that tells whether an enemy is alive (health greater than 0). Create a list of four enemies with health ${vidas[0]}, ${vidas[1]}, ${vidas[2]} and ${vidas[3]}. Show how many are alive (filtering the list).`,
      code: `class Enemy:\n    var health\n    func _init(v):\n        self.health = v\nfunc is_alive(e):\n    return e.health > 0\nvar enemies = [Enemy.new(${vidas[0]}), Enemy.new(${vidas[1]}), Enemy.new(${vidas[2]}), Enemy.new(${vidas[3]})]\nprint(enemies.filter(is_alive).size())` };
  } },
  { id: 'clases-32', difficulty: 'maestro', title: 'Level system with match inside a method', build: () => {
    const exp = randInt(0, 300);
    return { prompt: `Create a class <code>Character</code> with an experience value (received on creation) and a method that returns its level according to the hundreds of experience (integer division by 100): 0 → level 1, 1 → level 2, any other value → level 3. Use case selection. Create a character with experience ${exp} and show its level.`,
      code: `class Character:\n    var experience\n    func _init(e):\n        self.experience = e\n    func level():\n        match self.experience / 100:\n            0:\n                return 1\n            1:\n                return 2\n            _:\n                return 3\nvar p = Character.new(${exp})\nprint(p.level())` };
  } },
  { id: 'clases-33', difficulty: 'maestro', title: 'Composition: a class that contains instances of another', build: () => {
    const nombres = ['Ana', 'Kai', 'Sol'];
    return { prompt: `Create a class <code>Player</code> with a name (received on creation) and a class <code>Team</code> with a list of members, a method to add a player and another that shows each member's name by going through the list. Create a team, add <code>"${nombres[0]}"</code> and <code>"${nombres[1]}"</code> to it, and show the list of members.`,
      code: `class Player:\n    var name\n    func _init(n):\n        self.name = n\nclass Team:\n    var members = []\n    func add(j):\n        self.members.append(j)\n    func list_all():\n        for m in self.members:\n            print(m.name)\nvar e = Team.new()\ne.add(Player.new("${nombres[0]}"))\ne.add(Player.new("${nombres[1]}"))\ne.list_all()` };
  } },
  { id: 'clases-34', difficulty: 'maestro', title: 'Class with a recursive method', build: () => {
    const n = randInt(3, 7);
    return { prompt: `Create a class <code>MathTools</code> with a recursive method that computes the factorial of a number (base case: if it is 1 or less, return 1; otherwise multiply it by the factorial of the previous one). Create an object and show the factorial of ${n}.`,
      code: `class MathTools:\n    func factorial(n):\n        if n <= 1:\n            return 1\n        return n * self.factorial(n - 1)\nvar m = MathTools.new()\nprint(m.factorial(${n}))` };
  } },
];

const senalesGenerators = [
  // ---- migrated originals ----
  { id: 'senales-1', difficulty: 'facil', title: 'Declaring and emitting', build: () => ({
    prompt: `Declare a signal <code>greeting</code> and a function that shows <code>Hello!</code>. Connect the function to the signal and emit it.`,
    code: 'signal greeting\nfunc on_greeting():\n    print("Hello!")\ngreeting.connect(on_greeting)\ngreeting.emit()' }) },
  { id: 'senales-2', difficulty: 'medio', title: 'Signal with an argument', build: () => ({
    prompt: `Declare a signal <code>points_added</code> that carries an amount, and a function that receives that amount and shows <code>You added 50 points</code> (with the amount received). Connect it and emit the signal with 50.`,
    code: 'signal points_added\nfunc on_points(amount):\n    print("You added ", amount, " points")\npoints_added.connect(on_points)\npoints_added.emit(50)' }) },
  { id: 'senales-3', difficulty: 'medio', title: 'Two listeners for the same signal', build: () => ({
    prompt: `Declare a signal <code>notice</code> and two functions: one that shows <code>Listener 1</code> and another that shows <code>Listener 2</code>. Connect both to the signal (in that order) and emit it just once.`,
    code: 'signal notice\nfunc f1():\n    print("Listener 1")\nfunc f2():\n    print("Listener 2")\nnotice.connect(f1)\nnotice.connect(f2)\nnotice.emit()' }) },
  { id: 'senales-4', difficulty: 'dificil', title: 'Conditionally triggered signal', build: () => ({
    prompt: `Declare a signal <code>died</code> and a variable <code>health</code> with value 10. Create a function that takes damage, subtracts it from the health and emits the signal if health reaches 0 or less. Connect the signal to a function that shows <code>Game Over</code>. Apply 15 damage.`,
    code: 'signal died\nvar health = 10\nfunc on_died():\n    print("Game Over")\ndied.connect(on_died)\nfunc take_damage(amount):\n    health -= amount\n    if health <= 0:\n        died.emit()\ntake_damage(15)' }) },

  // ---- new facil (3) ----
  { id: 'senales-5', difficulty: 'facil', title: 'Signal with no listeners', build: () => {
    return { prompt: `Declare a signal <code>alert</code> and emit it without having connected it to anything (it must show nothing and cause no error). Then show <code>End</code>.`,
      code: `signal alert\nalert.emit()\nprint("End")` };
  } },
  { id: 'senales-6', difficulty: 'facil', title: 'Emitting a signal with text', build: () => {
    const msg = pickRandom(['Level complete', 'New record', 'Item found']);
    return { prompt: `Declare a signal <code>event</code> and a function that shows <code>${msg}</code>. Connect the function to the signal and emit it.`,
      code: `signal event\nfunc on_event():\n    print("${msg}")\nevent.connect(on_event)\nevent.emit()` };
  } },
  { id: 'senales-7', difficulty: 'facil', title: 'Signal with a number', build: () => {
    const n = randInt(1, 100);
    return { prompt: `Declare a signal <code>number_received</code> that carries a number and a function that shows double the received number. Connect it and emit the signal with ${n}.`,
      code: `signal number_received\nfunc on_number(n):\n    print(n * 2)\nnumber_received.connect(on_number)\nnumber_received.emit(${n})` };
  } },

  // ---- new medio (2) ----
  { id: 'senales-8', difficulty: 'medio', title: 'Signal with two arguments', build: () => {
    const nombre = pickRandom(['Ana', 'Kai']); const puntos = randInt(1, 100);
    return { prompt: `Declare a signal <code>player_won</code> that carries a name and some points, and a function that shows <code>${nombre} won with ${puntos} points</code> using the received values. Connect it and emit the signal with <code>"${nombre}"</code> and ${puntos}.`,
      code: `signal player_won\nfunc on_won(name, points):\n    print(name, " won with ", points, " points")\nplayer_won.connect(on_won)\nplayer_won.emit("${nombre}", ${puntos})` };
  } },
  { id: 'senales-9', difficulty: 'medio', title: 'Emitting a signal inside a for loop', build: () => {
    const n = randInt(3, 5);
    return { prompt: `Declare a signal <code>counter_updated</code> that carries a value, and a function that shows <code>Counter: </code> followed by the value. Connect it and emit the signal with the numbers from 1 to ${n}, one per loop turn.`,
      code: `signal counter_updated\nfunc on_counter(value):\n    print("Counter: " + str(value))\ncounter_updated.connect(on_counter)\nfor i in range(1, ${n + 1}):\n    counter_updated.emit(i)` };
  } },

  // ---- new dificil (3) ----
  { id: 'senales-10', difficulty: 'dificil', title: 'Signal triggered by a complex condition', build: () => {
    const hp = randInt(0, 100); const escudo = pickRandom([true, false]);
    return { prompt: `Declare a signal <code>peligro</code> connected to a function that shows <code>Careful!</code>. Store hp = ${hp} and shield = <code>${escudo}</code>. Emit the signal only if hp is below 30 <b>and</b> there is no shield.`,
      code: `signal peligro\nfunc on_peligro():\n    print("Careful!")\npeligro.connect(on_peligro)\nvar hp = ${hp}\nvar shield = ${escudo}\nif hp < 30 and not shield:\n    peligro.emit()` };
  } },
  { id: 'senales-11', difficulty: 'dificil', title: 'Signal that loops over an array before emitting', build: () => {
    const arr = Array.from({ length: 5 }, () => randInt(1, 20));
    const umbral = randInt(30, 60);
    return { prompt: `Declare a signal <code>limit_reached</code> that carries a total, connected to a function that shows <code>Total reached: </code> followed by the total. Store the list <code>[${arr.join(', ')}]</code> and go through it adding values; as soon as the sum exceeds ${umbral}, emit the signal with that sum and stop going through the list.`,
      code: `signal limit_reached\nfunc on_limit(total):\n    print("Total reached: " + str(total))\nlimit_reached.connect(on_limit)\nvar numbers = [${arr.join(', ')}]\nvar sum = 0\nfor n in numbers:\n    sum += n\n    if sum > ${umbral}:\n        limit_reached.emit(sum)\n        break` };
  } },
  { id: 'senales-12', difficulty: 'dificil', title: 'Signal with match inside the handler', build: () => {
    const nivel = randInt(1, 3);
    return { prompt: `Declare a signal <code>change_level</code> that carries a number, and a function that, using case selection, shows <code>Easy</code>, <code>Medium</code> or <code>Hard</code> if the number is 1, 2 or 3. Connect it and emit the signal with ${nivel}.`,
      code: `signal change_level\nfunc on_change(n):\n    match n:\n        1:\n            print("Easy")\n        2:\n            print("Medium")\n        3:\n            print("Hard")\nchange_level.connect(on_change)\nchange_level.emit(${nivel})` };
  } },

  // ---- new experto (4) ----
  { id: 'senales-13', difficulty: 'experto', title: 'Signal that updates a class instance', build: () => {
    const dano = randInt(10, 40);
    return { prompt: `Declare a signal <code>attacked</code> that carries an amount. Create a class <code>Character</code> with a health of 100 and a method that subtracts an amount from it, and create a character <code>p</code>. Create a function connected to the signal that applies that damage to <code>p</code> (using <code>p</code> as a global variable). Emit the signal with ${dano} and show <code>p</code>'s health.`,
      code: `signal attacked\nclass Character:\n    var health = 100\n    func take(amount):\n        self.health -= amount\nvar p = Character.new()\nfunc on_attacked(amount):\n    p.take(amount)\nattacked.connect(on_attacked)\nattacked.emit(${dano})\nprint(p.health)` };
  } },
  { id: 'senales-14', difficulty: 'experto', title: 'Signal that updates a dictionary', build: () => {
    const inicial = randInt(0, 50);
    return { prompt: `Declare a signal <code>coin_earned</code> that carries an amount and a dictionary <code>player</code> with <code>"gold"</code>: ${inicial}. Create a function connected to the signal that adds that amount to the player's gold. Emit the signal with 25 and show the player's gold.`,
      code: `signal coin_earned\nvar player = {"gold": ${inicial}}\nfunc on_coin(amount):\n    player["gold"] += amount\ncoin_earned.connect(on_coin)\ncoin_earned.emit(25)\nprint(player["gold"])` };
  } },
  { id: 'senales-15', difficulty: 'experto', title: 'Signal chain (one emits another)', build: () => {
    return { prompt: `Declare two signals, <code>phase1</code> and <code>phase2</code>. Create a function connected to <code>phase1</code> that shows <code>Phase 1 complete</code> and then emits <code>phase2</code>, and another connected to <code>phase2</code> that shows <code>Phase 2 started</code>. Emit <code>phase1</code>.`,
      code: `signal phase1\nsignal phase2\nfunc start_phase2():\n    print("Phase 1 complete")\n    phase2.emit()\nfunc on_phase2():\n    print("Phase 2 started")\nphase1.connect(start_phase2)\nphase2.connect(on_phase2)\nphase1.emit()` };
  } },
  { id: 'senales-16', difficulty: 'experto', title: 'Signal with an accumulator across several emissions', build: () => {
    const emisiones = [randInt(1, 20), randInt(1, 20), randInt(1, 20)];
    return { prompt: `Declare a signal <code>damage_received</code> that carries an amount and a global variable <code>health_total = 100</code>. Create a function connected to the signal that subtracts the damage and shows <code>Health: </code> followed by the remaining health. Emit the signal three times in a row with damages of ${emisiones[0]}, ${emisiones[1]} and ${emisiones[2]}.`,
      code: `signal damage_received\nvar health_total = 100\nfunc on_damage(amount):\n    health_total -= amount\n    print("Health: " + str(health_total))\ndamage_received.connect(on_damage)\ndamage_received.emit(${emisiones[0]})\ndamage_received.emit(${emisiones[1]})\ndamage_received.emit(${emisiones[2]})` };
  } },

  // ---- new maestro (4) ----
  { id: 'senales-17', difficulty: 'maestro', title: 'Event system with multiple signals and a class', build: () => {
    const vida = randInt(30, 100); const dano = randInt(31, 100);
    return { prompt: `Declare a signal <code>died</code> connected to a function that shows <code>Game Over</code>. Create a class <code>Character</code> with a health value (received on creation) and a method that subtracts an amount and returns the resulting health. Create a character with health ${vida}; if after taking ${dano} damage its health is 0 or less, emit the signal.`,
      code: `signal died\nfunc on_died():\n    print("Game Over")\ndied.connect(on_died)\nclass Character:\n    var health\n    func _init(v):\n        self.health = v\n    func take_damage(amount):\n        self.health -= amount\n        return self.health\nvar p = Character.new(${vida})\nif p.take_damage(${dano}) <= 0:\n    died.emit()` };
  } },
  { id: 'senales-18', difficulty: 'maestro', title: 'Signal that loops over an array of players', build: () => {
    const vidas = [randInt(1, 100), randInt(1, 100), randInt(1, 100)];
    return { prompt: `Declare a signal <code>all_dead</code> connected to a function that shows <code>End of the game</code>. Store the list of health values <code>[${vidas.join(', ')}]</code> and go through it to find out whether anyone is still alive (health greater than 0). If nobody is alive, emit the signal.`,
      code: `signal all_dead\nfunc on_all():\n    print("End of the game")\nall_dead.connect(on_all)\nvar lives = [${vidas.join(', ')}]\nvar someone_alive = false\nfor v in lives:\n    if v > 0:\n        someone_alive = true\nif not someone_alive:\n    all_dead.emit()` };
  } },
  { id: 'senales-19', difficulty: 'maestro', title: 'Simple state machine with signals', build: () => {
    const estadoInicial = pickRandom(['idle', 'corriendo']);
    return { prompt: `Declare a signal <code>change_state</code> that carries a text and a global variable <code>state = "${estadoInicial}"</code>. Create a function connected to the signal that changes the state to the new value and shows <code>New state: </code> followed by the state. Emit the signal with <code>"saltando"</code>.`,
      code: `signal change_state\nvar state = "${estadoInicial}"\nfunc on_change(new):\n    state = new\n    print("New state: " + state)\nchange_state.connect(on_change)\nchange_state.emit("saltando")` };
  } },
  { id: 'senales-20', difficulty: 'maestro', title: 'Signal with multiple listeners and different effects', build: () => {
    const puntos = randInt(10, 100);
    return { prompt: `Declare a signal <code>points_earned</code> that carries some points, and two global variables <code>total = 0</code> and <code>events = 0</code>. Create two functions: one that adds the received points to the total and another that adds 1 to the events. Connect both to the signal and emit it with ${puntos}. Show the total and then the events, each on its own line.`,
      code: `signal points_earned\nvar total = 0\nvar events = 0\nfunc accumulate(p):\n    total += p\nfunc count(p):\n    events += 1\npoints_earned.connect(accumulate)\npoints_earned.connect(count)\npoints_earned.emit(${puntos})\nprint(total)\nprint(events)` };
  } },
];

const EXERCISES = {
  variables: { label: 'Variables', generators: variablesGenerators },
  condicionales: { label: 'Conditionals', generators: condicionalesGenerators },
  bucles: { label: 'Loops', generators: buclesGenerators },
  funciones: { label: 'Functions', generators: funcionesGenerators },
  funciones2d: { label: '2D functions', generators: funciones2dGenerators },
  vector2: { label: 'Vector2 and math', generators: vector2Generators },
  godot4: { label: 'Godot 4: types and startup', generators: godot4Generators },
  arrays: { label: 'Arrays', generators: arraysGenerators },
  diccionarios: { label: 'Dictionaries', generators: diccionariosGenerators },
  tipado: { label: 'Typing, const and enum', generators: tipadoGenerators },
  clases: { label: 'Classes', generators: clasesGenerators },
  senales: { label: 'Signals', generators: senalesGenerators },
};

const DIFFICULTY_LABEL = { facil: '🟢 Easy', medio: '🟡 Medium', dificil: '🔴 Hard', experto: '🟣 Expert', maestro: '⚫ Master' };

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

// botón -/+ : esconde o muestra el enunciado para ver mejor el editor
let promptToggleBtnEl = document.getElementById('promptToggleBtn');
if (!promptToggleBtnEl) {   // por si el index.html es una versión anterior sin el botón: se crea aquí
  promptToggleBtnEl = document.createElement('button');
  promptToggleBtnEl.type = 'button';
  promptToggleBtnEl.id = 'promptToggleBtn';
  promptToggleBtnEl.className = 'prompt-toggle-btn';
  exerciseDiffLabelEl.insertAdjacentElement('afterend', promptToggleBtnEl);
}
function setPromptCollapsed(collapsed) {
  exercisePanelEl.classList.toggle('prompt-collapsed', collapsed);
  promptToggleBtnEl.textContent = collapsed ? '+' : '-';
  promptToggleBtnEl.setAttribute('aria-expanded', String(!collapsed));
  const t = collapsed ? 'Show the prompt' : 'Hide the prompt';
  promptToggleBtnEl.title = t; promptToggleBtnEl.setAttribute('aria-label', t);
}
promptToggleBtnEl.addEventListener('click', () => setPromptCollapsed(!exercisePanelEl.classList.contains('prompt-collapsed')));
setPromptCollapsed(false);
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
const LS_FAVORITES = 'gdconsola_favorites_v1';   // favoritos separados por idioma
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
const LS_EXERCISE_STATE = 'gdconsola_exercise_state_v1';

function saveExerciseState() {
  try {
    if (!currentExercise || !exercisePanelEl.classList.contains('visible') || exerciseMode === 'scenes') {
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
      hintLevel,
      failedAttempts,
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
  hintLevel = saved.hintLevel || 0;
  failedAttempts = saved.failedAttempts || 0;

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
  renderHintBox();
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
  if (typeof SCENE_EXERCISES !== 'undefined') SCENE_EXERCISES.forEach(ex => out.push({ topicKey: 'escenas', item: { id: ex.id, difficulty: ex.difficulty } }));
  return out;
}

function refreshTopicOptions() {
  const prevValue = exerciseTopicEl.value;
  exerciseTopicEl.innerHTML = '';
  const optAll = document.createElement('option');
  optAll.value = '';
  optAll.textContent = 'Exercises: choose a topic';
  exerciseTopicEl.appendChild(optAll);
  const favCount = favoritesFor(exerciseMode).length;
  const optFav = document.createElement('option');
  optFav.value = FAV_KEY;
  optFav.textContent = `⭐ Favorites (${favCount})`;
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
    empty.textContent = 'You haven\'t saved any exercises yet.';
    favoritesListEl.appendChild(empty);
    return;
  }

  const modeLabels = { write: 'Write code', bug: 'Find the bug', predict: 'Predict the output' };
  favorites.forEach((favorite, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'favorite-item';
    button.dataset.favoriteIndex = String(index);
    const title = document.createElement('span');
    title.className = 'favorite-item-title';
    title.textContent = favorite.exercise.title || 'Untitled exercise';
    const meta = document.createElement('span');
    meta.className = 'favorite-item-meta';
    meta.textContent = `${favorite.topicLabel || 'Favorite'} · ${modeLabels[favorite.mode] || favorite.mode}`;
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
  if (confirm('Reset all progress, streak and solved exercises? This cannot be undone.')) {
    resetProgress();
  }
});

refreshStats();

let currentExercise = null;
let currentTopicKey = null;
let lastExerciseKey = null;
let hintLevel = 0;            // cuántas pistas se han pedido en este ejercicio
let failedAttempts = 0;       // intentos fallidos (Verificar / respuesta de predicción)
let solutionViewed = false;   // true si en este ejercicio ya se abrió "Ver solución" (entonces no cuenta como resuelto)

function updateSolvedBadge() {
  if (currentExercise && solvedIds.has(currentExercise.id)) {
    exerciseSolvedBadgeEl.style.display = '';
  } else {
    exerciseSolvedBadgeEl.style.display = 'none';
  }
}

function setExerciseResult(className, text, tipHtml) {
  exerciseResultEl.className = className;
  exerciseResultEl.textContent = '';
  const span = document.createElement('span');
  span.className = 'exercise-result-text';
  span.textContent = text;
  exerciseResultEl.appendChild(span);
  if (tipHtml) {
    const tip = document.createElement('span');
    tip.className = 'err-tip';
    tip.innerHTML = '💬 ' + tipHtml;
    exerciseResultEl.appendChild(tip);
  }
  if (text) {
    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'exercise-result-close';
    closeBtn.setAttribute('aria-label', 'Close');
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
      ? '✓ Correct! (you had already solved it before)'
      : '✓ Correct!');
    if (!alreadySolved) {
      solvedIds.add(currentExercise.id);
      lsSaveSet(LS_SOLVED, solvedIds);
    }
    currentStreak += 1;
    if (currentStreak > bestStreak) { bestStreak = currentStreak; lsSaveNum(LS_BEST, bestStreak); }
    lsSaveNum(LS_STREAK, currentStreak);
  } else {
    setExerciseResult('exercise-result show fail', '✗ No — the correct answer was: ' + currentExercise.options[currentExercise.answerIndex]);
    currentStreak = 0;
    lsSaveNum(LS_STREAK, currentStreak);
    recordFailedAttempt();
  }
  updateSolvedBadge();
  refreshStats();
}

// ---- "Ver solución": carga la solución del ejercicio actual en el editor ----
// (para los 3 modos: escribir -> el código de referencia; error -> el código
// corregido de BUG_SOLUTIONS; predice -> el código con su salida como comentario)
const solutionBtnEls = [document.getElementById('exerciseSolutionBtn')].filter(Boolean);

function solutionUnlocked() {
  // la solución siempre está disponible: basta con pulsar el candado
  return !!currentExercise;
}

function updateSolutionButtons() {
  // la solución solo aparece tras varios intentos fallidos (o si ya la viste / ya lo resolviste)
  const unlocked = solutionUnlocked();
  solutionBtnEls.forEach(b => {
    if (!b) return;
    b.disabled = !currentExercise;
    b.textContent = '🔒';
    b.classList.toggle('unlocked', unlocked);
    b.title = 'Show the solution';
  });
  if (hintBtnEl) hintBtnEl.disabled = !currentExercise;
  closeExerciseBtnEl.disabled = !currentExercise;   // sin ejercicio abierto no hay nada que cerrar
}

// ---- pistas: cada toque en 💡 revela una pista más ----
const hintBtnEl = document.getElementById('hintBtn');

function currentHints() {
  if (!currentExercise) return [];
  const sol = exerciseMode === 'predict' ? '' : solutionCodeFor(currentExercise);
  if (exerciseMode === 'scenes') {
    // pistas propias del ejercicio + estructura y arranque de la solución (las genéricas de "escribir")
    const own = (currentExercise.hints || []).map(html => ({ html }));
    return own.concat(buildHints('write', currentExercise, sol).slice(1));
  }
  return buildHints(exerciseMode, currentExercise, sol);
}

function applyPredictEliminations() {
  if (exerciseMode !== 'predict' || !currentExercise || !currentExercise.options) return;
  const shown = currentHints().slice(0, hintLevel);
  let toEliminate = shown.reduce((n, h) => n + (h.eliminate || 0), 0);
  const buttons = Array.from(predictOptionsEl.querySelectorAll('button'));
  buttons.forEach((b, i) => {
    if (i !== currentExercise.answerIndex && toEliminate > 0) { b.classList.add('eliminated'); toEliminate--; }
  });
}

function renderHintBox(open) {
  const hints = currentHints();
  if (!currentExercise || hintLevel === 0 || !hints.length) { hideHintsPanel(); return; }
  applyPredictEliminations();
  if (!open && !hintsActive) return;   // el panel está cerrado: no lo reabrimos solo
  const shown = Math.min(hintLevel, hints.length);
  let html = hints.slice(0, shown).map((h, i) => '<div class="hint-item"><b>' + 'Hint ' + (i + 1) + '/' + hints.length + ':</b> ' + h.html + '</div>').join('');
  let status = '';
  if (shown >= hints.length) status = 'No more hints.';
  if (status) html += '<div class="hint-status">' + status + '</div>';
  showHintsPanel(html, !open);
}

function showNextHint() {
  if (!currentExercise) return;
  const hints = currentHints();
  if (hintLevel < hints.length) hintLevel++;
  renderHintBox(true);
  saveExerciseState();
}
hintBtnEl.addEventListener('click', showNextHint);

function recordFailedAttempt() {
  failedAttempts++;
  updateSolutionButtons();
  renderHintBox(false);
  saveExerciseState();
}

function predictSolutionCode(ex) {
  const salida = ex.options[ex.answerIndex].split('\n').map(l => '# ' + l).join('\n');
  return ex.code + '\n\n# Output:\n' + salida;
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
  if (!solutionUnlocked()) {
    const need = exerciseMode === 'predict' ? 1 : SOLUTION_UNLOCK_ATTEMPTS;
    setExerciseResult('exercise-result show info', exerciseMode === 'predict'
      ? '🔒 The solution unlocks once you answer. Use 💡 if you need a hint.'
      : `🔒 The solution unlocks after ${need} failed attempts with ✓ Check (you have ${failedAttempts}). Use 💡 if you need a hint.`);
    return;
  }
  const code = solutionCodeFor(currentExercise);
  if (!code) {
    setExerciseResult('exercise-result show fail', 'This exercise has no solution available. Get a new one from the 🎲 Exercises menu.');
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
      '💡 The correct output is: ' + currentExercise.options[currentExercise.answerIndex] +
      '\n(Since you saw it, this exercise doesn\'t count as solved.)');
  } else {
    // tu código se queda en el editor; la solución se abre en el panel de abajo para comparar
    showSolutionPanel(code);
    setExerciseResult('exercise-result show info', exerciseMode === 'scenes'
      ? '💡 Your code stays in the editor and the solution is in the scene panel: compare them. Close the panel with ✕ to go back to the scene. This exercise no longer counts as solved.'
      : exerciseMode === 'bug'
      ? '💡 Your code is above and the fixed one below: compare them. This exercise no longer counts as solved.'
      : '💡 Your code is above and the solution below: compare them. This exercise no longer counts as solved.');
  }
  saveExerciseState();
}

function pickExercise() {
  if (exerciseMode === 'scenes') { pickSceneExercise(); return; }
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
      console.error('Error generating procedural exercise', genMeta.id, e);
      built = { prompt: 'There was a problem generating this exercise. Ask for a new one in the 🎲 Exercises menu (New exercise).', code: '' };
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
  setPromptCollapsed(false);   // un ejercicio nuevo siempre arranca con el enunciado visible
  solutionViewed = false;
  hintLevel = 0;
  failedAttempts = 0;
  renderHintBox();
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
  } else if (exerciseMode === 'scenes') {
    codeEl.readOnly = false;
    runBtn.disabled = true;           // aquí se prueba con ▶ Jugar, no con Ejecutar
    verifyBtnEl.style.display = 'none';
    predictOptionsEl.style.display = 'none';
    predictOptionsEl.innerHTML = '';
    setEditorValue(sceneExCodes[currentExercise.id] || '', 0, true);
    codeEl.focus();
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
  const label = on ? 'Remove from favorites' : 'Save to favorites';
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
    const ge = godotError(e.message);
    printErrorBlock(ge);
    setExerciseResult('exercise-result show fail', '✗ Your code has an error:\n' + ge.head, ge.tip);
    currentStreak = 0;
    lsSaveNum(LS_STREAK, currentStreak);
    refreshStats();
    recordFailedAttempt();
    return;
  }
  const actual = lines.join('\n').trim();
  const expected = currentExercise.expected.trim();
  if (actual === expected && solutionViewed) {
    setExerciseResult('exercise-result show info', '✓ The output matches. Since you saw the solution, this exercise doesn\'t count as solved: get a new one from the 🎲 Exercises menu.');
    return;
  }
  if (actual === expected) {
    const alreadySolved = solvedIds.has(currentExercise.id);
    setExerciseResult('exercise-result show pass', alreadySolved
      ? '✓ Correct! (you had already solved it before)'
      : '✓ Correct! The output matches.');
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
    setExerciseResult('exercise-result show fail', '✗ Not yet — your output was:\n' + (actual || '(no output)') + '\n\nExpected:\n' + expected, explainFailure(actual, expected).join(' '));
    currentStreak = 0;
    lsSaveNum(LS_STREAK, currentStreak);
    refreshStats();
    recordFailedAttempt();
  }
}

exerciseModeEl.addEventListener('change', () => {
  const next = exerciseModeEl.value;
  if (exerciseMode === 'scenes' && next !== 'scenes') {
    exerciseMode = next;                           // salir del modo escenas: se cierra la escena y se limpia el menú
    setScenesUi(false);
    exitSceneMode();
    sceneExItem = null;
  }
  if (next === 'scenes') { enterSceneExerciseMode(); return; }
  exerciseMode = next;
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
  if (exerciseMode === 'scenes') leaveScenesModeState();
  exercisePanelEl.classList.remove('visible');
  currentExercise = null;
  solutionViewed = false;
  hintLevel = 0;
  failedAttempts = 0;
  renderHintBox();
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
  setEditorValue(solutionText, 0, true);   // en un ejercicio de escena el panel de la escena se queda abierto
  hideOutput();
});


// ---- modo "🎮 Escenas" ----
// Elegir este modo abre el panel de la escena; el selector del panel lista los ejercicios de escena.
// Se escribe el script, y ▶ Jugar lo comprueba (validateSceneExerciseBeforePlay): si está bien la escena arranca.
const exercisesDropdownEl = document.getElementById('exercisesDropdown');
function setScenesUi(on) {   // en este modo no hay temas, dificultad, ejemplos ni favoritos
  exercisesDropdownEl.classList.toggle('scenes-mode', on);
  document.body.classList.toggle('scenes-ex', on);
}
let sceneExItem = null;            // ejercicio de escena abierto
const SCENE_FREE_ID = '__libre';   // opción "práctica libre" del selector: escena de personaje sin ejercicio ni validación
const SCENE_FREE_PLAT_ID = '__libre_plat';
const SCENE_FREE_KEYS = { [SCENE_FREE_ID]: 'personaje', [SCENE_FREE_PLAT_ID]: 'personaje_plat' };
let sceneFreeActive = false;
let sceneFreeId = SCENE_FREE_ID;   // cuál de las dos prácticas libres está abierta
const sceneFreeCodes = {};         // el código de cada práctica libre
let sceneExPassed = false;         // ya se contó como resuelto en esta apertura (para no sumar racha al volver a darle a Jugar)
const sceneExCodes = {};           // el código de cada ejercicio, para no perderlo al cambiar de uno a otro

function sceneExerciseItems() {
  const list = [{ value: '', label: '— Choose an exercise —' },
    { value: SCENE_FREE_ID, label: '🎮 Free practice: top-down' },
    { value: SCENE_FREE_PLAT_ID, label: '🎮 Free practice: platformer' }];
  SCENE_EXERCISES.forEach(ex => list.push({ value: ex.id, label: (solvedIds.has(ex.id) ? '✓ ' : '') + ex.title }));
  return list;
}
function refreshSceneExerciseOptions() {
  if (exerciseMode !== 'scenes') return;
  setSceneSelectItems(sceneExerciseItems(), sceneFreeActive ? sceneFreeId : (sceneExItem ? sceneExItem.id : ''));
}

function enterSceneExerciseMode() {
  exerciseMode = 'scenes';
  exerciseModeEl.value = 'scenes';
  setScenesUi(true);
  if (typeof closeAllDropdowns === 'function') closeAllDropdowns();
  exitInspectMode();
  // sin ejercicio abierto: pantalla de bienvenida hasta que se elija uno en el selector de la escena
  if (sceneFreeActive) sceneFreeCodes[sceneFreeId] = codeEl.value;
  sceneFreeActive = false;
  sceneExItem = null;
  currentExercise = null;
  solutionViewed = false; hintLevel = 0; failedAttempts = 0;
  renderHintBox();
  exerciseTopicLabelEl.textContent = 'Scenes';
  exerciseDiffLabelEl.textContent = '';
  exerciseDiffLabelEl.className = 'exercise-diff-pill';
  exerciseTitleEl.textContent = 'Choose a scene exercise';
  exercisePromptEl.innerHTML = 'Open the selector in the scene panel and choose an exercise. Write the code and press <b>▶ Play</b>: if it is right you can play with it; if not, you will see what fails and keep trying. 💡 and 🔒 help you.';
  exerciseResultEl.className = 'exercise-result';
  exerciseResultEl.textContent = '';
  exerciseSolvedBadgeEl.style.display = 'none';
  exercisePanelEl.classList.add('visible');
  predictOptionsEl.style.display = 'none';
  predictOptionsEl.innerHTML = '';
  verifyBtnEl.style.display = 'none';
  codeEl.readOnly = false;
  clearConsole();
  hideOutput();
  setEditorValue('', 0, true);
  enterSceneExerciseUi(SCENE_EXERCISES[0].scene);
  setSceneSelectItems(sceneExerciseItems(), '');
  sceneHintEl.textContent = 'Choose an exercise in the selector';
  scenePlayBtn.disabled = true;
  updateFavButton();
  updateSolutionButtons();
  clearExerciseState();
}

// práctica libre: escena de personaje sin ejercicio; el código se ejecuta tal cual, sin validar
function loadSceneFreePractice(freeId) {
  stopScene();
  if (sceneExItem) sceneExCodes[sceneExItem.id] = codeEl.value;
  else if (sceneFreeActive) sceneFreeCodes[sceneFreeId] = codeEl.value;
  sceneFreeId = freeId;
  sceneExItem = null;
  currentExercise = null;
  sceneFreeActive = true;
  solutionViewed = false; hintLevel = 0; failedAttempts = 0;
  renderHintBox();
  currentSceneKey = SCENE_FREE_KEYS[freeId];
  applySceneUi();
  exerciseTopicLabelEl.textContent = 'Scenes';
  exerciseDiffLabelEl.textContent = '';
  exerciseDiffLabelEl.className = 'exercise-diff-pill';
  exerciseTitleEl.textContent = freeId === SCENE_FREE_PLAT_ID ? 'Free practice: platformer' : 'Free practice: top-down';
  exercisePromptEl.innerHTML = 'Write whatever you want: the character script runs as-is when you press <b>▶ Play</b>, with no checks. The scene has a floor, blocks and <code>is_on_floor()</code>, so it works for top-down and platformers. Try changing <code>speed</code>, using the <code>run</code> action (Shift) or anything else.';
  exerciseResultEl.className = 'exercise-result';
  exerciseResultEl.textContent = '';
  exerciseSolvedBadgeEl.style.display = 'none';
  exercisePanelEl.classList.add('visible');
  predictOptionsEl.style.display = 'none';
  predictOptionsEl.innerHTML = '';
  verifyBtnEl.style.display = 'none';
  codeEl.readOnly = false;
  setEditorValue(sceneFreeCodes[freeId] || SCENE_TEMPLATES[SCENE_FREE_KEYS[freeId]].starterCode, 0, true);
  sceneErrorEl.style.display = 'none';
  const cv = sceneCanvasEl.getContext('2d');
  cv.clearRect(0, 0, sceneCanvasEl.width, sceneCanvasEl.height);
  scenePlayBtn.disabled = false;
  updateFavButton();
  updateSolutionButtons();
  refreshSceneExerciseOptions();
}

function loadSceneExercise(id) {
  if (SCENE_FREE_KEYS[id]) { loadSceneFreePractice(id); return; }
  const ex = SCENE_EXERCISES.find(e => e.id === id);
  if (!ex) return;
  stopScene();
  if (sceneFreeActive) sceneFreeCodes[sceneFreeId] = codeEl.value;
  sceneFreeActive = false;
  if (sceneExItem) sceneExCodes[sceneExItem.id] = codeEl.value;
  sceneExItem = ex;
  sceneExPassed = false;
  currentExercise = { id: ex.id, difficulty: ex.difficulty, title: ex.title, prompt: ex.prompt, code: ex.solution, expected: '', hints: ex.hints };
  currentTopicKey = 'escenas';
  lastExerciseKey = ex.id;
  currentSceneKey = ex.scene;
  applySceneUi();
  sceneErrorEl.style.display = 'none';
  const cv = sceneCanvasEl.getContext('2d');
  cv.clearRect(0, 0, sceneCanvasEl.width, sceneCanvasEl.height);
  scenePlayBtn.disabled = false;
  presentCurrentExercise('Scenes');
  refreshSceneExerciseOptions();
}

function pickSceneExercise() {
  if (exerciseMode !== 'scenes') { enterSceneExerciseMode(); }
  const others = SCENE_EXERCISES.filter(e => !sceneExItem || e.id !== sceneExItem.id);
  const pool = others.filter(e => !solvedIds.has(e.id));
  const list = pool.length ? pool : (others.length ? others : SCENE_EXERCISES);
  loadSceneExercise(list[Math.floor(Math.random() * list.length)].id);
}

// ▶ Jugar: devuelve { ok, message }. Si falla, el estudiante ve por qué y sigue intentándolo
function validateSceneExerciseBeforePlay(code) {
  if (sceneFreeActive) return { ok: true, message: '' };   // práctica libre: se juega tal cual
  if (!sceneExItem || !currentExercise) {
    return { ok: false, message: 'First choose an exercise in the scene selector.' };
  }
  const res = checkSceneExercise(sceneExItem, code);
  if (!res.ok) {
    setExerciseResult('exercise-result show fail', '✗ Not working yet: see the message in the scene panel.');
    currentStreak = 0;
    lsSaveNum(LS_STREAK, currentStreak);
    refreshStats();
    recordFailedAttempt();
    return res;
  }
  if (solutionViewed) {
    setExerciseResult('exercise-result show info', '✓ It works. Since you saw the solution, this exercise doesn\'t count as solved: get another one with 🎲 New exercise.');
    return { ok: true, message: 'It works! Time to play.' };
  }
  const alreadySolved = solvedIds.has(currentExercise.id);
  setExerciseResult('exercise-result show pass', alreadySolved
    ? '✓ Correct! (you had already solved it before)'
    : '✓ Correct! Your script works: you can play now.');
  if (!sceneExPassed) {
    sceneExPassed = true;
    if (!alreadySolved) { solvedIds.add(currentExercise.id); lsSaveSet(LS_SOLVED, solvedIds); }
    currentStreak += 1;
    if (currentStreak > bestStreak) { bestStreak = currentStreak; lsSaveNum(LS_BEST, bestStreak); }
    lsSaveNum(LS_STREAK, currentStreak);
  }
  updateSolvedBadge();
  refreshStats();
  refreshSceneExerciseOptions();
  return { ok: true, message: 'It works! Move with the arrows or WASD (Shift to run).' };
}

// limpia lo propio del modo escenas (el menú vuelve a ser el normal)
function leaveScenesModeState() {
  exerciseMode = 'write';
  exerciseModeEl.value = 'write';
  setScenesUi(false);
  sceneExItem = null;
  sceneFreeActive = false;
  refreshTopicOptions();
  exitSceneMode();   // cierra la escena si seguía abierta
}
// la escena se cerró (Salir, 🎮, depurar...) estando en el modo escenas: se cierra también el ejercicio
function onSceneExerciseClosed() {
  if (exerciseMode !== 'scenes') return;
  exerciseMode = 'write';
  exerciseModeEl.value = 'write';
  setScenesUi(false);
  sceneExItem = null;
  sceneFreeActive = false;
  refreshTopicOptions();
  closeExercisePanel();
}

restoreExerciseState();
updateSolutionButtons();

