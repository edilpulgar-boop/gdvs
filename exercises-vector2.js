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
  { id: 'v2-1', difficulty: 'facil', title: 'Creating a Vector2', build: () => {
    const x = randInt(-50, 200), y = randInt(-50, 200);
    return { prompt: `Store a position with coordinates x = ${x} and y = ${y} (as a 2D vector) in a variable <code>pos</code> and show it.`,
      code: `var pos = Vector2(${x}, ${y})\nprint(pos)` };
  } },
  { id: 'v2-2', difficulty: 'facil', title: 'Reading x and y', build: () => {
    const x = randInt(1, 99), y = randInt(1, 99);
    return { prompt: `Store a 2D position with x = ${x} and y = ${y}. Show its x component and then its y component, each on its own line.`,
      code: `var pos = Vector2(${x}, ${y})\nprint(pos.x)\nprint(pos.y)` };
  } },
  { id: 'v2-3', difficulty: 'facil', title: 'Adding vectors', build: () => {
    const a = [randInt(-20, 50), randInt(-20, 50)], b = [randInt(-20, 50), randInt(-20, 50)];
    return { prompt: `Create two 2D vectors: <code>a</code> = (${a}) and <code>b</code> = (${b}). Show their sum.`,
      code: `var a = Vector2(${a})\nvar b = Vector2(${b})\nprint(a + b)` };
  } },
  { id: 'v2-4', difficulty: 'facil', title: 'Multiplying by a number', build: () => {
    const v = [randInt(-9, 9), randInt(-9, 9)], k = randInt(2, 6);
    return { prompt: `Show the 2D vector (${v}) multiplied by ${k}.`,
      code: `print(Vector2(${v}) * ${k})` };
  } },
  { id: 'v2-5', difficulty: 'facil', title: 'Direction constants', build: () => {
    const d = pickRandom(['UP', 'DOWN', 'LEFT', 'RIGHT']), k = randInt(2, 9) * 10;
    return { prompt: `Show the displacement of ${k} units in the <code>${d}</code> direction (use the direction constant the engine offers for ${d} and multiply it).`,
      code: `print(Vector2.${d} * ${k})` };
  } },
  { id: 'v2-6', difficulty: 'facil', title: 'Modifying a component', build: () => {
    const x = randInt(0, 100), y = randInt(0, 100), n = randInt(5, 30);
    return { prompt: `Store a 2D position with x = ${x} and y = ${y}. Add ${n} to its x component only (modifying it directly) and show the position.`,
      code: `var pos = Vector2(${x}, ${y})\npos.x += ${n}\nprint(pos)` };
  } },

  // ---------------- medio ----------------
  { id: 'v2-7', difficulty: 'medio', title: 'Length of a vector', build: () => {
    const t = v2Triple();
    return { prompt: `Show the length (magnitude) of the 2D vector (${t.a * t.sx}, ${t.b * t.sy}).`,
      code: `print(Vector2(${t.a * t.sx}, ${t.b * t.sy}).length())` };
  } },
  { id: 'v2-8', difficulty: 'medio', title: 'Distance between two points', build: () => {
    const t = v2Triple(), x = randInt(0, 50), y = randInt(0, 50);
    return { prompt: `Create two 2D points: <code>a</code> = (${x}, ${y}) and <code>b</code> = (${x + t.a}, ${y + t.b}). Show the distance between them.`,
      code: `var a = Vector2(${x}, ${y})\nvar b = Vector2(${x + t.a}, ${y + t.b})\nprint(a.distance_to(b))` };
  } },
  { id: 'v2-9', difficulty: 'medio', title: 'Normalizing', build: () => {
    const t = v2TripleExacto();
    return { prompt: `Show the 2D vector (${t.a * t.sx}, ${t.b * t.sy}) normalized (the same vector, but with length 1).`,
      code: `print(Vector2(${t.a * t.sx}, ${t.b * t.sy}).normalized())` };
  } },
  { id: 'v2-10', difficulty: 'medio', title: 'Dot product', build: () => {
    const a = [v2NoCero(-5, 9), v2NoCero(-5, 9)], b = [v2NoCero(-5, 9), v2NoCero(-5, 9)];
    return { prompt: `Show the dot product of the 2D vectors (${a}) and (${b}).`,
      code: `print(Vector2(${a}).dot(Vector2(${b})))` };
  } },
  { id: 'v2-11', difficulty: 'medio', title: 'Moving with delta', build: () => {
    const p = [randInt(0, 100), randInt(0, 100)], v = [randInt(-40, 40), randInt(-40, 40)];
    return { prompt: `Create a position <code>pos</code> = (${p}) and a velocity <code>vel</code> = (${v}), with a <code>delta</code> of 0.5. Move the position according to the velocity and the delta (pos increases by vel × delta) and show it.`,
      code: `var pos = Vector2(${p})\nvar vel = Vector2(${v})\nvar delta = 0.5\npos += vel * delta\nprint(pos)` };
  } },
  { id: 'v2-12', difficulty: 'medio', title: 'The move function', build: () => {
    const p = [randInt(0, 100), randInt(0, 100)], v = [randInt(-30, 30), randInt(-30, 30)];
    return { prompt: `Create a function that takes a position, a velocity and a delta, and returns the new position after moving. Show the result with position (${p}), velocity (${v}) and delta 0.5.`,
      code: `func move(pos, vel, delta):\n    return pos + vel * delta\nprint(move(Vector2(${p}), Vector2(${v}), 0.5))` };
  } },
  { id: 'v2-13', difficulty: 'medio', title: 'Vector2 is copied (value type)', build: () => {
    const x = randInt(1, 9), y = randInt(1, 9), n = randInt(50, 99);
    return { prompt: `Create a vector <code>a</code> = (${x}, ${y}), assign <code>b = a</code>, change <code>b</code>'s x to ${n} and show <code>a</code> and then <code>b</code>. (A 2D vector is copied on assignment: changing <code>b</code> does not change <code>a</code>.)`,
      code: `var a = Vector2(${x}, ${y})\nvar b = a\nb.x = ${n}\nprint(a)\nprint(b)` };
  } },
  { id: 'v2-14', difficulty: 'medio', title: 'Square root and power', build: () => {
    const n = randInt(2, 15), e = randInt(2, 8);
    return { prompt: `Show the square root of ${n * n} and then 2 raised to the power ${e}, each on its own line.`,
      code: `print(sqrt(${n * n}))\nprint(pow(2, ${e}))` };
  } },
  { id: 'v2-15', difficulty: 'medio', title: 'Limiting with clamp', build: () => {
    const v = pickRandom([-40, 5, 70, 130, 400]);
    return { prompt: `Show the value ${v} limited to the range 0 to 100 (if it goes beyond, it stays at the end).`,
      code: `print(clamp(${v}, 0, 100))` };
  } },
  { id: 'v2-16', difficulty: 'medio', title: 'Interpolating with lerp', build: () => {
    const a = randInt(0, 50), m = randInt(2, 20), t = pickRandom([0.25, 0.5, 0.75]);
    return { prompt: `Show the linear interpolation between ${a} and ${a + m * 4} with a factor of ${t} (the point that is ${t * 100}% of the way between them).`,
      code: `print(lerp(${a}, ${a + m * 4}, ${t}))` };
  } },
  { id: 'v2-17', difficulty: 'medio', title: 'Sign of a number', build: () => {
    const v = pickRandom([-250, -3, 0, 7, 90]);
    return { prompt: `Show the sign of ${v}: -1 if negative, 0 if zero or 1 if positive.`,
      code: `print(sign(${v}))` };
  } },

  // ---------------- difícil ----------------
  { id: 'v2-18', difficulty: 'dificil', title: 'Approaching without overshooting (numbers)', build: () => {
    const a = randInt(0, 40), b = randInt(60, 100), paso = randInt(5, 15);
    return { prompt: `Show the result of moving ${a} toward ${b} by ${paso} units (without overshooting the target), and then the result of moving ${b - 2} toward ${b} with the same step. Each result on its own line.`,
      code: `print(move_toward(${a}, ${b}, ${paso}))\nprint(move_toward(${b - 2}, ${b}, ${paso}))` };
  } },
  { id: 'v2-19', difficulty: 'dificil', title: 'Is it close?', build: () => {
    const a = [randInt(0, 30), randInt(0, 30)], b = [randInt(0, 30), randInt(0, 30)], r = randInt(8, 25);
    return { prompt: `Create a function that takes two 2D points and a radius, and tells whether they are at a distance less than or equal to the radius (comparing squared distances, without a square root). Show the result for (${a}), (${b}) and radius ${r}.`,
      code: `func esta_near(a, b, radius):\n    return a.distance_squared_to(b) <= radius * radius\nprint(esta_near(Vector2(${a}), Vector2(${b}), ${r}))` };
  } },
  { id: 'v2-20', difficulty: 'dificil', title: 'Chasing the player', build: () => {
    const m = randInt(3, 8), f = randInt(1, m);
    return { prompt: `An enemy starts at (0, 0) and the player is at (${3 * m}, ${4 * m}). On each frame the enemy moves 5 units toward the player without overshooting. Repeat ${f} ${f === 1 ? 'frame' : 'frames'} with a loop and show the enemy's position.`,
      code: `var enemy = Vector2(0, 0)\nvar player = Vector2(${3 * m}, ${4 * m})\nfor i in range(${f}):\n    enemy = enemy.move_toward(player, 5)\nprint(enemy)` };
  } },
  { id: 'v2-21', difficulty: 'dificil', title: 'Bouncing off the ground', build: () => {
    const v = [randInt(-9, 9), randInt(1, 9)];
    return { prompt: `A ball falls with velocity (${v}) (positive y is downward). Show its velocity after bouncing off the ground (a horizontal surface with an upward normal).`,
      code: `var vel = Vector2(${v})\nprint(vel.bounce(Vector2.UP))` };
  } },
  { id: 'v2-22', difficulty: 'dificil', title: 'Rotating a vector', build: () => {
    const v = [randInt(1, 9), randInt(1, 9)], q = pickRandom([1, 2, 3]);
    return { prompt: `Rotate the vector (${v}) by ${q * 90}° (convert degrees to radians) and round the result component by component to absorb decimal errors. Show it.`,
      code: `print(Vector2(${v}).rotated(deg_to_rad(${q * 90})).round())` };
  } },
  { id: 'v2-23', difficulty: 'dificil', title: 'Limiting the speed', build: () => {
    const t = v2TripleExacto(), k = randInt(2, 4);
    return { prompt: `A character's maximum speed is 5. Show the vector (${t.a * k * t.sx}, ${t.b * k * t.sy}) with its length limited to 5.`,
      code: `print(Vector2(${t.a * k * t.sx}, ${t.b * k * t.sy}).limit_length(5))` };
  } },
  { id: 'v2-24', difficulty: 'dificil', title: 'Angle in degrees', build: () => {
    const [v] = pickRandom([[[4, 4], 45], [[0, 7], 90], [[-5, 0], 180], [[3, -3], -45]]);
    return { prompt: `Show the angle of the vector (${v}) in degrees, rounded to the nearest integer.`,
      code: `print(round(rad_to_deg(Vector2(${v}).angle())))` };
  } },

  // ---------------- experto ----------------
  { id: 'v2-25', difficulty: 'experto', title: 'Center of a group', build: () => {
    const n = pickRandom([2, 4]);
    const pts = Array.from({ length: n }, () => `Vector2(${randInt(0, 20)}, ${randInt(0, 20)})`);
    return { prompt: `Create a function that takes an array of 2D points and returns their center (the average: the sum of all vectors divided by their count). Show the result for <code>[${pts.join(', ')}]</code>.`,
      code: `func center(points):\n    var total = Vector2(0, 0)\n    for p in points:\n        total += p\n    return total / points.size()\nprint(center([${pts.join(', ')}]))` };
  } },
  { id: 'v2-26', difficulty: 'experto', title: 'Counting nearby enemies', build: () => {
    const n = randInt(4, 6), r = randInt(8, 18);
    const ene = Array.from({ length: n }, () => `Vector2(${randInt(0, 40)}, ${randInt(0, 40)})`);
    return { prompt: `Create a function that takes a player, a list of enemies and a radius, and counts how many enemies are at a distance less than or equal to the radius from the player. With the player at (20, 20), enemies <code>[${ene.join(', ')}]</code> and radius ${r}, show the result.`,
      code: `func count_near(player, enemies, radius):\n    var count = 0\n    for e in enemies:\n        if player.distance_to(e) <= radius:\n            count += 1\n    return count\nvar enemies = [${ene.join(', ')}]\nprint(count_near(Vector2(20, 20), enemies, ${r}))` };
  } },
  { id: 'v2-27', difficulty: 'experto', title: 'Function that moves and limits', build: () => {
    const p = [randInt(0, 100), randInt(0, 100)], v = [randInt(-80, 80), randInt(-80, 80)];
    return { prompt: `Create a function that takes a position, a velocity and a delta, computes the new position and keeps it inside a 100×100 screen (limiting each component between 0 and 100). Show the result with position (${p}), velocity (${v}) and delta 1.`,
      code: `func move_limited(pos, vel, delta):\n    var new = pos + vel * delta\n    return new.clamp(Vector2(0, 0), Vector2(100, 100))\nprint(move_limited(Vector2(${p}), Vector2(${v}), 1))` };
  } },
  { id: 'v2-28', difficulty: 'experto', title: 'Shooting toward the target', build: () => {
    const m = randInt(2, 5), frames = randInt(2, 4);
    return { prompt: `A bullet leaves (0, 0) toward the target (${3 * m}, ${4 * m}). Compute the unit vector pointing from the origin to the target and move the bullet ${frames} frames, advancing 10 units per frame in that direction. Show the bullet's position.`,
      code: `var origin = Vector2(0, 0)\nvar target = Vector2(${3 * m}, ${4 * m})\nvar dir = origin.direction_to(target)\nvar bullet = origin\nfor i in range(${frames}):\n    bullet += dir * 10\nprint(bullet)` };
  } },

  // ---------------- maestro ----------------
  { id: 'v2-29', difficulty: 'maestro', title: 'Ball bouncing on the screen', build: () => {
    const p = [randInt(10, 40), randInt(10, 40)], v = [randInt(5, 12) * pickRandom([1, -1]), randInt(5, 12) * pickRandom([1, -1])], f = randInt(8, 14);
    return { prompt: `Create a function that simulates a ball on a 50×50 screen: it takes position, velocity and frames. On each frame add the velocity to the position; if x leaves the 0–50 range reverse the x velocity, and if y leaves it reverse the y velocity. Return the final position. Show the result with position (${p}), velocity (${v}) and ${f} frames.`,
      code: `func simulate(pos, vel, frames):\n    for i in range(frames):\n        pos += vel\n        if pos.x < 0 or pos.x > 50:\n            vel.x = -vel.x\n        if pos.y < 0 or pos.y > 50:\n            vel.y = -vel.y\n    return pos\nprint(simulate(Vector2(${p}), Vector2(${v}), ${f}))` };
  } },
  { id: 'v2-30', difficulty: 'maestro', title: 'In how many frames does it catch up?', build: () => {
    let m, paso;
    do { m = randInt(3, 9); paso = pickRandom([3, 4, 6, 7]); } while ((5 * m) % paso === 0);
    return { prompt: `An enemy starts at (0, 0) and chases the player, standing still at (${3 * m}, ${4 * m}), moving ${paso} units per frame toward it without overshooting. Create a function that counts the frames needed until the enemy reaches the player exactly and returns the count. Show it.`,
      code: `func frames_hasta_reach(enemy, player, step):\n    var frames = 0\n    while enemy != player:\n        enemy = enemy.move_toward(player, step)\n        frames += 1\n    return frames\nprint(frames_hasta_reach(Vector2(0, 0), Vector2(${3 * m}, ${4 * m}), ${paso}))` };
  } },
  { id: 'v2-31', difficulty: 'maestro', title: 'Bouncing off a wall\'s normal', build: () => {
    const v = [randInt(-9, -1), randInt(-9, 9)];
    return { prompt: `A ball with velocity (${v}) hits a vertical wall to its left (the wall's normal points to the right). Create a function that takes the velocity, the normal and a loss factor, and returns the reflected velocity multiplied by that factor. Show the result with velocity (${v}), that normal and a factor of 0.5.`,
      code: `func bounce(vel, normal, lost):\n    return vel.bounce(normal) * lost\nprint(bounce(Vector2(${v}), Vector2.RIGHT, 0.5))` };
  } },
];

// ---------------- modo "Encuentra el error" ----------------
const BUG_VECTOR2 = {
  label: 'Vector2 and math',
  items: [
    { id: 'bug-v2-1', difficulty: 'facil', title: 'Only adds x', prompt: 'The goal is to print the sum of the two vectors, but only the x values are added. Fix it so that it prints <code>(4.0, 6.0)</code>.', code: 'var a = Vector2(1, 2)\nvar b = Vector2(3, 4)\nprint(a.x + b.x)', expected: '(4.0, 6.0)' },
    { id: 'bug-v2-2', difficulty: 'facil', title: 'Squared length', prompt: 'The goal is the length of the vector (<code>5.0</code>), but the method used returns the squared length. Fix it.', code: 'print(Vector2(3, 4).length_squared())', expected: '5.0' },
    { id: 'bug-v2-3', difficulty: 'medio', title: 'The clamp arguments', prompt: 'The goal is to limit the value 15 to the range 0 to 10, but the arguments of <code>clamp(value, min, max)</code> are in a different order. Fix it so that it prints <code>10</code>.', code: 'print(clamp(0, 15, 10))', expected: '10' },
    { id: 'bug-v2-4', difficulty: 'medio', title: 'Speed without normalizing', prompt: 'The character should move 10 units in the direction of the vector, but the vector is multiplied without being normalized. Fix it so that it prints <code>(6.0, 8.0)</code>.', code: 'var dir = Vector2(3, 4)\nprint(dir * 10)', expected: '(6.0, 8.0)' },
    { id: 'bug-v2-5', difficulty: 'medio', title: 'The function returns nothing', prompt: 'The goal is to move <code>p</code> by <code>(1, 1)</code>, but a Vector2 is copied when passed to the function, so <code>p</code> doesn\'t change. Fix it (return the result and store it) so that it prints <code>(1.0, 1.0)</code>.', code: 'func move(pos, vel):\n    pos += vel\nvar p = Vector2(0, 0)\nmove(p, Vector2(1, 1))\nprint(p)', expected: '(1.0, 1.0)' },
    { id: 'bug-v2-6', difficulty: 'dificil', title: 'Degrees where radians belong', prompt: 'The goal is the cosine of 60°, which is <code>0.5</code>, but <code>cos()</code> takes radians. Fix it.', code: 'print(cos(60))', expected: '0.5' },
    { id: 'bug-v2-7', difficulty: 'dificil', title: 'Backwards direction', prompt: 'The enemy should compute the direction toward the player (who is below, at <code>(0, 10)</code>), but it computes it backwards. Fix it so that it prints <code>(0.0, 1.0)</code>.', code: 'var enemy = Vector2(0, 0)\nvar player = Vector2(0, 10)\nprint(player.direction_to(enemy))', expected: '(0.0, 1.0)' },
    { id: 'bug-v2-8', difficulty: 'experto', title: 'Integer division', prompt: 'The goal is the decimal average <code>3.5</code>, but between two integers <code>/</code> truncates. Fix it.', code: 'print(7 / 2)', expected: '3.5' },
  ]
};

// ---------------- modo "Predice la salida" ----------------
const PREDICT_VECTOR2 = {
  label: 'Vector2 and math',
  items: [
    { id: 'predict-v2-1', difficulty: 'facil', title: 'Multiplying a vector', prompt: 'What does this code print?', code: 'print(Vector2(1, 2) * 3)', options: ['(3.0, 2.0)', '(3.0, 6.0)', '9', '(1.0, 6.0)'], answerIndex: 1 },
    { id: 'predict-v2-2', difficulty: 'facil', title: 'Constants', prompt: 'What does this code print?', code: 'print(Vector2.RIGHT + Vector2.UP * 2)', options: ['(1.0, 2.0)', '(-1.0, 2.0)', '(1.0, -2.0)', '(3.0, 0.0)'], answerIndex: 2 },
    { id: 'predict-v2-3', difficulty: 'medio', title: 'Length', prompt: 'What does this code print?', code: 'print(Vector2(6, 8).length())', options: ['14.0', '10.0', '100.0', '48.0'], answerIndex: 1 },
    { id: 'predict-v2-4', difficulty: 'medio', title: 'Copied, not linked', prompt: 'What does this code print?', code: 'var a = Vector2(1, 2)\nvar b = a\nb.x = 9\nprint(a)', options: ['(9.0, 2.0)', '(1.0, 2.0)', '(9.0, 9.0)', 'Error'], answerIndex: 1 },
    { id: 'predict-v2-5', difficulty: 'medio', title: 'clamp and sign', prompt: 'What does this code print?', code: 'print(clamp(-5, 0, 10) + sign(-8))', options: ['-13', '-1', '1', '5'], answerIndex: 1 },
    { id: 'predict-v2-6', difficulty: 'dificil', title: 'A function doesn\'t change the original', prompt: 'What does this code print?', code: 'func move(p):\n    p.x += 100\nvar pos = Vector2(0, 0)\nmove(pos)\nprint(pos)', options: ['(100.0, 0.0)', '(0.0, 0.0)', '(0.0, 100.0)', 'null'], answerIndex: 1 },
    { id: 'predict-v2-7', difficulty: 'dificil', title: 'Integer versus float', prompt: 'What does this code print?', code: 'print(7 / 2)\nprint(7 / 2.0)', options: ['3\n3', '3.5\n3.5', '3\n3.5', '3.5\n3'], answerIndex: 2 },
    { id: 'predict-v2-8', difficulty: 'experto', title: 'Bounce', prompt: 'What does this code print?', code: 'print(Vector2(2, 3).bounce(Vector2.UP))', options: ['(-2.0, 3.0)', '(2.0, -3.0)', '(-2.0, -3.0)', '(2.0, 3.0)'], answerIndex: 1 },
  ]
};
