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
  'bug-variables-1': `var msg = "Hola Godot"
print(msg)`,
  'bug-variables-2': `var a = 12
var b = 5
print(a - b)`,
  'bug-variables-3': `var x = 4
var y = 9
print(y)
print(x)`,
  'bug-variables-4': `var nombre = "Kai"
var puntos = 30
print(nombre, " tiene ", puntos, " puntos")`,
  'bug-variables-5': `var valor = 3.5
print(typeof(valor))`,
  'bug-variables-6': `var a = 9
var b = 3
print(a / b)`,
  'bug-variables-7': `var contador = 20
contador -= 8
print(contador)`,
  'bug-variables-8': `var texto = "15"
print(int(texto) + 5)`,
  'bug-variables-9': `var n = -22
print(abs(n))`,
  'bug-variables-10': `var activo = true
var vidas = 2
print(activo and vidas > 0)`,

  // ---------------- condicionales ----------------
  'bug-condicionales-1': `var num = 30
var umbral = 20
if num > umbral:
    print("Mayor")
else:
    print("Menor o igual")`,
  'bug-condicionales-2': `var num = -5
if num > 0:
    print("Positivo")
elif num < 0:
    print("Negativo")
else:
    print("Cero")`,
  'bug-condicionales-3': `var num = 17
if num % 2 == 0:
    print("Par")
else:
    print("Impar")`,
  'bug-condicionales-4': `var edad = 15
if edad < 13:
    print("Niño")
elif edad < 18:
    print("Adolescente")
elif edad < 65:
    print("Adulto")
else:
    print("Adulto mayor")`,
  'bug-condicionales-5': `var nota = 6.0
if nota >= 6:
    print("Aprobado")
else:
    print("Reprobado")`,
  'bug-condicionales-6': `var num = 9
if num % 3 == 0 and num % 5 == 0:
    print("FizzBuzz")
else:
    print("No")`,
  'bug-condicionales-7': `var nombre = "Mia"
var objetivo = "Kai"
if nombre == objetivo:
    print("Coincide")
else:
    print("No coincide")`,
  'bug-condicionales-8': `var x = 50
if x >= 1 and x <= 100:
    print("En rango")
else:
    print("Fuera de rango")`,
  'bug-condicionales-9': `var n = 0
if not n:
    print("Es cero")
else:
    print("No es cero")`,
  'bug-condicionales-10': `var nota = 82
if nota >= 90:
    print("A")
elif nota >= 80:
    print("B")
elif nota >= 70:
    print("C")
else:
    print("D")`,

  // ---------------- bucles ----------------
  'bug-bucles-1': `for i in range(1, 6):
    print(i)`,
  'bug-bucles-2': `var suma = 0
for i in range(1, 11):
    suma += i
print(suma)`,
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
  'bug-bucles-7': `var i = 0
var suma = 0
while true:
    suma += i
    i += 1
    if i >= 5:
        break
print(suma)`,
  'bug-bucles-8': `for i in range(1, 3):
    for j in range(1, 3):
        print(i, "-", j)`,
  'bug-bucles-9': `for i in range(1, 11):
    if i % 2 != 0:
        continue
    print(i)`,
  'bug-bucles-10': `var palabra = "sol"
for c in palabra:
    print(c)`,

  // ---------------- funciones ----------------
  'bug-funciones-1': `func saludar(nombre):
    return "Hola, " + nombre + "!"
print(saludar("Mundo"))`,
  'bug-funciones-2': `func sumar(a, b):
    return a + b
print(sumar(4, 9))`,
  'bug-funciones-3': `func es_par(n):
    return n % 2 == 0
print(es_par(10))
print(es_par(7))`,
  'bug-funciones-4': `func factorial(n):
    if n <= 1:
        return 1
    return n * factorial(n - 1)
print(factorial(6))`,
  'bug-funciones-5': `func mayor(a, b):
    if a > b:
        return a
    else:
        return b
print(mayor(15, 9))`,
  'bug-funciones-6': `func despedir(nombre):
    print("Chau, " + nombre + "!")
despedir("Tom")`,
  'bug-funciones-7': `func promedio(a, b, c):
    return (a + b + c) / 3
print(promedio(4, 5, 9))`,
  'bug-funciones-8': `func fib(n):
    if n <= 1:
        return n
    return fib(n - 1) + fib(n - 2)
print(fib(7))`,
  'bug-funciones-9': `func contiene_par(lista):
    for n in lista:
        if n % 2 == 0:
            return true
    return false
print(contiene_par([1, 3, 5, 7]))`,
  'bug-funciones-10': `func cuadrado(n):
    return n * n
func suma_cuadrados(a, b):
    return cuadrado(a) + cuadrado(b)
print(suma_cuadrados(3, 4))`,

  // ---------------- funciones 2D ----------------
  'bug-f2d-1': `func mover_x(x, velocidad):
    return x + velocidad
print(mover_x(10, 5))`,
  'bug-f2d-2': `func en_suelo(y, suelo):
    return y >= suelo
print(en_suelo(310, 300))`,
  'bug-f2d-3': `func limitar(valor, minimo, maximo):
    if valor < minimo:
        return minimo
    if valor > maximo:
        return maximo
    return valor
print(limitar(250, 0, 100))`,
  'bug-f2d-4': `func dist_cuadrada(x1, y1, x2, y2):
    var dx = x2 - x1
    var dy = y2 - y1
    return dx * dx + dy * dy
print(dist_cuadrada(0, 0, 3, 4))`,
  'bug-f2d-5': `func nueva_vel(x, vx):
    if x <= 0 or x >= 600:
        return -vx
    return vx
print(nueva_vel(610, 80))`,
  'bug-f2d-6': `func chocan(a, b):
    return a["x"] < b["x"] + b["w"] and a["x"] + a["w"] > b["x"] and a["y"] < b["y"] + b["h"] and a["y"] + a["h"] > b["y"]
var a = {"x": 0, "y": 0, "w": 10, "h": 10}
var b = {"x": 5, "y": 100, "w": 10, "h": 10}
print(chocan(a, b))`,
  'bug-f2d-7': `func caer(y, vy, g, frames):
    for i in range(frames):
        vy += g
        y += vy
    return y
print(caer(0, 0, 4, 3))`,
  'bug-f2d-8': `func acercar(actual, destino, paso):
    if abs(destino - actual) <= paso:
        return destino
    if destino > actual:
        return actual + paso
    return actual - paso
print(acercar(98, 100, 5))`,

  // ---------------- Vector2 y matemática ----------------
  'bug-v2-1': `var a = Vector2(1, 2)
var b = Vector2(3, 4)
print(a + b)`,
  'bug-v2-2': `print(Vector2(3, 4).length())`,
  'bug-v2-3': `print(clamp(15, 0, 10))`,
  'bug-v2-4': `var dir = Vector2(3, 4)
print(dir.normalized() * 10)`,
  'bug-v2-5': `func mover(pos, vel):
    return pos + vel
var p = Vector2(0, 0)
p = mover(p, Vector2(1, 1))
print(p)`,
  'bug-v2-6': `print(cos(deg_to_rad(60)))`,
  'bug-v2-7': `var enemigo = Vector2(0, 0)
var jugador = Vector2(0, 10)
print(enemigo.direction_to(jugador))`,
  'bug-v2-8': `print(7 / 2.0)`,

  // ---------------- Godot 4: tipos y arranque ----------------
  'bug-g4-1': `print((7 + 8) / 2.0)`,
  'bug-g4-2': `print(float(7) / 2)`,
  'bug-g4-3': `func _ready():
    print("listo")`,
  'bug-g4-4': `print(fmod(7.5, 2))`,

  // ---------------- arrays ----------------
  'bug-arrays-1': `var numeros = [10, 20, 30]
print(numeros)`,
  'bug-arrays-2': `var numeros = [1, 2, 3]
numeros.append(4)
print(numeros)`,
  'bug-arrays-3': `var frutas = ["manzana", "pera", "uva", "kiwi"]
print(frutas.size())`,
  'bug-arrays-4': `var numeros = [4, 8, 15, 16, 23]
var suma = 0
for n in numeros:
    suma += n
print(suma)`,
  'bug-arrays-5': `var colores = ["rojo", "verde", "azul"]
print(colores.has("verde"))`,
  'bug-arrays-6': `var lista = [1, 2, 3, 4, 5]
lista.erase(3)
print(lista)`,
  'bug-arrays-7': `var letras = ["a", "b", "c"]
letras.reverse()
print(letras)`,
  'bug-arrays-8': `var original = [1, 2, 3]
var copia = original.duplicate()
copia.append(4)
print(original)
print(copia)`,
  'bug-arrays-9': `var n = [5, 1, 4, 2, 3]
n.sort()
n.reverse()
print(n)`,
  'bug-arrays-10': `var numeros = [3, 8, 12, 7, 20, 5]
var mayores = []
for n in numeros:
    if n > 10:
        mayores.append(n)
print(mayores)`,

  // ---------------- diccionarios ----------------
  'bug-diccionarios-1': `var persona = {"nombre": "Eli", "edad": 25}
print(persona["nombre"])`,
  'bug-diccionarios-2': `var datos = {"a": 1}
datos["b"] = 2
print(datos)`,
  'bug-diccionarios-3': `var inventario = {"espada": 1, "escudo": 2, "pocion": 5}
print(inventario.size())`,
  'bug-diccionarios-4': `var puntajes = {"Ana": 90, "Leo": 75}
for clave in puntajes.keys():
    print(clave, ": ", puntajes[clave])`,
  'bug-diccionarios-5': `var stock = {"manzanas": 10}
print(stock.has("peras"))`,
  'bug-diccionarios-6': `var d = {"a": 1, "b": 2, "c": 3}
d.erase("b")
print(d)`,
  'bug-diccionarios-7': `var precios = {"pan": 2, "leche": 3, "huevo": 4}
var total = 0
for clave in precios.keys():
    total += precios[clave]
print(total)`,
  'bug-diccionarios-8': `var stock = {"manzana": 5}
if not stock.has("pera"):
    stock["pera"] = 0
print(stock)`,
  'bug-diccionarios-9': `var jugador = {"nombre": "Kai", "items": ["espada", "escudo"]}
print(jugador["items"].size())`,
  'bug-diccionarios-10': `var edades = {"Ana": 15, "Leo": 22, "Sol": 9, "Max": 30}
var adultos = 0
for edad in edades.values():
    if edad >= 18:
        adultos += 1
print(adultos)`,

  // ---------------- tipado ----------------
  'bug-tipado-1': `const LIMITE = 5
print(LIMITE)`,
  'bug-tipado-2': `enum Estado { IDLE, RUN, JUMP }
print(Estado.RUN)`,
  'bug-tipado-3': `func sumar(a: int, b: int) -> int:
    return a + b
print(sumar(3, 4))`,
  'bug-tipado-4': `enum { A, B = 5, C }
print(C)`,

  // ---------------- clases ----------------
  'bug-clases-1': `class Punto:
    var x = 7
var p = Punto.new()
print(p.x)`,
  'bug-clases-2': `class Jugador:
    var nombre = ""
    func _init(nombre):
        self.nombre = nombre
var j = Jugador.new("Ana")
print(j.nombre)`,
  'bug-clases-3': `class Rectangulo:
    var ancho = 4
    var alto = 5
    func area():
        return self.ancho * self.alto
var r = Rectangulo.new()
print(r.area())`,
  'bug-clases-4': `class Animal:
    var vida = 100
class Gato:
    extends Animal
    func hablar():
        return "Miau"
var g = Gato.new()
print(g.vida)`,

  // ---------------- señales ----------------
  'bug-senales-1': `signal saludo
func on_saludo():
    print("Hola!")
saludo.connect(on_saludo)
saludo.emit()`,
  'bug-senales-2': `signal puntos_sumados
func on_puntos(cantidad):
    print("Sumaste ", cantidad, " puntos")
puntos_sumados.connect(on_puntos)
puntos_sumados.emit(50)`,
  'bug-senales-3': `signal murio
var vida = 10
func on_murio():
    print("Game Over")
func recibir_dano(cantidad):
    vida -= cantidad
    if vida <= 0:
        murio.emit()
murio.connect(on_murio)
recibir_dano(15)`,
};
