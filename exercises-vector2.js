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
  { id: 'v2-1', difficulty: 'facil', title: 'Crear un Vector2', build: () => {
    const x = randInt(-50, 200), y = randInt(-50, 200);
    return { prompt: `Crea una variable <code>pos</code> con <code>Vector2(${x}, ${y})</code> e imprímela.`,
      code: `var pos = Vector2(${x}, ${y})\nprint(pos)` };
  } },
  { id: 'v2-2', difficulty: 'facil', title: 'Leer x e y', build: () => {
    const x = randInt(1, 99), y = randInt(1, 99);
    return { prompt: `Crea <code>pos = Vector2(${x}, ${y})</code>. Imprime <code>pos.x</code> y luego <code>pos.y</code> (cada uno con su <code>print</code>).`,
      code: `var pos = Vector2(${x}, ${y})\nprint(pos.x)\nprint(pos.y)` };
  } },
  { id: 'v2-3', difficulty: 'facil', title: 'Sumar vectores', build: () => {
    const a = [randInt(-20, 50), randInt(-20, 50)], b = [randInt(-20, 50), randInt(-20, 50)];
    return { prompt: `Crea <code>a = Vector2(${a})</code> y <code>b = Vector2(${b})</code>. Imprime <code>a + b</code>.`,
      code: `var a = Vector2(${a})\nvar b = Vector2(${b})\nprint(a + b)` };
  } },
  { id: 'v2-4', difficulty: 'facil', title: 'Multiplicar por un número', build: () => {
    const v = [randInt(-9, 9), randInt(-9, 9)], k = randInt(2, 6);
    return { prompt: `Imprime <code>Vector2(${v}) * ${k}</code>.`,
      code: `print(Vector2(${v}) * ${k})` };
  } },
  { id: 'v2-5', difficulty: 'facil', title: 'Constantes de dirección', build: () => {
    const d = pickRandom(['UP', 'DOWN', 'LEFT', 'RIGHT']), k = randInt(2, 9) * 10;
    return { prompt: `Imprime <code>Vector2.${d} * ${k}</code> (un desplazamiento de ${k} unidades en esa dirección).`,
      code: `print(Vector2.${d} * ${k})` };
  } },
  { id: 'v2-6', difficulty: 'facil', title: 'Modificar un componente', build: () => {
    const x = randInt(0, 100), y = randInt(0, 100), n = randInt(5, 30);
    return { prompt: `Crea <code>pos = Vector2(${x}, ${y})</code>, súmale ${n} solo a <code>pos.x</code> (con <code>+=</code>) e imprime <code>pos</code>.`,
      code: `var pos = Vector2(${x}, ${y})\npos.x += ${n}\nprint(pos)` };
  } },

  // ---------------- medio ----------------
  { id: 'v2-7', difficulty: 'medio', title: 'Largo de un vector', build: () => {
    const t = v2Triple();
    return { prompt: `Imprime el largo de <code>Vector2(${t.a * t.sx}, ${t.b * t.sy})</code> usando <code>.length()</code>.`,
      code: `print(Vector2(${t.a * t.sx}, ${t.b * t.sy}).length())` };
  } },
  { id: 'v2-8', difficulty: 'medio', title: 'Distancia entre dos puntos', build: () => {
    const t = v2Triple(), x = randInt(0, 50), y = randInt(0, 50);
    return { prompt: `Crea <code>a = Vector2(${x}, ${y})</code> y <code>b = Vector2(${x + t.a}, ${y + t.b})</code>. Imprime <code>a.distance_to(b)</code>.`,
      code: `var a = Vector2(${x}, ${y})\nvar b = Vector2(${x + t.a}, ${y + t.b})\nprint(a.distance_to(b))` };
  } },
  { id: 'v2-9', difficulty: 'medio', title: 'Normalizar', build: () => {
    const t = v2TripleExacto();
    return { prompt: `Imprime <code>Vector2(${t.a * t.sx}, ${t.b * t.sy}).normalized()</code> (el mismo vector pero con largo 1).`,
      code: `print(Vector2(${t.a * t.sx}, ${t.b * t.sy}).normalized())` };
  } },
  { id: 'v2-10', difficulty: 'medio', title: 'Producto punto', build: () => {
    const a = [v2NoCero(-5, 9), v2NoCero(-5, 9)], b = [v2NoCero(-5, 9), v2NoCero(-5, 9)];
    return { prompt: `Imprime <code>Vector2(${a}).dot(Vector2(${b}))</code>.`,
      code: `print(Vector2(${a}).dot(Vector2(${b})))` };
  } },
  { id: 'v2-11', difficulty: 'medio', title: 'Mover con delta', build: () => {
    const p = [randInt(0, 100), randInt(0, 100)], v = [randInt(-40, 40), randInt(-40, 40)];
    return { prompt: `Crea <code>pos = Vector2(${p})</code> y <code>vel = Vector2(${v})</code>, con <code>delta = 0.5</code>. Mueve la posición con <code>pos += vel * delta</code> e imprime <code>pos</code>.`,
      code: `var pos = Vector2(${p})\nvar vel = Vector2(${v})\nvar delta = 0.5\npos += vel * delta\nprint(pos)` };
  } },
  { id: 'v2-12', difficulty: 'medio', title: 'Función mover', build: () => {
    const p = [randInt(0, 100), randInt(0, 100)], v = [randInt(-30, 30), randInt(-30, 30)];
    return { prompt: `Crea <code>mover(pos, vel, delta)</code> que retorne <code>pos + vel * delta</code>. Imprime <code>mover(Vector2(${p}), Vector2(${v}), 0.5)</code>.`,
      code: `func mover(pos, vel, delta):\n    return pos + vel * delta\nprint(mover(Vector2(${p}), Vector2(${v}), 0.5))` };
  } },
  { id: 'v2-13', difficulty: 'medio', title: 'Vector2 se copia (tipo valor)', build: () => {
    const x = randInt(1, 9), y = randInt(1, 9), n = randInt(50, 99);
    return { prompt: `Crea <code>a = Vector2(${x}, ${y})</code>, luego <code>var b = a</code>, cambia <code>b.x = ${n}</code> e imprime <code>a</code> y luego <code>b</code>. (Un Vector2 se copia al asignarlo: cambiar <code>b</code> no cambia <code>a</code>.)`,
      code: `var a = Vector2(${x}, ${y})\nvar b = a\nb.x = ${n}\nprint(a)\nprint(b)` };
  } },
  { id: 'v2-14', difficulty: 'medio', title: 'Raíz y potencia', build: () => {
    const n = randInt(2, 15), e = randInt(2, 8);
    return { prompt: `Imprime <code>sqrt(${n * n})</code> y luego <code>pow(2, ${e})</code> (cada uno con su <code>print</code>).`,
      code: `print(sqrt(${n * n}))\nprint(pow(2, ${e}))` };
  } },
  { id: 'v2-15', difficulty: 'medio', title: 'Limitar con clamp', build: () => {
    const v = pickRandom([-40, 5, 70, 130, 400]);
    return { prompt: `Imprime <code>clamp(${v}, 0, 100)</code> (deja el valor entre 0 y 100).`,
      code: `print(clamp(${v}, 0, 100))` };
  } },
  { id: 'v2-16', difficulty: 'medio', title: 'Interpolar con lerp', build: () => {
    const a = randInt(0, 50), m = randInt(2, 20), t = pickRandom([0.25, 0.5, 0.75]);
    return { prompt: `Imprime <code>lerp(${a}, ${a + m * 4}, ${t})</code> (el punto que está al ${t * 100}% del camino entre ambos).`,
      code: `print(lerp(${a}, ${a + m * 4}, ${t}))` };
  } },
  { id: 'v2-17', difficulty: 'medio', title: 'Signo de un número', build: () => {
    const v = pickRandom([-250, -3, 0, 7, 90]);
    return { prompt: `Imprime <code>sign(${v})</code> (retorna -1, 0 o 1).`,
      code: `print(sign(${v}))` };
  } },

  // ---------------- difícil ----------------
  { id: 'v2-18', difficulty: 'dificil', title: 'Acercarse sin pasarse (números)', build: () => {
    const a = randInt(0, 40), b = randInt(60, 100), paso = randInt(5, 15);
    return { prompt: `Imprime <code>move_toward(${a}, ${b}, ${paso})</code> y luego <code>move_toward(${b - 2}, ${b}, ${paso})</code> (cada uno con su <code>print</code>). Nunca se pasa del destino.`,
      code: `print(move_toward(${a}, ${b}, ${paso}))\nprint(move_toward(${b - 2}, ${b}, ${paso}))` };
  } },
  { id: 'v2-19', difficulty: 'dificil', title: '¿Está cerca?', build: () => {
    const a = [randInt(0, 30), randInt(0, 30)], b = [randInt(0, 30), randInt(0, 30)], r = randInt(8, 25);
    return { prompt: `Crea <code>esta_cerca(a, b, radio)</code> que retorne <code>true</code> si <code>a.distance_squared_to(b) <= radio * radio</code>. Imprime <code>esta_cerca(Vector2(${a}), Vector2(${b}), ${r})</code>.`,
      code: `func esta_cerca(a, b, radio):\n    return a.distance_squared_to(b) <= radio * radio\nprint(esta_cerca(Vector2(${a}), Vector2(${b}), ${r}))` };
  } },
  { id: 'v2-20', difficulty: 'dificil', title: 'Perseguir al jugador', build: () => {
    const m = randInt(3, 8), f = randInt(1, m);
    return { prompt: `Un enemigo empieza en <code>Vector2(0, 0)</code> y el jugador está en <code>Vector2(${3 * m}, ${4 * m})</code>. En cada frame el enemigo hace <code>enemigo = enemigo.move_toward(jugador, 5)</code>. Repite ${f} ${f === 1 ? 'frame' : 'frames'} con un <code>for</code> e imprime <code>enemigo</code>.`,
      code: `var enemigo = Vector2(0, 0)\nvar jugador = Vector2(${3 * m}, ${4 * m})\nfor i in range(${f}):\n    enemigo = enemigo.move_toward(jugador, 5)\nprint(enemigo)` };
  } },
  { id: 'v2-21', difficulty: 'dificil', title: 'Rebotar contra el suelo', build: () => {
    const v = [randInt(-9, 9), randInt(1, 9)];
    return { prompt: `Una pelota cae con velocidad <code>Vector2(${v})</code> (y positivo es hacia abajo). Imprime su velocidad después de rebotar en el suelo: <code>vel.bounce(Vector2.UP)</code>.`,
      code: `var vel = Vector2(${v})\nprint(vel.bounce(Vector2.UP))` };
  } },
  { id: 'v2-22', difficulty: 'dificil', title: 'Girar un vector', build: () => {
    const v = [randInt(1, 9), randInt(1, 9)], q = pickRandom([1, 2, 3]);
    return { prompt: `Gira <code>Vector2(${v})</code> ${q * 90}° con <code>.rotated(deg_to_rad(${q * 90}))</code> y redondea el resultado con <code>.round()</code> (para absorber errores de decimales). Imprímelo.`,
      code: `print(Vector2(${v}).rotated(deg_to_rad(${q * 90})).round())` };
  } },
  { id: 'v2-23', difficulty: 'dificil', title: 'Limitar la velocidad', build: () => {
    const t = v2TripleExacto(), k = randInt(2, 4);
    return { prompt: `La velocidad máxima de un personaje es 5. Imprime <code>Vector2(${t.a * k * t.sx}, ${t.b * k * t.sy}).limit_length(5)</code>.`,
      code: `print(Vector2(${t.a * k * t.sx}, ${t.b * k * t.sy}).limit_length(5))` };
  } },
  { id: 'v2-24', difficulty: 'dificil', title: 'Ángulo en grados', build: () => {
    const [v] = pickRandom([[[4, 4], 45], [[0, 7], 90], [[-5, 0], 180], [[3, -3], -45]]);
    return { prompt: `Imprime el ángulo de <code>Vector2(${v})</code> en grados, redondeado: <code>round(rad_to_deg(Vector2(${v}).angle()))</code>.`,
      code: `print(round(rad_to_deg(Vector2(${v}).angle())))` };
  } },

  // ---------------- experto ----------------
  { id: 'v2-25', difficulty: 'experto', title: 'Centro de un grupo', build: () => {
    const n = pickRandom([2, 4]);
    const pts = Array.from({ length: n }, () => `Vector2(${randInt(0, 20)}, ${randInt(0, 20)})`);
    return { prompt: `Crea <code>centro(puntos)</code> que sume todos los vectores del array (<code>total += p</code>) y retorne <code>total / puntos.size()</code>. Imprime <code>centro([${pts.join(', ')}])</code>.`,
      code: `func centro(puntos):\n    var total = Vector2(0, 0)\n    for p in puntos:\n        total += p\n    return total / puntos.size()\nprint(centro([${pts.join(', ')}]))` };
  } },
  { id: 'v2-26', difficulty: 'experto', title: 'Contar enemigos cercanos', build: () => {
    const n = randInt(4, 6), r = randInt(8, 18);
    const ene = Array.from({ length: n }, () => `Vector2(${randInt(0, 40)}, ${randInt(0, 40)})`);
    return { prompt: `Crea <code>contar_cerca(jugador, enemigos, radio)</code> que cuente los enemigos con <code>jugador.distance_to(e) <= radio</code>. Con <code>jugador = Vector2(20, 20)</code>, enemigos <code>[${ene.join(', ')}]</code> y radio ${r}, imprime el resultado.`,
      code: `func contar_cerca(jugador, enemigos, radio):\n    var cuenta = 0\n    for e in enemigos:\n        if jugador.distance_to(e) <= radio:\n            cuenta += 1\n    return cuenta\nvar enemigos = [${ene.join(', ')}]\nprint(contar_cerca(Vector2(20, 20), enemigos, ${r}))` };
  } },
  { id: 'v2-27', difficulty: 'experto', title: 'Función que mueve y limita', build: () => {
    const p = [randInt(0, 100), randInt(0, 100)], v = [randInt(-80, 80), randInt(-80, 80)];
    return { prompt: `Crea <code>mover_limitado(pos, vel, delta)</code> que calcule <code>pos + vel * delta</code> y lo deje dentro de la pantalla de 100×100 con <code>.clamp(Vector2(0, 0), Vector2(100, 100))</code>. Imprime <code>mover_limitado(Vector2(${p}), Vector2(${v}), 1)</code>.`,
      code: `func mover_limitado(pos, vel, delta):\n    var nueva = pos + vel * delta\n    return nueva.clamp(Vector2(0, 0), Vector2(100, 100))\nprint(mover_limitado(Vector2(${p}), Vector2(${v}), 1))` };
  } },
  { id: 'v2-28', difficulty: 'experto', title: 'Disparo en dirección al objetivo', build: () => {
    const m = randInt(2, 5), frames = randInt(2, 4);
    return { prompt: `Una bala sale de <code>Vector2(0, 0)</code> hacia el objetivo <code>Vector2(${3 * m}, ${4 * m})</code>. Calcula <code>dir = origen.direction_to(objetivo)</code> y mueve la bala ${frames} frames con <code>bala += dir * 10</code>. Imprime la posición de la bala.`,
      code: `var origen = Vector2(0, 0)\nvar objetivo = Vector2(${3 * m}, ${4 * m})\nvar dir = origen.direction_to(objetivo)\nvar bala = origen\nfor i in range(${frames}):\n    bala += dir * 10\nprint(bala)` };
  } },

  // ---------------- maestro ----------------
  { id: 'v2-29', difficulty: 'maestro', title: 'Pelota que rebota en la pantalla', build: () => {
    const p = [randInt(10, 40), randInt(10, 40)], v = [randInt(5, 12) * pickRandom([1, -1]), randInt(5, 12) * pickRandom([1, -1])], f = randInt(8, 14);
    return { prompt: `Crea <code>simular(pos, vel, frames)</code> para una pelota en una pantalla de 50×50. En cada frame: <code>pos += vel</code>; si <code>pos.x < 0 or pos.x > 50</code> invierte <code>vel.x</code>; si <code>pos.y < 0 or pos.y > 50</code> invierte <code>vel.y</code>. Al final retorna <code>pos</code>. Imprime <code>simular(Vector2(${p}), Vector2(${v}), ${f})</code>.`,
      code: `func simular(pos, vel, frames):\n    for i in range(frames):\n        pos += vel\n        if pos.x < 0 or pos.x > 50:\n            vel.x = -vel.x\n        if pos.y < 0 or pos.y > 50:\n            vel.y = -vel.y\n    return pos\nprint(simular(Vector2(${p}), Vector2(${v}), ${f}))` };
  } },
  { id: 'v2-30', difficulty: 'maestro', title: '¿En cuántos frames lo alcanza?', build: () => {
    let m, paso;
    do { m = randInt(3, 9); paso = pickRandom([3, 4, 6, 7]); } while ((5 * m) % paso === 0);
    return { prompt: `Un enemigo parte de <code>Vector2(0, 0)</code> y persigue al jugador, quieto en <code>Vector2(${3 * m}, ${4 * m})</code>, con <code>enemigo = enemigo.move_toward(jugador, ${paso})</code> en cada frame. Crea <code>frames_hasta_alcanzar(enemigo, jugador, paso)</code> que cuente los frames (con un <code>while enemigo != jugador</code>) y retorne la cuenta. Imprímela.`,
      code: `func frames_hasta_alcanzar(enemigo, jugador, paso):\n    var frames = 0\n    while enemigo != jugador:\n        enemigo = enemigo.move_toward(jugador, paso)\n        frames += 1\n    return frames\nprint(frames_hasta_alcanzar(Vector2(0, 0), Vector2(${3 * m}, ${4 * m}), ${paso}))` };
  } },
  { id: 'v2-31', difficulty: 'maestro', title: 'Rebote con la normal de una pared', build: () => {
    const v = [randInt(-9, -1), randInt(-9, 9)];
    return { prompt: `Una pelota con velocidad <code>Vector2(${v})</code> choca contra una pared vertical a su izquierda cuya normal es <code>Vector2.RIGHT</code>. Crea <code>rebotar(vel, normal, perdida)</code> que retorne <code>vel.bounce(normal) * perdida</code>. Imprime <code>rebotar(Vector2(${v}), Vector2.RIGHT, 0.5)</code>.`,
      code: `func rebotar(vel, normal, perdida):\n    return vel.bounce(normal) * perdida\nprint(rebotar(Vector2(${v}), Vector2.RIGHT, 0.5))` };
  } },
];

// ---------------- modo "Encuentra el error" ----------------
const BUG_VECTOR2 = {
  label: 'Vector2 y matemática',
  items: [
    { id: 'bug-v2-1', difficulty: 'facil', title: 'Solo suma la x', prompt: 'Se quiere imprimir la suma de los dos vectores, pero solo se suman las x. Corrígelo para que imprima <code>(4.0, 6.0)</code>.', code: 'var a = Vector2(1, 2)\nvar b = Vector2(3, 4)\nprint(a.x + b.x)', expected: '(4.0, 6.0)' },
    { id: 'bug-v2-2', difficulty: 'facil', title: 'Largo al cuadrado', prompt: 'Se quiere el largo del vector (<code>5.0</code>), pero el método usado entrega el largo al cuadrado. Corrígelo.', code: 'print(Vector2(3, 4).length_squared())', expected: '5.0' },
    { id: 'bug-v2-3', difficulty: 'medio', title: 'Los argumentos de clamp', prompt: 'Se quiere limitar el valor 15 al rango de 0 a 10, pero los argumentos de <code>clamp(valor, min, max)</code> están en otro orden. Corrígelo para que imprima <code>10</code>.', code: 'print(clamp(0, 15, 10))', expected: '10' },
    { id: 'bug-v2-4', difficulty: 'medio', title: 'Velocidad sin normalizar', prompt: 'El personaje debería moverse 10 unidades en la dirección del vector, pero se multiplica el vector sin normalizar. Corrígelo para que imprima <code>(6.0, 8.0)</code>.', code: 'var dir = Vector2(3, 4)\nprint(dir * 10)', expected: '(6.0, 8.0)' },
    { id: 'bug-v2-5', difficulty: 'medio', title: 'La función no devuelve nada', prompt: 'Se quiere mover <code>p</code> en <code>(1, 1)</code>, pero un Vector2 se copia al pasarlo a la función, así que <code>p</code> no cambia. Corrígelo (retorna el resultado y guárdalo) para que imprima <code>(1.0, 1.0)</code>.', code: 'func mover(pos, vel):\n    pos += vel\nvar p = Vector2(0, 0)\nmover(p, Vector2(1, 1))\nprint(p)', expected: '(1.0, 1.0)' },
    { id: 'bug-v2-6', difficulty: 'dificil', title: 'Grados donde van radianes', prompt: 'Se quiere el coseno de 60°, que es <code>0.5</code>, pero <code>cos()</code> recibe radianes. Corrígelo.', code: 'print(cos(60))', expected: '0.5' },
    { id: 'bug-v2-7', difficulty: 'dificil', title: 'Dirección al revés', prompt: 'El enemigo debería calcular la dirección hacia el jugador (que está abajo, a <code>(0, 10)</code>), pero la calcula al revés. Corrígelo para que imprima <code>(0.0, 1.0)</code>.', code: 'var enemigo = Vector2(0, 0)\nvar jugador = Vector2(0, 10)\nprint(jugador.direction_to(enemigo))', expected: '(0.0, 1.0)' },
    { id: 'bug-v2-8', difficulty: 'experto', title: 'División entera', prompt: 'Se quiere el promedio decimal <code>3.5</code>, pero entre dos enteros <code>/</code> trunca. Corrígelo.', code: 'print(7 / 2)', expected: '3.5' },
  ]
};

// ---------------- modo "Predice la salida" ----------------
const PREDICT_VECTOR2 = {
  label: 'Vector2 y matemática',
  items: [
    { id: 'predict-v2-1', difficulty: 'facil', title: 'Multiplicar un vector', prompt: '¿Qué imprime este código?', code: 'print(Vector2(1, 2) * 3)', options: ['(3.0, 2.0)', '(3.0, 6.0)', '9', '(1.0, 6.0)'], answerIndex: 1 },
    { id: 'predict-v2-2', difficulty: 'facil', title: 'Constantes', prompt: '¿Qué imprime este código?', code: 'print(Vector2.RIGHT + Vector2.UP * 2)', options: ['(1.0, 2.0)', '(-1.0, 2.0)', '(1.0, -2.0)', '(3.0, 0.0)'], answerIndex: 2 },
    { id: 'predict-v2-3', difficulty: 'medio', title: 'Largo', prompt: '¿Qué imprime este código?', code: 'print(Vector2(6, 8).length())', options: ['14.0', '10.0', '100.0', '48.0'], answerIndex: 1 },
    { id: 'predict-v2-4', difficulty: 'medio', title: 'Se copia, no se enlaza', prompt: '¿Qué imprime este código?', code: 'var a = Vector2(1, 2)\nvar b = a\nb.x = 9\nprint(a)', options: ['(9.0, 2.0)', '(1.0, 2.0)', '(9.0, 9.0)', 'Error'], answerIndex: 1 },
    { id: 'predict-v2-5', difficulty: 'medio', title: 'clamp y sign', prompt: '¿Qué imprime este código?', code: 'print(clamp(-5, 0, 10) + sign(-8))', options: ['-13', '-1', '1', '5'], answerIndex: 1 },
    { id: 'predict-v2-6', difficulty: 'dificil', title: 'Una función no cambia el original', prompt: '¿Qué imprime este código?', code: 'func mover(p):\n    p.x += 100\nvar pos = Vector2(0, 0)\nmover(pos)\nprint(pos)', options: ['(100.0, 0.0)', '(0.0, 0.0)', '(0.0, 100.0)', 'null'], answerIndex: 1 },
    { id: 'predict-v2-7', difficulty: 'dificil', title: 'Entero contra decimal', prompt: '¿Qué imprime este código?', code: 'print(7 / 2)\nprint(7 / 2.0)', options: ['3\n3', '3.5\n3.5', '3\n3.5', '3.5\n3'], answerIndex: 2 },
    { id: 'predict-v2-8', difficulty: 'experto', title: 'Rebote', prompt: '¿Qué imprime este código?', code: 'print(Vector2(2, 3).bounce(Vector2.UP))', options: ['(-2.0, 3.0)', '(2.0, -3.0)', '(-2.0, -3.0)', '(2.0, 3.0)'], answerIndex: 1 },
  ]
};
