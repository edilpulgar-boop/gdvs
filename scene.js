// ---- scene.js ----
// Motor mínimo de "escenas" jugables: Character2D (plataformas) y TopDown2D
// (vista desde arriba, con enemigo y disparos). El estudiante escribe
// _physics_process(delta) y nosotros lo llamamos ~60 veces por segundo,
// dibujando el resultado.
//
// Deliberadamente NO hay física real (colisiones, capas, etc.) — la
// gravedad y el piso los resuelve el propio código del estudiante, igual
// que en Godot real. Nosotros solo damos player/Input y el loop.

const SCENE_TEMPLATES = {
  character2d: {
    label: 'Character2D (platformer)',
    hint: '← → or the touch buttons · space/Jump to jump',
    touchLabel: '⤒ Jump',
    groundY: 332,
    starterCode: `func _physics_process(delta):
    # gravity
    player.velocity.y += 900 * delta

    # move with the arrow keys
    if Input.is_action_pressed("ui_right"):
        player.velocity.x = 200
    elif Input.is_action_pressed("ui_left"):
        player.velocity.x = -200
    else:
        player.velocity.x = 0

    # jump with space (only if touching the floor)
    if Input.is_action_just_pressed("ui_select") and player.position.y >= 300:
        player.velocity.y = -420

    player.position.x += player.velocity.x * delta
    player.position.y += player.velocity.y * delta

    # floor: don't let it fall below y = 300
    if player.position.y > 300:
        player.position.y = 300
        player.velocity.y = 0
`,
    createInitialState: () => ({
      player: { position: makeVec(100, 300), velocity: makeVec(0, 0) },
    }),
  },

  topdown2d: {
    label: 'TopDown2D (shooter)',
    hint: '← ↑ ↓ → or WASD · space: shoot',
    touchLabel: '● Shoot',
    starterCode: `# TopDown2D: move, shoot and dodge the enemy.
# Available: player, enemy, bullets, screen_size (600 x 400) and Input.
# The game draws "Score: N" using your score variable.

var score = 0
var cooldown = 0.0

func _physics_process(delta):
    # 1) move the player (get_vector already limits the length to 1)
    var dir = Input.get_vector("ui_left", "ui_right", "ui_up", "ui_down")
    player.position += dir * 200 * delta
    player.position = player.position.clamp(Vector2(0, 0), screen_size)
    if dir.length() > 0:
        player.facing = dir.normalized()

    # 2) shoot with space, with a pause between shots
    cooldown -= delta
    if Input.is_action_just_pressed("ui_select") and cooldown <= 0:
        bullets.append({"position": player.position, "velocity": player.facing * 400})
        cooldown = 0.25

    # 3) move the bullets and keep only the ones still on screen
    var alive = []
    for b in bullets:
        b["position"] += b["velocity"] * delta
        var p = b["position"]
        if p.x >= 0 and p.x <= screen_size.x and p.y >= 0 and p.y <= screen_size.y:
            alive.append(b)
    bullets = alive

    # 4) the enemy chases the player
    enemy.position = enemy.position.move_toward(player.position, 90 * delta)

    # 5) a bullet hits the enemy: one point, and it respawns at the top
    for b in bullets:
        if b["position"].distance_to(enemy.position) < 20:
            score += 1
            bullets.erase(b)
            enemy.position = Vector2(randf_range(0, screen_size.x), 0)
            break

    # 6) the enemy touches the player: everything resets
    if enemy.position.distance_to(player.position) < 24:
        score = 0
        player.position = screen_size / 2
        enemy.position = Vector2(0, 0)

# --- CHALLENGES ---
# 1. Make the enemy a little faster each time you hit it.
# 2. Shoot 3 bullets at once: one forward and two with .rotated(0.3) and .rotated(-0.3).
# 3. Add lives: touching the enemy removes one, and at 0 lives the score resets.
`,
    createInitialState: () => ({
      player: { position: makeVec(300, 200), velocity: makeVec(0, 0), facing: makeVec(1, 0) },
      enemy: { position: makeVec(40, 40) },
      bullets: [],
    }),
    setupGlobals: (interp, state) => {
      interp.globals.player = state.player;
      interp.globals.enemy = state.enemy;
      interp.globals.bullets = state.bullets;
      interp.globals.screen_size = makeVec(600, 400);
    },
    // Dibuja leyendo SIEMPRE interp.globals: el estudiante puede reasignar
    // `bullets = vivas` o `score = 0` y el dibujo tiene que seguirlo.
    draw: (ctx, canvas, state, interp) => {
      const g = interp.globals;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#141a14';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      // cuadrícula suave para que se note el movimiento
      ctx.strokeStyle = '#1b231b';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = 0; x <= canvas.width; x += 40) { ctx.moveTo(x + 0.5, 0); ctx.lineTo(x + 0.5, canvas.height); }
      for (let y = 0; y <= canvas.height; y += 40) { ctx.moveTo(0, y + 0.5); ctx.lineTo(canvas.width, y + 0.5); }
      ctx.stroke();

      const posOf = (o) => (isVec(o) ? o : (o && isVec(o.position) ? o.position : null));

      // balas (diccionarios con "position" o directamente Vector2)
      if (Array.isArray(g.bullets)) {
        ctx.fillStyle = '#ffd166';
        for (const b of g.bullets) {
          const bp = posOf(b);
          if (!bp) continue;
          ctx.beginPath();
          ctx.arc(bp.x, bp.y, 4, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      // enemigo
      const ep = posOf(g.enemy);
      if (ep) {
        ctx.fillStyle = '#ff6b6b';
        ctx.fillRect(ep.x - 14, ep.y - 14, 28, 28);
      }
      // jugador + una rayita hacia donde mira
      const pp = posOf(g.player);
      if (pp) {
        ctx.fillStyle = '#5fd9c0';
        ctx.fillRect(pp.x - 14, pp.y - 14, 28, 28);
        const f = g.player && isVec(g.player.facing) ? g.player.facing : null;
        if (f) {
          ctx.strokeStyle = '#0d1f1a';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(pp.x, pp.y);
          ctx.lineTo(pp.x + f.x * 18, pp.y + f.y * 18);
          ctx.stroke();
        }
      }
      // marcador
      if (isNum(g.score)) {
        ctx.fillStyle = '#e7eaf1';
        ctx.font = '600 15px "JetBrains Mono", monospace';
        ctx.textBaseline = 'top';
        ctx.fillText('Score: ' + gdStr(g.score), 12, 10);
      }
    },
  },
};

// ---- Texto en pantalla (HUD) ----
// Any scene can show the text variables `text`, `text2`, `text3`, `text4`
// defined by the script (the Godot 2D examples use them to "draw" values).
function drawHud(ctx, interp) {
  const g = interp.globals;
  ctx.fillStyle = '#e7eaf1';
  ctx.font = '600 13px "JetBrains Mono", monospace';
  ctx.textBaseline = 'top';
  let y = 10;
  for (const name of ['text', 'text2', 'text3', 'text4']) {
    if (g[name] === undefined || g[name] === null || g[name] === '') continue;
    ctx.fillText(gdStr(g[name]), 12, y);
    y += 18;
  }
}

// ---- Sandbox2D: escenario genérico para los ejemplos de Godot 2D ----
// Dibuja por convención las variables globales que existan:
//   player, enemy (one), enemies[] (Vector2 or dictionaries/objects with "position"; if they carry "health" it is written on top),
//   coins[], bullets[], route[] (points joined by a line), target (line from the player),
//   mark (ring), zone (dotted circle).
SCENE_TEMPLATES.sandbox2d = {
  label: 'Sandbox2D (Godot examples)',
  hint: '← ↑ ↓ → or WASD · space: action',
  touchLabel: '● Action',
  starterCode: `# Sandbox2D: a free stage to try code.
# Available: player, enemy, enemies, coins, bullets, route, target, mark, zone,
# screen_size (600 x 400) and Input. Show text on screen with the text variable.
var text = ""

func _physics_process(delta):
    var dir = Input.get_vector("ui_left", "ui_right", "ui_up", "ui_down")
    player.position += dir * 200 * delta
    text = "player: " + str(player.position)
`,
  createInitialState: () => ({
    player: { position: makeVec(300, 200), velocity: makeVec(0, 0), facing: makeVec(1, 0) },
    enemy: { position: makeVec(520, 80) },
    enemies: [],
    coins: [],
    bullets: [],
  }),
  setupGlobals: (interp, state) => {
    interp.globals.player = state.player;
    interp.globals.enemy = state.enemy;
    interp.globals.enemies = state.enemies;
    interp.globals.coins = state.coins;
    interp.globals.bullets = state.bullets;
    interp.globals.screen_size = makeVec(600, 400);
  },
  draw: (ctx, canvas, state, interp) => {
    const g = interp.globals;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#141a14';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = '#1b231b';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = 0; x <= canvas.width; x += 40) { ctx.moveTo(x + 0.5, 0); ctx.lineTo(x + 0.5, canvas.height); }
    for (let y = 0; y <= canvas.height; y += 40) { ctx.moveTo(0, y + 0.5); ctx.lineTo(canvas.width, y + 0.5); }
    ctx.stroke();

    const posOf = (o) => (isVec(o) ? o : (o && typeof o === 'object' && isVec(o.position) ? o.position : null));
    const list = (a) => (Array.isArray(a) ? a : []);
    const label = (txt, x, y, color) => {
      ctx.fillStyle = color || '#e7eaf1';
      ctx.font = '600 11px "JetBrains Mono", monospace';
      ctx.textBaseline = 'middle';
      ctx.textAlign = 'center';
      ctx.fillText(txt, x, y);
      ctx.textAlign = 'left';
    };

    // zona (Area2D) y marca
    const zp = posOf(g.zone);
    if (zp) {
      ctx.strokeStyle = '#5aa9e6'; ctx.lineWidth = 2; ctx.setLineDash([6, 5]);
      ctx.beginPath(); ctx.arc(zp.x, zp.y, 40, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
    }
    const mp = posOf(g.mark);
    if (mp) {
      ctx.strokeStyle = '#c993e0'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(mp.x, mp.y, 12, 0, Math.PI * 2); ctx.stroke();
    }
    // ruta
    const route = list(g.route).map(posOf).filter(Boolean);
    if (route.length) {
      ctx.strokeStyle = '#4d5468'; ctx.lineWidth = 1.5; ctx.setLineDash([4, 4]);
      ctx.beginPath();
      route.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)));
      ctx.closePath(); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = '#7b8296';
      route.forEach((p) => { ctx.beginPath(); ctx.arc(p.x, p.y, 4, 0, Math.PI * 2); ctx.fill(); });
    }
    // línea hacia el objetivo
    const pp = posOf(g.player);
    const op = posOf(g.target);
    if (pp && op) {
      ctx.strokeStyle = '#e8a33d'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(pp.x, pp.y); ctx.lineTo(op.x, op.y); ctx.stroke();
      ctx.beginPath(); ctx.arc(op.x, op.y, 20, 0, Math.PI * 2); ctx.stroke();
    }
    // monedas
    ctx.fillStyle = '#ffd166';
    for (const c of list(g.coins)) {
      const cp = posOf(c); if (!cp) continue;
      ctx.beginPath(); ctx.arc(cp.x, cp.y, 8, 0, Math.PI * 2); ctx.fill();
    }
    // balas
    for (const b of list(g.bullets)) {
      const bp = posOf(b); if (!bp) continue;
      ctx.beginPath(); ctx.arc(bp.x, bp.y, 4, 0, Math.PI * 2); ctx.fill();
    }
    // enemigos
    const foes = list(g.enemies).slice();
    if (g.enemy) foes.push(g.enemy);
    for (const e of foes) {
      const ep = posOf(e); if (!ep) continue;
      ctx.fillStyle = '#ff6b6b';
      ctx.fillRect(ep.x - 14, ep.y - 14, 28, 28);
      if (e && typeof e === 'object' && !isVec(e) && isNum(e.health)) label(gdStr(e.health), ep.x, ep.y, '#1a0d0d');
    }
    // jugador
    if (pp) {
      ctx.fillStyle = '#5fd9c0';
      ctx.fillRect(pp.x - 14, pp.y - 14, 28, 28);
      const f = g.player && isVec(g.player.facing) ? g.player.facing : null;
      if (f) {
        ctx.strokeStyle = '#0d1f1a'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(pp.x, pp.y); ctx.lineTo(pp.x + f.x * 18, pp.y + f.y * 18); ctx.stroke();
      }
    }
    drawHud(ctx, interp);
  },

};

// Escena de los ejercicios "🎮 Escenas": un CharacterBody2D visto desde arriba.
// El script del estudiante es el propio nodo: `velocity` y `position` son suyas y
// move_and_slide() mueve el nodo con esa velocity (chocando con los bordes y los bloques).
SCENE_TEMPLATES.movimiento = {
  exerciseOnly: true,   // no sale en el selector del modo escena normal; solo en los ejercicios de escena
  label: 'Top-Down movement',
  hint: 'Arrows or WASD to move · Shift to run',
  touchLabel: 'run',   // el botón lleva el nombre de la acción de Input que dispara
  touchAction: 'run',
  groundY: 0,
  starterCode: '',
  createInitialState: () => ({
    delta: 1 / 60,
    trail: [],
    blocks: [
      { x: 70, y: 60, w: 70, h: 50 },
      { x: 440, y: 270, w: 90, h: 50 },
      { x: 250, y: 330, w: 60, h: 40 },
    ],
  }),
  setupGlobals: (interp, state) => {
    const HALF = 14, W = 600, H = 400;
    interp.globals.velocity = makeVec(0, 0);
    interp.globals.position = makeVec(300, 200);
    interp.globals.global_position = interp.globals.position;
    const hits = (x, y) => state.blocks.some(b => x + HALF > b.x && x - HALF < b.x + b.w && y + HALF > b.y && y - HALF < b.y + b.h);
    // move_and_slide(): mueve el nodo con `velocity` (px/s). Si choca, se queda pegado y "resbala" por el otro eje.
    interp.hostFunctions.move_and_slide = () => {
      const g = interp.globals;
      const v = g.velocity;
      if (!isVec(v)) throw new Error('velocity must be a Vector2 (for example: velocity = direction * speed)');
      const p = g.position;
      let nx = p.x + v.x * state.delta, ny = p.y;
      let vx = v.x, vy = v.y;
      nx = Math.min(W - HALF, Math.max(HALF, nx));
      if (hits(nx, ny)) { nx = p.x; vx = 0; }
      ny = p.y + v.y * state.delta;
      ny = Math.min(H - HALF, Math.max(HALF, ny));
      if (hits(nx, ny)) { ny = p.y; vy = 0; }
      g.position = makeVec(nx, ny);
      g.global_position = g.position;
      g.velocity = makeVec(vx, vy);
      return null;
    };
  },
  draw: (ctx, canvas, state, interp) => {
    const g = interp.globals;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#141a14';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = '#1b231b';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = 0; x <= canvas.width; x += 40) { ctx.moveTo(x + 0.5, 0); ctx.lineTo(x + 0.5, canvas.height); }
    for (let y = 0; y <= canvas.height; y += 40) { ctx.moveTo(0, y + 0.5); ctx.lineTo(canvas.width, y + 0.5); }
    ctx.stroke();
    ctx.fillStyle = '#2a3342';
    state.blocks.forEach(b => ctx.fillRect(b.x, b.y, b.w, b.h));
    const pos = isVec(g.position) ? g.position : makeVec(300, 200);
    const vel = isVec(g.velocity) ? g.velocity : makeVec(0, 0);
    const spd = Math.hypot(vel.x, vel.y);
    const running = !!(g.Input && g.Input.heldActions && g.Input.heldActions.has('run'));
    // estela: se alarga cuanto más rápido vas
    state.trail.push({ x: pos.x, y: pos.y });
    if (state.trail.length > 18) state.trail.shift();
    state.trail.forEach((t, i) => {
      ctx.fillStyle = running ? 'rgba(255,170,80,' + (i / 60) + ')' : 'rgba(95,217,192,' + (i / 70) + ')';
      ctx.fillRect(t.x - 10, t.y - 10, 20, 20);
    });
    ctx.fillStyle = running ? '#ffaa50' : '#5fd9c0';
    ctx.fillRect(pos.x - 14, pos.y - 14, 28, 28);
    if (spd > 0) {
      ctx.strokeStyle = '#0d1f1a'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(pos.x, pos.y); ctx.lineTo(pos.x + vel.x / spd * 18, pos.y + vel.y / spd * 18); ctx.stroke();
    }
    ctx.font = "13px 'JetBrains Mono', monospace";
    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = '#9aa3b5';
    ctx.fillText('velocity: (' + vel.x.toFixed(0) + ', ' + vel.y.toFixed(0) + ')   ' + 'speed' + ': ' + spd.toFixed(0) + (running ? '  ⚡' : ''), 10, canvas.height - 10);
  },
};

const SCENE_KEY_TO_ACTION = {
  ArrowRight: 'ui_right', ArrowLeft: 'ui_left', ArrowUp: 'ui_up', ArrowDown: 'ui_down',
  ' ': 'ui_select', Spacebar: 'ui_select',
  Shift: 'run',
  w: 'ui_up', W: 'ui_up', a: 'ui_left', A: 'ui_left', s: 'ui_down', S: 'ui_down', d: 'ui_right', D: 'ui_right',
};

// Práctica libre de personaje: la escena de los ejercicios (CharacterBody2D con velocity y move_and_slide()),
// pero sin ejercicio ni validación: lo que escribas es lo que se ejecuta. Admite scripts top-down (sin gravedad)
// y de plataformas (gravedad + is_on_floor()): el suelo es el borde de abajo y la parte de arriba de los bloques.
const PERSONAJE_STARTER_TOPDOWN = `extends CharacterBody2D

@export var speed: float = 150.0

func _physics_process(delta):
\t# Get the direction
\tvar direction = Vector2(
\t\tInput.get_axis("ui_left", "ui_right"),
\t\tInput.get_axis("ui_up", "ui_down")
\t)

\t# Keep the diagonal from being faster
\tdirection = direction.normalized()

\t# Apply movement
\tvelocity = direction * speed

\tmove_and_slide()
`;
const PERSONAJE_STARTER_PLATAFORMAS = `extends CharacterBody2D

@export var speed: float = 150.0
@export var run_speed: float = 250.0
@export var gravity: float = 980.0
@export var jump_velocity: float = -450.0

func _physics_process(delta):
\t# Apply gravity if the character is in the air
\tif not is_on_floor():
\t\tvelocity.y += gravity * delta

\t# Jump (only when on the floor)
\tif Input.is_action_just_pressed("jump") and is_on_floor():
\t\tvelocity.y = jump_velocity

\t# Get the horizontal direction
\tvar direction = Input.get_axis("ui_left", "ui_right")

\t# Pick the current speed (walk or run)
\tvar current_speed = speed
\tif Input.is_action_pressed("run"):
\t\tcurrent_speed = run_speed

\t# Apply horizontal movement
\tvelocity.x = direction * current_speed

\tmove_and_slide()
`;
function personajeSetupGlobals(interp, state) {
  SCENE_TEMPLATES.movimiento.setupGlobals(interp, state);   // velocity, position y bloques
  const HALF = 14, W = 600, H = 400;
  let floor = false, wall = false, ceiling = false;
  const hits = (x, y) => state.blocks.some(b => x + HALF > b.x && x - HALF < b.x + b.w && y + HALF > b.y && y - HALF < b.y + b.h);
  interp.hostFunctions.move_and_slide = () => {
    const g = interp.globals;
    const v = g.velocity;
    if (!isVec(v)) throw new Error('velocity must be a Vector2 (for example: velocity = direction * speed)');
    const p = g.position;
    let vx = v.x, vy = v.y;
    wall = false; ceiling = false;
    const tx = p.x + vx * state.delta;
    let nx = Math.min(W - HALF, Math.max(HALF, tx));
    if (nx !== tx || hits(nx, p.y)) { wall = true; if (hits(nx, p.y)) nx = p.x; vx = 0; }
    const ty = p.y + vy * state.delta;
    let ny = Math.min(H - HALF, Math.max(HALF, ty));
    if (ny !== ty) { if (ty < HALF) ceiling = true; vy = 0; }
    if (hits(nx, ny)) { if (vy < 0) ceiling = true; ny = p.y; vy = 0; }
    // ¿hay suelo justo debajo? (así is_on_floor() no parpadea mientras se está apoyado)
    floor = ny >= H - HALF - 0.01 || hits(nx, ny + 1);
    if (floor && vy > 0) vy = 0;
    g.position = makeVec(nx, ny);
    g.global_position = g.position;
    g.velocity = makeVec(vx, vy);
    return null;
  };
  interp.hostFunctions.is_on_floor = () => floor;
  interp.hostFunctions.is_on_wall = () => wall;
  interp.hostFunctions.is_on_ceiling = () => ceiling;
}
SCENE_TEMPLATES.personaje = Object.assign({}, SCENE_TEMPLATES.movimiento, {
  exerciseOnly: false,
  label: 'CharacterBody2D top-down (free practice)',
  starterCode: PERSONAJE_STARTER_TOPDOWN,
  setupGlobals: personajeSetupGlobals,
});
SCENE_TEMPLATES.personaje_plat = Object.assign({}, SCENE_TEMPLATES.personaje, {
  label: 'CharacterBody2D platformer (free practice)',
  hint: '← → or A D to move · Space: jump · Shift: run',
  touchLabel2: 'jump',
  touchAction2: 'jump',
  starterCode: PERSONAJE_STARTER_PLATAFORMAS,
});

function createSceneInputController() {
  const heldActions = new Set();
  const justPressedActions = new Set();

  function press(action) {
    if (!heldActions.has(action)) justPressedActions.add(action);
    heldActions.add(action);
  }
  function release(action) {
    heldActions.delete(action);
  }

  function onKeyDown(e) {
    const action = SCENE_KEY_TO_ACTION[e.key];
    if (!action) return;
    press(action);
    if (action === 'ui_select') { press('ui_accept'); press('jump'); }   // espacio = saltar
    e.preventDefault();
  }
  function onKeyUp(e) {
    const action = SCENE_KEY_TO_ACTION[e.key];
    if (!action) return;
    release(action);
    if (action === 'ui_select') { release('ui_accept'); release('jump'); }
    e.preventDefault();
  }

  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);

  return {
    __gd_input: true,
    heldActions,
    justPressedActions,
    press,
    release,
    clearJustPressed() { justPressedActions.clear(); },
    destroy() {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    },
  };
}

function drawScene(ctx, canvas, templateKey, state, interp) {
  const template = SCENE_TEMPLATES[templateKey];
  if (template.draw) { template.draw(ctx, canvas, state, interp); return; }
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#11151e';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#1c222e';
  ctx.fillRect(0, template.groundY, canvas.width, canvas.height - template.groundY);
  ctx.strokeStyle = '#252c3a';
  ctx.beginPath();
  ctx.moveTo(0, template.groundY);
  ctx.lineTo(canvas.width, template.groundY);
  ctx.stroke();

  const p = state.player.position;
  ctx.fillStyle = '#5fd9c0';
  ctx.fillRect(p.x - 16, p.y - 32, 32, 32);
  drawHud(ctx, interp);
}

// Corre una escena en un canvas. Devuelve { stop() }.
function runScene(templateKey, code, canvas, callbacks) {
  const template = SCENE_TEMPLATES[templateKey];
  const ctx = canvas.getContext('2d');
  const state = template.createInitialState();
  const input = createSceneInputController();

  const interp = new Interpreter((msg, isErr) => {
    if (callbacks.onPrint) callbacks.onPrint(msg, isErr);
  });
  if (template.setupGlobals) template.setupGlobals(interp, state);
  else interp.globals.player = state.player;
  interp.globals.Input = input;

  let stopped = false;
  let rafId = null;
  let lastTime = null;

  function stop() {
    if (stopped) return;
    stopped = true;
    if (rafId) cancelAnimationFrame(rafId);
    input.destroy();
  }

  try {
    interp.run(code);
  } catch (e) {
    input.destroy();
    callbacks.onError(e.message);
    return { stop() {}, input };
  }

  if (!interp.functions['_physics_process']) {
    input.destroy();
    callbacks.onError('The _physics_process(delta) function is missing — the scene needs it to run.');
    return { stop() {}, input };
  }

  function frame(t) {
    if (stopped) return;
    if (lastTime === null) lastTime = t;
    // clamp: si la pestaña estuvo pausada, evita un salto gigante de una sola vez
    const delta = Math.min((t - lastTime) / 1000, 0.05);
    lastTime = t;
    state.delta = delta;
    interp.steps = 0;   // el límite de pasos es por frame (si no, una escena larga acabaría topando con él)
    try {
      interp.callFunction('_physics_process', [mkF(delta)], interp.globals);
    } catch (e) {
      callbacks.onError(e.message);
      stop();
      return;
    }
    input.clearJustPressed();
    drawScene(ctx, canvas, templateKey, state, interp);
    rafId = requestAnimationFrame(frame);
  }

  drawScene(ctx, canvas, templateKey, state, interp);
  rafId = requestAnimationFrame(frame);

  return { stop, input };
}


// Corre un script de escena SIN pantalla: `actions` son las acciones mantenidas todo el rato y `frames`
// los pasos de 1/60 s. Devuelve el estado final (velocity / position) o lanza el error del script.
// Sirve para validar ejercicios comparando el script del estudiante con el de referencia.
function simulateScene(templateKey, code, actions, frames) {
  const template = SCENE_TEMPLATES[templateKey];
  const state = template.createInitialState();
  const interp = new Interpreter(() => {});
  if (template.setupGlobals) template.setupGlobals(interp, state);
  interp.globals.Input = { __gd_input: true, heldActions: new Set(actions), justPressedActions: new Set() };
  interp.run(code);
  if (!interp.functions['_physics_process']) {
    throw new Error('The _physics_process(delta) function is missing — the scene needs it to run.');
  }
  const delta = 1 / 60;
  state.delta = delta;
  for (let i = 0; i < frames; i++) {
    interp.steps = 0;   // el límite de pasos es por frame
    interp.callFunction('_physics_process', [mkF(delta)], interp.globals);
  }
  const g = interp.globals;
  return { velocity: g.velocity, position: g.position, globals: g };
}
