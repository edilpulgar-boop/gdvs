// ---- soluciones del modo "Encuentra el error" ----
// Cada ejercicio de ese modo trae el código CON el bug y la salida esperada.
// Aquí está el código ya corregido de cada uno (id -> código completo), que es
// lo que carga el botón "Ver solución" en el editor.
//
// Un test automático comprueba que cada solución, al ejecutarse, imprime
// exactamente la salida esperada de su ejercicio. Si agregas un ejercicio nuevo
// a exercises-bug.js, agrega su solución aquí con el mismo id.

const BUG_SOLUTIONS = {
  // ---------------- variables ----------------
  'bug-variables-1': `var msg = "Hello Godot"\nprint(msg)`,
  'bug-variables-2': `var a = 12
var b = 5
print(a - b)`,
  'bug-variables-3': `var x = 4
var y = 9
print(y)
print(x)`,
  'bug-variables-4': `var name = "Kai"\nvar points = 30\nprint(name, " has ", points, " points")`,
  'bug-variables-5': `var value = 3.5\nprint(typeof(value))`,
  'bug-variables-6': `var a = 9
var b = 3
print(a / b)`,
  'bug-variables-7': `var counter = 20\ncounter -= 8\nprint(counter)`,
  'bug-variables-8': `var text = "15"\nprint(int(text) + 5)`,
  'bug-variables-9': `var n = -22
print(abs(n))`,
  'bug-variables-10': `var activo = true\nvar lives = 2\nprint(activo and lives > 0)`,

  // ---------------- condicionales ----------------
  'bug-condicionales-1': `var num = 30\nvar threshold = 20\nif num > threshold:\n    print("Greater")\nelse:\n    print("Less or equal")`,
  'bug-condicionales-2': `var num = -5\nif num > 0:\n    print("Positive")\nelif num < 0:\n    print("Negative")\nelse:\n    print("Zero")`,
  'bug-condicionales-3': `var num = 17\nif num % 2 == 0:\n    print("Even")\nelse:\n    print("Odd")`,
  'bug-condicionales-4': `var age = 15\nif age < 13:\n    print("Child")\nelif age < 18:\n    print("Teen")\nelif age < 65:\n    print("Adult")\nelse:\n    print("Senior")`,
  'bug-condicionales-5': `var grade = 6.0\nif grade >= 6:\n    print("Passed")\nelse:\n    print("Failed")`,
  'bug-condicionales-6': `var num = 9
if num % 3 == 0 and num % 5 == 0:
    print("FizzBuzz")
else:
    print("No")`,
  'bug-condicionales-7': `var name = "Mia"\nvar target = "Kai"\nif name == target:\n    print("Match")\nelse:\n    print("No match")`,
  'bug-condicionales-8': `var x = 50\nif x >= 1 and x <= 100:\n    print("In range")\nelse:\n    print("Out of range")`,
  'bug-condicionales-9': `var n = 0\nif not n:\n    print("It is zero")\nelse:\n    print("It is not zero")`,
  'bug-condicionales-10': `var grade = 82\nif grade >= 90:\n    print("A")\nelif grade >= 80:\n    print("B")\nelif grade >= 70:\n    print("C")\nelse:\n    print("D")`,

  // ---------------- bucles ----------------
  'bug-bucles-1': `for i in range(1, 6):
    print(i)`,
  'bug-bucles-2': `var sum = 0\nfor i in range(1, 11):\n    sum += i\nprint(sum)`,
  'bug-bucles-3': `for i in range(1, 6):
    print(3, " x ", i, " = ", 3 * i)`,
  'bug-bucles-4': `var i = 2
while i <= 10:
    print(i)
    i += 2`,
  'bug-bucles-5': `for i in range(1, 11):
    if i % 3 == 0:
        continue
    print(i)`,
  'bug-bucles-6': `for i in range(5, 0, -1):
    print(i)`,
  'bug-bucles-7': `var i = 0\nvar sum = 0\nwhile true:\n    sum += i\n    i += 1\n    if i >= 5:\n        break\nprint(sum)`,
  'bug-bucles-8': `for i in range(1, 3):
    for j in range(1, 3):
        print(i, "-", j)`,
  'bug-bucles-9': `for i in range(1, 11):
    if i % 2 != 0:
        continue
    print(i)`,
  'bug-bucles-10': `var word = "sun"\nfor c in word:\n    print(c)`,

  // ---------------- funciones ----------------
  'bug-funciones-1': `func greet(name):\n    return "Hello, " + name + "!"\nprint(greet("World"))`,
  'bug-funciones-2': `func add(a, b):\n    return a + b\nprint(add(4, 9))`,
  'bug-funciones-3': `func is_even(n):\n    return n % 2 == 0\nprint(is_even(10))\nprint(is_even(7))`,
  'bug-funciones-4': `func factorial(n):
    if n <= 1:
        return 1
    return n * factorial(n - 1)
print(factorial(6))`,
  'bug-funciones-5': `func greater(a, b):\n    if a > b:\n        return a\n    else:\n        return b\nprint(greater(15, 9))`,
  'bug-funciones-6': `func say_goodbye(name):\n    print("Bye, " + name + "!")\nsay_goodbye("Tom")`,
  'bug-funciones-7': `func average(a, b, c):\n    return (a + b + c) / 3\nprint(average(4, 5, 9))`,
  'bug-funciones-8': `func fib(n):
    if n <= 1:
        return n
    return fib(n - 1) + fib(n - 2)
print(fib(7))`,
  'bug-funciones-9': `func contains_even(list):\n    for n in list:\n        if n % 2 == 0:\n            return true\n    return false\nprint(contains_even([1, 3, 5, 7]))`,
  'bug-funciones-10': `func square(n):\n    return n * n\nfunc sum_squares(a, b):\n    return square(a) + square(b)\nprint(sum_squares(3, 4))`,

  // ---------------- funciones 2D ----------------
  'bug-f2d-1': `func move_x(x, speed):\n    return x + speed\nprint(move_x(10, 5))`,
  'bug-f2d-2': `func on_ground(y, ground):\n    return y >= ground\nprint(on_ground(310, 300))`,
  'bug-f2d-3': `func limit_value(value, minimum, maximum):\n    if value < minimum:\n        return minimum\n    if value > maximum:\n        return maximum\n    return value\nprint(limit_value(250, 0, 100))`,
  'bug-f2d-4': `func dist_squared(x1, y1, x2, y2):\n    var dx = x2 - x1\n    var dy = y2 - y1\n    return dx * dx + dy * dy\nprint(dist_squared(0, 0, 3, 4))`,
  'bug-f2d-5': `func new_vel(x, vx):\n    if x <= 0 or x >= 600:\n        return -vx\n    return vx\nprint(new_vel(610, 80))`,
  'bug-f2d-6': `func chocan(a, b):
    return a["x"] < b["x"] + b["w"] and a["x"] + a["w"] > b["x"] and a["y"] < b["y"] + b["h"] and a["y"] + a["h"] > b["y"]
var a = {"x": 0, "y": 0, "w": 10, "h": 10}
var b = {"x": 5, "y": 100, "w": 10, "h": 10}
print(chocan(a, b))`,
  'bug-f2d-7': `func fall(y, vy, g, frames):\n    for i in range(frames):\n        vy += g\n        y += vy\n    return y\nprint(fall(0, 0, 4, 3))`,
  'bug-f2d-8': `func approach(current, destination, step):\n    if abs(destination - current) <= step:\n        return destination\n    if destination > current:\n        return current + step\n    return current - step\nprint(approach(98, 100, 5))`,

  // ---------------- Vector2 y matemática ----------------
  'bug-v2-1': `var a = Vector2(1, 2)
var b = Vector2(3, 4)
print(a + b)`,
  'bug-v2-2': `print(Vector2(3, 4).length())`,
  'bug-v2-3': `print(clamp(15, 0, 10))`,
  'bug-v2-4': `var dir = Vector2(3, 4)
print(dir.normalized() * 10)`,
  'bug-v2-5': `func move(pos, vel):\n    return pos + vel\nvar p = Vector2(0, 0)\np = move(p, Vector2(1, 1))\nprint(p)`,
  'bug-v2-6': `print(cos(deg_to_rad(60)))`,
  'bug-v2-7': `var enemy = Vector2(0, 0)\nvar player = Vector2(0, 10)\nprint(enemy.direction_to(player))`,
  'bug-v2-8': `print(7 / 2.0)`,

  // ---------------- Godot 4: tipos y arranque ----------------
  'bug-g4-1': `print((7 + 8) / 2.0)`,
  'bug-g4-2': `print(float(7) / 2)`,
  'bug-g4-3': `func _ready():\n    print("ready")`,
  'bug-g4-4': `print(fmod(7.5, 2))`,

  // ---------------- arrays ----------------
  'bug-arrays-1': `var numbers = [10, 20, 30]\nprint(numbers)`,
  'bug-arrays-2': `var numbers = [1, 2, 3]\nnumbers.append(4)\nprint(numbers)`,
  'bug-arrays-3': `var fruits = ["apple", "pear", "grape", "kiwi"]\nprint(fruits.size())`,
  'bug-arrays-4': `var numbers = [4, 8, 15, 16, 23]\nvar sum = 0\nfor n in numbers:\n    sum += n\nprint(sum)`,
  'bug-arrays-5': `var colors = ["red", "green", "blue"]\nprint(colors.has("green"))`,
  'bug-arrays-6': `var list = [1, 2, 3, 4, 5]\nlist.erase(3)\nprint(list)`,
  'bug-arrays-7': `var letters = ["a", "b", "c"]\nletters.reverse()\nprint(letters)`,
  'bug-arrays-8': `var original = [1, 2, 3]\nvar copy = original.duplicate()\ncopy.append(4)\nprint(original)\nprint(copy)`,
  'bug-arrays-9': `var n = [5, 1, 4, 2, 3]
n.sort()
n.reverse()
print(n)`,
  'bug-arrays-10': `var numbers = [3, 8, 12, 7, 20, 5]\nvar greater = []\nfor n in numbers:\n    if n > 10:\n        greater.append(n)\nprint(greater)`,

  // ---------------- diccionarios ----------------
  'bug-diccionarios-1': `var person = {"name": "Eli", "age": 25}\nprint(person["name"])`,
  'bug-diccionarios-2': `var datos = {"a": 1}
datos["b"] = 2
print(datos)`,
  'bug-diccionarios-3': `var inventory = {"sword": 1, "shield": 2, "potion": 5}\nprint(inventory.size())`,
  'bug-diccionarios-4': `var scores = {"Ana": 90, "Leo": 75}\nfor key in scores.keys():\n    print(key, ": ", scores[key])`,
  'bug-diccionarios-5': `var stock = {"apples": 10}\nprint(stock.has("pears"))`,
  'bug-diccionarios-6': `var d = {"a": 1, "b": 2, "c": 3}
d.erase("b")
print(d)`,
  'bug-diccionarios-7': `var prices = {"bread": 2, "milk": 3, "egg": 4}\nvar total = 0\nfor key in prices.keys():\n    total += prices[key]\nprint(total)`,
  'bug-diccionarios-8': `var stock = {"apple": 5}\nif not stock.has("pear"):\n    stock["pear"] = 0\nprint(stock)`,
  'bug-diccionarios-9': `var player = {"name": "Kai", "items": ["sword", "shield"]}\nprint(player["items"].size())`,
  'bug-diccionarios-10': `var ages = {"Ana": 15, "Leo": 22, "Sol": 9, "Max": 30}\nvar adults = 0\nfor age in ages.values():\n    if age >= 18:\n        adults += 1\nprint(adults)`,

  // ---------------- tipado ----------------
  'bug-tipado-1': `const LIMIT = 5\nprint(LIMIT)`,
  'bug-tipado-2': `enum State { IDLE, RUN, JUMP }\nprint(State.RUN)`,
  'bug-tipado-3': `func add(a: int, b: int) -> int:\n    return a + b\nprint(add(3, 4))`,
  'bug-tipado-4': `enum { A, B = 5, C }
print(C)`,

  // ---------------- clases ----------------
  'bug-clases-1': `class Point:\n    var x = 7\nvar p = Point.new()\nprint(p.x)`,
  'bug-clases-2': `class Player:\n    var name = ""\n    func _init(name):\n        self.name = name\nvar j = Player.new("Ana")\nprint(j.name)`,
  'bug-clases-3': `class Rectangle:\n    var width = 4\n    var height = 5\n    func area():\n        return self.width * self.height\nvar r = Rectangle.new()\nprint(r.area())`,
  'bug-clases-4': `class Animal:\n    var health = 100\nclass Cat:\n    extends Animal\n    func speak():\n        return "Miau"\nvar g = Cat.new()\nprint(g.health)`,

  // ---------------- señales ----------------
  'bug-senales-1': `signal greeting\nfunc on_greeting():\n    print("Hello!")\ngreeting.connect(on_greeting)\ngreeting.emit()`,
  'bug-senales-2': `signal points_added\nfunc on_points(amount):\n    print("You added ", amount, " points")\npoints_added.connect(on_points)\npoints_added.emit(50)`,
  'bug-senales-3': `signal died\nvar health = 10\nfunc on_died():\n    print("Game Over")\nfunc take_damage(amount):\n    health -= amount\n    if health <= 0:\n        died.emit()\ndied.connect(on_died)\ntake_damage(15)`,
};
