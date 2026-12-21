// ---- banco de ejercicios: modo "Predice la salida" ----
// El código se muestra de solo lectura. El usuario elige, sin ejecutar,
// cuál de las opciones es la salida correcta.
const EXERCISES_PREDICT = {
  variables: {
    label: 'Variables',
    items: [
      { id: 'predict-variables-1', difficulty: 'facil', title: 'Operator precedence', prompt: 'Without running it, what does this code print?', code: 'var a = 5\nvar b = 2\nprint(a + b * 2)', options: ['14', '9', '12', '7'], answerIndex: 1 },
      { id: 'predict-variables-2', difficulty: 'medio', title: 'Adding strings', prompt: 'What does this code print?', code: 'var text = "7"\nprint(text + "7")', options: ['14', '"77"', '77', 'Error'], answerIndex: 2 },
      { id: 'predict-variables-3', difficulty: 'medio', title: 'Integer division', prompt: 'What does this code print?', code: 'var x = 10\nvar y = 3\nprint(x / y)', options: ['3.33', '3', '3.0', '1'], answerIndex: 1 },
      { id: 'predict-variables-4', difficulty: 'dificil', title: 'Division with decimals', prompt: 'What does this code print?', code: 'var x = 10.0\nvar y = 4\nprint(x / y)', options: ['2.5', '2', '2.0', '0'], answerIndex: 0 },
      { id: 'predict-variables-5', difficulty: 'medio', title: 'Copying values', prompt: 'What does this code print?', code: 'var a = 5\nvar b = a\nb = 9\nprint(a)', options: ['9', '5', '14', 'null'], answerIndex: 1 },
      { id: 'predict-variables-6', difficulty: 'facil', title: 'Type of an integer', prompt: 'What does this code print?', code: 'var age = 20\nprint(typeof(age))', options: ['int', 'float', 'String', 'Integer'], answerIndex: 0 },
      { id: 'predict-variables-7', difficulty: 'facil', title: 'Concatenating text', prompt: 'What does this code print?', code: 'var name = "Ana"\nprint("Hello " + name)', options: ['Hello name', 'Hello Ana', '"Hello " Ana', 'Error'], answerIndex: 1 },
      { id: 'predict-variables-8', difficulty: 'medio', title: 'Chained compound assignments', prompt: 'What does this code print?', code: 'var n = 3\nn += 2\nn *= 2\nprint(n)', options: ['10', '8', '6', '5'], answerIndex: 0 },
      { id: 'predict-variables-9', difficulty: 'facil', title: 'Boolean negation', prompt: 'What does this code print?', code: 'var activo = false\nprint(not activo)', options: ['false', 'true', 'null', 'Error'], answerIndex: 1 },
      { id: 'predict-variables-10', difficulty: 'facil', title: 'The "or" operator', prompt: 'What does this code print?', code: 'var a = true\nvar b = false\nprint(a or b)', options: ['false', 'true', 'a', 'Error'], answerIndex: 1 },
    ]
  },
  condicionales: {
    label: 'Conditionals',
    items: [
      { id: 'predict-condicionales-1', difficulty: 'facil', title: 'Chain of elif', prompt: 'What does this code print?', code: 'var num = 8\nif num > 10:\n    print("Large")\nelif num > 5:\n    print("Medium")\nelse:\n    print("Small")', options: ['Large', 'Medium', 'Small', 'Error'], answerIndex: 1 },
      { id: 'predict-condicionales-2', difficulty: 'facil', title: 'Comparing equals', prompt: 'What does this code print?', code: 'var a = 4\nvar b = 4\nif a == b:\n    print("Equal")\nelse:\n    print("Different")', options: ['Equal', 'Different', 'true', '4'], answerIndex: 0 },
      { id: 'predict-condicionales-3', difficulty: 'facil', title: 'Range with "and"', prompt: 'What does this code print?', code: 'var x = 5\nif x > 0 and x < 10:\n    print("In range")\nelse:\n    print("Outside")', options: ['Outside', 'In range', 'true', '5'], answerIndex: 1 },
      { id: 'predict-condicionales-4', difficulty: 'facil', title: 'Simple comparison', prompt: 'What does this code print?', code: 'var age = 17\nif age >= 18:\n    print("Greater")\nelse:\n    print("Smaller")', options: ['Greater', 'Smaller', '17', 'Error'], answerIndex: 1 },
      { id: 'predict-condicionales-5', difficulty: 'medio', title: 'Zero as "falsy"', prompt: 'What does this code print?', code: 'var n = 0\nif n:\n    print("True")\nelse:\n    print("False")', options: ['True', 'False', '0', 'true'], answerIndex: 1 },
      { id: 'predict-condicionales-6', difficulty: 'medio', title: '"and" and "or" combined', prompt: 'What does this code print?', code: 'var a = true\nvar b = false\nif a and b:\n    print("Both")\nelif a or b:\n    print("One")\nelse:\n    print("None")', options: ['Both', 'One', 'None', 'Error'], answerIndex: 1 },
      { id: 'predict-condicionales-7', difficulty: 'facil', title: 'Modulo for parity', prompt: 'What does this code print?', code: 'var num = 12\nif num % 2 == 0:\n    print("Even")\nelse:\n    print("Odd")', options: ['Even', 'Odd', '0', '12'], answerIndex: 0 },
      { id: 'predict-condicionales-8', difficulty: 'medio', title: 'Multiple elif', prompt: 'What does this code print?', code: 'var level = 3\nif level == 1:\n    print("Low")\nelif level == 2:\n    print("Medium")\nelif level == 3:\n    print("Height")\nelse:\n    print("Unknown")', options: ['Low', 'Medium', 'Height', 'Unknown'], answerIndex: 2 },
      { id: 'predict-condicionales-9', difficulty: 'dificil', title: 'Negating a comparison', prompt: 'What does this code print?', code: 'var x = -4\nif not (x > 0):\n    print("Not positive")\nelse:\n    print("Positive")', options: ['Positive', 'Not positive', 'true', 'false'], answerIndex: 1 },
      { id: 'predict-condicionales-10', difficulty: 'medio', title: 'Storing the result in a variable', prompt: 'What does this code print?', code: 'var score = 75\nvar g = ""\nif score >= 90:\n    g = "A"\nelif score >= 70:\n    g = "B"\nelse:\n    g = "C"\nprint(g)', options: ['A', 'B', 'C', '75'], answerIndex: 1 },
    ]
  },
  bucles: {
    label: 'Loops',
    items: [
      { id: 'predict-bucles-1', difficulty: 'facil', title: 'range() with one argument', prompt: 'What does this code print?', code: 'for i in range(3):\n    print(i)', options: ['1\n2\n3', '0\n1\n2', '0\n1\n2\n3', '3'], answerIndex: 1 },
      { id: 'predict-bucles-2', difficulty: 'medio', title: 'Running total', prompt: 'What does this code print?', code: 'var sum = 0\nfor i in range(1, 4):\n    sum += i\nprint(sum)', options: ['6', '10', '3', 'Error'], answerIndex: 0 },
      { id: 'predict-bucles-3', difficulty: 'facil', title: 'Basic while', prompt: 'What does this code print?', code: 'var i = 0\nwhile i < 3:\n    print(i)\n    i += 1', options: ['1\n2\n3', '0\n1\n2', '0\n1\n2\n3', 'Infinite loop'], answerIndex: 1 },
      { id: 'predict-bucles-4', difficulty: 'dificil', title: 'range() with a negative step', prompt: 'What does this code print?', code: 'for i in range(5, 0, -2):\n    print(i)', options: ['5\n4\n3\n2\n1', '5\n3\n1', '5\n3\n1\n-1', '0\n2\n4'], answerIndex: 1 },
      { id: 'predict-bucles-5', difficulty: 'medio', title: 'Skipping a value with continue', prompt: 'What does this code print?', code: 'var total = 0\nfor i in range(1, 5):\n    if i == 3:\n        continue\n    total += i\nprint(total)', options: ['10', '7', '6', 'Error'], answerIndex: 1 },
      { id: 'predict-bucles-6', difficulty: 'dificil', title: 'Stopping early with break', prompt: 'What does this code print?', code: 'var counter = 0\nfor i in range(10):\n    if i >= 5:\n        break\n    counter += 1\nprint(counter)', options: ['10', '6', '5', '0'], answerIndex: 2 },
      { id: 'predict-bucles-7', difficulty: 'medio', title: 'range() with step 3', prompt: 'What does this code print?', code: 'for i in range(2, 10, 3):\n    print(i)', options: ['2\n4\n6\n8', '2\n5\n8', '2\n5\n8\n11', '10'], answerIndex: 1 },
      { id: 'predict-bucles-8', difficulty: 'medio', title: 'Looping over the letters of a string', prompt: 'What does this code print?', code: 'var word = "hi"\nfor c in word:\n    print(c, c)', options: ['h\ni', 'hh\nii', 'hi\nhi', 'hihi'], answerIndex: 1 },
      { id: 'predict-bucles-9', difficulty: 'dificil', title: 'Nested loops', prompt: 'What does this code print?', code: 'for i in range(3):\n    for j in range(2):\n        print(i + j)', options: ['0\n1\n2', '0\n1\n2\n3\n4\n5', '0\n1\n1\n2\n2\n3', '1\n2\n3'], answerIndex: 2 },
      { id: 'predict-bucles-10', difficulty: 'medio', title: 'while with multiplication', prompt: 'What does this code print?', code: 'var n = 1\nwhile n < 20:\n    n *= 2\nprint(n)', options: ['16', '20', '32', '64'], answerIndex: 2 },
    ]
  },
  funciones: {
    label: 'Functions',
    items: [
      { id: 'predict-funciones-1', difficulty: 'facil', title: 'Simple function', prompt: 'What does this code print?', code: 'func twice(n):\n    return n * 2\nprint(twice(5))', options: ['5', '10', '25', 'Error'], answerIndex: 1 },
      { id: 'predict-funciones-2', difficulty: 'facil', title: 'Subtraction with negative numbers', prompt: 'What does this code print?', code: 'func subtract(a, b):\n    return a - b\nprint(subtract(3, 10))', options: ['7', '-7', '13', '-13'], answerIndex: 1 },
      { id: 'predict-funciones-3', difficulty: 'facil', title: 'Function that returns a boolean', prompt: 'What does this code print?', code: 'func es_greater(a, b):\n    return a > b\nprint(es_greater(4, 9))', options: ['true', 'false', '4', '9'], answerIndex: 1 },
      { id: 'predict-funciones-4', difficulty: 'dificil', title: 'Parameters by value', prompt: 'What does this code print?', code: 'func triple(n):\n    n = n * 3\n    return n\nvar x = 5\nprint(triple(x))\nprint(x)', options: ['15\n15', '15\n5', '5\n15', '5\n5'], answerIndex: 1 },
      { id: 'predict-funciones-5', difficulty: 'facil', title: 'Function without return, called twice', prompt: 'What does this code print?', code: 'func greets():\n    print("Hello")\ngreets()\ngreets()', options: ['Hello', 'Hello\nHello', 'Hello\nHello\nHello', 'Error'], answerIndex: 1 },
      { id: 'predict-funciones-6', difficulty: 'medio', title: 'Function with an array', prompt: 'What does this code print?', code: 'func sum_list(list):\n    var total = 0\n    for n in list:\n        total += n\n    return total\nprint(sum_list([2, 4, 6]))', options: ['12', '2', '246', 'Error'], answerIndex: 0 },
      { id: 'predict-funciones-7', difficulty: 'dificil', title: 'Recursion with a sum', prompt: 'What does this code print?', code: 'func f(n):\n    if n <= 0:\n        return 0\n    return n + f(n - 1)\nprint(f(4))', options: ['4', '10', '24', '0'], answerIndex: 1 },
      { id: 'predict-funciones-8', difficulty: 'medio', title: 'Parameter with a default value', prompt: 'What does this code print?', code: 'func multiply(a, b = 2):\n    return a * b\nprint(multiply(5))', options: ['5', '10', 'Error', '2'], answerIndex: 1 },
      { id: 'predict-funciones-9', difficulty: 'facil', title: 'Storing the result in a variable', prompt: 'What does this code print?', code: 'func es_positive(n):\n    return n > 0\nvar r = es_positive(-3)\nprint(r)', options: ['true', 'false', '-3', '0'], answerIndex: 1 },
      { id: 'predict-funciones-10', difficulty: 'facil', title: 'Concatenating with a function', prompt: 'What does this code print?', code: 'func concatenate(a, b):\n    return a + b\nprint(concatenate("Go", "dot"))', options: ['Go dot', 'Godot', 'GoDot', 'Error'], answerIndex: 1 },
    ]
  },
  funciones2d: PREDICT_FUNCIONES2D,
  vector2: PREDICT_VECTOR2,
  godot4: PREDICT_GODOT4,
  arrays: {
    label: 'Arrays',
    items: [
      { id: 'predict-arrays-1', difficulty: 'facil', title: 'Adding an element', prompt: 'What does this code print?', code: 'var a = [1, 2, 3]\na.append(4)\nprint(a)', options: ['[1, 2, 3]', '[1, 2, 3, 4]', '[4, 1, 2, 3]', 'Error'], answerIndex: 1 },
      { id: 'predict-arrays-2', difficulty: 'facil', title: 'Array size', prompt: 'What does this code print?', code: 'var a = [10, 20, 30]\nprint(a.size())', options: ['30', '3', '10', 'Error'], answerIndex: 1 },
      { id: 'predict-arrays-3', difficulty: 'facil', title: 'Sorting numbers', prompt: 'What does this code print?', code: 'var a = [5, 3, 8, 1]\na.sort()\nprint(a)', options: ['[5, 3, 8, 1]', '[1, 3, 5, 8]', '[8, 5, 3, 1]', 'Error'], answerIndex: 1 },
      { id: 'predict-arrays-4', difficulty: 'dificil', title: 'duplicate() does not affect the original', prompt: 'What does this code print?', code: 'var a = [1, 2, 3]\nvar b = a.duplicate()\nb.append(9)\nprint(a)', options: ['[1, 2, 3]', '[1, 2, 3, 9]', '[9, 1, 2, 3]', 'Error'], answerIndex: 0 },
      { id: 'predict-arrays-5', difficulty: 'facil', title: 'Searching for an element', prompt: 'What does this code print?', code: 'var fruits = ["pear", "kiwi"]\nprint(fruits.has("kiwi"))', options: ['true', 'false', 'kiwi', '1'], answerIndex: 0 },
      { id: 'predict-arrays-6', difficulty: 'medio', title: 'Summing elements with a for loop', prompt: 'What does this code print?', code: 'var a = [2, 4, 6, 8]\nvar sum = 0\nfor n in a:\n    sum += n\nprint(sum)', options: ['4', '20', '2468', 'Error'], answerIndex: 1 },
      { id: 'predict-arrays-7', difficulty: 'facil', title: 'Removing a value', prompt: 'What does this code print?', code: 'var a = [1, 2, 3, 4, 5]\na.erase(3)\nprint(a)', options: ['[1, 2, 4, 5]', '[1, 2, 3, 4, 5]', '[1, 2, 4]', 'Error'], answerIndex: 0 },
      { id: 'predict-arrays-8', difficulty: 'medio', title: 'Accessing after reversing', prompt: 'What does this code print?', code: 'var a = ["x", "y", "z"]\na.reverse()\nprint(a[0])', options: ['x', 'y', 'z', 'Error'], answerIndex: 2 },
      { id: 'predict-arrays-9', difficulty: 'medio', title: 'Concatenating two arrays with +', prompt: 'What does this code print?', code: 'var a = [1, 2, 3]\nvar b = [4, 5]\nprint(a + b)', options: ['[1, 2, 3, 4, 5]', '[5, 7]', 'Error', '[1, 2, 3][4, 5]'], answerIndex: 0 },
      { id: 'predict-arrays-10', difficulty: 'medio', title: 'Counting repetitions', prompt: 'What does this code print?', code: 'var a = [3, 1, 4, 1, 5]\nprint(a.count(1))', options: ['1', '2', '5', 'Error'], answerIndex: 1 },
    ]
  },
  diccionarios: {
    label: 'Dictionaries',
    items: [
      { id: 'predict-diccionarios-1', difficulty: 'facil', title: 'Adding two values', prompt: 'What does this code print?', code: 'var d = {"x": 1, "y": 2}\nprint(d["x"] + d["y"])', options: ['12', '3', '"xy"', 'Error'], answerIndex: 1 },
      { id: 'predict-diccionarios-2', difficulty: 'facil', title: 'Size after adding a key', prompt: 'What does this code print?', code: 'var d = {"a": 1}\nd["b"] = 5\nprint(d.size())', options: ['1', '2', '5', 'Error'], answerIndex: 1 },
      { id: 'predict-diccionarios-3', difficulty: 'facil', title: 'Checking an existing key', prompt: 'What does this code print?', code: 'var d = {"name": "Ana"}\nprint(d.has("name"))', options: ['true', 'false', 'Ana', 'name'], answerIndex: 0 },
      { id: 'predict-diccionarios-4', difficulty: 'medio', title: 'Looping over keys', prompt: 'What does this code print?', code: 'var d = {"a": 10, "b": 20}\nfor k in d.keys():\n    print(k)', options: ['a\nb', 'b\na', '10\n20', 'a: 10\nb: 20'], answerIndex: 0 },
      { id: 'predict-diccionarios-5', difficulty: 'facil', title: 'Size after removing a key', prompt: 'What does this code print?', code: 'var d = {"a": 1, "b": 2, "c": 3}\nd.erase("a")\nprint(d.size())', options: ['3', '2', '1', 'Error'], answerIndex: 1 },
      { id: 'predict-diccionarios-6', difficulty: 'medio', title: 'Checking a nonexistent key', prompt: 'What does this code print?', code: 'var d = {"x": 5}\nif not d.has("y"):\n    print("Does not exist")\nelse:\n    print("Exists")', options: ['Exists', 'Does not exist', 'true', 'y'], answerIndex: 1 },
      { id: 'predict-diccionarios-7', difficulty: 'medio', title: 'Summing the values', prompt: 'What does this code print?', code: 'var d = {"a": 1, "b": 2}\nvar total = 0\nfor v in d.values():\n    total += v\nprint(total)', options: ['2', '3', '12', 'Error'], answerIndex: 1 },
      { id: 'predict-diccionarios-8', difficulty: 'facil', title: 'Overwriting a key', prompt: 'What does this code print?', code: 'var d = {"name": "Kai", "age": 10}\nd["age"] = 11\nprint(d["age"])', options: ['10', '11', 'age', 'Error'], answerIndex: 1 },
      { id: 'predict-diccionarios-9', difficulty: 'medio', title: 'Array inside a dictionary', prompt: 'What does this code print?', code: 'var player = {"items": ["a", "b", "c"]}\nprint(player["items"].size())', options: ['items', '3', '[a, b, c]', 'Error'], answerIndex: 1 },
      { id: 'predict-diccionarios-10', difficulty: 'facil', title: 'Empty dictionary', prompt: 'What does this code print?', code: 'var d = {}\nd["z"] = 100\nprint(d)', options: ['{}', '{"z": 100}', 'z: 100', 'Error'], answerIndex: 1 },
    ]
  },
  tipado: {
    label: 'Typing, const and enum',
    items: [
      { id: 'predict-tipado-1', difficulty: 'facil', title: 'Value of an enum', prompt: 'What does this code print?', code: 'enum State { IDLE, RUN, JUMP }\nprint(State.JUMP)', options: ['0', '1', '2', 'JUMP'], answerIndex: 2 },
      { id: 'predict-tipado-2', difficulty: 'medio', title: 'Enum with an initial value', prompt: 'What does this code print?', code: 'enum { A, B = 10, C }\nprint(C)', options: ['2', '10', '11', '1'], answerIndex: 2 },
      { id: 'predict-tipado-3', difficulty: 'medio', title: 'Reassigning a constant', prompt: 'What happens when this code runs?', code: 'const X = 5\nX = 10\nprint(X)', options: ['Prints 10', 'Prints 5', 'Error: cannot reassign a constant', 'Prints null'], answerIndex: 2 },
      { id: 'predict-tipado-4', difficulty: 'facil', title: 'Typing does not change the value', prompt: 'What does this code print?', code: 'var x: int = 4\nvar y: int = 6\nprint(x + y)', options: ['10', '"4 6"', '46', 'Error'], answerIndex: 0 },
    ]
  },
  clases: {
    label: 'Classes',
    items: [
      { id: 'predict-clases-1', difficulty: 'facil', title: 'Default value of a field', prompt: 'What does this code print?', code: 'class Point:\n    var x = 5\nvar p = Point.new()\nprint(p.x)', options: ['0', '5', 'null', 'Error'], answerIndex: 1 },
      { id: 'predict-clases-2', difficulty: 'medio', title: 'Independent instances', prompt: 'What does this code print?', code: 'class Counter:\n    var value = 0\n    func add():\n        self.value += 1\nvar a = Counter.new()\nvar b = Counter.new()\na.add()\na.add()\nb.add()\nprint(a.value)\nprint(b.value)', options: ['2\n2', '2\n1', '1\n1', '3\n0'], answerIndex: 1 },
      { id: 'predict-clases-3', difficulty: 'dificil', title: 'Overridden method', prompt: 'What does this code print?', code: 'class Animal:\n    func speak():\n        return "..."\nclass Dog:\n    extends Animal\n    func speak():\n        return "Guau"\nvar a = Animal.new()\nvar d = Dog.new()\nprint(a.speak())\nprint(d.speak())', options: ['...\n...', 'Guau\nGuau', '...\nGuau', 'Guau\n...'], answerIndex: 2 },
      { id: 'predict-clases-4', difficulty: 'dificil', title: 'Inherited field', prompt: 'What does this code print?', code: 'class Character:\n    var health = 100\nclass Hero:\n    extends Character\n    var mana = 20\nvar h = Hero.new()\nprint(h.health)\nprint(h.mana)', options: ['null\n20', '100\n20', '100\nnull', 'Error'], answerIndex: 1 },
    ]
  },
  senales: {
    label: 'Signals',
    items: [
      { id: 'predict-senales-1', difficulty: 'facil', title: 'Emitting without connecting', prompt: 'What does this code print?', code: 'signal greeting\nfunc on_greeting():\n    print("Hello!")\ngreeting.emit()', options: ['Hello!', '(nothing, it prints nothing)', 'Error', 'null'], answerIndex: 1 },
      { id: 'predict-senales-2', difficulty: 'medio', title: 'Two connected functions', prompt: 'What does this code print?', code: 'signal notice\nfunc f1():\n    print("One")\nfunc f2():\n    print("Two")\nnotice.connect(f1)\nnotice.connect(f2)\nnotice.emit()', options: ['One', 'Two', 'One\nTwo', 'Two\nOne'], answerIndex: 2 },
      { id: 'predict-senales-3', difficulty: 'dificil', title: 'Signal argument', prompt: 'What does this code print?', code: 'signal change\nfunc on_change(value):\n    print("New value: ", value)\nchange.connect(on_change)\nchange.emit(42)', options: ['New value: 42', 'New value: null', 'Error', '(nothing)'], answerIndex: 0 },
    ]
  },
};
