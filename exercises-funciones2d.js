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
  { id: 'f2d-1', difficulty: 'facil', title: 'Move on X', build: () => {
    const x = randInt(0, 100), v = randInt(1, 20);
    return { prompt: `Create a function that moves a character along the X axis: it takes the x position and the speed, and returns the new position. Show the result with x = ${x} and speed ${v}.`,
      code: `func move_x(x, speed):\n    return x + speed\nprint(move_x(${x}, ${v}))` };
  } },
  { id: 'f2d-2', difficulty: 'facil', title: 'Reversing the speed', build: () => {
    const v = randInt(1, 30) * pickRandom([1, -1]);
    return { prompt: `Create a function that makes an object bounce: it takes a speed and returns the speed in the opposite direction. Show the result with ${v}.`,
      code: `func bounce(speed):\n    return -speed\nprint(bounce(${v}))` };
  } },
  { id: 'f2d-3', difficulty: 'facil', title: 'Is it on the ground?', build: () => {
    const suelo = 300, y = pickRandom([250, 290, 300, 310]);
    return { prompt: `Create a function that takes the character's height y and the ground height, and tells whether it is on the ground (<code>true</code> if y reaches or exceeds the ground). Show the result with y = ${y} and ground = ${suelo}.`,
      code: `func on_ground(y, ground):\n    return y >= ground\nprint(on_ground(${y}, ${suelo}))` };
  } },
  { id: 'f2d-4', difficulty: 'facil', title: 'Which way it faces', build: () => {
    const v = pickRandom([-120, -5, 0, 5, 200]);
    return { prompt: `Create a function that takes the horizontal speed and returns where the character is facing: <code>"right"</code> if it is positive, <code>"left"</code> if it is negative or <code>"idle"</code> if it is 0. Show the result with ${v}.`,
      code: `func facing(vx):\n    if vx > 0:\n        return "right"\n    elif vx < 0:\n        return "left"\n    return "idle"\nprint(facing(${v}))` };
  } },
  { id: 'f2d-5', difficulty: 'facil', title: 'Center of a sprite', build: () => {
    const x = randInt(0, 200), ancho = randInt(2, 30) * 2;
    return { prompt: `Create a function that takes the x position and the width of an object and returns the position of its horizontal center. Show the result with x = ${x} and width = ${ancho}.`,
      code: `func center_x(x, width):\n    return x + width / 2\nprint(center_x(${x}, ${ancho}))` };
  } },
  { id: 'f2d-6', difficulty: 'facil', title: 'Gravity in one frame', build: () => {
    const vy = randInt(-50, 50), g = randInt(5, 15);
    return { prompt: `Create a function that applies gravity: it takes the vertical speed and the gravity, and returns the vertical speed after one frame. Show the result with vy = ${vy} and g = ${g}.`,
      code: `func apply_gravity(vy, g):\n    return vy + g\nprint(apply_gravity(${vy}, ${g}))` };
  } },

  // ---------------- medio ----------------
  { id: 'f2d-7', difficulty: 'medio', title: 'Limiting a value (clamp)', build: () => {
    const v = pickRandom([-30, 0, 45, 120, 500]);
    return { prompt: `Create a function that limits a value to a range: it takes the value, a minimum and a maximum; it returns the minimum if the value is lower, the maximum if it is higher, or the value itself if it is inside. Show the result with ${v}, minimum 0 and maximum 100.`,
      code: `func limit_value(value, minimum, maximum):\n    if value < minimum:\n        return minimum\n    if value > maximum:\n        return maximum\n    return value\nprint(limit_value(${v}, 0, 100))` };
  } },
  { id: 'f2d-8', difficulty: 'medio', title: 'New position as a dictionary', build: () => {
    const x = randInt(0, 100), y = randInt(0, 100), vx = randInt(-10, 10), vy = randInt(-10, 10);
    return { prompt: `Create a function that takes a position and a velocity (each a dictionary with keys <code>x</code> and <code>y</code>) and returns a new dictionary with the position already moved (component-wise addition). With position (${x}, ${y}) and velocity (${vx}, ${vy}), show the result's x and then its y, each on its own line.`,
      code: `func move(pos, vel):\n    return {"x": pos["x"] + vel["x"], "y": pos["y"] + vel["y"]}\nvar pos = {"x": ${x}, "y": ${y}}\nvar vel = {"x": ${vx}, "y": ${vy}}\nvar new = move(pos, vel)\nprint(new["x"])\nprint(new["y"])` };
  } },
  { id: 'f2d-9', difficulty: 'medio', title: 'Squared distance', build: () => {
    const x1 = randInt(0, 20), y1 = randInt(0, 20), x2 = randInt(0, 20), y2 = randInt(0, 20);
    return { prompt: `There is no square root in this console, but to compare distances the squared distance is enough (dx² + dy²). Create a function that takes two points (x1, y1) and (x2, y2) and returns their squared distance. Show the result for (${x1}, ${y1}) and (${x2}, ${y2}).`,
      code: `func dist_squared(x1, y1, x2, y2):\n    return (x2 - x1) * (x2 - x1) + (y2 - y1) * (y2 - y1)\nprint(dist_squared(${x1}, ${y1}, ${x2}, ${y2}))` };
  } },
  { id: 'f2d-10', difficulty: 'medio', title: 'Is it inside the rectangle?', build: () => {
    const px = randInt(0, 100), py = randInt(0, 100);
    return { prompt: `Create a function that takes a point (px, py) and a rectangle (x, y, width, height) and tells whether the point is inside the rectangle (edges included). Show the result for the point (${px}, ${py}) and the rectangle with corner at (20, 30), width 50 and height 40.`,
      code: `func point_en_rect(px, py, rx, ry, width, height):\n    return px >= rx and px <= rx + width and py >= ry and py <= ry + height\nprint(point_en_rect(${px}, ${py}, 20, 30, 50, 40))` };
  } },
  { id: 'f2d-11', difficulty: 'medio', title: 'Is it still on screen?', build: () => {
    const x = randInt(-50, 700), y = randInt(-50, 450);
    return { prompt: `The screen is 600×400. Create a function that takes a position (x, y) and tells whether it is inside the screen (edges included). Show the result for (${x}, ${y}).`,
      code: `func on_screen(x, y):\n    return x >= 0 and x <= 600 and y >= 0 and y <= 400\nprint(on_screen(${x}, ${y}))` };
  } },
  { id: 'f2d-12', difficulty: 'medio', title: 'Turning around at the edge', build: () => {
    const x = pickRandom([5, 300, 595, 610]), vx = pickRandom([-80, 80]);
    return { prompt: `An enemy patrols from side to side on a screen 600 wide. Create a function that takes its x position and its horizontal speed, and returns the speed reversed if it touches an edge (x at 0 or less, or at 600 or more), or the same speed otherwise. Show the result with x = ${x} and speed ${vx}.`,
      code: `func new_vel(x, vx):\n    if x <= 0 or x >= 600:\n        return -vx\n    return vx\nprint(new_vel(${x}, ${vx}))` };
  } },
  { id: 'f2d-13', difficulty: 'medio', title: 'Double jump', build: () => {
    const en_suelo = pickRandom([true, false]), saltos = randInt(0, 2);
    return { prompt: `Create a function that tells whether the character can jump: it takes whether it is on the ground and how many jumps it has used, and returns <code>true</code> if it is on the ground <b>or</b> has used fewer than 2 jumps. Show the result with on_ground = <code>${en_suelo}</code> and jumps = ${saltos}.`,
      code: `func can_jump(on_ground, jumps_used):\n    return on_ground or jumps_used < 2\nprint(can_jump(${en_suelo}, ${saltos}))` };
  } },

  // ---------------- difícil ----------------
  { id: 'f2d-14', difficulty: 'dificil', title: 'Falling with gravity', build: () => {
    const y = randInt(0, 50), vy = randInt(0, 10), g = randInt(2, 6), frames = randInt(3, 6);
    return { prompt: `Create a function that simulates a fall: it takes the height y, the speed vy, the gravity g and a number of frames. On each frame add the gravity to the speed and then add the speed to the height. Return the final height. Show the result with y = ${y}, vy = ${vy}, g = ${g} and ${frames} frames.`,
      code: `func fall(y, vy, g, frames):\n    for i in range(frames):\n        vy += g\n        y += vy\n    return y\nprint(fall(${y}, ${vy}, ${g}, ${frames}))` };
  } },
  { id: 'f2d-15', difficulty: 'dificil', title: 'Approaching a target (move_toward)', build: () => {
    const actual = randInt(0, 40), destino = randInt(60, 100), paso = randInt(3, 12);
    return { prompt: `Create a function that moves a value closer to a destination: it takes the current value, the destination and a step. If the distance to the destination is less than or equal to the step, return the destination; otherwise move one step toward it (add if the destination is greater, subtract if not). Show the result with current = ${actual}, destination = ${destino} and step = ${paso}, and then with current = ${destino - 2} (each on its own line).`,
      code: `func approach(current, destination, step):\n    if abs(destination - current) <= step:\n        return destination\n    if destination > current:\n        return current + step\n    return current - step\nprint(approach(${actual}, ${destino}, ${paso}))\nprint(approach(${destino - 2}, ${destino}, ${paso}))` };
  } },
  { id: 'f2d-16', difficulty: 'dificil', title: 'Manhattan distance', build: () => {
    const a = [randInt(0, 30), randInt(0, 30)], b = [randInt(0, 30), randInt(0, 30)];
    return { prompt: `In a tile-based game, distance is measured by counting horizontal and vertical steps (Manhattan distance). Create a function that takes two points as <code>[x, y]</code> arrays and returns the sum of the absolute differences of their coordinates. Show the result for <code>[${a}]</code> and <code>[${b}]</code>.`,
      code: `func manhattan(a, b):\n    return abs(a[0] - b[0]) + abs(a[1] - b[1])\nprint(manhattan([${a}], [${b}]))` };
  } },
  { id: 'f2d-17', difficulty: 'dificil', title: 'Collision between two rectangles', build: () => {
    const bx = randInt(0, 60), by = randInt(0, 60);
    return { prompt: `Create a function that takes two rectangles (dictionaries with <code>x</code>, <code>y</code>, <code>w</code> and <code>h</code>) and tells whether they overlap (ones that merely touch at an edge do not count). Show the result with <code>a = {x: 20, y: 20, w: 32, h: 32}</code> and <code>b = {x: ${bx}, y: ${by}, w: 32, h: 32}</code>.`,
      code: `func chocan(a, b):\n    return a["x"] < b["x"] + b["w"] and a["x"] + a["w"] > b["x"] and a["y"] < b["y"] + b["h"] and a["y"] + a["h"] > b["y"]\nvar a = {"x": 20, "y": 20, "w": 32, "h": 32}\nvar b = {"x": ${bx}, "y": ${by}, "w": 32, "h": 32}\nprint(chocan(a, b))` };
  } },
  { id: 'f2d-18', difficulty: 'dificil', title: 'Patrol route', build: () => {
    const n = randInt(3, 5);
    const pts = Array.from({ length: n }, () => `[${randInt(0, 20)}, ${randInt(0, 20)}]`);
    return { prompt: `Create a function that takes a route (an array of <code>[x, y]</code> points) and returns its length: the sum of the Manhattan distance between each point and the next one. Show the result for <code>[${pts.join(', ')}]</code>.`,
      code: `func length_route(points):\n    var total = 0\n    for i in range(points.size() - 1):\n        total += abs(points[i + 1][0] - points[i][0]) + abs(points[i + 1][1] - points[i][1])\n    return total\nprint(length_route([${pts.join(', ')}]))` };
  } },
  { id: 'f2d-19', difficulty: 'dificil', title: 'Frames until hitting the ground (recursive)', build: () => {
    const y = randInt(0, 100), paso = randInt(5, 15);
    return { prompt: `Create a recursive function that counts how many frames an object takes to reach the ground: it takes the height y, the ground height and the step it falls per frame. If it is already on the ground (y reaches or exceeds the ground) return 0; otherwise return 1 plus what it would take from the new height. Show the result with y = ${y}, ground = 300 and step = ${paso}.`,
      code: `func frames_to_ground(y, ground, step):\n    if y >= ground:\n        return 0\n    return 1 + frames_to_ground(y + step, ground, step)\nprint(frames_to_ground(${y}, 300, ${paso}))` };
  } },

  // ---------------- experto ----------------
  { id: 'f2d-20', difficulty: 'experto', title: 'Updating the player in place', build: () => {
    const y = randInt(0, 100), vy = randInt(0, 20);
    return { prompt: `Dictionaries are passed by reference. Create a function that takes a player (a dictionary with <code>y</code> and <code>vy</code>) and a gravity value, and simulates one frame by modifying it directly: add the gravity to <code>vy</code> and then add <code>vy</code> to <code>y</code> (returning nothing). Create a player with y = ${y} and vy = ${vy}, apply the function to it twice with gravity 4 and show its <code>y</code> and then its <code>vy</code>.`,
      code: `func step_physics(player, g):\n    player["vy"] += g\n    player["y"] += player["vy"]\nvar j = {"y": ${y}, "vy": ${vy}}\nstep_physics(j, 4)\nstep_physics(j, 4)\nprint(j["y"])\nprint(j["vy"])` };
  } },
  { id: 'f2d-21', difficulty: 'experto', title: 'Enemies nearby', build: () => {
    const n = randInt(4, 6);
    const ene = Array.from({ length: n }, () => `{"x": ${randInt(0, 40)}, "y": ${randInt(0, 40)}}`);
    const radio = randInt(10, 25);
    return { prompt: `Create a function that counts how many enemies are near a player: it takes the player, the list of enemies and a radius, and counts the enemies whose squared distance to the player is <b>less than or equal to</b> the radius squared. With the player at (20, 20), enemies <code>[${ene.join(', ')}]</code> (each one a dictionary or point as shown) and radius ${radio}, show the result.`,
      code: `func count_near(player, enemies, radius):\n    var count = 0\n    for e in enemies:\n        var dx = e["x"] - player["x"]\n        var dy = e["y"] - player["y"]\n        if dx * dx + dy * dy <= radius * radius:\n            count += 1\n    return count\nvar player = {"x": 20, "y": 20}\nvar enemies = [${ene.join(', ')}]\nprint(count_near(player, enemies, ${radio}))` };
  } },
  { id: 'f2d-22', difficulty: 'experto', title: 'The nearest enemy', build: () => {
    const n = randInt(4, 6);
    // posiciones distintas en distancia al cuadrado para que no haya empates
    const usados = new Set(); const pts = [];
    while (pts.length < n) {
      const x = randInt(0, 60), y = randInt(0, 60);
      const d = (x - 30) * (x - 30) + (y - 30) * (y - 30);
      if (usados.has(d)) continue;
      usados.add(d); pts.push(`[${x}, ${y}]`);
    }
    return { prompt: `Create a function that takes a point (px, py) and a list of <code>[x, y]</code> points, and returns the <b>index</b> of the point in the list that is closest (smallest squared distance). Show the result for (30, 30) and the list <code>[${pts.join(', ')}]</code>.`,
      code: `func nearest(px, py, points):\n    var best = 0\n    var best_d = 999999\n    for i in range(points.size()):\n        var dx = points[i][0] - px\n        var dy = points[i][1] - py\n        var d = dx * dx + dy * dy\n        if d < best_d:\n            best_d = d\n            best = i\n    return best\nprint(nearest(30, 30, [${pts.join(', ')}]))` };
  } },
  { id: 'f2d-23', difficulty: 'experto', title: 'Bouncing off the walls', build: () => {
    const x = pickRandom([-4, 100, 604]), y = pickRandom([-3, 100, 403]);
    const vx = randInt(2, 9), vy = randInt(2, 9);
    return { prompt: `Create a function that takes a position and a velocity (dictionaries with <code>x</code> and <code>y</code>) and returns a dictionary with the corrected velocity for a 600×400 screen: if x leaves the 0–600 range, reverse the x speed; if y leaves the 0–400 range, reverse the y speed. With position (${x}, ${y}) and velocity (${vx}, ${vy}), show the result's x and then its y, each on its own line.`,
      code: `func bounce(pos, vel):\n    var nx = vel["x"]\n    var ny = vel["y"]\n    if pos["x"] < 0 or pos["x"] > 600:\n        nx = -nx\n    if pos["y"] < 0 or pos["y"] > 400:\n        ny = -ny\n    return {"x": nx, "y": ny}\nvar r = bounce({"x": ${x}, "y": ${y}}, {"x": ${vx}, "y": ${vy}})\nprint(r["x"])\nprint(r["y"])` };
  } },

  // ---------------- maestro ----------------
  { id: 'f2d-24', difficulty: 'maestro', title: 'Simulating a bouncing ball', build: () => {
    const y = randInt(0, 40), vy = randInt(0, 10), g = randInt(2, 5), frames = randInt(8, 14);
    return { prompt: `Create a function that simulates a bouncing ball: it takes y, vy, the gravity g and a number of frames. On each frame add g to vy and then vy to y; if y reaches 100 or more, set y to 100 and reverse vy halving it (remember that dividing integers truncates). Return y. Show the result with y = ${y}, vy = ${vy}, g = ${g} and ${frames} frames.`,
      code: `func simulate(y, vy, g, frames):\n    for i in range(frames):\n        vy += g\n        y += vy\n        if y >= 100:\n            y = 100\n            vy = -vy / 2\n    return y\nprint(simulate(${y}, ${vy}, ${g}, ${frames}))` };
  } },
  { id: 'f2d-25', difficulty: 'maestro', title: 'Counting collisions with obstacles', build: () => {
    const n = randInt(4, 6);
    const obs = Array.from({ length: n }, () => `{"x": ${randInt(0, 120)}, "y": ${randInt(0, 120)}, "w": ${randInt(10, 40)}, "h": ${randInt(10, 40)}}`);
    return { prompt: `Create a function that tells whether two rectangles (dictionaries with <code>x</code>, <code>y</code>, <code>w</code>, <code>h</code>) overlap, and another that uses the first one to count how many obstacles a player collides with. With player <code>{x: 40, y: 40, w: 32, h: 32}</code> and obstacles <code>[${obs.join(', ')}]</code>, show the result.`,
      code: `func chocan(a, b):\n    return a["x"] < b["x"] + b["w"] and a["x"] + a["w"] > b["x"] and a["y"] < b["y"] + b["h"] and a["y"] + a["h"] > b["y"]\nfunc count_choques(player, obstaculos):\n    var total = 0\n    for o in obstaculos:\n        if chocan(player, o):\n            total += 1\n    return total\nvar player = {"x": 40, "y": 40, "w": 32, "h": 32}\nvar obstaculos = [${obs.join(', ')}]\nprint(count_choques(player, obstaculos))` };
  } },
  { id: 'f2d-26', difficulty: 'maestro', title: 'Chasing the player', build: () => {
    const ex = randInt(0, 30), ey = randInt(0, 30), px = randInt(50, 90), py = randInt(50, 90), paso = randInt(3, 8);
    return { prompt: `Create a function that moves a value closer to a destination advancing at most one step without overshooting, and another that uses it to move an enemy in X and in Y on each frame and counts how many frames pass until it reaches the player (same x and y). Show the result with the enemy at (${ex}, ${ey}), the player at (${px}, ${py}) and step ${paso}.`,
      code: `func approach(current, destination, step):\n    if abs(destination - current) <= step:\n        return destination\n    if destination > current:\n        return current + step\n    return current - step\nfunc frames_para_reach(ex, ey, px, py, step):\n    var frames = 0\n    while ex != px or ey != py:\n        ex = approach(ex, px, step)\n        ey = approach(ey, py, step)\n        frames += 1\n    return frames\nprint(frames_para_reach(${ex}, ${ey}, ${px}, ${py}, ${paso}))` };
  } },
  { id: 'f2d-27', difficulty: 'maestro', title: 'Translating all points with map', build: () => {
    const n = randInt(3, 4);
    const xs = Array.from({ length: n }, () => randInt(0, 50));
    const dx = randInt(5, 20);
    return { prompt: `Create a function that shifts an x position by adding ${dx} to it, and another that uses it to move a whole group of enemies to the right (applying it to every element of an array). Show the result for <code>[${xs.join(', ')}]</code>.`,
      code: `func shift(x):\n    return x + ${dx}\nfunc shift_all(xs):\n    return xs.map(shift)\nprint(shift_all([${xs.join(', ')}]))` };
  } },
];

// ---------------- modo "Encuentra el error" ----------------
const BUG_FUNCIONES2D = {
  label: '2D functions',
  items: [
    { id: 'bug-f2d-1', difficulty: 'facil', title: 'The character doesn\'t move', prompt: 'This function should return the new X position, but it returns the old one. Fix it so that <code>move_x(10, 5)</code> prints <code>15</code>.', code: 'func move_x(x, speed):\n    return x\nprint(move_x(10, 5))', expected: '15' },
    { id: 'bug-f2d-2', difficulty: 'facil', title: 'Backwards comparison on the ground', prompt: 'This function should tell whether the character is on the ground (<code>y</code> greater than or equal to <code>ground</code>), but the comparison is reversed. Fix it so that it prints <code>true</code>.', code: 'func on_ground(y, ground):\n    return y <= ground\nprint(on_ground(310, 300))', expected: 'true' },
    { id: 'bug-f2d-3', difficulty: 'medio', title: 'Clamp that doesn\'t limit', prompt: 'This function should return <code>100</code> when the value exceeds the maximum, but it returns the value unlimited. Fix it so that <code>limit_value(250, 0, 100)</code> prints <code>100</code>.', code: 'func limit_value(value, minimum, maximum):\n    if value < minimum:\n        return minimum\n    if value < maximum:\n        return maximum\n    return value\nprint(limit_value(250, 0, 100))', expected: '100' },
    { id: 'bug-f2d-4', difficulty: 'medio', title: 'Distance without squaring', prompt: 'This function should calculate the squared distance between two points (<code>dx*dx + dy*dy</code>), but it adds <code>dx + dy</code>. Fix it so that <code>dist_squared(0, 0, 3, 4)</code> prints <code>25</code>.', code: 'func dist_squared(x1, y1, x2, y2):\n    var dx = x2 - x1\n    var dy = y2 - y1\n    return dx + dy\nprint(dist_squared(0, 0, 3, 4))', expected: '25' },
    { id: 'bug-f2d-5', difficulty: 'medio', title: 'Bounce that doesn\'t bounce', prompt: 'This enemy should reverse its speed when it touches the right edge (<code>x >= 600</code>), but it returns the same speed. Fix it so that it prints <code>-80</code>.', code: 'func new_vel(x, vx):\n    if x <= 0 or x >= 600:\n        return vx\n    return vx\nprint(new_vel(610, 80))', expected: '-80' },
    { id: 'bug-f2d-6', difficulty: 'dificil', title: 'Collision that only checks the X axis', prompt: 'This function should detect a collision between two rectangles, but it ignores the Y axis and gives a false positive. Fix it so that it prints <code>false</code> (the rectangles are at different heights).', code: 'func chocan(a, b):\n    return a["x"] < b["x"] + b["w"] and a["x"] + a["w"] > b["x"]\nvar a = {"x": 0, "y": 0, "w": 10, "h": 10}\nvar b = {"x": 5, "y": 100, "w": 10, "h": 10}\nprint(chocan(a, b))', expected: 'false' },
    { id: 'bug-f2d-7', difficulty: 'dificil', title: 'Gravity that doesn\'t accumulate', prompt: 'This function should simulate 3 frames of falling (each frame: <code>vy += g</code> and then <code>y += vy</code>), but the speed is reset on every loop iteration. Fix it so that it prints <code>24</code>.', code: 'func fall(y, vy, g, frames):\n    for i in range(frames):\n        var v = vy + g\n        y += v\n    return y\nprint(fall(0, 0, 4, 3))', expected: '24' },
    { id: 'bug-f2d-8', difficulty: 'experto', title: 'Overshooting the target', prompt: 'This function should move <code>current</code> toward <code>destination</code> in steps of <code>step</code>, but it never stops at the target and overshoots. Fix it so that <code>approach(98, 100, 5)</code> prints <code>100</code>.', code: 'func approach(current, destination, step):\n    if destination > current:\n        return current + step\n    return current - step\nprint(approach(98, 100, 5))', expected: '100' },
  ]
};

// ---------------- modo "Predice la salida" ----------------
const PREDICT_FUNCIONES2D = {
  label: '2D functions',
  items: [
    { id: 'predict-f2d-1', difficulty: 'facil', title: 'Move on X', prompt: 'What does this code print?', code: 'func move_x(x, v):\n    return x + v\nvar x = 10\nx = move_x(x, 5)\nx = move_x(x, 5)\nprint(x)', options: ['15', '20', '10', '25'], answerIndex: 1 },
    { id: 'predict-f2d-2', difficulty: 'facil', title: 'Reversing speed', prompt: 'What does this code print?', code: 'func bounce(v):\n    return -v\nprint(bounce(-30))', options: ['-30', '30', '0', 'Error'], answerIndex: 1 },
    { id: 'predict-f2d-3', difficulty: 'medio', title: 'Clamp', prompt: 'What does this code print?', code: 'func limit_value(v, mn, mx):\n    if v < mn:\n        return mn\n    if v > mx:\n        return mx\n    return v\nprint(limit_value(-20, 0, 100))\nprint(limit_value(50, 0, 100))', options: ['-20\n50', '0\n50', '0\n100', '-20\n100'], answerIndex: 1 },
    { id: 'predict-f2d-4', difficulty: 'medio', title: 'Squared distance', prompt: 'What does this code print?', code: 'func d2(x1, y1, x2, y2):\n    var dx = x2 - x1\n    var dy = y2 - y1\n    return dx * dx + dy * dy\nprint(d2(1, 1, 4, 5))', options: ['7', '25', '5', '12'], answerIndex: 1 },
    { id: 'predict-f2d-5', difficulty: 'medio', title: 'Dictionaries by reference', prompt: 'What does this code print?', code: 'func raise(p):\n    p["y"] -= 10\nvar pos = {"x": 5, "y": 50}\nraise(pos)\nraise(pos)\nprint(pos["y"])', options: ['50', '40', '30', 'Error'], answerIndex: 2 },
    { id: 'predict-f2d-6', difficulty: 'dificil', title: 'Accumulated gravity', prompt: 'What does this code print?', code: 'func fall(y, vy, g, frames):\n    for i in range(frames):\n        vy += g\n        y += vy\n    return y\nprint(fall(0, 0, 2, 4))', options: ['8', '20', '10', '16'], answerIndex: 1 },
    { id: 'predict-f2d-7', difficulty: 'dificil', title: 'Bounce at the edge', prompt: 'What does this code print?', code: 'func step(x, vx):\n    x += vx\n    if x >= 100 or x <= 0:\n        vx = -vx\n    return [x, vx]\nvar r = step(95, 10)\nprint(r[0])\nprint(r[1])', options: ['105\n10', '105\n-10', '95\n-10', '100\n-10'], answerIndex: 1 },
    { id: 'predict-f2d-8', difficulty: 'experto', title: 'Integer division in the bounce', prompt: 'What does this code print? (remember: <code>/</code> between integers truncates)', code: 'func bounce(vy):\n    return -vy / 2\nprint(bounce(15))', options: ['-7.5', '-7', '-8', '7'], answerIndex: 1 },
  ]
};
