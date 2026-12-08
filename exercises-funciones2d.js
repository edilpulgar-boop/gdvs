// ---- banco de ejercicios: "Funciones 2D" ----
// Funciones aplicadas a juegos 2D (plataformas / top-down): posiciones,
// velocidades, gravedad, límites de pantalla, distancias y colisiones.
// Las posiciones se modelan como diccionarios {"x": ..., "y": ...} porque el
// intérprete no tiene Vector2. Todo usa enteros para que la salida sea exacta.
//
// Este archivo se carga ANTES de exercises-bug.js / exercises-predict.js /
// exercises.js, que lo registran como tema "funciones2d" en cada modo.
// (randInt, pickRandom, etc. viven en exercises.js, pero solo se usan dentro
// de build(), que se ejecuta mucho después de que todo cargó.)

const funciones2dGenerators = [
  // ---------------- fácil ----------------
  { id: 'f2d-1', difficulty: 'facil', title: L('Mover en X', 'Move on X'), build: () => {
    const x = randInt(0, 100), v = randInt(1, 20);
    return { prompt: L(`Crea una función que mueva un personaje en el eje X: recibe la posición x y la velocidad, y devuelve la nueva posición. Muestra el resultado con x = ${x} y velocidad ${v}.`, `Create a function that moves a character along the X axis: it takes the x position and the speed, and returns the new position. Show the result with x = ${x} and speed ${v}.`),
      code: `func mover_x(x, velocidad):\n    return x + velocidad\nprint(mover_x(${x}, ${v}))` };
  } },
  { id: 'f2d-2', difficulty: 'facil', title: L('Invertir la velocidad', 'Reversing the speed'), build: () => {
    const v = randInt(1, 30) * pickRandom([1, -1]);
    return { prompt: L(`Crea una función que haga rebotar un objeto: recibe una velocidad y devuelve la velocidad en sentido contrario. Muestra el resultado con ${v}.`, `Create a function that makes an object bounce: it takes a speed and returns the speed in the opposite direction. Show the result with ${v}.`),
      code: `func rebotar(velocidad):\n    return -velocidad\nprint(rebotar(${v}))` };
  } },
  { id: 'f2d-3', difficulty: 'facil', title: L('¿Está en el suelo?', 'Is it on the ground?'), build: () => {
    const suelo = 300, y = pickRandom([250, 290, 300, 310]);
    return { prompt: L(`Crea una función que reciba la altura y del personaje y la altura del suelo, y diga si está en el suelo (<code>true</code> si y alcanza o supera el suelo). Muestra el resultado con y = ${y} y suelo = ${suelo}.`, `Create a function that takes the character's height y and the ground height, and tells whether it is on the ground (<code>true</code> if y reaches or exceeds the ground). Show the result with y = ${y} and ground = ${suelo}.`),
      code: `func en_suelo(y, suelo):\n    return y >= suelo\nprint(en_suelo(${y}, ${suelo}))` };
  } },
  { id: 'f2d-4', difficulty: 'facil', title: L('Hacia dónde mira', 'Which way it faces'), build: () => {
    const v = pickRandom([-120, -5, 0, 5, 200]);
    return { prompt: L(`Crea una función que reciba la velocidad horizontal y devuelva hacia dónde mira el personaje: <code>"derecha"</code> si es positiva, <code>"izquierda"</code> si es negativa o <code>"quieto"</code> si es 0. Muestra el resultado con ${v}.`, `Create a function that takes the horizontal speed and returns where the character is facing: <code>"derecha"</code> if it is positive, <code>"izquierda"</code> if it is negative or <code>"quieto"</code> if it is 0. Show the result with ${v}.`),
      code: `func mirando(vx):\n    if vx > 0:\n        return "derecha"\n    elif vx < 0:\n        return "izquierda"\n    return "quieto"\nprint(mirando(${v}))` };
  } },
  { id: 'f2d-5', difficulty: 'facil', title: L('Centro de un sprite', 'Center of a sprite'), build: () => {
    const x = randInt(0, 200), ancho = randInt(2, 30) * 2;
    return { prompt: L(`Crea una función que reciba la posición x y el ancho de un objeto y devuelva la posición de su centro horizontal. Muestra el resultado con x = ${x} y ancho = ${ancho}.`, `Create a function that takes the x position and the width of an object and returns the position of its horizontal center. Show the result with x = ${x} and width = ${ancho}.`),
      code: `func centro_x(x, ancho):\n    return x + ancho / 2\nprint(centro_x(${x}, ${ancho}))` };
  } },
  { id: 'f2d-6', difficulty: 'facil', title: L('Gravedad en un frame', 'Gravity in one frame'), build: () => {
    const vy = randInt(-50, 50), g = randInt(5, 15);
    return { prompt: L(`Crea una función que aplique la gravedad: recibe la velocidad vertical y la gravedad, y devuelve la velocidad vertical después de un frame. Muestra el resultado con vy = ${vy} y g = ${g}.`, `Create a function that applies gravity: it takes the vertical speed and the gravity, and returns the vertical speed after one frame. Show the result with vy = ${vy} and g = ${g}.`),
      code: `func aplicar_gravedad(vy, g):\n    return vy + g\nprint(aplicar_gravedad(${vy}, ${g}))` };
  } },

  // ---------------- medio ----------------
  { id: 'f2d-7', difficulty: 'medio', title: L('Limitar un valor (clamp)', 'Limiting a value (clamp)'), build: () => {
    const v = pickRandom([-30, 0, 45, 120, 500]);
    return { prompt: L(`Crea una función que limite un valor a un rango: recibe el valor, un mínimo y un máximo; devuelve el mínimo si el valor es menor, el máximo si es mayor, o el propio valor si está dentro. Muestra el resultado con ${v}, mínimo 0 y máximo 100.`, `Create a function that limits a value to a range: it takes the value, a minimum and a maximum; it returns the minimum if the value is lower, the maximum if it is higher, or the value itself if it is inside. Show the result with ${v}, minimum 0 and maximum 100.`),
      code: `func limitar(valor, minimo, maximo):\n    if valor < minimo:\n        return minimo\n    if valor > maximo:\n        return maximo\n    return valor\nprint(limitar(${v}, 0, 100))` };
  } },
  { id: 'f2d-8', difficulty: 'medio', title: L('Nueva posición como diccionario', 'New position as a dictionary'), build: () => {
    const x = randInt(0, 100), y = randInt(0, 100), vx = randInt(-10, 10), vy = randInt(-10, 10);
    return { prompt: L(`Crea una función que reciba una posición y una velocidad (cada una un diccionario con claves <code>x</code> e <code>y</code>) y devuelva un diccionario nuevo con la posición ya movida (suma componente a componente). Con posición (${x}, ${y}) y velocidad (${vx}, ${vy}), muestra la x y luego la y del resultado, cada una en su línea.`, `Create a function that takes a position and a velocity (each a dictionary with keys <code>x</code> and <code>y</code>) and returns a new dictionary with the position already moved (component-wise addition). With position (${x}, ${y}) and velocity (${vx}, ${vy}), show the result's x and then its y, each on its own line.`),
      code: `func mover(pos, vel):\n    return {"x": pos["x"] + vel["x"], "y": pos["y"] + vel["y"]}\nvar pos = {"x": ${x}, "y": ${y}}\nvar vel = {"x": ${vx}, "y": ${vy}}\nvar nueva = mover(pos, vel)\nprint(nueva["x"])\nprint(nueva["y"])` };
  } },
  { id: 'f2d-9', difficulty: 'medio', title: L('Distancia al cuadrado', 'Squared distance'), build: () => {
    const x1 = randInt(0, 20), y1 = randInt(0, 20), x2 = randInt(0, 20), y2 = randInt(0, 20);
    return { prompt: L(`En esta consola no existe la raíz cuadrada, pero para comparar distancias basta con la distancia al cuadrado (dx² + dy²). Crea una función que reciba dos puntos (x1, y1) y (x2, y2) y devuelva su distancia al cuadrado. Muestra el resultado para (${x1}, ${y1}) y (${x2}, ${y2}).`, `There is no square root in this console, but to compare distances the squared distance is enough (dx² + dy²). Create a function that takes two points (x1, y1) and (x2, y2) and returns their squared distance. Show the result for (${x1}, ${y1}) and (${x2}, ${y2}).`),
      code: `func dist_cuadrada(x1, y1, x2, y2):\n    return (x2 - x1) * (x2 - x1) + (y2 - y1) * (y2 - y1)\nprint(dist_cuadrada(${x1}, ${y1}, ${x2}, ${y2}))` };
  } },
  { id: 'f2d-10', difficulty: 'medio', title: L('¿Está dentro del rectángulo?', 'Is it inside the rectangle?'), build: () => {
    const px = randInt(0, 100), py = randInt(0, 100);
    return { prompt: L(`Crea una función que reciba un punto (px, py) y un rectángulo (x, y, ancho, alto) y diga si el punto está dentro del rectángulo (bordes incluidos). Muestra el resultado para el punto (${px}, ${py}) y el rectángulo con esquina en (20, 30), ancho 50 y alto 40.`, `Create a function that takes a point (px, py) and a rectangle (x, y, width, height) and tells whether the point is inside the rectangle (edges included). Show the result for the point (${px}, ${py}) and the rectangle with corner at (20, 30), width 50 and height 40.`),
      code: `func punto_en_rect(px, py, rx, ry, ancho, alto):\n    return px >= rx and px <= rx + ancho and py >= ry and py <= ry + alto\nprint(punto_en_rect(${px}, ${py}, 20, 30, 50, 40))` };
  } },
  { id: 'f2d-11', difficulty: 'medio', title: L('¿Sigue en pantalla?', 'Is it still on screen?'), build: () => {
    const x = randInt(-50, 700), y = randInt(-50, 450);
    return { prompt: L(`La pantalla mide 600×400. Crea una función que reciba una posición (x, y) y diga si está dentro de la pantalla (bordes incluidos). Muestra el resultado para (${x}, ${y}).`, `The screen is 600×400. Create a function that takes a position (x, y) and tells whether it is inside the screen (edges included). Show the result for (${x}, ${y}).`),
      code: `func en_pantalla(x, y):\n    return x >= 0 and x <= 600 and y >= 0 and y <= 400\nprint(en_pantalla(${x}, ${y}))` };
  } },
  { id: 'f2d-12', difficulty: 'medio', title: L('Dar la vuelta en el borde', 'Turning around at the edge'), build: () => {
    const x = pickRandom([5, 300, 595, 610]), vx = pickRandom([-80, 80]);
    return { prompt: L(`Un enemigo patrulla de lado a lado en una pantalla de 600 de ancho. Crea una función que reciba su posición x y su velocidad horizontal, y devuelva la velocidad invertida si toca un borde (x en 0 o menos, o en 600 o más), o la misma velocidad si no. Muestra el resultado con x = ${x} y velocidad ${vx}.`, `An enemy patrols from side to side on a screen 600 wide. Create a function that takes its x position and its horizontal speed, and returns the speed reversed if it touches an edge (x at 0 or less, or at 600 or more), or the same speed otherwise. Show the result with x = ${x} and speed ${vx}.`),
      code: `func nueva_vel(x, vx):\n    if x <= 0 or x >= 600:\n        return -vx\n    return vx\nprint(nueva_vel(${x}, ${vx}))` };
  } },
  { id: 'f2d-13', difficulty: 'medio', title: L('Doble salto', 'Double jump'), build: () => {
    const en_suelo = pickRandom([true, false]), saltos = randInt(0, 2);
    return { prompt: L(`Crea una función que diga si el personaje puede saltar: recibe si está en el suelo y cuántos saltos usó, y devuelve <code>true</code> si está en el suelo <b>o</b> si usó menos de 2 saltos. Muestra el resultado con en_suelo = <code>${en_suelo}</code> y saltos = ${saltos}.`, `Create a function that tells whether the character can jump: it takes whether it is on the ground and how many jumps it has used, and returns <code>true</code> if it is on the ground <b>or</b> has used fewer than 2 jumps. Show the result with on_ground = <code>${en_suelo}</code> and jumps = ${saltos}.`),
      code: `func puede_saltar(en_suelo, saltos_usados):\n    return en_suelo or saltos_usados < 2\nprint(puede_saltar(${en_suelo}, ${saltos}))` };
  } },

  // ---------------- difícil ----------------
  { id: 'f2d-14', difficulty: 'dificil', title: L('Caída con gravedad', 'Falling with gravity'), build: () => {
    const y = randInt(0, 50), vy = randInt(0, 10), g = randInt(2, 6), frames = randInt(3, 6);
    return { prompt: L(`Crea una función que simule una caída: recibe la altura y, la velocidad vy, la gravedad g y una cantidad de frames. En cada frame suma la gravedad a la velocidad y luego suma la velocidad a la altura. Devuelve la altura final. Muestra el resultado con y = ${y}, vy = ${vy}, g = ${g} y ${frames} frames.`, `Create a function that simulates a fall: it takes the height y, the speed vy, the gravity g and a number of frames. On each frame add the gravity to the speed and then add the speed to the height. Return the final height. Show the result with y = ${y}, vy = ${vy}, g = ${g} and ${frames} frames.`),
      code: `func caer(y, vy, g, frames):\n    for i in range(frames):\n        vy += g\n        y += vy\n    return y\nprint(caer(${y}, ${vy}, ${g}, ${frames}))` };
  } },
  { id: 'f2d-15', difficulty: 'dificil', title: L('Acercarse a un objetivo (move_toward)', 'Approaching a target (move_toward)'), build: () => {
    const actual = randInt(0, 40), destino = randInt(60, 100), paso = randInt(3, 12);
    return { prompt: L(`Crea una función que acerque un valor a un destino: recibe el valor actual, el destino y un paso. Si la distancia al destino es menor o igual al paso, devuelve el destino; si no, avanza un paso hacia él (suma si el destino es mayor, resta si no). Muestra el resultado con actual = ${actual}, destino = ${destino} y paso = ${paso}, y luego con actual = ${destino - 2} (cada uno en su línea).`, `Create a function that moves a value closer to a destination: it takes the current value, the destination and a step. If the distance to the destination is less than or equal to the step, return the destination; otherwise move one step toward it (add if the destination is greater, subtract if not). Show the result with current = ${actual}, destination = ${destino} and step = ${paso}, and then with current = ${destino - 2} (each on its own line).`),
      code: `func acercar(actual, destino, paso):\n    if abs(destino - actual) <= paso:\n        return destino\n    if destino > actual:\n        return actual + paso\n    return actual - paso\nprint(acercar(${actual}, ${destino}, ${paso}))\nprint(acercar(${destino - 2}, ${destino}, ${paso}))` };
  } },
  { id: 'f2d-16', difficulty: 'dificil', title: L('Distancia Manhattan', 'Manhattan distance'), build: () => {
    const a = [randInt(0, 30), randInt(0, 30)], b = [randInt(0, 30), randInt(0, 30)];
    return { prompt: L(`En un juego por casillas la distancia se mide contando pasos horizontales y verticales (distancia Manhattan). Crea una función que reciba dos puntos como arrays <code>[x, y]</code> y devuelva la suma de las diferencias absolutas de sus coordenadas. Muestra el resultado para <code>[${a}]</code> y <code>[${b}]</code>.`, `In a tile-based game, distance is measured by counting horizontal and vertical steps (Manhattan distance). Create a function that takes two points as <code>[x, y]</code> arrays and returns the sum of the absolute differences of their coordinates. Show the result for <code>[${a}]</code> and <code>[${b}]</code>.`),
      code: `func manhattan(a, b):\n    return abs(a[0] - b[0]) + abs(a[1] - b[1])\nprint(manhattan([${a}], [${b}]))` };
  } },
  { id: 'f2d-17', difficulty: 'dificil', title: L('Colisión entre dos rectángulos', 'Collision between two rectangles'), build: () => {
    const bx = randInt(0, 60), by = randInt(0, 60);
    return { prompt: L(`Crea una función que reciba dos rectángulos (diccionarios con <code>x</code>, <code>y</code>, <code>w</code> y <code>h</code>) y diga si se solapan (los que solo se tocan por el borde no cuentan). Muestra el resultado con <code>a = {x: 20, y: 20, w: 32, h: 32}</code> y <code>b = {x: ${bx}, y: ${by}, w: 32, h: 32}</code>.`, `Create a function that takes two rectangles (dictionaries with <code>x</code>, <code>y</code>, <code>w</code> and <code>h</code>) and tells whether they overlap (ones that merely touch at an edge do not count). Show the result with <code>a = {x: 20, y: 20, w: 32, h: 32}</code> and <code>b = {x: ${bx}, y: ${by}, w: 32, h: 32}</code>.`),
      code: `func chocan(a, b):\n    return a["x"] < b["x"] + b["w"] and a["x"] + a["w"] > b["x"] and a["y"] < b["y"] + b["h"] and a["y"] + a["h"] > b["y"]\nvar a = {"x": 20, "y": 20, "w": 32, "h": 32}\nvar b = {"x": ${bx}, "y": ${by}, "w": 32, "h": 32}\nprint(chocan(a, b))` };
  } },
  { id: 'f2d-18', difficulty: 'dificil', title: L('Ruta de patrulla', 'Patrol route'), build: () => {
    const n = randInt(3, 5);
    const pts = Array.from({ length: n }, () => `[${randInt(0, 20)}, ${randInt(0, 20)}]`);
    return { prompt: L(`Crea una función que reciba una ruta (un array de puntos <code>[x, y]</code>) y devuelva su largo: la suma de la distancia Manhattan entre cada punto y el siguiente. Muestra el resultado para <code>[${pts.join(', ')}]</code>.`, `Create a function that takes a route (an array of <code>[x, y]</code> points) and returns its length: the sum of the Manhattan distance between each point and the next one. Show the result for <code>[${pts.join(', ')}]</code>.`),
      code: `func largo_ruta(puntos):\n    var total = 0\n    for i in range(puntos.size() - 1):\n        total += abs(puntos[i + 1][0] - puntos[i][0]) + abs(puntos[i + 1][1] - puntos[i][1])\n    return total\nprint(largo_ruta([${pts.join(', ')}]))` };
  } },
  { id: 'f2d-19', difficulty: 'dificil', title: L('Frames hasta tocar el suelo (recursivo)', 'Frames until hitting the ground (recursive)'), build: () => {
    const y = randInt(0, 100), paso = randInt(5, 15);
    return { prompt: L(`Crea una función recursiva que cuente cuántos frames tarda un objeto en llegar al suelo: recibe la altura y, la altura del suelo y el paso que baja por frame. Si ya está en el suelo (y alcanza o supera el suelo) devuelve 0; si no, devuelve 1 más lo que tardaría desde la nueva altura. Muestra el resultado con y = ${y}, suelo = 300 y paso = ${paso}.`, `Create a recursive function that counts how many frames an object takes to reach the ground: it takes the height y, the ground height and the step it falls per frame. If it is already on the ground (y reaches or exceeds the ground) return 0; otherwise return 1 plus what it would take from the new height. Show the result with y = ${y}, ground = 300 and step = ${paso}.`),
      code: `func frames_hasta_suelo(y, suelo, paso):\n    if y >= suelo:\n        return 0\n    return 1 + frames_hasta_suelo(y + paso, suelo, paso)\nprint(frames_hasta_suelo(${y}, 300, ${paso}))` };
  } },

  // ---------------- experto ----------------
  { id: 'f2d-20', difficulty: 'experto', title: L('Actualizar al jugador en su lugar', 'Updating the player in place'), build: () => {
    const y = randInt(0, 100), vy = randInt(0, 20);
    return { prompt: L(`Los diccionarios se pasan por referencia. Crea una función que reciba un jugador (diccionario con <code>y</code> y <code>vy</code>) y una gravedad, y simule un frame modificándolo directamente: suma la gravedad a <code>vy</code> y luego suma <code>vy</code> a <code>y</code> (sin devolver nada). Crea un jugador con y = ${y} y vy = ${vy}, aplícale la función dos veces con gravedad 4 y muestra su <code>y</code> y luego su <code>vy</code>.`, `Dictionaries are passed by reference. Create a function that takes a player (a dictionary with <code>y</code> and <code>vy</code>) and a gravity value, and simulates one frame by modifying it directly: add the gravity to <code>vy</code> and then add <code>vy</code> to <code>y</code> (returning nothing). Create a player with y = ${y} and vy = ${vy}, apply the function to it twice with gravity 4 and show its <code>y</code> and then its <code>vy</code>.`),
      code: `func paso_fisica(jugador, g):\n    jugador["vy"] += g\n    jugador["y"] += jugador["vy"]\nvar j = {"y": ${y}, "vy": ${vy}}\npaso_fisica(j, 4)\npaso_fisica(j, 4)\nprint(j["y"])\nprint(j["vy"])` };
  } },
  { id: 'f2d-21', difficulty: 'experto', title: L('Enemigos cerca', 'Enemies nearby'), build: () => {
    const n = randInt(4, 6);
    const ene = Array.from({ length: n }, () => `{"x": ${randInt(0, 40)}, "y": ${randInt(0, 40)}}`);
    const radio = randInt(10, 25);
    return { prompt: L(`Crea una función que cuente cuántos enemigos están cerca de un jugador: recibe el jugador, la lista de enemigos y un radio, y cuenta los enemigos cuya distancia al cuadrado al jugador sea <b>menor o igual</b> que el radio al cuadrado. Con jugador en (20, 20), enemigos <code>[${ene.join(', ')}]</code> (cada uno un diccionario o punto como se muestra) y radio ${radio}, muestra el resultado.`, `Create a function that counts how many enemies are near a player: it takes the player, the list of enemies and a radius, and counts the enemies whose squared distance to the player is <b>less than or equal to</b> the radius squared. With the player at (20, 20), enemies <code>[${ene.join(', ')}]</code> (each one a dictionary or point as shown) and radius ${radio}, show the result.`),
      code: `func contar_cerca(jugador, enemigos, radio):\n    var cuenta = 0\n    for e in enemigos:\n        var dx = e["x"] - jugador["x"]\n        var dy = e["y"] - jugador["y"]\n        if dx * dx + dy * dy <= radio * radio:\n            cuenta += 1\n    return cuenta\nvar jugador = {"x": 20, "y": 20}\nvar enemigos = [${ene.join(', ')}]\nprint(contar_cerca(jugador, enemigos, ${radio}))` };
  } },
  { id: 'f2d-22', difficulty: 'experto', title: L('El enemigo más cercano', 'The nearest enemy'), build: () => {
    const n = randInt(4, 6);
    // posiciones distintas en distancia al cuadrado para que no haya empates
    const usados = new Set(); const pts = [];
    while (pts.length < n) {
      const x = randInt(0, 60), y = randInt(0, 60);
      const d = (x - 30) * (x - 30) + (y - 30) * (y - 30);
      if (usados.has(d)) continue;
      usados.add(d); pts.push(`[${x}, ${y}]`);
    }
    return { prompt: L(`Crea una función que reciba un punto (px, py) y una lista de puntos <code>[x, y]</code>, y devuelva el <b>índice</b> del punto de la lista que esté más cerca (menor distancia al cuadrado). Muestra el resultado para (30, 30) y la lista <code>[${pts.join(', ')}]</code>.`, `Create a function that takes a point (px, py) and a list of <code>[x, y]</code> points, and returns the <b>index</b> of the point in the list that is closest (smallest squared distance). Show the result for (30, 30) and the list <code>[${pts.join(', ')}]</code>.`),
      code: `func mas_cercano(px, py, puntos):\n    var mejor = 0\n    var mejor_d = 999999\n    for i in range(puntos.size()):\n        var dx = puntos[i][0] - px\n        var dy = puntos[i][1] - py\n        var d = dx * dx + dy * dy\n        if d < mejor_d:\n            mejor_d = d\n            mejor = i\n    return mejor\nprint(mas_cercano(30, 30, [${pts.join(', ')}]))` };
  } },
  { id: 'f2d-23', difficulty: 'experto', title: L('Rebotar contra las paredes', 'Bouncing off the walls'), build: () => {
    const x = pickRandom([-4, 100, 604]), y = pickRandom([-3, 100, 403]);
    const vx = randInt(2, 9), vy = randInt(2, 9);
    return { prompt: L(`Crea una función que reciba una posición y una velocidad (diccionarios con <code>x</code> e <code>y</code>) y devuelva un diccionario con la velocidad corregida para una pantalla de 600×400: si la x se sale del rango 0–600, invierte la velocidad en x; si la y se sale del rango 0–400, invierte la velocidad en y. Con posición (${x}, ${y}) y velocidad (${vx}, ${vy}), muestra la x y luego la y del resultado, cada una en su línea.`, `Create a function that takes a position and a velocity (dictionaries with <code>x</code> and <code>y</code>) and returns a dictionary with the corrected velocity for a 600×400 screen: if x leaves the 0–600 range, reverse the x speed; if y leaves the 0–400 range, reverse the y speed. With position (${x}, ${y}) and velocity (${vx}, ${vy}), show the result's x and then its y, each on its own line.`),
      code: `func rebote(pos, vel):\n    var nx = vel["x"]\n    var ny = vel["y"]\n    if pos["x"] < 0 or pos["x"] > 600:\n        nx = -nx\n    if pos["y"] < 0 or pos["y"] > 400:\n        ny = -ny\n    return {"x": nx, "y": ny}\nvar r = rebote({"x": ${x}, "y": ${y}}, {"x": ${vx}, "y": ${vy}})\nprint(r["x"])\nprint(r["y"])` };
  } },

  // ---------------- maestro ----------------
  { id: 'f2d-24', difficulty: 'maestro', title: L('Simular una pelota rebotando', 'Simulating a bouncing ball'), build: () => {
    const y = randInt(0, 40), vy = randInt(0, 10), g = randInt(2, 5), frames = randInt(8, 14);
    return { prompt: L(`Crea una función que simule una pelota que rebota: recibe y, vy, la gravedad g y una cantidad de frames. En cada frame suma g a vy y luego vy a y; si y llega a 100 o más, deja y en 100 e invierte vy reduciéndolo a la mitad (recuerda que dividir entre enteros trunca). Devuelve y. Muestra el resultado con y = ${y}, vy = ${vy}, g = ${g} y ${frames} frames.`, `Create a function that simulates a bouncing ball: it takes y, vy, the gravity g and a number of frames. On each frame add g to vy and then vy to y; if y reaches 100 or more, set y to 100 and reverse vy halving it (remember that dividing integers truncates). Return y. Show the result with y = ${y}, vy = ${vy}, g = ${g} and ${frames} frames.`),
      code: `func simular(y, vy, g, frames):\n    for i in range(frames):\n        vy += g\n        y += vy\n        if y >= 100:\n            y = 100\n            vy = -vy / 2\n    return y\nprint(simular(${y}, ${vy}, ${g}, ${frames}))` };
  } },
  { id: 'f2d-25', difficulty: 'maestro', title: L('Contar colisiones con obstáculos', 'Counting collisions with obstacles'), build: () => {
    const n = randInt(4, 6);
    const obs = Array.from({ length: n }, () => `{"x": ${randInt(0, 120)}, "y": ${randInt(0, 120)}, "w": ${randInt(10, 40)}, "h": ${randInt(10, 40)}}`);
    return { prompt: L(`Crea una función que diga si dos rectángulos (diccionarios con <code>x</code>, <code>y</code>, <code>w</code>, <code>h</code>) se solapan, y otra que use la primera para contar con cuántos obstáculos choca un jugador. Con jugador <code>{x: 40, y: 40, w: 32, h: 32}</code> y obstáculos <code>[${obs.join(', ')}]</code>, muestra el resultado.`, `Create a function that tells whether two rectangles (dictionaries with <code>x</code>, <code>y</code>, <code>w</code>, <code>h</code>) overlap, and another that uses the first one to count how many obstacles a player collides with. With player <code>{x: 40, y: 40, w: 32, h: 32}</code> and obstacles <code>[${obs.join(', ')}]</code>, show the result.`),
      code: `func chocan(a, b):\n    return a["x"] < b["x"] + b["w"] and a["x"] + a["w"] > b["x"] and a["y"] < b["y"] + b["h"] and a["y"] + a["h"] > b["y"]\nfunc contar_choques(jugador, obstaculos):\n    var total = 0\n    for o in obstaculos:\n        if chocan(jugador, o):\n            total += 1\n    return total\nvar jugador = {"x": 40, "y": 40, "w": 32, "h": 32}\nvar obstaculos = [${obs.join(', ')}]\nprint(contar_choques(jugador, obstaculos))` };
  } },
  { id: 'f2d-26', difficulty: 'maestro', title: L('Perseguir al jugador', 'Chasing the player'), build: () => {
    const ex = randInt(0, 30), ey = randInt(0, 30), px = randInt(50, 90), py = randInt(50, 90), paso = randInt(3, 8);
    return { prompt: L(`Crea una función que acerque un valor a un destino avanzando como máximo un paso sin pasarse, y otra que mueva a un enemigo con ella en X y en Y en cada frame y cuente cuántos frames pasan hasta que alcance al jugador (misma x e y). Muestra el resultado con enemigo en (${ex}, ${ey}), jugador en (${px}, ${py}) y paso ${paso}.`, `Create a function that moves a value closer to a destination advancing at most one step without overshooting, and another that uses it to move an enemy in X and in Y on each frame and counts how many frames pass until it reaches the player (same x and y). Show the result with the enemy at (${ex}, ${ey}), the player at (${px}, ${py}) and step ${paso}.`),
      code: `func acercar(actual, destino, paso):\n    if abs(destino - actual) <= paso:\n        return destino\n    if destino > actual:\n        return actual + paso\n    return actual - paso\nfunc frames_para_alcanzar(ex, ey, px, py, paso):\n    var frames = 0\n    while ex != px or ey != py:\n        ex = acercar(ex, px, paso)\n        ey = acercar(ey, py, paso)\n        frames += 1\n    return frames\nprint(frames_para_alcanzar(${ex}, ${ey}, ${px}, ${py}, ${paso}))` };
  } },
  { id: 'f2d-27', difficulty: 'maestro', title: L('Trasladar todos los puntos con map', 'Translating all points with map'), build: () => {
    const n = randInt(3, 4);
    const xs = Array.from({ length: n }, () => randInt(0, 50));
    const dx = randInt(5, 20);
    return { prompt: L(`Crea una función que desplace una posición x sumándole ${dx}, y otra que use la primera para mover a la derecha a todo un grupo de enemigos (aplicándola a cada elemento de un array). Muestra el resultado para <code>[${xs.join(', ')}]</code>.`, `Create a function that shifts an x position by adding ${dx} to it, and another that uses it to move a whole group of enemies to the right (applying it to every element of an array). Show the result for <code>[${xs.join(', ')}]</code>.`),
      code: `func desplazar(x):\n    return x + ${dx}\nfunc desplazar_todos(xs):\n    return xs.map(desplazar)\nprint(desplazar_todos([${xs.join(', ')}]))` };
  } },
];

// ---------------- modo "Encuentra el error" ----------------
const BUG_FUNCIONES2D = {
  label: L('Funciones 2D', '2D functions'),
  items: [
    { id: 'bug-f2d-1', difficulty: 'facil', title: L('El personaje no se mueve', 'The character doesn\'t move'), prompt: L('Esta función debería retornar la nueva posición X, pero retorna la vieja. Corrígela para que <code>mover_x(10, 5)</code> imprima <code>15</code>.', 'This function should return the new X position, but it returns the old one. Fix it so that <code>mover_x(10, 5)</code> prints <code>15</code>.'), code: 'func mover_x(x, velocidad):\n    return x\nprint(mover_x(10, 5))', expected: '15' },
    { id: 'bug-f2d-2', difficulty: 'facil', title: L('Comparación al revés en el suelo', 'Backwards comparison on the ground'), prompt: L('Esta función debería decir si el personaje está en el suelo (<code>y</code> mayor o igual que <code>suelo</code>), pero la comparación está invertida. Corrígela para que imprima <code>true</code>.', 'This function should tell whether the character is on the ground (<code>y</code> greater than or equal to <code>suelo</code>), but the comparison is reversed. Fix it so that it prints <code>true</code>.'), code: 'func en_suelo(y, suelo):\n    return y <= suelo\nprint(en_suelo(310, 300))', expected: 'true' },
    { id: 'bug-f2d-3', difficulty: 'medio', title: L('Clamp que no limita', 'Clamp that doesn\'t limit'), prompt: L('Esta función debería devolver <code>100</code> cuando el valor se pasa del máximo, pero devuelve el valor sin limitar. Corrígela para que <code>limitar(250, 0, 100)</code> imprima <code>100</code>.', 'This function should return <code>100</code> when the value exceeds the maximum, but it returns the value unlimited. Fix it so that <code>limitar(250, 0, 100)</code> prints <code>100</code>.'), code: 'func limitar(valor, minimo, maximo):\n    if valor < minimo:\n        return minimo\n    if valor < maximo:\n        return maximo\n    return valor\nprint(limitar(250, 0, 100))', expected: '100' },
    { id: 'bug-f2d-4', difficulty: 'medio', title: L('Distancia sin elevar al cuadrado', 'Distance without squaring'), prompt: L('Esta función debería calcular la distancia al cuadrado entre dos puntos (<code>dx*dx + dy*dy</code>), pero suma <code>dx + dy</code>. Corrígela para que <code>dist_cuadrada(0, 0, 3, 4)</code> imprima <code>25</code>.', 'This function should calculate the squared distance between two points (<code>dx*dx + dy*dy</code>), but it adds <code>dx + dy</code>. Fix it so that <code>dist_cuadrada(0, 0, 3, 4)</code> prints <code>25</code>.'), code: 'func dist_cuadrada(x1, y1, x2, y2):\n    var dx = x2 - x1\n    var dy = y2 - y1\n    return dx + dy\nprint(dist_cuadrada(0, 0, 3, 4))', expected: '25' },
    { id: 'bug-f2d-5', difficulty: 'medio', title: L('Rebote que no rebota', 'Bounce that doesn\'t bounce'), prompt: L('Este enemigo debería invertir su velocidad al tocar el borde derecho (<code>x >= 600</code>), pero retorna la misma velocidad. Corrígelo para que imprima <code>-80</code>.', 'This enemy should reverse its speed when it touches the right edge (<code>x >= 600</code>), but it returns the same speed. Fix it so that it prints <code>-80</code>.'), code: 'func nueva_vel(x, vx):\n    if x <= 0 or x >= 600:\n        return vx\n    return vx\nprint(nueva_vel(610, 80))', expected: '-80' },
    { id: 'bug-f2d-6', difficulty: 'dificil', title: L('Colisión que solo mira el eje X', 'Collision that only checks the X axis'), prompt: L('Esta función debería detectar colisión entre dos rectángulos, pero ignora el eje Y y da un falso positivo. Corrígela para que imprima <code>false</code> (los rectángulos están a distinta altura).', 'This function should detect a collision between two rectangles, but it ignores the Y axis and gives a false positive. Fix it so that it prints <code>false</code> (the rectangles are at different heights).'), code: 'func chocan(a, b):\n    return a["x"] < b["x"] + b["w"] and a["x"] + a["w"] > b["x"]\nvar a = {"x": 0, "y": 0, "w": 10, "h": 10}\nvar b = {"x": 5, "y": 100, "w": 10, "h": 10}\nprint(chocan(a, b))', expected: 'false' },
    { id: 'bug-f2d-7', difficulty: 'dificil', title: L('Gravedad que no se acumula', 'Gravity that doesn\'t accumulate'), prompt: L('Esta función debería simular 3 frames de caída (cada frame: <code>vy += g</code> y luego <code>y += vy</code>), pero la velocidad se reinicia en cada vuelta. Corrígela para que imprima <code>24</code>.', 'This function should simulate 3 frames of falling (each frame: <code>vy += g</code> and then <code>y += vy</code>), but the speed is reset on every loop iteration. Fix it so that it prints <code>24</code>.'), code: 'func caer(y, vy, g, frames):\n    for i in range(frames):\n        var v = vy + g\n        y += v\n    return y\nprint(caer(0, 0, 4, 3))', expected: '24' },
    { id: 'bug-f2d-8', difficulty: 'experto', title: L('Se pasa del objetivo', 'Overshooting the target'), prompt: L('Esta función debería acercar <code>actual</code> a <code>destino</code> de a <code>paso</code>, pero nunca se detiene en el destino y se pasa. Corrígela para que <code>acercar(98, 100, 5)</code> imprima <code>100</code>.', 'This function should move <code>actual</code> toward <code>destino</code> in steps of <code>paso</code>, but it never stops at the target and overshoots. Fix it so that <code>acercar(98, 100, 5)</code> prints <code>100</code>.'), code: 'func acercar(actual, destino, paso):\n    if destino > actual:\n        return actual + paso\n    return actual - paso\nprint(acercar(98, 100, 5))', expected: '100' },
  ]
};

// ---------------- modo "Predice la salida" ----------------
const PREDICT_FUNCIONES2D = {
  label: L('Funciones 2D', '2D functions'),
  items: [
    { id: 'predict-f2d-1', difficulty: 'facil', title: L('Mover en X', 'Move on X'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'func mover_x(x, v):\n    return x + v\nvar x = 10\nx = mover_x(x, 5)\nx = mover_x(x, 5)\nprint(x)', options: ['15', '20', '10', '25'], answerIndex: 1 },
    { id: 'predict-f2d-2', difficulty: 'facil', title: L('Invertir velocidad', 'Reversing speed'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'func rebotar(v):\n    return -v\nprint(rebotar(-30))', options: ['-30', '30', '0', 'Error'], answerIndex: 1 },
    { id: 'predict-f2d-3', difficulty: 'medio', title: 'Clamp', prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'func limitar(v, mn, mx):\n    if v < mn:\n        return mn\n    if v > mx:\n        return mx\n    return v\nprint(limitar(-20, 0, 100))\nprint(limitar(50, 0, 100))', options: ['-20\n50', '0\n50', '0\n100', '-20\n100'], answerIndex: 1 },
    { id: 'predict-f2d-4', difficulty: 'medio', title: L('Distancia al cuadrado', 'Squared distance'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'func d2(x1, y1, x2, y2):\n    var dx = x2 - x1\n    var dy = y2 - y1\n    return dx * dx + dy * dy\nprint(d2(1, 1, 4, 5))', options: ['7', '25', '5', '12'], answerIndex: 1 },
    { id: 'predict-f2d-5', difficulty: 'medio', title: L('Diccionarios por referencia', 'Dictionaries by reference'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'func subir(p):\n    p["y"] -= 10\nvar pos = {"x": 5, "y": 50}\nsubir(pos)\nsubir(pos)\nprint(pos["y"])', options: ['50', '40', '30', 'Error'], answerIndex: 2 },
    { id: 'predict-f2d-6', difficulty: 'dificil', title: L('Gravedad acumulada', 'Accumulated gravity'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'func caer(y, vy, g, frames):\n    for i in range(frames):\n        vy += g\n        y += vy\n    return y\nprint(caer(0, 0, 2, 4))', options: ['8', '20', '10', '16'], answerIndex: 1 },
    { id: 'predict-f2d-7', difficulty: 'dificil', title: L('Rebote en el borde', 'Bounce at the edge'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'func paso(x, vx):\n    x += vx\n    if x >= 100 or x <= 0:\n        vx = -vx\n    return [x, vx]\nvar r = paso(95, 10)\nprint(r[0])\nprint(r[1])', options: ['105\n10', '105\n-10', '95\n-10', '100\n-10'], answerIndex: 1 },
    { id: 'predict-f2d-8', difficulty: 'experto', title: L('División entera en el rebote', 'Integer division in the bounce'), prompt: L('¿Qué imprime este código? (recuerda: <code>/</code> entre enteros trunca)', 'What does this code print? (remember: <code>/</code> between integers truncates)'), code: 'func rebote(vy):\n    return -vy / 2\nprint(rebote(15))', options: ['-7.5', '-7', '-8', '7'], answerIndex: 1 },
  ]
};
