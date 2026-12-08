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
    label: L('Character2D (plataformas)', 'Character2D (platformer)'),
    hint: L('← → o los botones táctiles · espacio/Saltar para saltar', '← → or the touch buttons · space/Jump to jump'),
    touchLabel: L('⤒ Saltar', '⤒ Jump'),
    groundY: 332,
    starterCode: L(`func _physics_process(delta):
    # gravedad
    player.velocity.y += 900 * delta

    # moverse con las flechas
    if Input.is_action_pressed("ui_right"):
        player.velocity.x = 200
    elif Input.is_action_pressed("ui_left"):
        player.velocity.x = -200
    else:
        player.velocity.x = 0

    # saltar con espacio (solo si está tocando el piso)
    if Input.is_action_just_pressed("ui_select") and player.position.y >= 300:
        player.velocity.y = -420

    player.position.x += player.velocity.x * delta
    player.position.y += player.velocity.y * delta

    # piso: no dejar que caiga más abajo de y = 300
    if player.position.y > 300:
        player.position.y = 300
        player.velocity.y = 0
`, `func _physics_process(delta):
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
`),
    createInitialState: () => ({
      player: { position: makeVec(100, 300), velocity: makeVec(0, 0) },
    }),
  },

  topdown2d: {
    label: L('TopDown2D (disparos)', 'TopDown2D (shooter)'),
    hint: L('← ↑ ↓ → o WASD · espacio: disparar', '← ↑ ↓ → or WASD · space: shoot'),
    touchLabel: L('● Disparar', '● Shoot'),
    starterCode: L(`# TopDown2D: muévete, dispara y esquiva al enemigo.
# Disponibles: player, enemy, bullets, screen_size (600 x 400) e Input.
# El juego dibuja "Puntos: N" usando tu variable score.

var score = 0
var cooldown = 0.0

func _physics_process(delta):
    # 1) mover al jugador (get_vector ya limita el largo a 1)
    var dir = Input.get_vector("ui_left", "ui_right", "ui_up", "ui_down")
    player.position += dir * 200 * delta
    player.position = player.position.clamp(Vector2(0, 0), screen_size)
    if dir.length() > 0:
        player.facing = dir.normalized()

    # 2) disparar con espacio, con una pausa entre disparos
    cooldown -= delta
    if Input.is_action_just_pressed("ui_select") and cooldown <= 0:
        bullets.append({"position": player.position, "velocity": player.facing * 400})
        cooldown = 0.25

    # 3) mover las balas y quedarnos solo con las que siguen en pantalla
    var vivas = []
    for b in bullets:
        b["position"] += b["velocity"] * delta
        var p = b["position"]
        if p.x >= 0 and p.x <= screen_size.x and p.y >= 0 and p.y <= screen_size.y:
            vivas.append(b)
    bullets = vivas

    # 4) el enemigo persigue al jugador
    enemy.position = enemy.position.move_toward(player.position, 90 * delta)

    # 5) una bala toca al enemigo: un punto, y reaparece arriba
    for b in bullets:
        if b["position"].distance_to(enemy.position) < 20:
            score += 1
            bullets.erase(b)
            enemy.position = Vector2(randf_range(0, screen_size.x), 0)
            break

    # 6) el enemigo toca al jugador: se reinicia todo
    if enemy.position.distance_to(player.position) < 24:
        score = 0
        player.position = screen_size / 2
        enemy.position = Vector2(0, 0)

# --- RETOS ---
# 1. Haz que el enemigo sea un poco más rápido cada vez que lo golpeas.
# 2. Dispara 3 balas a la vez: una hacia adelante y dos con .rotated(0.3) y .rotated(-0.3).
# 3. Agrega vidas: tocar al enemigo quita una y con 0 vidas se reinicia el puntaje.
`, `# TopDown2D: move, shoot and dodge the enemy.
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
`),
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
        ctx.fillText(L('Puntos: ', 'Score: ') + gdStr(g.score), 12, 10);
      }
    },
  },
};

const SCENE_KEY_TO_ACTION = {
  ArrowRight: 'ui_right', ArrowLeft: 'ui_left', ArrowUp: 'ui_up', ArrowDown: 'ui_down',
  ' ': 'ui_select', Spacebar: 'ui_select',
  w: 'ui_up', W: 'ui_up', a: 'ui_left', A: 'ui_left', s: 'ui_down', S: 'ui_down', d: 'ui_right', D: 'ui_right',
};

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
    e.preventDefault();
  }
  function onKeyUp(e) {
    const action = SCENE_KEY_TO_ACTION[e.key];
    if (!action) return;
    release(action);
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
    callbacks.onError(L('Falta la función _physics_process(delta) — la escena necesita esa función para poder correr.', 'The _physics_process(delta) function is missing — the scene needs it to run.'));
    return { stop() {}, input };
  }

  function frame(t) {
    if (stopped) return;
    if (lastTime === null) lastTime = t;
    // clamp: si la pestaña estuvo pausada, evita un salto gigante de una sola vez
    const delta = Math.min((t - lastTime) / 1000, 0.05);
    lastTime = t;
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
