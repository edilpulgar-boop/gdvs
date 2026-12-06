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
  { id: 'f2d-1', difficulty: 'facil', title: 'Mover en X', build: () => {
    const x = randInt(0, 100), v = randInt(1, 20);
    return { prompt: `Crea <code>mover_x(x, velocidad)</code> que retorne <code>x + velocidad</code>. Imprime <code>mover_x(${x}, ${v})</code>.`,
      code: `func mover_x(x, velocidad):\n    return x + velocidad\nprint(mover_x(${x}, ${v}))` };
  } },
  { id: 'f2d-2', difficulty: 'facil', title: 'Invertir la velocidad', build: () => {
    const v = randInt(1, 30) * pickRandom([1, -1]);
    return { prompt: `Crea <code>rebotar(velocidad)</code> que retorne la velocidad con el signo cambiado (<code>-velocidad</code>). Imprime <code>rebotar(${v})</code>.`,
      code: `func rebotar(velocidad):\n    return -velocidad\nprint(rebotar(${v}))` };
  } },
  { id: 'f2d-3', difficulty: 'facil', title: '¿Está en el suelo?', build: () => {
    const suelo = 300, y = pickRandom([250, 290, 300, 310]);
    return { prompt: `Crea <code>en_suelo(y, suelo)</code> que retorne <code>true</code> si <code>y >= suelo</code>. Imprime <code>en_suelo(${y}, ${suelo})</code>.`,
      code: `func en_suelo(y, suelo):\n    return y >= suelo\nprint(en_suelo(${y}, ${suelo}))` };
  } },
  { id: 'f2d-4', difficulty: 'facil', title: 'Hacia dónde mira', build: () => {
    const v = pickRandom([-120, -5, 0, 5, 200]);
    return { prompt: `Crea <code>mirando(vx)</code> que retorne <code>"derecha"</code> si <code>vx > 0</code>, <code>"izquierda"</code> si <code>vx < 0</code> y <code>"quieto"</code> si es 0. Imprime <code>mirando(${v})</code>.`,
      code: `func mirando(vx):\n    if vx > 0:\n        return "derecha"\n    elif vx < 0:\n        return "izquierda"\n    return "quieto"\nprint(mirando(${v}))` };
  } },
  { id: 'f2d-5', difficulty: 'facil', title: 'Centro de un sprite', build: () => {
    const x = randInt(0, 200), ancho = randInt(2, 30) * 2;
    return { prompt: `Crea <code>centro_x(x, ancho)</code> que retorne la posición del centro: <code>x + ancho / 2</code>. Imprime <code>centro_x(${x}, ${ancho})</code>.`,
      code: `func centro_x(x, ancho):\n    return x + ancho / 2\nprint(centro_x(${x}, ${ancho}))` };
  } },
  { id: 'f2d-6', difficulty: 'facil', title: 'Gravedad en un frame', build: () => {
    const vy = randInt(-50, 50), g = randInt(5, 15);
    return { prompt: `Crea <code>aplicar_gravedad(vy, g)</code> que retorne <code>vy + g</code> (la velocidad vertical después de un frame). Imprime <code>aplicar_gravedad(${vy}, ${g})</code>.`,
      code: `func aplicar_gravedad(vy, g):\n    return vy + g\nprint(aplicar_gravedad(${vy}, ${g}))` };
  } },

  // ---------------- medio ----------------
  { id: 'f2d-7', difficulty: 'medio', title: 'Limitar un valor (clamp)', build: () => {
    const v = pickRandom([-30, 0, 45, 120, 500]);
    return { prompt: `Crea <code>limitar(valor, minimo, maximo)</code> que retorne <code>minimo</code> si <code>valor</code> es menor, <code>maximo</code> si es mayor, o <code>valor</code> si está dentro. Imprime <code>limitar(${v}, 0, 100)</code>.`,
      code: `func limitar(valor, minimo, maximo):\n    if valor < minimo:\n        return minimo\n    if valor > maximo:\n        return maximo\n    return valor\nprint(limitar(${v}, 0, 100))` };
  } },
  { id: 'f2d-8', difficulty: 'medio', title: 'Nueva posición como diccionario', build: () => {
    const x = randInt(0, 100), y = randInt(0, 100), vx = randInt(-10, 10), vy = randInt(-10, 10);
    return { prompt: `Crea <code>mover(pos, vel)</code> que retorne un diccionario nuevo <code>{"x": pos["x"] + vel["x"], "y": pos["y"] + vel["y"]}</code>. Con <code>pos = {"x": ${x}, "y": ${y}}</code> y <code>vel = {"x": ${vx}, "y": ${vy}}</code>, imprime <code>nueva["x"]</code> y luego <code>nueva["y"]</code> (cada uno con su <code>print</code>), donde <code>nueva = mover(pos, vel)</code>.`,
      code: `func mover(pos, vel):\n    return {"x": pos["x"] + vel["x"], "y": pos["y"] + vel["y"]}\nvar pos = {"x": ${x}, "y": ${y}}\nvar vel = {"x": ${vx}, "y": ${vy}}\nvar nueva = mover(pos, vel)\nprint(nueva["x"])\nprint(nueva["y"])` };
  } },
  { id: 'f2d-9', difficulty: 'medio', title: 'Distancia al cuadrado', build: () => {
    const x1 = randInt(0, 20), y1 = randInt(0, 20), x2 = randInt(0, 20), y2 = randInt(0, 20);
    return { prompt: `No hay <code>sqrt</code> en esta consola, pero para comparar distancias basta con la distancia al cuadrado. Crea <code>dist_cuadrada(x1, y1, x2, y2)</code> que retorne <code>(x2 - x1) * (x2 - x1) + (y2 - y1) * (y2 - y1)</code>. Imprime <code>dist_cuadrada(${x1}, ${y1}, ${x2}, ${y2})</code>.`,
      code: `func dist_cuadrada(x1, y1, x2, y2):\n    return (x2 - x1) * (x2 - x1) + (y2 - y1) * (y2 - y1)\nprint(dist_cuadrada(${x1}, ${y1}, ${x2}, ${y2}))` };
  } },
  { id: 'f2d-10', difficulty: 'medio', title: '¿Está dentro del rectángulo?', build: () => {
    const px = randInt(0, 100), py = randInt(0, 100);
    return { prompt: `Crea <code>punto_en_rect(px, py, rx, ry, ancho, alto)</code> que retorne <code>true</code> si el punto está dentro del rectángulo (<code>px >= rx and px <= rx + ancho and py >= ry and py <= ry + alto</code>). Imprime <code>punto_en_rect(${px}, ${py}, 20, 30, 50, 40)</code>.`,
      code: `func punto_en_rect(px, py, rx, ry, ancho, alto):\n    return px >= rx and px <= rx + ancho and py >= ry and py <= ry + alto\nprint(punto_en_rect(${px}, ${py}, 20, 30, 50, 40))` };
  } },
  { id: 'f2d-11', difficulty: 'medio', title: '¿Sigue en pantalla?', build: () => {
    const x = randInt(-50, 700), y = randInt(-50, 450);
    return { prompt: `La pantalla mide 600×400. Crea <code>en_pantalla(x, y)</code> que retorne <code>true</code> si <code>x</code> está entre 0 y 600 y <code>y</code> entre 0 y 400 (inclusive). Imprime <code>en_pantalla(${x}, ${y})</code>.`,
      code: `func en_pantalla(x, y):\n    return x >= 0 and x <= 600 and y >= 0 and y <= 400\nprint(en_pantalla(${x}, ${y}))` };
  } },
  { id: 'f2d-12', difficulty: 'medio', title: 'Dar la vuelta en el borde', build: () => {
    const x = pickRandom([5, 300, 595, 610]), vx = pickRandom([-80, 80]);
    return { prompt: `Un enemigo patrulla de lado a lado. Crea <code>nueva_vel(x, vx)</code> que retorne <code>-vx</code> si <code>x <= 0</code> o <code>x >= 600</code>, y <code>vx</code> en otro caso. Imprime <code>nueva_vel(${x}, ${vx})</code>.`,
      code: `func nueva_vel(x, vx):\n    if x <= 0 or x >= 600:\n        return -vx\n    return vx\nprint(nueva_vel(${x}, ${vx}))` };
  } },
  { id: 'f2d-13', difficulty: 'medio', title: 'Doble salto', build: () => {
    const en_suelo = pickRandom([true, false]), saltos = randInt(0, 2);
    return { prompt: `Crea <code>puede_saltar(en_suelo, saltos_usados)</code> que retorne <code>true</code> si el personaje está en el suelo <b>o</b> si ha usado menos de 2 saltos. Imprime <code>puede_saltar(${en_suelo}, ${saltos})</code>.`,
      code: `func puede_saltar(en_suelo, saltos_usados):\n    return en_suelo or saltos_usados < 2\nprint(puede_saltar(${en_suelo}, ${saltos}))` };
  } },

  // ---------------- difícil ----------------
  { id: 'f2d-14', difficulty: 'dificil', title: 'Caída con gravedad', build: () => {
    const y = randInt(0, 50), vy = randInt(0, 10), g = randInt(2, 6), frames = randInt(3, 6);
    return { prompt: `Crea <code>caer(y, vy, g, frames)</code> que repita <code>frames</code> veces: sumar <code>g</code> a <code>vy</code> y luego sumar <code>vy</code> a <code>y</code>. Retorna <code>y</code>. Imprime <code>caer(${y}, ${vy}, ${g}, ${frames})</code>.`,
      code: `func caer(y, vy, g, frames):\n    for i in range(frames):\n        vy += g\n        y += vy\n    return y\nprint(caer(${y}, ${vy}, ${g}, ${frames}))` };
  } },
  { id: 'f2d-15', difficulty: 'dificil', title: 'Acercarse a un objetivo (move_toward)', build: () => {
    const actual = randInt(0, 40), destino = randInt(60, 100), paso = randInt(3, 12);
    return { prompt: `Crea <code>acercar(actual, destino, paso)</code>: si la distancia a <code>destino</code> es menor o igual a <code>paso</code>, retorna <code>destino</code>; si no, avanza <code>paso</code> hacia él (suma si <code>destino > actual</code>, resta si no). Imprime <code>acercar(${actual}, ${destino}, ${paso})</code> y luego <code>acercar(${destino - 2}, ${destino}, ${paso})</code>.`,
      code: `func acercar(actual, destino, paso):\n    if abs(destino - actual) <= paso:\n        return destino\n    if destino > actual:\n        return actual + paso\n    return actual - paso\nprint(acercar(${actual}, ${destino}, ${paso}))\nprint(acercar(${destino - 2}, ${destino}, ${paso}))` };
  } },
  { id: 'f2d-16', difficulty: 'dificil', title: 'Distancia Manhattan', build: () => {
    const a = [randInt(0, 30), randInt(0, 30)], b = [randInt(0, 30), randInt(0, 30)];
    return { prompt: `En un juego por casillas se mide la distancia contando pasos horizontales y verticales. Crea <code>manhattan(a, b)</code> (con <code>a</code> y <code>b</code> como arrays <code>[x, y]</code>) que retorne <code>abs(a[0] - b[0]) + abs(a[1] - b[1])</code>. Imprime <code>manhattan([${a}], [${b}])</code>.`,
      code: `func manhattan(a, b):\n    return abs(a[0] - b[0]) + abs(a[1] - b[1])\nprint(manhattan([${a}], [${b}]))` };
  } },
  { id: 'f2d-17', difficulty: 'dificil', title: 'Colisión entre dos rectángulos', build: () => {
    const bx = randInt(0, 60), by = randInt(0, 60);
    return { prompt: `Crea <code>chocan(a, b)</code> con rectángulos como diccionarios <code>{"x", "y", "w", "h"}</code>. Retorna <code>true</code> si se solapan: <code>a["x"] < b["x"] + b["w"] and a["x"] + a["w"] > b["x"] and a["y"] < b["y"] + b["h"] and a["y"] + a["h"] > b["y"]</code>. Con <code>a = {"x": 20, "y": 20, "w": 32, "h": 32}</code> y <code>b = {"x": ${bx}, "y": ${by}, "w": 32, "h": 32}</code>, imprime <code>chocan(a, b)</code>.`,
      code: `func chocan(a, b):\n    return a["x"] < b["x"] + b["w"] and a["x"] + a["w"] > b["x"] and a["y"] < b["y"] + b["h"] and a["y"] + a["h"] > b["y"]\nvar a = {"x": 20, "y": 20, "w": 32, "h": 32}\nvar b = {"x": ${bx}, "y": ${by}, "w": 32, "h": 32}\nprint(chocan(a, b))` };
  } },
  { id: 'f2d-18', difficulty: 'dificil', title: 'Ruta de patrulla', build: () => {
    const n = randInt(3, 5);
    const pts = Array.from({ length: n }, () => `[${randInt(0, 20)}, ${randInt(0, 20)}]`);
    return { prompt: `Crea <code>largo_ruta(puntos)</code> que recorra el array de puntos <code>[x, y]</code> y sume la distancia Manhattan (<code>abs(dx) + abs(dy)</code>) entre cada punto y el siguiente. Imprime <code>largo_ruta([${pts.join(', ')}])</code>.`,
      code: `func largo_ruta(puntos):\n    var total = 0\n    for i in range(puntos.size() - 1):\n        total += abs(puntos[i + 1][0] - puntos[i][0]) + abs(puntos[i + 1][1] - puntos[i][1])\n    return total\nprint(largo_ruta([${pts.join(', ')}]))` };
  } },
  { id: 'f2d-19', difficulty: 'dificil', title: 'Frames hasta tocar el suelo (recursivo)', build: () => {
    const y = randInt(0, 100), paso = randInt(5, 15);
    return { prompt: `Crea una función recursiva <code>frames_hasta_suelo(y, suelo, paso)</code>: si <code>y >= suelo</code> retorna 0; si no, retorna <code>1 + frames_hasta_suelo(y + paso, suelo, paso)</code>. Imprime <code>frames_hasta_suelo(${y}, 300, ${paso})</code>.`,
      code: `func frames_hasta_suelo(y, suelo, paso):\n    if y >= suelo:\n        return 0\n    return 1 + frames_hasta_suelo(y + paso, suelo, paso)\nprint(frames_hasta_suelo(${y}, 300, ${paso}))` };
  } },

  // ---------------- experto ----------------
  { id: 'f2d-20', difficulty: 'experto', title: 'Actualizar al jugador en su lugar', build: () => {
    const y = randInt(0, 100), vy = randInt(0, 20);
    return { prompt: `Los diccionarios se pasan por referencia. Crea <code>paso_fisica(jugador, g)</code> que haga <code>jugador["vy"] += g</code> y luego <code>jugador["y"] += jugador["vy"]</code> (sin retornar nada). Crea <code>j = {"y": ${y}, "vy": ${vy}}</code>, llama <code>paso_fisica(j, 4)</code> dos veces e imprime <code>j["y"]</code> y <code>j["vy"]</code>.`,
      code: `func paso_fisica(jugador, g):\n    jugador["vy"] += g\n    jugador["y"] += jugador["vy"]\nvar j = {"y": ${y}, "vy": ${vy}}\npaso_fisica(j, 4)\npaso_fisica(j, 4)\nprint(j["y"])\nprint(j["vy"])` };
  } },
  { id: 'f2d-21', difficulty: 'experto', title: 'Enemigos cerca', build: () => {
    const n = randInt(4, 6);
    const ene = Array.from({ length: n }, () => `{"x": ${randInt(0, 40)}, "y": ${randInt(0, 40)}}`);
    const radio = randInt(10, 25);
    return { prompt: `Crea <code>contar_cerca(jugador, enemigos, radio)</code> que cuente cuántos enemigos están a una distancia al cuadrado <b>menor o igual</b> a <code>radio * radio</code> del jugador (usa <code>dx * dx + dy * dy</code>). Con <code>jugador = {"x": 20, "y": 20}</code>, <code>enemigos = [${ene.join(', ')}]</code> y radio ${radio}, imprime el resultado.`,
      code: `func contar_cerca(jugador, enemigos, radio):\n    var cuenta = 0\n    for e in enemigos:\n        var dx = e["x"] - jugador["x"]\n        var dy = e["y"] - jugador["y"]\n        if dx * dx + dy * dy <= radio * radio:\n            cuenta += 1\n    return cuenta\nvar jugador = {"x": 20, "y": 20}\nvar enemigos = [${ene.join(', ')}]\nprint(contar_cerca(jugador, enemigos, ${radio}))` };
  } },
  { id: 'f2d-22', difficulty: 'experto', title: 'El enemigo más cercano', build: () => {
    const n = randInt(4, 6);
    // posiciones distintas en distancia al cuadrado para que no haya empates
    const usados = new Set(); const pts = [];
    while (pts.length < n) {
      const x = randInt(0, 60), y = randInt(0, 60);
      const d = (x - 30) * (x - 30) + (y - 30) * (y - 30);
      if (usados.has(d)) continue;
      usados.add(d); pts.push(`[${x}, ${y}]`);
    }
    return { prompt: `Crea <code>mas_cercano(px, py, puntos)</code> que retorne el <b>índice</b> del punto <code>[x, y]</code> con menor distancia al cuadrado a <code>(px, py)</code>. Imprime <code>mas_cercano(30, 30, [${pts.join(', ')}])</code>.`,
      code: `func mas_cercano(px, py, puntos):\n    var mejor = 0\n    var mejor_d = 999999\n    for i in range(puntos.size()):\n        var dx = puntos[i][0] - px\n        var dy = puntos[i][1] - py\n        var d = dx * dx + dy * dy\n        if d < mejor_d:\n            mejor_d = d\n            mejor = i\n    return mejor\nprint(mas_cercano(30, 30, [${pts.join(', ')}]))` };
  } },
  { id: 'f2d-23', difficulty: 'experto', title: 'Rebotar contra las paredes', build: () => {
    const x = pickRandom([-4, 100, 604]), y = pickRandom([-3, 100, 403]);
    const vx = randInt(2, 9), vy = randInt(2, 9);
    return { prompt: `Crea <code>rebote(pos, vel)</code> que retorne un diccionario con la velocidad ya corregida: si <code>pos["x"] < 0</code> o <code>pos["x"] > 600</code>, invierte <code>vel["x"]</code>; si <code>pos["y"] < 0</code> o <code>pos["y"] > 400</code>, invierte <code>vel["y"]</code>. Con <code>pos = {"x": ${x}, "y": ${y}}</code> y <code>vel = {"x": ${vx}, "y": ${vy}}</code>, imprime los <code>["x"]</code> y <code>["y"]</code> del resultado (cada uno con su <code>print</code>).`,
      code: `func rebote(pos, vel):\n    var nx = vel["x"]\n    var ny = vel["y"]\n    if pos["x"] < 0 or pos["x"] > 600:\n        nx = -nx\n    if pos["y"] < 0 or pos["y"] > 400:\n        ny = -ny\n    return {"x": nx, "y": ny}\nvar r = rebote({"x": ${x}, "y": ${y}}, {"x": ${vx}, "y": ${vy}})\nprint(r["x"])\nprint(r["y"])` };
  } },

  // ---------------- maestro ----------------
  { id: 'f2d-24', difficulty: 'maestro', title: 'Simular una pelota rebotando', build: () => {
    const y = randInt(0, 40), vy = randInt(0, 10), g = randInt(2, 5), frames = randInt(8, 14);
    return { prompt: `Crea <code>simular(y, vy, g, frames)</code>. En cada frame: <code>vy += g</code>, <code>y += vy</code>, y si <code>y >= 100</code> entonces <code>y = 100</code> y <code>vy = -vy / 2</code> (la pelota rebota perdiendo energía; recuerda que <code>/</code> entre enteros trunca). Retorna <code>y</code>. Imprime <code>simular(${y}, ${vy}, ${g}, ${frames})</code>.`,
      code: `func simular(y, vy, g, frames):\n    for i in range(frames):\n        vy += g\n        y += vy\n        if y >= 100:\n            y = 100\n            vy = -vy / 2\n    return y\nprint(simular(${y}, ${vy}, ${g}, ${frames}))` };
  } },
  { id: 'f2d-25', difficulty: 'maestro', title: 'Contar colisiones con obstáculos', build: () => {
    const n = randInt(4, 6);
    const obs = Array.from({ length: n }, () => `{"x": ${randInt(0, 120)}, "y": ${randInt(0, 120)}, "w": ${randInt(10, 40)}, "h": ${randInt(10, 40)}}`);
    return { prompt: `Crea <code>chocan(a, b)</code> (solapamiento de rectángulos, como en el ejercicio de colisiones) y <code>contar_choques(jugador, obstaculos)</code> que use <code>chocan</code> para contar con cuántos obstáculos choca el jugador. Con <code>jugador = {"x": 40, "y": 40, "w": 32, "h": 32}</code> y <code>obstaculos = [${obs.join(', ')}]</code>, imprime <code>contar_choques(jugador, obstaculos)</code>.`,
      code: `func chocan(a, b):\n    return a["x"] < b["x"] + b["w"] and a["x"] + a["w"] > b["x"] and a["y"] < b["y"] + b["h"] and a["y"] + a["h"] > b["y"]\nfunc contar_choques(jugador, obstaculos):\n    var total = 0\n    for o in obstaculos:\n        if chocan(jugador, o):\n            total += 1\n    return total\nvar jugador = {"x": 40, "y": 40, "w": 32, "h": 32}\nvar obstaculos = [${obs.join(', ')}]\nprint(contar_choques(jugador, obstaculos))` };
  } },
  { id: 'f2d-26', difficulty: 'maestro', title: 'Perseguir al jugador', build: () => {
    const ex = randInt(0, 30), ey = randInt(0, 30), px = randInt(50, 90), py = randInt(50, 90), paso = randInt(3, 8);
    return { prompt: `Crea <code>acercar(actual, destino, paso)</code> (avanza como máximo <code>paso</code> hacia <code>destino</code> sin pasarse) y <code>frames_para_alcanzar(ex, ey, px, py, paso)</code> que mueva al enemigo con <code>acercar</code> en X y en Y en cada frame y cuente cuántos frames pasan hasta que <code>ex == px and ey == py</code>. Imprime <code>frames_para_alcanzar(${ex}, ${ey}, ${px}, ${py}, ${paso})</code>.`,
      code: `func acercar(actual, destino, paso):\n    if abs(destino - actual) <= paso:\n        return destino\n    if destino > actual:\n        return actual + paso\n    return actual - paso\nfunc frames_para_alcanzar(ex, ey, px, py, paso):\n    var frames = 0\n    while ex != px or ey != py:\n        ex = acercar(ex, px, paso)\n        ey = acercar(ey, py, paso)\n        frames += 1\n    return frames\nprint(frames_para_alcanzar(${ex}, ${ey}, ${px}, ${py}, ${paso}))` };
  } },
  { id: 'f2d-27', difficulty: 'maestro', title: 'Trasladar todos los puntos con map', build: () => {
    const n = randInt(3, 4);
    const xs = Array.from({ length: n }, () => randInt(0, 50));
    const dx = randInt(5, 20);
    return { prompt: `Crea <code>desplazar(x)</code> que retorne <code>x + ${dx}</code> y <code>desplazar_todos(xs)</code> que retorne <code>xs.map(desplazar)</code> (mover un grupo de enemigos a la derecha). Imprime <code>desplazar_todos([${xs.join(', ')}])</code>.`,
      code: `func desplazar(x):\n    return x + ${dx}\nfunc desplazar_todos(xs):\n    return xs.map(desplazar)\nprint(desplazar_todos([${xs.join(', ')}]))` };
  } },
];

// ---------------- modo "Encuentra el error" ----------------
const BUG_FUNCIONES2D = {
  label: 'Funciones 2D',
  items: [
    { id: 'bug-f2d-1', difficulty: 'facil', title: 'El personaje no se mueve', prompt: 'Esta función debería retornar la nueva posición X, pero retorna la vieja. Corrígela para que <code>mover_x(10, 5)</code> imprima <code>15</code>.', code: 'func mover_x(x, velocidad):\n    return x\nprint(mover_x(10, 5))', expected: '15' },
    { id: 'bug-f2d-2', difficulty: 'facil', title: 'Comparación al revés en el suelo', prompt: 'Esta función debería decir si el personaje está en el suelo (<code>y</code> mayor o igual que <code>suelo</code>), pero la comparación está invertida. Corrígela para que imprima <code>true</code>.', code: 'func en_suelo(y, suelo):\n    return y <= suelo\nprint(en_suelo(310, 300))', expected: 'true' },
    { id: 'bug-f2d-3', difficulty: 'medio', title: 'Clamp que no limita', prompt: 'Esta función debería devolver <code>100</code> cuando el valor se pasa del máximo, pero devuelve el valor sin limitar. Corrígela para que <code>limitar(250, 0, 100)</code> imprima <code>100</code>.', code: 'func limitar(valor, minimo, maximo):\n    if valor < minimo:\n        return minimo\n    if valor < maximo:\n        return maximo\n    return valor\nprint(limitar(250, 0, 100))', expected: '100' },
    { id: 'bug-f2d-4', difficulty: 'medio', title: 'Distancia sin elevar al cuadrado', prompt: 'Esta función debería calcular la distancia al cuadrado entre dos puntos (<code>dx*dx + dy*dy</code>), pero suma <code>dx + dy</code>. Corrígela para que <code>dist_cuadrada(0, 0, 3, 4)</code> imprima <code>25</code>.', code: 'func dist_cuadrada(x1, y1, x2, y2):\n    var dx = x2 - x1\n    var dy = y2 - y1\n    return dx + dy\nprint(dist_cuadrada(0, 0, 3, 4))', expected: '25' },
    { id: 'bug-f2d-5', difficulty: 'medio', title: 'Rebote que no rebota', prompt: 'Este enemigo debería invertir su velocidad al tocar el borde derecho (<code>x >= 600</code>), pero retorna la misma velocidad. Corrígelo para que imprima <code>-80</code>.', code: 'func nueva_vel(x, vx):\n    if x <= 0 or x >= 600:\n        return vx\n    return vx\nprint(nueva_vel(610, 80))', expected: '-80' },
    { id: 'bug-f2d-6', difficulty: 'dificil', title: 'Colisión que solo mira el eje X', prompt: 'Esta función debería detectar colisión entre dos rectángulos, pero ignora el eje Y y da un falso positivo. Corrígela para que imprima <code>false</code> (los rectángulos están a distinta altura).', code: 'func chocan(a, b):\n    return a["x"] < b["x"] + b["w"] and a["x"] + a["w"] > b["x"]\nvar a = {"x": 0, "y": 0, "w": 10, "h": 10}\nvar b = {"x": 5, "y": 100, "w": 10, "h": 10}\nprint(chocan(a, b))', expected: 'false' },
    { id: 'bug-f2d-7', difficulty: 'dificil', title: 'Gravedad que no se acumula', prompt: 'Esta función debería simular 3 frames de caída (cada frame: <code>vy += g</code> y luego <code>y += vy</code>), pero la velocidad se reinicia en cada vuelta. Corrígela para que imprima <code>24</code>.', code: 'func caer(y, vy, g, frames):\n    for i in range(frames):\n        var v = vy + g\n        y += v\n    return y\nprint(caer(0, 0, 4, 3))', expected: '24' },
    { id: 'bug-f2d-8', difficulty: 'experto', title: 'Se pasa del objetivo', prompt: 'Esta función debería acercar <code>actual</code> a <code>destino</code> de a <code>paso</code>, pero nunca se detiene en el destino y se pasa. Corrígela para que <code>acercar(98, 100, 5)</code> imprima <code>100</code>.', code: 'func acercar(actual, destino, paso):\n    if destino > actual:\n        return actual + paso\n    return actual - paso\nprint(acercar(98, 100, 5))', expected: '100' },
  ]
};

// ---------------- modo "Predice la salida" ----------------
const PREDICT_FUNCIONES2D = {
  label: 'Funciones 2D',
  items: [
    { id: 'predict-f2d-1', difficulty: 'facil', title: 'Mover en X', prompt: '¿Qué imprime este código?', code: 'func mover_x(x, v):\n    return x + v\nvar x = 10\nx = mover_x(x, 5)\nx = mover_x(x, 5)\nprint(x)', options: ['15', '20', '10', '25'], answerIndex: 1 },
    { id: 'predict-f2d-2', difficulty: 'facil', title: 'Invertir velocidad', prompt: '¿Qué imprime este código?', code: 'func rebotar(v):\n    return -v\nprint(rebotar(-30))', options: ['-30', '30', '0', 'Error'], answerIndex: 1 },
    { id: 'predict-f2d-3', difficulty: 'medio', title: 'Clamp', prompt: '¿Qué imprime este código?', code: 'func limitar(v, mn, mx):\n    if v < mn:\n        return mn\n    if v > mx:\n        return mx\n    return v\nprint(limitar(-20, 0, 100))\nprint(limitar(50, 0, 100))', options: ['-20\n50', '0\n50', '0\n100', '-20\n100'], answerIndex: 1 },
    { id: 'predict-f2d-4', difficulty: 'medio', title: 'Distancia al cuadrado', prompt: '¿Qué imprime este código?', code: 'func d2(x1, y1, x2, y2):\n    var dx = x2 - x1\n    var dy = y2 - y1\n    return dx * dx + dy * dy\nprint(d2(1, 1, 4, 5))', options: ['7', '25', '5', '12'], answerIndex: 1 },
    { id: 'predict-f2d-5', difficulty: 'medio', title: 'Diccionarios por referencia', prompt: '¿Qué imprime este código?', code: 'func subir(p):\n    p["y"] -= 10\nvar pos = {"x": 5, "y": 50}\nsubir(pos)\nsubir(pos)\nprint(pos["y"])', options: ['50', '40', '30', 'Error'], answerIndex: 2 },
    { id: 'predict-f2d-6', difficulty: 'dificil', title: 'Gravedad acumulada', prompt: '¿Qué imprime este código?', code: 'func caer(y, vy, g, frames):\n    for i in range(frames):\n        vy += g\n        y += vy\n    return y\nprint(caer(0, 0, 2, 4))', options: ['8', '20', '10', '16'], answerIndex: 1 },
    { id: 'predict-f2d-7', difficulty: 'dificil', title: 'Rebote en el borde', prompt: '¿Qué imprime este código?', code: 'func paso(x, vx):\n    x += vx\n    if x >= 100 or x <= 0:\n        vx = -vx\n    return [x, vx]\nvar r = paso(95, 10)\nprint(r[0])\nprint(r[1])', options: ['105\n10', '105\n-10', '95\n-10', '100\n-10'], answerIndex: 1 },
    { id: 'predict-f2d-8', difficulty: 'experto', title: 'División entera en el rebote', prompt: '¿Qué imprime este código? (recuerda: <code>/</code> entre enteros trunca)', code: 'func rebote(vy):\n    return -vy / 2\nprint(rebote(15))', options: ['-7.5', '-7', '-8', '7'], answerIndex: 1 },
  ]
};
