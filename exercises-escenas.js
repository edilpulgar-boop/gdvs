// ---- exercises-escenas.js ----
// Ejercicios del modo "🎮 Escenas": el estudiante escribe el script de un nodo, pulsa ▶ Jugar y,
// si el script se comporta como el de referencia, la escena arranca y puede jugarla.
//
// Cada ejercicio:
//   id, difficulty, title, prompt (HTML; los <code> se pueden tocar para insertarlos en el editor),
//   scene      -> clave de SCENE_TEMPLATES donde se juega
//   solution   -> script de referencia (también es la "solución" del candado 🔒)
//   hints      -> pistas de la más vaga a la más concreta (las del esqueleto se añaden solas)
//   requires   -> regex que debe aparecer en el código (+ mensaje si falta)
//   params     -> variables @export que el estudiante puede cambiar (la solución se prueba con SUS valores)
//   scenarios  -> teclas mantenidas durante 1 s; se compara el script del estudiante con la solución

const SCENE_EXERCISES = [
  {
    id: 'escena-topdown-mover-correr',
    difficulty: 'facil',
    title: 'Top-down movement with run',
    scene: 'movimiento',
    prompt: ('Write the script for a top-down <code>CharacterBody2D</code>: <code>extends CharacterBody2D</code>. ' +
      'Declare <code>@export var speed: float = 150.0</code> and <code>@export var run_speed: float = 250.0</code>. ' +
      'In <code>_physics_process(delta)</code> create <code>direction</code> with <code>Vector2(Input.get_axis("ui_left", "ui_right"), Input.get_axis("ui_up", "ui_down"))</code> ' +
      'and normalize it with <code>.normalized()</code> so diagonals are not faster. ' +
      'Use <code>run_speed</code> while <code>Input.is_action_pressed("run")</code> (Shift key) and <code>speed</code> otherwise. ' +
      'Finish with <code>velocity = direction * current_speed</code> and <code>move_and_slide()</code>. When you are done, press <b>▶ Play</b>.'),
    solution:
`extends CharacterBody2D\n\n@export var speed: float = 150.0\n@export var run_speed: float = 250.0\n\nfunc _physics_process(delta):\n\t# Get the direction\n\tvar direction = Vector2(\n\t\tInput.get_axis("ui_left", "ui_right"),\n\t\tInput.get_axis("ui_up", "ui_down")\n\t)\n\n\t# Keep the diagonal from being faster\n\tdirection = direction.normalized()\n\n\t# Check whether it is running\n\tvar current_speed = speed\n\n\tif Input.is_action_pressed("run"):\n\t\tcurrent_speed = run_speed\n\n\t# Apply movement\n\tvelocity = direction * current_speed\n\n\tmove_and_slide()\n`,
    hints: [
      'Start with <code>extends CharacterBody2D</code>: that node provides <code>velocity</code> and <code>move_and_slide()</code>.',
      'The direction comes from two axes: <code>Input.get_axis("ui_left", "ui_right")</code> for X and <code>Input.get_axis("ui_up", "ui_down")</code> for Y, together inside a <code>Vector2(...)</code>.',
      'On a diagonal X and Y are both 1 and you move ~1.41 times faster. Fix it with <code>direction = direction.normalized()</code>.',
      'Store the speed in a variable: <code>var current_speed = speed</code> and, only inside <code>if Input.is_action_pressed("run"):</code>, change it to <code>run_speed</code>.',
      'At the end: <code>velocity = direction * current_speed</code> and then <code>move_and_slide()</code>. Without that call the character will not move.',
    ],
    params: ['speed', 'run_speed'],
    requires: [
      { re: /^\s*extends\s+CharacterBody2D\b/m,
        msg: 'Missing <code>extends CharacterBody2D</code> at the top of the script.' },
      { re: /func\s+_physics_process\s*\(/,
        msg: 'The <code>_physics_process(delta)</code> function is missing.' },
    ],
    scenarios: [
      { actions: [], label: 'with no key pressed',
        tip: 'With no keys the <code>velocity</code> must be (0, 0): the character stays still.' },
      { actions: ['ui_right'], label: 'when moving right',
        tip: 'Check the direction with <code>Input.get_axis(...)</code> and that you use <code>speed</code>.' },
      { actions: ['ui_right', 'ui_down'], label: 'when moving diagonally (→ and ↓)',
        tip: 'Did you normalize the direction? With <code>direction = direction.normalized()</code> the diagonal is not faster.' },
      { actions: ['ui_right', 'run'], label: 'when running right (Shift)',
        tip: 'With the <code>"run"</code> action pressed you must use <code>run_speed</code>.' },
      { actions: ['ui_left', 'ui_up', 'run'], label: 'when running diagonally (← and ↑)',
        tip: 'Normalize the direction <b>before</b> multiplying it by the speed.' },
    ],
  },
];

const SCENE_SIM_FRAMES = 60;   // 1 segundo a 60 fps

function fmtSceneVec(v) {
  return (v && typeof v.x === 'number') ? '(' + v.x.toFixed(1) + ', ' + v.y.toFixed(1) + ')' : String(v);
}

// Compara el script del estudiante con el de referencia.
// Devuelve { ok: true } o { ok: false, message: <HTML> } con la razón concreta del fallo.
// Los valores de las variables @export (speed, run_speed...) se pueden cambiar: el script de referencia
// se prueba con los valores del propio estudiante, así solo se compara el comportamiento.
function solutionWithParams(ex, values) {
  let sol = ex.solution;
  for (const name of ex.params || []) {
    const v = values[name];
    if (typeof v !== 'number' || !isFinite(v)) continue;
    sol = sol.replace(new RegExp('(@export\\s+var\\s+' + name + '\\b[^=\\n]*=\\s*)-?[\\d.]+'), '$1' + String(v));
  }
  return sol;
}

function checkSceneExercise(ex, code) {
  for (const r of ex.requires || []) {
    if (!r.re.test(code)) return { ok: false, message: r.msg };
  }
  for (const sc of ex.scenarios) {
    let want, got;
    try { got = simulateScene(ex.scene, code, sc.actions, SCENE_SIM_FRAMES); }
    catch (e) {
      const ge = (typeof godotError === 'function') ? godotError(e.message) : { head: e.message, tip: '' };
      return { ok: false, message: escapeHintHtml(ge.head) + (ge.tip ? ' — ' + ge.tip : '') };
    }
    const values = {};
    for (const name of ex.params || []) { const v = got.globals[name]; values[name] = (v && typeof v === 'object' && 'v' in v) ? v.v : v; }
    try { want = simulateScene(ex.scene, solutionWithParams(ex, values), sc.actions, SCENE_SIM_FRAMES); }
    catch (e) { return { ok: true }; }   // la solución de referencia no debería fallar; si pasa, no bloqueamos
    const dv = Math.hypot(want.velocity.x - got.velocity.x, want.velocity.y - got.velocity.y);
    if (!(dv < 0.01)) {
      return { ok: false, message: `${sc.label}: <code>velocity</code> should be ${fmtSceneVec(want.velocity)} and yours is ${fmtSceneVec(got.velocity)}. ${sc.tip}` };
    }
    const dp = Math.hypot(want.position.x - got.position.x, want.position.y - got.position.y);
    if (!(dp < 0.5)) {
      return { ok: false, message: `${sc.label}: your <code>velocity</code> is right, but the character does not move as it should. Do you call <code>move_and_slide()</code> at the end of <code>_physics_process</code>?` };
    }
  }
  return { ok: true };
}
