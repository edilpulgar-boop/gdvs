// ---- banco de ejercicios: "Vector2 y matemática" ----
// Práctica de Vector2 (posición, velocidad, dirección) y de las funciones
// matemáticas más usadas en juegos 2D: sqrt, pow, clamp, lerp, sign,
// move_toward, sin/cos...
//
// Se carga ANTES de exercises-bug.js / exercises-predict.js / exercises.js,
// que lo registran como tema "vector2" en cada modo. Los resultados se
// eligen para que sean exactos (triángulos 3-4-5, múltiplos de 0.5, etc.) y
// así la salida sea idéntica a la de Godot.

const V2_TRIPLES = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17]];
const v2Triple = () => {
  const [a, b, c] = pickRandom(V2_TRIPLES);
  return { a, b, c, sx: pickRandom([1, -1]), sy: pickRandom([1, -1]) };
};

// triángulos cuya hipotenusa divide limpio (3/5 = 0.6, 8/10 = 0.8, 12/15 = 0.8...)
// para que normalized() / limit_length() den decimales exactos
const v2TripleExacto = () => {
  const [a, b, c] = pickRandom([[3, 4, 5], [6, 8, 10], [9, 12, 15]]);
  return { a, b, c, sx: pickRandom([1, -1]), sy: pickRandom([1, -1]) };
};

const v2NoCero = (lo, hi) => { let v; do { v = randInt(lo, hi); } while (v === 0); return v; };   // evita el cero negativo (-0.0)

const vector2Generators = [
  // ---------------- fácil ----------------
  { id: 'v2-1', difficulty: 'facil', title: L('Crear un Vector2', 'Creating a Vector2'), build: () => {
    const x = randInt(-50, 200), y = randInt(-50, 200);
    return { prompt: L(`Guarda una posición con las coordenadas x = ${x} e y = ${y} (como vector 2D) en una variable <code>pos</code> y muéstrala.`, `Store a position with coordinates x = ${x} and y = ${y} (as a 2D vector) in a variable <code>pos</code> and show it.`),
      code: `var pos = Vector2(${x}, ${y})\nprint(pos)` };
  } },
  { id: 'v2-2', difficulty: 'facil', title: L('Leer x e y', 'Reading x and y'), build: () => {
    const x = randInt(1, 99), y = randInt(1, 99);
    return { prompt: L(`Guarda una posición 2D con x = ${x} e y = ${y}. Muestra su componente x y luego su componente y, cada una en su propia línea.`, `Store a 2D position with x = ${x} and y = ${y}. Show its x component and then its y component, each on its own line.`),
      code: `var pos = Vector2(${x}, ${y})\nprint(pos.x)\nprint(pos.y)` };
  } },
  { id: 'v2-3', difficulty: 'facil', title: L('Sumar vectores', 'Adding vectors'), build: () => {
    const a = [randInt(-20, 50), randInt(-20, 50)], b = [randInt(-20, 50), randInt(-20, 50)];
    return { prompt: L(`Crea dos vectores 2D: <code>a</code> = (${a}) y <code>b</code> = (${b}). Muestra su suma.`, `Create two 2D vectors: <code>a</code> = (${a}) and <code>b</code> = (${b}). Show their sum.`),
      code: `var a = Vector2(${a})\nvar b = Vector2(${b})\nprint(a + b)` };
  } },
  { id: 'v2-4', difficulty: 'facil', title: L('Multiplicar por un número', 'Multiplying by a number'), build: () => {
    const v = [randInt(-9, 9), randInt(-9, 9)], k = randInt(2, 6);
    return { prompt: L(`Muestra el vector 2D (${v}) multiplicado por ${k}.`, `Show the 2D vector (${v}) multiplied by ${k}.`),
      code: `print(Vector2(${v}) * ${k})` };
  } },
  { id: 'v2-5', difficulty: 'facil', title: L('Constantes de dirección', 'Direction constants'), build: () => {
    const d = pickRandom(['UP', 'DOWN', 'LEFT', 'RIGHT']), k = randInt(2, 9) * 10;
    return { prompt: L(`Muestra el desplazamiento de ${k} unidades en la dirección <code>${d}</code> (usa la constante de dirección que ofrece el motor para ${d} y multiplícala).`, `Show the displacement of ${k} units in the <code>${d}</code> direction (use the direction constant the engine offers for ${d} and multiply it).`),
      code: `print(Vector2.${d} * ${k})` };
  } },
  { id: 'v2-6', difficulty: 'facil', title: L('Modificar un componente', 'Modifying a component'), build: () => {
    const x = randInt(0, 100), y = randInt(0, 100), n = randInt(5, 30);
    return { prompt: L(`Guarda una posición 2D con x = ${x} e y = ${y}. Súmale ${n} solo a su componente x (modificándola directamente) y muestra la posición.`, `Store a 2D position with x = ${x} and y = ${y}. Add ${n} to its x component only (modifying it directly) and show the position.`),
      code: `var pos = Vector2(${x}, ${y})\npos.x += ${n}\nprint(pos)` };
  } },

  // ---------------- medio ----------------
  { id: 'v2-7', difficulty: 'medio', title: L('Largo de un vector', 'Length of a vector'), build: () => {
    const t = v2Triple();
    return { prompt: L(`Muestra el largo (la magnitud) del vector 2D (${t.a * t.sx}, ${t.b * t.sy}).`, `Show the length (magnitude) of the 2D vector (${t.a * t.sx}, ${t.b * t.sy}).`),
      code: `print(Vector2(${t.a * t.sx}, ${t.b * t.sy}).length())` };
  } },
  { id: 'v2-8', difficulty: 'medio', title: L('Distancia entre dos puntos', 'Distance between two points'), build: () => {
    const t = v2Triple(), x = randInt(0, 50), y = randInt(0, 50);
    return { prompt: L(`Crea dos puntos 2D: <code>a</code> = (${x}, ${y}) y <code>b</code> = (${x + t.a}, ${y + t.b}). Muestra la distancia entre ellos.`, `Create two 2D points: <code>a</code> = (${x}, ${y}) and <code>b</code> = (${x + t.a}, ${y + t.b}). Show the distance between them.`),
      code: `var a = Vector2(${x}, ${y})\nvar b = Vector2(${x + t.a}, ${y + t.b})\nprint(a.distance_to(b))` };
  } },
  { id: 'v2-9', difficulty: 'medio', title: L('Normalizar', 'Normalizing'), build: () => {
    const t = v2TripleExacto();
    return { prompt: L(`Muestra el vector 2D (${t.a * t.sx}, ${t.b * t.sy}) normalizado (el mismo vector, pero con largo 1).`, `Show the 2D vector (${t.a * t.sx}, ${t.b * t.sy}) normalized (the same vector, but with length 1).`),
      code: `print(Vector2(${t.a * t.sx}, ${t.b * t.sy}).normalized())` };
  } },
  { id: 'v2-10', difficulty: 'medio', title: L('Producto punto', 'Dot product'), build: () => {
    const a = [v2NoCero(-5, 9), v2NoCero(-5, 9)], b = [v2NoCero(-5, 9), v2NoCero(-5, 9)];
    return { prompt: L(`Muestra el producto escalar (producto punto) de los vectores 2D (${a}) y (${b}).`, `Show the dot product of the 2D vectors (${a}) and (${b}).`),
      code: `print(Vector2(${a}).dot(Vector2(${b})))` };
  } },
  { id: 'v2-11', difficulty: 'medio', title: L('Mover con delta', 'Moving with delta'), build: () => {
    const p = [randInt(0, 100), randInt(0, 100)], v = [randInt(-40, 40), randInt(-40, 40)];
    return { prompt: L(`Crea una posición <code>pos</code> = (${p}) y una velocidad <code>vel</code> = (${v}), con un <code>delta</code> de 0.5. Mueve la posición según la velocidad y el delta (pos aumenta en vel × delta) y muéstrala.`, `Create a position <code>pos</code> = (${p}) and a velocity <code>vel</code> = (${v}), with a <code>delta</code> of 0.5. Move the position according to the velocity and the delta (pos increases by vel × delta) and show it.`),
      code: `var pos = Vector2(${p})\nvar vel = Vector2(${v})\nvar delta = 0.5\npos += vel * delta\nprint(pos)` };
  } },
  { id: 'v2-12', difficulty: 'medio', title: L('Función mover', 'The mover function'), build: () => {
    const p = [randInt(0, 100), randInt(0, 100)], v = [randInt(-30, 30), randInt(-30, 30)];
    return { prompt: L(`Crea una función que reciba una posición, una velocidad y un delta, y devuelva la nueva posición después de moverse. Muestra el resultado con posición (${p}), velocidad (${v}) y delta 0.5.`, `Create a function that takes a position, a velocity and a delta, and returns the new position after moving. Show the result with position (${p}), velocity (${v}) and delta 0.5.`),
      code: `func mover(pos, vel, delta):\n    return pos + vel * delta\nprint(mover(Vector2(${p}), Vector2(${v}), 0.5))` };
  } },
  { id: 'v2-13', difficulty: 'medio', title: L('Vector2 se copia (tipo valor)', 'Vector2 is copied (value type)'), build: () => {
    const x = randInt(1, 9), y = randInt(1, 9), n = randInt(50, 99);
    return { prompt: L(`Crea un vector <code>a</code> = (${x}, ${y}), asigna <code>b = a</code>, cambia la x de <code>b</code> a ${n} y muestra <code>a</code> y luego <code>b</code>. (Un vector 2D se copia al asignarse: cambiar <code>b</code> no cambia <code>a</code>.)`, `Create a vector <code>a</code> = (${x}, ${y}), assign <code>b = a</code>, change <code>b</code>'s x to ${n} and show <code>a</code> and then <code>b</code>. (A 2D vector is copied on assignment: changing <code>b</code> does not change <code>a</code>.)`),
      code: `var a = Vector2(${x}, ${y})\nvar b = a\nb.x = ${n}\nprint(a)\nprint(b)` };
  } },
  { id: 'v2-14', difficulty: 'medio', title: L('Raíz y potencia', 'Square root and power'), build: () => {
    const n = randInt(2, 15), e = randInt(2, 8);
    return { prompt: L(`Muestra la raíz cuadrada de ${n * n} y luego 2 elevado a ${e}, cada una en su propia línea.`, `Show the square root of ${n * n} and then 2 raised to the power ${e}, each on its own line.`),
      code: `print(sqrt(${n * n}))\nprint(pow(2, ${e}))` };
  } },
  { id: 'v2-15', difficulty: 'medio', title: L('Limitar con clamp', 'Limiting with clamp'), build: () => {
    const v = pickRandom([-40, 5, 70, 130, 400]);
    return { prompt: L(`Muestra el valor ${v} limitado al rango de 0 a 100 (si se pasa, queda en el extremo).`, `Show the value ${v} limited to the range 0 to 100 (if it goes beyond, it stays at the end).`),
      code: `print(clamp(${v}, 0, 100))` };
  } },
  { id: 'v2-16', difficulty: 'medio', title: L('Interpolar con lerp', 'Interpolating with lerp'), build: () => {
    const a = randInt(0, 50), m = randInt(2, 20), t = pickRandom([0.25, 0.5, 0.75]);
    return { prompt: L(`Muestra la interpolación lineal entre ${a} y ${a + m * 4} con un factor de ${t} (el punto que está al ${t * 100}% del camino entre ambos).`, `Show the linear interpolation between ${a} and ${a + m * 4} with a factor of ${t} (the point that is ${t * 100}% of the way between them).`),
      code: `print(lerp(${a}, ${a + m * 4}, ${t}))` };
  } },
  { id: 'v2-17', difficulty: 'medio', title: L('Signo de un número', 'Sign of a number'), build: () => {
    const v = pickRandom([-250, -3, 0, 7, 90]);
    return { prompt: L(`Muestra el signo de ${v}: -1 si es negativo, 0 si es cero o 1 si es positivo.`, `Show the sign of ${v}: -1 if negative, 0 if zero or 1 if positive.`),
      code: `print(sign(${v}))` };
  } },

  // ---------------- difícil ----------------
  { id: 'v2-18', difficulty: 'dificil', title: L('Acercarse sin pasarse (números)', 'Approaching without overshooting (numbers)'), build: () => {
    const a = randInt(0, 40), b = randInt(60, 100), paso = randInt(5, 15);
    return { prompt: L(`Muestra el resultado de acercar ${a} hacia ${b} avanzando ${paso} unidades (sin pasarse del destino), y luego el de acercar ${b - 2} hacia ${b} con el mismo paso. Cada resultado en su propia línea.`, `Show the result of moving ${a} toward ${b} by ${paso} units (without overshooting the target), and then the result of moving ${b - 2} toward ${b} with the same step. Each result on its own line.`),
      code: `print(move_toward(${a}, ${b}, ${paso}))\nprint(move_toward(${b - 2}, ${b}, ${paso}))` };
  } },
  { id: 'v2-19', difficulty: 'dificil', title: L('¿Está cerca?', 'Is it close?'), build: () => {
    const a = [randInt(0, 30), randInt(0, 30)], b = [randInt(0, 30), randInt(0, 30)], r = randInt(8, 25);
    return { prompt: L(`Crea una función que reciba dos puntos 2D y un radio, y diga si están a una distancia menor o igual que el radio (comparando distancias al cuadrado, sin raíz). Muestra el resultado para (${a}), (${b}) y radio ${r}.`, `Create a function that takes two 2D points and a radius, and tells whether they are at a distance less than or equal to the radius (comparing squared distances, without a square root). Show the result for (${a}), (${b}) and radius ${r}.`),
      code: `func esta_cerca(a, b, radio):\n    return a.distance_squared_to(b) <= radio * radio\nprint(esta_cerca(Vector2(${a}), Vector2(${b}), ${r}))` };
  } },
  { id: 'v2-20', difficulty: 'dificil', title: L('Perseguir al jugador', 'Chasing the player'), build: () => {
    const m = randInt(3, 8), f = randInt(1, m);
    return { prompt: L(`Un enemigo empieza en (0, 0) y el jugador está en (${3 * m}, ${4 * m}). En cada frame el enemigo avanza 5 unidades hacia el jugador sin pasarse. Repite ${f} ${f === 1 ? 'frame' : 'frames'} con un bucle y muestra la posición del enemigo.`, `An enemy starts at (0, 0) and the player is at (${3 * m}, ${4 * m}). On each frame the enemy moves 5 units toward the player without overshooting. Repeat ${f} ${f === 1 ? 'frame' : 'frames'} with a loop and show the enemy's position.`),
      code: `var enemigo = Vector2(0, 0)\nvar jugador = Vector2(${3 * m}, ${4 * m})\nfor i in range(${f}):\n    enemigo = enemigo.move_toward(jugador, 5)\nprint(enemigo)` };
  } },
  { id: 'v2-21', difficulty: 'dificil', title: L('Rebotar contra el suelo', 'Bouncing off the ground'), build: () => {
    const v = [randInt(-9, 9), randInt(1, 9)];
    return { prompt: L(`Una pelota cae con velocidad (${v}) (y positivo es hacia abajo). Muestra su velocidad después de rebotar contra el suelo (una superficie horizontal con normal hacia arriba).`, `A ball falls with velocity (${v}) (positive y is downward). Show its velocity after bouncing off the ground (a horizontal surface with an upward normal).`),
      code: `var vel = Vector2(${v})\nprint(vel.bounce(Vector2.UP))` };
  } },
  { id: 'v2-22', difficulty: 'dificil', title: L('Girar un vector', 'Rotating a vector'), build: () => {
    const v = [randInt(1, 9), randInt(1, 9)], q = pickRandom([1, 2, 3]);
    return { prompt: L(`Gira el vector (${v}) ${q * 90}° (convierte los grados a radianes) y redondea el resultado componente a componente para absorber los errores de decimales. Muéstralo.`, `Rotate the vector (${v}) by ${q * 90}° (convert degrees to radians) and round the result component by component to absorb decimal errors. Show it.`),
      code: `print(Vector2(${v}).rotated(deg_to_rad(${q * 90})).round())` };
  } },
  { id: 'v2-23', difficulty: 'dificil', title: L('Limitar la velocidad', 'Limiting the speed'), build: () => {
    const t = v2TripleExacto(), k = randInt(2, 4);
    return { prompt: L(`La velocidad máxima de un personaje es 5. Muestra el vector (${t.a * k * t.sx}, ${t.b * k * t.sy}) con su largo limitado a 5.`, `A character's maximum speed is 5. Show the vector (${t.a * k * t.sx}, ${t.b * k * t.sy}) with its length limited to 5.`),
      code: `print(Vector2(${t.a * k * t.sx}, ${t.b * k * t.sy}).limit_length(5))` };
  } },
  { id: 'v2-24', difficulty: 'dificil', title: L('Ángulo en grados', 'Angle in degrees'), build: () => {
    const [v] = pickRandom([[[4, 4], 45], [[0, 7], 90], [[-5, 0], 180], [[3, -3], -45]]);
    return { prompt: L(`Muestra el ángulo del vector (${v}) en grados, redondeado al entero más cercano.`, `Show the angle of the vector (${v}) in degrees, rounded to the nearest integer.`),
      code: `print(round(rad_to_deg(Vector2(${v}).angle())))` };
  } },

  // ---------------- experto ----------------
  { id: 'v2-25', difficulty: 'experto', title: L('Centro de un grupo', 'Center of a group'), build: () => {
    const n = pickRandom([2, 4]);
    const pts = Array.from({ length: n }, () => `Vector2(${randInt(0, 20)}, ${randInt(0, 20)})`);
    return { prompt: L(`Crea una función que reciba un array de puntos 2D y devuelva su centro (el promedio: suma de todos los vectores dividida entre la cantidad). Muestra el resultado para <code>[${pts.join(', ')}]</code>.`, `Create a function that takes an array of 2D points and returns their center (the average: the sum of all vectors divided by their count). Show the result for <code>[${pts.join(', ')}]</code>.`),
      code: `func centro(puntos):\n    var total = Vector2(0, 0)\n    for p in puntos:\n        total += p\n    return total / puntos.size()\nprint(centro([${pts.join(', ')}]))` };
  } },
  { id: 'v2-26', difficulty: 'experto', title: L('Contar enemigos cercanos', 'Counting nearby enemies'), build: () => {
    const n = randInt(4, 6), r = randInt(8, 18);
    const ene = Array.from({ length: n }, () => `Vector2(${randInt(0, 40)}, ${randInt(0, 40)})`);
    return { prompt: L(`Crea una función que reciba un jugador, una lista de enemigos y un radio, y cuente cuántos enemigos están a una distancia menor o igual que el radio del jugador. Con jugador en (20, 20), enemigos <code>[${ene.join(', ')}]</code> y radio ${r}, muestra el resultado.`, `Create a function that takes a player, a list of enemies and a radius, and counts how many enemies are at a distance less than or equal to the radius from the player. With the player at (20, 20), enemies <code>[${ene.join(', ')}]</code> and radius ${r}, show the result.`),
      code: `func contar_cerca(jugador, enemigos, radio):\n    var cuenta = 0\n    for e in enemigos:\n        if jugador.distance_to(e) <= radio:\n            cuenta += 1\n    return cuenta\nvar enemigos = [${ene.join(', ')}]\nprint(contar_cerca(Vector2(20, 20), enemigos, ${r}))` };
  } },
  { id: 'v2-27', difficulty: 'experto', title: L('Función que mueve y limita', 'Function that moves and limits'), build: () => {
    const p = [randInt(0, 100), randInt(0, 100)], v = [randInt(-80, 80), randInt(-80, 80)];
    return { prompt: L(`Crea una función que reciba una posición, una velocidad y un delta, calcule la nueva posición y la deje dentro de una pantalla de 100×100 (limitando cada componente entre 0 y 100). Muestra el resultado con posición (${p}), velocidad (${v}) y delta 1.`, `Create a function that takes a position, a velocity and a delta, computes the new position and keeps it inside a 100×100 screen (limiting each component between 0 and 100). Show the result with position (${p}), velocity (${v}) and delta 1.`),
      code: `func mover_limitado(pos, vel, delta):\n    var nueva = pos + vel * delta\n    return nueva.clamp(Vector2(0, 0), Vector2(100, 100))\nprint(mover_limitado(Vector2(${p}), Vector2(${v}), 1))` };
  } },
  { id: 'v2-28', difficulty: 'experto', title: L('Disparo en dirección al objetivo', 'Shooting toward the target'), build: () => {
    const m = randInt(2, 5), frames = randInt(2, 4);
    return { prompt: L(`Una bala sale de (0, 0) hacia el objetivo (${3 * m}, ${4 * m}). Calcula el vector unitario que apunta desde el origen hacia el objetivo y mueve la bala ${frames} frames, avanzando 10 unidades por frame en esa dirección. Muestra la posición de la bala.`, `A bullet leaves (0, 0) toward the target (${3 * m}, ${4 * m}). Compute the unit vector pointing from the origin to the target and move the bullet ${frames} frames, advancing 10 units per frame in that direction. Show the bullet's position.`),
      code: `var origen = Vector2(0, 0)\nvar objetivo = Vector2(${3 * m}, ${4 * m})\nvar dir = origen.direction_to(objetivo)\nvar bala = origen\nfor i in range(${frames}):\n    bala += dir * 10\nprint(bala)` };
  } },

  // ---------------- maestro ----------------
  { id: 'v2-29', difficulty: 'maestro', title: L('Pelota que rebota en la pantalla', 'Ball bouncing on the screen'), build: () => {
    const p = [randInt(10, 40), randInt(10, 40)], v = [randInt(5, 12) * pickRandom([1, -1]), randInt(5, 12) * pickRandom([1, -1])], f = randInt(8, 14);
    return { prompt: L(`Crea una función que simule una pelota en una pantalla de 50×50: recibe posición, velocidad y frames. En cada frame suma la velocidad a la posición; si la x se sale del rango 0–50 invierte la velocidad en x, y si la y se sale invierte la velocidad en y. Devuelve la posición final. Muestra el resultado con posición (${p}), velocidad (${v}) y ${f} frames.`, `Create a function that simulates a ball on a 50×50 screen: it takes position, velocity and frames. On each frame add the velocity to the position; if x leaves the 0–50 range reverse the x velocity, and if y leaves it reverse the y velocity. Return the final position. Show the result with position (${p}), velocity (${v}) and ${f} frames.`),
      code: `func simular(pos, vel, frames):\n    for i in range(frames):\n        pos += vel\n        if pos.x < 0 or pos.x > 50:\n            vel.x = -vel.x\n        if pos.y < 0 or pos.y > 50:\n            vel.y = -vel.y\n    return pos\nprint(simular(Vector2(${p}), Vector2(${v}), ${f}))` };
  } },
  { id: 'v2-30', difficulty: 'maestro', title: L('¿En cuántos frames lo alcanza?', 'In how many frames does it catch up?'), build: () => {
    let m, paso;
    do { m = randInt(3, 9); paso = pickRandom([3, 4, 6, 7]); } while ((5 * m) % paso === 0);
    return { prompt: L(`Un enemigo parte de (0, 0) y persigue al jugador, quieto en (${3 * m}, ${4 * m}), avanzando ${paso} unidades por frame hacia él sin pasarse. Crea una función que cuente los frames necesarios hasta que el enemigo alcance exactamente al jugador y devuelva la cuenta. Muéstrala.`, `An enemy starts at (0, 0) and chases the player, standing still at (${3 * m}, ${4 * m}), moving ${paso} units per frame toward it without overshooting. Create a function that counts the frames needed until the enemy reaches the player exactly and returns the count. Show it.`),
      code: `func frames_hasta_alcanzar(enemigo, jugador, paso):\n    var frames = 0\n    while enemigo != jugador:\n        enemigo = enemigo.move_toward(jugador, paso)\n        frames += 1\n    return frames\nprint(frames_hasta_alcanzar(Vector2(0, 0), Vector2(${3 * m}, ${4 * m}), ${paso}))` };
  } },
  { id: 'v2-31', difficulty: 'maestro', title: L('Rebote con la normal de una pared', 'Bouncing off a wall\'s normal'), build: () => {
    const v = [randInt(-9, -1), randInt(-9, 9)];
    return { prompt: L(`Una pelota con velocidad (${v}) choca contra una pared vertical a su izquierda (la normal de la pared apunta hacia la derecha). Crea una función que reciba la velocidad, la normal y un factor de pérdida, y devuelva la velocidad reflejada multiplicada por ese factor. Muestra el resultado con la velocidad (${v}), esa normal y un factor de 0.5.`, `A ball with velocity (${v}) hits a vertical wall to its left (the wall's normal points to the right). Create a function that takes the velocity, the normal and a loss factor, and returns the reflected velocity multiplied by that factor. Show the result with velocity (${v}), that normal and a factor of 0.5.`),
      code: `func rebotar(vel, normal, perdida):\n    return vel.bounce(normal) * perdida\nprint(rebotar(Vector2(${v}), Vector2.RIGHT, 0.5))` };
  } },
];

// ---------------- modo "Encuentra el error" ----------------
const BUG_VECTOR2 = {
  label: L('Vector2 y matemática', 'Vector2 and math'),
  items: [
    { id: 'bug-v2-1', difficulty: 'facil', title: L('Solo suma la x', 'Only adds x'), prompt: L('Se quiere imprimir la suma de los dos vectores, pero solo se suman las x. Corrígelo para que imprima <code>(4.0, 6.0)</code>.', 'The goal is to print the sum of the two vectors, but only the x values are added. Fix it so that it prints <code>(4.0, 6.0)</code>.'), code: 'var a = Vector2(1, 2)\nvar b = Vector2(3, 4)\nprint(a.x + b.x)', expected: '(4.0, 6.0)' },
    { id: 'bug-v2-2', difficulty: 'facil', title: L('Largo al cuadrado', 'Squared length'), prompt: L('Se quiere el largo del vector (<code>5.0</code>), pero el método usado entrega el largo al cuadrado. Corrígelo.', 'The goal is the length of the vector (<code>5.0</code>), but the method used returns the squared length. Fix it.'), code: 'print(Vector2(3, 4).length_squared())', expected: '5.0' },
    { id: 'bug-v2-3', difficulty: 'medio', title: L('Los argumentos de clamp', 'The clamp arguments'), prompt: L('Se quiere limitar el valor 15 al rango de 0 a 10, pero los argumentos de <code>clamp(valor, min, max)</code> están en otro orden. Corrígelo para que imprima <code>10</code>.', 'The goal is to limit the value 15 to the range 0 to 10, but the arguments of <code>clamp(valor, min, max)</code> are in a different order. Fix it so that it prints <code>10</code>.'), code: 'print(clamp(0, 15, 10))', expected: '10' },
    { id: 'bug-v2-4', difficulty: 'medio', title: L('Velocidad sin normalizar', 'Speed without normalizing'), prompt: L('El personaje debería moverse 10 unidades en la dirección del vector, pero se multiplica el vector sin normalizar. Corrígelo para que imprima <code>(6.0, 8.0)</code>.', 'The character should move 10 units in the direction of the vector, but the vector is multiplied without being normalized. Fix it so that it prints <code>(6.0, 8.0)</code>.'), code: 'var dir = Vector2(3, 4)\nprint(dir * 10)', expected: '(6.0, 8.0)' },
    { id: 'bug-v2-5', difficulty: 'medio', title: L('La función no devuelve nada', 'The function returns nothing'), prompt: L('Se quiere mover <code>p</code> en <code>(1, 1)</code>, pero un Vector2 se copia al pasarlo a la función, así que <code>p</code> no cambia. Corrígelo (retorna el resultado y guárdalo) para que imprima <code>(1.0, 1.0)</code>.', 'The goal is to move <code>p</code> by <code>(1, 1)</code>, but a Vector2 is copied when passed to the function, so <code>p</code> doesn\'t change. Fix it (return the result and store it) so that it prints <code>(1.0, 1.0)</code>.'), code: 'func mover(pos, vel):\n    pos += vel\nvar p = Vector2(0, 0)\nmover(p, Vector2(1, 1))\nprint(p)', expected: '(1.0, 1.0)' },
    { id: 'bug-v2-6', difficulty: 'dificil', title: L('Grados donde van radianes', 'Degrees where radians belong'), prompt: L('Se quiere el coseno de 60°, que es <code>0.5</code>, pero <code>cos()</code> recibe radianes. Corrígelo.', 'The goal is the cosine of 60°, which is <code>0.5</code>, but <code>cos()</code> takes radians. Fix it.'), code: 'print(cos(60))', expected: '0.5' },
    { id: 'bug-v2-7', difficulty: 'dificil', title: L('Dirección al revés', 'Backwards direction'), prompt: L('El enemigo debería calcular la dirección hacia el jugador (que está abajo, a <code>(0, 10)</code>), pero la calcula al revés. Corrígelo para que imprima <code>(0.0, 1.0)</code>.', 'The enemy should compute the direction toward the player (who is below, at <code>(0, 10)</code>), but it computes it backwards. Fix it so that it prints <code>(0.0, 1.0)</code>.'), code: 'var enemigo = Vector2(0, 0)\nvar jugador = Vector2(0, 10)\nprint(jugador.direction_to(enemigo))', expected: '(0.0, 1.0)' },
    { id: 'bug-v2-8', difficulty: 'experto', title: L('División entera', 'Integer division'), prompt: L('Se quiere el promedio decimal <code>3.5</code>, pero entre dos enteros <code>/</code> trunca. Corrígelo.', 'The goal is the decimal average <code>3.5</code>, but between two integers <code>/</code> truncates. Fix it.'), code: 'print(7 / 2)', expected: '3.5' },
  ]
};

// ---------------- modo "Predice la salida" ----------------
const PREDICT_VECTOR2 = {
  label: L('Vector2 y matemática', 'Vector2 and math'),
  items: [
    { id: 'predict-v2-1', difficulty: 'facil', title: L('Multiplicar un vector', 'Multiplying a vector'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'print(Vector2(1, 2) * 3)', options: ['(3.0, 2.0)', '(3.0, 6.0)', '9', '(1.0, 6.0)'], answerIndex: 1 },
    { id: 'predict-v2-2', difficulty: 'facil', title: L('Constantes', 'Constants'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'print(Vector2.RIGHT + Vector2.UP * 2)', options: ['(1.0, 2.0)', '(-1.0, 2.0)', '(1.0, -2.0)', '(3.0, 0.0)'], answerIndex: 2 },
    { id: 'predict-v2-3', difficulty: 'medio', title: L('Largo', 'Length'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'print(Vector2(6, 8).length())', options: ['14.0', '10.0', '100.0', '48.0'], answerIndex: 1 },
    { id: 'predict-v2-4', difficulty: 'medio', title: L('Se copia, no se enlaza', 'Copied, not linked'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'var a = Vector2(1, 2)\nvar b = a\nb.x = 9\nprint(a)', options: ['(9.0, 2.0)', '(1.0, 2.0)', '(9.0, 9.0)', 'Error'], answerIndex: 1 },
    { id: 'predict-v2-5', difficulty: 'medio', title: L('clamp y sign', 'clamp and sign'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'print(clamp(-5, 0, 10) + sign(-8))', options: ['-13', '-1', '1', '5'], answerIndex: 1 },
    { id: 'predict-v2-6', difficulty: 'dificil', title: L('Una función no cambia el original', 'A function doesn\'t change the original'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'func mover(p):\n    p.x += 100\nvar pos = Vector2(0, 0)\nmover(pos)\nprint(pos)', options: ['(100.0, 0.0)', '(0.0, 0.0)', '(0.0, 100.0)', 'null'], answerIndex: 1 },
    { id: 'predict-v2-7', difficulty: 'dificil', title: L('Entero contra decimal', 'Integer versus float'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'print(7 / 2)\nprint(7 / 2.0)', options: ['3\n3', '3.5\n3.5', '3\n3.5', '3.5\n3'], answerIndex: 2 },
    { id: 'predict-v2-8', difficulty: 'experto', title: L('Rebote', 'Bounce'), prompt: L('¿Qué imprime este código?', 'What does this code print?'), code: 'print(Vector2(2, 3).bounce(Vector2.UP))', options: ['(-2.0, 3.0)', '(2.0, -3.0)', '(-2.0, -3.0)', '(2.0, 3.0)'], answerIndex: 1 },
  ]
};
