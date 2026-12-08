// ---- banco de ejercicios: modo "Predice la salida" ----
// El código se muestra de solo lectura. El usuario elige, sin ejecutar,
// cuál de las opciones es la salida correcta.
const EXERCISES_PREDICT = {
  variables: {
    label: 'Variables',
    items: [
      { id: 'predict-variables-1', difficulty: 'facil', title: L('Precedencia de operadores', 'Operator precedence'), prompt: L('Sin ejecutarlo, ¿qué imprime este código?', 'Without running it, what does this code print?'), code: 'var a = 5\nvar b = 2\nprint(a + b * 2)', options: ['14', '9', '12', '7'], answerIndex: 1 },
      { id: 'predict-variables-2', difficulty: 'medio', title: L('Suma de strings', 'Adding strings'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'var texto = "7"\nprint(texto + "7")', options: ['14', '"77"', '77', 'Error'], answerIndex: 2 },
      { id: 'predict-variables-3', difficulty: 'medio', title: L('División entera', 'Integer division'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'var x = 10\nvar y = 3\nprint(x / y)', options: ['3.33', '3', '3.0', '1'], answerIndex: 1 },
      { id: 'predict-variables-4', difficulty: 'dificil', title: L('División con decimales', 'Division with decimals'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'var x = 10.0\nvar y = 4\nprint(x / y)', options: ['2.5', '2', '2.0', '0'], answerIndex: 0 },
      { id: 'predict-variables-5', difficulty: 'medio', title: L('Copia de valores', 'Copying values'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'var a = 5\nvar b = a\nb = 9\nprint(a)', options: ['9', '5', '14', 'null'], answerIndex: 1 },
      { id: 'predict-variables-6', difficulty: 'facil', title: L('Tipo de un entero', 'Type of an integer'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'var edad = 20\nprint(typeof(edad))', options: ['int', 'float', 'String', 'Integer'], answerIndex: 0 },
      { id: 'predict-variables-7', difficulty: 'facil', title: L('Concatenar texto', 'Concatenating text'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'var nombre = "Ana"\nprint("Hola " + nombre)', options: ['Hola nombre', 'Hola Ana', '"Hola " Ana', 'Error'], answerIndex: 1 },
      { id: 'predict-variables-8', difficulty: 'medio', title: L('Asignaciones compuestas encadenadas', 'Chained compound assignments'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'var n = 3\nn += 2\nn *= 2\nprint(n)', options: ['10', '8', '6', '5'], answerIndex: 0 },
      { id: 'predict-variables-9', difficulty: 'facil', title: L('Negación booleana', 'Boolean negation'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'var activo = false\nprint(not activo)', options: ['false', 'true', 'null', 'Error'], answerIndex: 1 },
      { id: 'predict-variables-10', difficulty: 'facil', title: L('Operador "or"', 'The "or" operator'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'var a = true\nvar b = false\nprint(a or b)', options: ['false', 'true', 'a', 'Error'], answerIndex: 1 },
    ]
  },
  condicionales: {
    label: L('Condicionales', 'Conditionals'),
    items: [
      { id: 'predict-condicionales-1', difficulty: 'facil', title: L('Cadena de elif', 'Chain of elif'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'var num = 8\nif num > 10:\n    print("Grande")\nelif num > 5:\n    print("Mediano")\nelse:\n    print("Pequeño")', options: ['Grande', 'Mediano', 'Pequeño', 'Error'], answerIndex: 1 },
      { id: 'predict-condicionales-2', difficulty: 'facil', title: L('Comparar iguales', 'Comparing equals'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'var a = 4\nvar b = 4\nif a == b:\n    print("Iguales")\nelse:\n    print("Distintos")', options: ['Iguales', 'Distintos', 'true', '4'], answerIndex: 0 },
      { id: 'predict-condicionales-3', difficulty: 'facil', title: L('Rango con "and"', 'Range with "and"'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'var x = 5\nif x > 0 and x < 10:\n    print("En rango")\nelse:\n    print("Fuera")', options: ['Fuera', 'En rango', 'true', '5'], answerIndex: 1 },
      { id: 'predict-condicionales-4', difficulty: 'facil', title: L('Comparación simple', 'Simple comparison'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'var edad = 17\nif edad >= 18:\n    print("Mayor")\nelse:\n    print("Menor")', options: ['Mayor', 'Menor', '17', 'Error'], answerIndex: 1 },
      { id: 'predict-condicionales-5', difficulty: 'medio', title: L('Cero como "falsy"', 'Zero as "falsy"'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'var n = 0\nif n:\n    print("Verdadero")\nelse:\n    print("Falso")', options: ['Verdadero', 'Falso', '0', 'true'], answerIndex: 1 },
      { id: 'predict-condicionales-6', difficulty: 'medio', title: L('"and" y "or" combinados', '"and" and "or" combined'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'var a = true\nvar b = false\nif a and b:\n    print("Ambos")\nelif a or b:\n    print("Uno")\nelse:\n    print("Ninguno")', options: ['Ambos', 'Uno', 'Ninguno', 'Error'], answerIndex: 1 },
      { id: 'predict-condicionales-7', difficulty: 'facil', title: L('Módulo para paridad', 'Modulo for parity'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'var num = 12\nif num % 2 == 0:\n    print("Par")\nelse:\n    print("Impar")', options: ['Par', 'Impar', '0', '12'], answerIndex: 0 },
      { id: 'predict-condicionales-8', difficulty: 'medio', title: L('Múltiples elif', 'Multiple elif'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'var nivel = 3\nif nivel == 1:\n    print("Bajo")\nelif nivel == 2:\n    print("Medio")\nelif nivel == 3:\n    print("Alto")\nelse:\n    print("Desconocido")', options: ['Bajo', 'Medio', 'Alto', 'Desconocido'], answerIndex: 2 },
      { id: 'predict-condicionales-9', difficulty: 'dificil', title: L('Negar una comparación', 'Negating a comparison'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'var x = -4\nif not (x > 0):\n    print("No positivo")\nelse:\n    print("Positivo")', options: ['Positivo', 'No positivo', 'true', 'false'], answerIndex: 1 },
      { id: 'predict-condicionales-10', difficulty: 'medio', title: L('Guardar el resultado en una variable', 'Storing the result in a variable'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'var puntaje = 75\nvar g = ""\nif puntaje >= 90:\n    g = "A"\nelif puntaje >= 70:\n    g = "B"\nelse:\n    g = "C"\nprint(g)', options: ['A', 'B', 'C', '75'], answerIndex: 1 },
    ]
  },
  bucles: {
    label: L('Bucles', 'Loops'),
    items: [
      { id: 'predict-bucles-1', difficulty: 'facil', title: L('range() con un argumento', 'range() with one argument'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'for i in range(3):\n    print(i)', options: ['1\n2\n3', '0\n1\n2', '0\n1\n2\n3', '3'], answerIndex: 1 },
      { id: 'predict-bucles-2', difficulty: 'medio', title: L('Suma acumulada', 'Running total'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'var suma = 0\nfor i in range(1, 4):\n    suma += i\nprint(suma)', options: ['6', '10', '3', 'Error'], answerIndex: 0 },
      { id: 'predict-bucles-3', difficulty: 'facil', title: L('while básico', 'Basic while'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'var i = 0\nwhile i < 3:\n    print(i)\n    i += 1', options: ['1\n2\n3', '0\n1\n2', '0\n1\n2\n3', 'Bucle infinito'], answerIndex: 1 },
      { id: 'predict-bucles-4', difficulty: 'dificil', title: L('range() con paso negativo', 'range() with a negative step'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'for i in range(5, 0, -2):\n    print(i)', options: ['5\n4\n3\n2\n1', '5\n3\n1', '5\n3\n1\n-1', '0\n2\n4'], answerIndex: 1 },
      { id: 'predict-bucles-5', difficulty: 'medio', title: L('Saltar un valor con continue', 'Skipping a value with continue'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'var total = 0\nfor i in range(1, 5):\n    if i == 3:\n        continue\n    total += i\nprint(total)', options: ['10', '7', '6', 'Error'], answerIndex: 1 },
      { id: 'predict-bucles-6', difficulty: 'dificil', title: L('Cortar con break antes de tiempo', 'Stopping early with break'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'var contador = 0\nfor i in range(10):\n    if i >= 5:\n        break\n    contador += 1\nprint(contador)', options: ['10', '6', '5', '0'], answerIndex: 2 },
      { id: 'predict-bucles-7', difficulty: 'medio', title: L('range() con paso 3', 'range() with step 3'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'for i in range(2, 10, 3):\n    print(i)', options: ['2\n4\n6\n8', '2\n5\n8', '2\n5\n8\n11', '10'], answerIndex: 1 },
      { id: 'predict-bucles-8', difficulty: 'medio', title: L('Recorrer letras de un string', 'Looping over the letters of a string'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'var palabra = "hi"\nfor c in palabra:\n    print(c, c)', options: ['h\ni', 'hh\nii', 'hi\nhi', 'hihi'], answerIndex: 1 },
      { id: 'predict-bucles-9', difficulty: 'dificil', title: L('Bucles anidados', 'Nested loops'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'for i in range(3):\n    for j in range(2):\n        print(i + j)', options: ['0\n1\n2', '0\n1\n2\n3\n4\n5', '0\n1\n1\n2\n2\n3', '1\n2\n3'], answerIndex: 2 },
      { id: 'predict-bucles-10', difficulty: 'medio', title: L('while con multiplicación', 'while with multiplication'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'var n = 1\nwhile n < 20:\n    n *= 2\nprint(n)', options: ['16', '20', '32', '64'], answerIndex: 2 },
    ]
  },
  funciones: {
    label: L('Funciones', 'Functions'),
    items: [
      { id: 'predict-funciones-1', difficulty: 'facil', title: L('Función simple', 'Simple function'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'func doble(n):\n    return n * 2\nprint(doble(5))', options: ['5', '10', '25', 'Error'], answerIndex: 1 },
      { id: 'predict-funciones-2', difficulty: 'facil', title: L('Resta con números negativos', 'Subtraction with negative numbers'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'func resta(a, b):\n    return a - b\nprint(resta(3, 10))', options: ['7', '-7', '13', '-13'], answerIndex: 1 },
      { id: 'predict-funciones-3', difficulty: 'facil', title: L('Función que retorna booleano', 'Function that returns a boolean'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'func es_mayor(a, b):\n    return a > b\nprint(es_mayor(4, 9))', options: ['true', 'false', '4', '9'], answerIndex: 1 },
      { id: 'predict-funciones-4', difficulty: 'dificil', title: L('Parámetros por valor', 'Parameters by value'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'func triple(n):\n    n = n * 3\n    return n\nvar x = 5\nprint(triple(x))\nprint(x)', options: ['15\n15', '15\n5', '5\n15', '5\n5'], answerIndex: 1 },
      { id: 'predict-funciones-5', difficulty: 'facil', title: L('Función sin retorno, llamada dos veces', 'Function without return, called twice'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'func saluda():\n    print("Hola")\nsaluda()\nsaluda()', options: ['Hola', 'Hola\nHola', 'Hola\nHola\nHola', 'Error'], answerIndex: 1 },
      { id: 'predict-funciones-6', difficulty: 'medio', title: L('Función con array', 'Function with an array'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'func suma_lista(lista):\n    var total = 0\n    for n in lista:\n        total += n\n    return total\nprint(suma_lista([2, 4, 6]))', options: ['12', '2', '246', 'Error'], answerIndex: 0 },
      { id: 'predict-funciones-7', difficulty: 'dificil', title: L('Recursión con suma', 'Recursion with a sum'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'func f(n):\n    if n <= 0:\n        return 0\n    return n + f(n - 1)\nprint(f(4))', options: ['4', '10', '24', '0'], answerIndex: 1 },
      { id: 'predict-funciones-8', difficulty: 'medio', title: L('Parámetro con valor por defecto', 'Parameter with a default value'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'func multiplicar(a, b = 2):\n    return a * b\nprint(multiplicar(5))', options: ['5', '10', 'Error', '2'], answerIndex: 1 },
      { id: 'predict-funciones-9', difficulty: 'facil', title: L('Guardar el resultado en una variable', 'Storing the result in a variable'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'func es_positivo(n):\n    return n > 0\nvar r = es_positivo(-3)\nprint(r)', options: ['true', 'false', '-3', '0'], answerIndex: 1 },
      { id: 'predict-funciones-10', difficulty: 'facil', title: L('Concatenar con una función', 'Concatenating with a function'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'func concatenar(a, b):\n    return a + b\nprint(concatenar("Go", "dot"))', options: ['Go dot', 'Godot', 'GoDot', 'Error'], answerIndex: 1 },
    ]
  },
  funciones2d: PREDICT_FUNCIONES2D,
  vector2: PREDICT_VECTOR2,
  godot4: PREDICT_GODOT4,
  arrays: {
    label: 'Arrays',
    items: [
      { id: 'predict-arrays-1', difficulty: 'facil', title: L('Agregar un elemento', 'Adding an element'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'var a = [1, 2, 3]\na.append(4)\nprint(a)', options: ['[1, 2, 3]', '[1, 2, 3, 4]', '[4, 1, 2, 3]', 'Error'], answerIndex: 1 },
      { id: 'predict-arrays-2', difficulty: 'facil', title: L('Tamaño del array', 'Array size'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'var a = [10, 20, 30]\nprint(a.size())', options: ['30', '3', '10', 'Error'], answerIndex: 1 },
      { id: 'predict-arrays-3', difficulty: 'facil', title: L('Ordenar números', 'Sorting numbers'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'var a = [5, 3, 8, 1]\na.sort()\nprint(a)', options: ['[5, 3, 8, 1]', '[1, 3, 5, 8]', '[8, 5, 3, 1]', 'Error'], answerIndex: 1 },
      { id: 'predict-arrays-4', difficulty: 'dificil', title: L('duplicate() no afecta al original', 'duplicate() does not affect the original'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'var a = [1, 2, 3]\nvar b = a.duplicate()\nb.append(9)\nprint(a)', options: ['[1, 2, 3]', '[1, 2, 3, 9]', '[9, 1, 2, 3]', 'Error'], answerIndex: 0 },
      { id: 'predict-arrays-5', difficulty: 'facil', title: L('Buscar un elemento', 'Searching for an element'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'var frutas = ["pera", "kiwi"]\nprint(frutas.has("kiwi"))', options: ['true', 'false', 'kiwi', '1'], answerIndex: 0 },
      { id: 'predict-arrays-6', difficulty: 'medio', title: L('Sumar elementos con un for', 'Summing elements with a for loop'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'var a = [2, 4, 6, 8]\nvar suma = 0\nfor n in a:\n    suma += n\nprint(suma)', options: ['4', '20', '2468', 'Error'], answerIndex: 1 },
      { id: 'predict-arrays-7', difficulty: 'facil', title: L('Eliminar un valor', 'Removing a value'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'var a = [1, 2, 3, 4, 5]\na.erase(3)\nprint(a)', options: ['[1, 2, 4, 5]', '[1, 2, 3, 4, 5]', '[1, 2, 4]', 'Error'], answerIndex: 0 },
      { id: 'predict-arrays-8', difficulty: 'medio', title: L('Acceder tras invertir', 'Accessing after reversing'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'var a = ["x", "y", "z"]\na.reverse()\nprint(a[0])', options: ['x', 'y', 'z', 'Error'], answerIndex: 2 },
      { id: 'predict-arrays-9', difficulty: 'medio', title: L('Concatenar dos arrays con +', 'Concatenating two arrays with +'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'var a = [1, 2, 3]\nvar b = [4, 5]\nprint(a + b)', options: ['[1, 2, 3, 4, 5]', '[5, 7]', 'Error', '[1, 2, 3][4, 5]'], answerIndex: 0 },
      { id: 'predict-arrays-10', difficulty: 'medio', title: L('Contar repeticiones', 'Counting repetitions'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'var a = [3, 1, 4, 1, 5]\nprint(a.count(1))', options: ['1', '2', '5', 'Error'], answerIndex: 1 },
    ]
  },
  diccionarios: {
    label: L('Diccionarios', 'Dictionaries'),
    items: [
      { id: 'predict-diccionarios-1', difficulty: 'facil', title: L('Sumar dos valores', 'Adding two values'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'var d = {"x": 1, "y": 2}\nprint(d["x"] + d["y"])', options: ['12', '3', '"xy"', 'Error'], answerIndex: 1 },
      { id: 'predict-diccionarios-2', difficulty: 'facil', title: L('Tamaño tras agregar una clave', 'Size after adding a key'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'var d = {"a": 1}\nd["b"] = 5\nprint(d.size())', options: ['1', '2', '5', 'Error'], answerIndex: 1 },
      { id: 'predict-diccionarios-3', difficulty: 'facil', title: L('Verificar una clave existente', 'Checking an existing key'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'var d = {"nombre": "Ana"}\nprint(d.has("nombre"))', options: ['true', 'false', 'Ana', 'nombre'], answerIndex: 0 },
      { id: 'predict-diccionarios-4', difficulty: 'medio', title: L('Recorrer claves', 'Looping over keys'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'var d = {"a": 10, "b": 20}\nfor k in d.keys():\n    print(k)', options: ['a\nb', 'b\na', '10\n20', 'a: 10\nb: 20'], answerIndex: 0 },
      { id: 'predict-diccionarios-5', difficulty: 'facil', title: L('Tamaño tras eliminar una clave', 'Size after removing a key'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'var d = {"a": 1, "b": 2, "c": 3}\nd.erase("a")\nprint(d.size())', options: ['3', '2', '1', 'Error'], answerIndex: 1 },
      { id: 'predict-diccionarios-6', difficulty: 'medio', title: L('Comprobar una clave inexistente', 'Checking a nonexistent key'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'var d = {"x": 5}\nif not d.has("y"):\n    print("No existe")\nelse:\n    print("Existe")', options: ['Existe', 'No existe', 'true', 'y'], answerIndex: 1 },
      { id: 'predict-diccionarios-7', difficulty: 'medio', title: L('Sumar los valores', 'Summing the values'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'var d = {"a": 1, "b": 2}\nvar total = 0\nfor v in d.values():\n    total += v\nprint(total)', options: ['2', '3', '12', 'Error'], answerIndex: 1 },
      { id: 'predict-diccionarios-8', difficulty: 'facil', title: L('Sobrescribir una clave', 'Overwriting a key'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'var d = {"nombre": "Kai", "edad": 10}\nd["edad"] = 11\nprint(d["edad"])', options: ['10', '11', 'edad', 'Error'], answerIndex: 1 },
      { id: 'predict-diccionarios-9', difficulty: 'medio', title: L('Array dentro de un diccionario', 'Array inside a dictionary'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'var jugador = {"items": ["a", "b", "c"]}\nprint(jugador["items"].size())', options: ['items', '3', '[a, b, c]', 'Error'], answerIndex: 1 },
      { id: 'predict-diccionarios-10', difficulty: 'facil', title: L('Diccionario vacío', 'Empty dictionary'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'var d = {}\nd["z"] = 100\nprint(d)', options: ['{}', '{"z": 100}', 'z: 100', 'Error'], answerIndex: 1 },
    ]
  },
  tipado: {
    label: L('Tipado, const y enum', 'Typing, const and enum'),
    items: [
      { id: 'predict-tipado-1', difficulty: 'facil', title: L('Valor de un enum', 'Value of an enum'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'enum Estado { IDLE, RUN, JUMP }\nprint(Estado.JUMP)', options: ['0', '1', '2', 'JUMP'], answerIndex: 2 },
      { id: 'predict-tipado-2', difficulty: 'medio', title: L('Enum con valor inicial', 'Enum with an initial value'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'enum { A, B = 10, C }\nprint(C)', options: ['2', '10', '11', '1'], answerIndex: 2 },
      { id: 'predict-tipado-3', difficulty: 'medio', title: L('Reasignar una constante', 'Reassigning a constant'), prompt: L('¿Qué ocurre al ejecutar este código?', 'What happens when this code runs?'), code: 'const X = 5\nX = 10\nprint(X)', options: ['Imprime 10', 'Imprime 5', 'Error: no se puede reasignar la constante', 'Imprime null'], answerIndex: 2 },
      { id: 'predict-tipado-4', difficulty: 'facil', title: L('El tipado no cambia el valor', 'Typing does not change the value'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'var x: int = 4\nvar y: int = 6\nprint(x + y)', options: ['10', '"4 6"', '46', 'Error'], answerIndex: 0 },
    ]
  },
  clases: {
    label: L('Clases', 'Classes'),
    items: [
      { id: 'predict-clases-1', difficulty: 'facil', title: L('Valor por defecto de un campo', 'Default value of a field'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'class Punto:\n    var x = 5\nvar p = Punto.new()\nprint(p.x)', options: ['0', '5', 'null', 'Error'], answerIndex: 1 },
      { id: 'predict-clases-2', difficulty: 'medio', title: L('Instancias independientes', 'Independent instances'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'class Contador:\n    var valor = 0\n    func sumar():\n        self.valor += 1\nvar a = Contador.new()\nvar b = Contador.new()\na.sumar()\na.sumar()\nb.sumar()\nprint(a.valor)\nprint(b.valor)', options: ['2\n2', '2\n1', '1\n1', '3\n0'], answerIndex: 1 },
      { id: 'predict-clases-3', difficulty: 'dificil', title: L('Método sobrescrito', 'Overridden method'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'class Animal:\n    func hablar():\n        return "..."\nclass Perro:\n    extends Animal\n    func hablar():\n        return "Guau"\nvar a = Animal.new()\nvar d = Perro.new()\nprint(a.hablar())\nprint(d.hablar())', options: ['...\n...', 'Guau\nGuau', '...\nGuau', 'Guau\n...'], answerIndex: 2 },
      { id: 'predict-clases-4', difficulty: 'dificil', title: L('Campo heredado', 'Inherited field'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'class Personaje:\n    var vida = 100\nclass Heroe:\n    extends Personaje\n    var mana = 20\nvar h = Heroe.new()\nprint(h.vida)\nprint(h.mana)', options: ['null\n20', '100\n20', '100\nnull', 'Error'], answerIndex: 1 },
    ]
  },
  senales: {
    label: L('Señales', 'Signals'),
    items: [
      { id: 'predict-senales-1', difficulty: 'facil', title: L('Emitir sin conectar', 'Emitting without connecting'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'signal saludo\nfunc on_saludo():\n    print("Hola!")\nsaludo.emit()', options: ['Hola!', '(nada, no se imprime)', 'Error', 'null'], answerIndex: 1 },
      { id: 'predict-senales-2', difficulty: 'medio', title: L('Dos funciones conectadas', 'Two connected functions'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'signal aviso\nfunc f1():\n    print("Uno")\nfunc f2():\n    print("Dos")\naviso.connect(f1)\naviso.connect(f2)\naviso.emit()', options: ['Uno', 'Dos', 'Uno\nDos', 'Dos\nUno'], answerIndex: 2 },
      { id: 'predict-senales-3', difficulty: 'dificil', title: L('Argumento de la señal', 'Signal argument'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'signal cambio\nfunc on_cambio(valor):\n    print("Nuevo valor: ", valor)\ncambio.connect(on_cambio)\ncambio.emit(42)', options: ['Nuevo valor: 42', 'Nuevo valor: null', 'Error', '(nada)'], answerIndex: 0 },
    ]
  },
};
