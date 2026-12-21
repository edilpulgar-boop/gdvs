// =====================================================================
//  Versión "jugable" de cada ejemplo de Godot 2D (examples2d.js).
//  El código real de Godot necesita nodos, física y el Inspector, que GDConsola no tiene.
//  Por eso cada ejemplo trae aquí una adaptación que SÍ corre en las escenas 🎮:
//  la lógica es la misma, pero moviendo `player`, `enemy`, `enemies`, `coins`... a mano.
//  Estructura: EXAMPLES_2D_SCENES[tema] = [ { scene, controls, code }, ... ]  (mismo orden que los ejemplos)
//  scene: 'character2d' (plataformas) | 'sandbox2d' (escenario libre, ver scene.js)
// =====================================================================
const EXAMPLES_2D_SCENES = {

  variables: [
    {
      scene: 'sandbox2d',
      controls: "← → move · space: take 10 damage",
      code: `# Adaptation of "Health, speed and player nodes".
# In real Godot the player is a CharacterBody2D and moves with move_and_slide();
# here we move "player" by hand. Variables and constants work the same way.
const MAX_SPEED = 300.0         # constant: never changes
var health = 100                # changes during the game
var speed := 0.0                # := infers the type (float)
var player_name = "Player"
var text = ""
var text2 = ""

func _ready():
    print("Starting health: ", health)

func _physics_process(delta):
    speed = MAX_SPEED * 0.5
    var dir = Input.get_axis("ui_left", "ui_right")
    player.position.x += dir * speed * delta
    if Input.is_action_just_pressed("ui_select"):
        health = max(health - 10, 0)
    text = player_name + ": " + str(health) + " health"
    text2 = "speed = " + str(speed)
`,
    },
    {
      scene: 'sandbox2d',
      controls: "arrows / WASD: move and collect coins",
      code: `# Adaptation of "Coin counter with HUD".
# In real Godot the text goes in a Label (label.text = ...); here it is drawn with the "text" variable.
var coins_count = 0
var points = 0
var text = ""

func collect_coin():
    coins_count += 1          # adds 1 to what was there
    points += 50
    update_hud()

func update_hud():
    text = "Coins: %d  Points: %d" % [coins_count, points]

func scatter_coins():
    for i in range(6):
        coins.append(Vector2(80 + i * 90, 90 + (i % 3) * 110))

scatter_coins()
update_hud()

func _physics_process(delta):
    var dir = Input.get_vector("ui_left", "ui_right", "ui_up", "ui_down")
    player.position += dir * 220 * delta
    var remaining = []
    for c in coins:
        if c.distance_to(player.position) < 22:
            collect_coin()
        else:
            remaining.append(c)
    coins = remaining
    if coins.size() == 0:
        scatter_coins()
`,
    },
  ],

  condicionales: [
    {
      scene: 'character2d',
      controls: "← → move · space: jump (only on the floor)",
      code: `# Adaptation of "Jump only when on the floor".
# In real Godot: is_on_floor() and move_and_slide(). Here the "floor" is y = 300.
const JUMP_FORCE = -420.0
const GRAVITY = 900.0
var text = ""

func on_floor():
    return player.position.y >= 300

func _physics_process(delta):
    # If NOT on the floor, fall
    if not on_floor():
        player.velocity.y += GRAVITY * delta

    # Jump: key just pressed AND standing on the floor
    if Input.is_action_just_pressed("ui_select") and on_floor():
        player.velocity.y = JUMP_FORCE

    # Horizontal direction: -1, 0 or 1
    var dir = Input.get_axis("ui_left", "ui_right")
    if dir != 0:
        player.velocity.x = dir * 250.0
    else:
        player.velocity.x = move_toward(player.velocity.x, 0, 20.0)   # brake

    player.position.x += player.velocity.x * delta
    player.position.y += player.velocity.y * delta
    if player.position.y > 300:
        player.position.y = 300
        player.velocity.y = 0
    text = "on the floor: " + str(on_floor())
`,
    },
    {
      scene: 'sandbox2d',
      controls: "arrows / WASD: get closer to or away from the enemy",
      code: `# Adaptation of "Enemy states with if / elif / match".
# The enemy patrols from side to side, chases you if you get close and "attacks" if you are on top of it.
enum State { PATROL, CHASE, ATTACK }
var state = State.PATROL
var patrol_dir = 1
var text = ""
var text2 = ""

func state_name():
    match state:
        State.PATROL:
            return "PATROL"
        State.CHASE:
            return "CHASE"
        State.ATTACK:
            return "ATTACK"

func _physics_process(delta):
    var dir = Input.get_vector("ui_left", "ui_right", "ui_up", "ui_down")
    player.position += dir * 200 * delta

    var distance = enemy.position.distance_to(player.position)

    # 1) Decide the state based on distance
    if distance < 40:
        state = State.ATTACK
    elif distance < 200:
        state = State.CHASE
    else:
        state = State.PATROL

    # 2) Act based on the state
    text2 = ""
    match state:
        State.PATROL:
            enemy.position.x += patrol_dir * 60 * delta
            if enemy.position.x > 560 or enemy.position.x < 40:
                patrol_dir *= -1
        State.CHASE:
            enemy.position = enemy.position.move_toward(player.position, 120 * delta)
        State.ATTACK:
            text2 = "Hit!"
    text = "distance: " + str(int(distance)) + "  ->  state: " + state_name()
`,
    },
  ],

  bucles: [
    {
      scene: 'sandbox2d',
      controls: "space: create another row of enemies",
      code: `# Adaptation of "Create a row of enemies with for".
# In real Godot: enemy_scene.instantiate() + add_child(). Here we add positions to "enemies".
var row = 0
var text = ""

func create_row(amount):
    for i in range(amount):          # i is 0, 1, 2, 3, 4
        enemies.append(Vector2(100 + i * 80, 70 + row * 60))
    row += 1

create_row(5)

func _physics_process(delta):
    var dir = Input.get_vector("ui_left", "ui_right", "ui_up", "ui_down")
    player.position += dir * 200 * delta
    if Input.is_action_just_pressed("ui_select") and row < 5:
        create_row(5)
    text = "Enemies: " + str(enemies.size()) + "   (space: another row)"
`,
    },
    {
      scene: 'sandbox2d',
      controls: "arrows: move · space: remove far enemies",
      code: `# Adaptation of "Loop over a group and use break / while".
# In real Godot: get_tree().get_nodes_in_group("enemies"). Here the "group" is the enemies list.
var text = ""

func fill():
    for i in range(10):
        enemies.append(Vector2(randf_range(40, 560), randf_range(40, 360)))

func remove_far_enemies(center, radius):
    var nearby = []
    for e in enemies:
        if e.distance_to(center) <= radius:
            nearby.append(e)
    enemies = nearby

func is_enemy_nearby(center):
    for e in enemies:
        if e.distance_to(center) < 100:
            return true         # stops the loop and the function
    return false

fill()

func _physics_process(delta):
    var dir = Input.get_vector("ui_left", "ui_right", "ui_up", "ui_down")
    player.position += dir * 200 * delta
    if Input.is_action_just_pressed("ui_select"):
        remove_far_enemies(player.position, 150)
        if enemies.size() == 0:
            fill()
    text = "Enemies: " + str(enemies.size()) + "   one within 100 px?: " + str(is_enemy_nearby(player.position))
`,
    },
  ],

  funciones: [
    {
      scene: 'sandbox2d',
      controls: "space: take 25 damage · ↑: heal 15 · ← →: move",
      code: `# Adaptation of "Damage and healing with parameters and return".
const MAX_HEALTH = 100
var health = 100
var text = ""
var text2 = ""

func take_damage(amount: int) -> void:
    health = max(health - amount, 0)     # never goes below 0
    if is_dead():
        die()

func heal(amount: int) -> void:
    health = min(health + amount, MAX_HEALTH)   # never goes above the maximum

func is_dead() -> bool:
    return health <= 0

func health_percent() -> float:
    return float(health) / MAX_HEALTH * 100.0

func die():
    text2 = "Game over!"

func _physics_process(delta):
    var dir = Input.get_axis("ui_left", "ui_right")
    player.position.x += dir * 200 * delta
    text2 = ""
    if Input.is_action_just_pressed("ui_select"):
        take_damage(25)
    if Input.is_action_just_pressed("ui_up"):
        heal(15)
    if is_dead():
        die()
    text = "Health: " + str(health) + "  (" + str(health_percent()) + "%)"
`,
    },
    {
      scene: 'sandbox2d',
      controls: "space: shoot to the right · ↑: heavy shot upwards · ← →: move",
      code: `# Adaptation of "Shooting with default parameters".
# If you pass no arguments, it shoots to the right at speed 400.
var text = "space: shoot()   ·   up arrow: shoot(Vector2.UP, 700.0)"

func shoot(direction = Vector2.RIGHT, speed = 400.0):
    bullets.append({"position": player.position, "velocity": direction.normalized() * speed})

func _physics_process(delta):
    var dir = Input.get_axis("ui_left", "ui_right")
    player.position.x += dir * 200 * delta

    if Input.is_action_just_pressed("ui_select"):
        shoot()                             # uses the default values
    if Input.is_action_just_pressed("ui_up"):
        shoot(Vector2.UP, 700.0)            # replaces them

    var alive = []
    for b in bullets:
        b["position"] += b["velocity"] * delta
        var p = b["position"]
        if p.x >= 0 and p.x <= screen_size.x and p.y >= 0 and p.y <= screen_size.y:
            alive.append(b)
    bullets = alive
`,
    },
  ],

  funciones2d: [
    {
      scene: 'character2d',
      controls: "space: jump · the character walks on its own and turns around at the edges",
      code: `# Adaptation of "Gravity, screen limit and turning around".
# In real Godot: is_on_floor() / is_on_wall() / move_and_slide(). Here the floor is y = 300
# and the "walls" are the edges of the screen.
const GRAVITY = 900.0
const SCREEN_WIDTH = 600.0
var direction = 1          # 1 = right, -1 = left
var text = ""

func apply_gravity(delta):
    if player.position.y < 300:
        player.velocity.y += GRAVITY * delta

func is_inside_screen():
    return player.position.x >= 0 and player.position.x <= SCREEN_WIDTH

func turn_around_at_wall():
    if player.position.x <= 16 and direction < 0:
        direction *= -1               # flips the direction
    elif player.position.x >= SCREEN_WIDTH - 16 and direction > 0:
        direction *= -1

func _physics_process(delta):
    apply_gravity(delta)
    turn_around_at_wall()
    if Input.is_action_just_pressed("ui_select") and player.position.y >= 300:
        player.velocity.y = -420
    player.velocity.x = direction * 120.0
    player.position.x += player.velocity.x * delta
    player.position.y += player.velocity.y * delta
    if player.position.y > 300:
        player.position.y = 300
        player.velocity.y = 0
    player.position.x = clamp(player.position.x, 0.0, SCREEN_WIDTH)
    text = "direction = " + str(direction) + "   inside screen: " + str(is_inside_screen())
`,
    },
    {
      scene: 'sandbox2d',
      controls: "arrows: move (the orange line marks the nearest one) · space: remove it",
      code: `# Adaptation of "Nearest enemy and rectangle collision".
# The orange line joins the player with the nearest enemy.
var target = null
var text = ""

func scatter():
    for i in range(6):
        enemies.append(Vector2(randf_range(40, 560), randf_range(40, 360)))

func nearest_enemy(from):
    var best = null
    var best_dist = INF                   # infinity: anything will be smaller
    for e in enemies:
        var d = from.distance_squared_to(e)
        if d < best_dist:
            best_dist = d
            best = e
    return best

scatter()

func _physics_process(delta):
    var dir = Input.get_vector("ui_left", "ui_right", "ui_up", "ui_down")
    player.position += dir * 200 * delta
    target = nearest_enemy(player.position)
    if Input.is_action_just_pressed("ui_select") and target != null:
        enemies.erase(target)
        target = nearest_enemy(player.position)
        if target == null:
            scatter()
    text = "Enemies: " + str(enemies.size()) + "   (space: remove the nearest)"
`,
    },
  ],

  vector2: [
    {
      scene: 'sandbox2d',
      controls: "arrows / WASD (try the diagonals)",
      code: `# Adaptation of "Move the player in 8 directions".
# get_vector returns an already normalized Vector2: on a diagonal it does NOT go faster.
const SPEED = 220.0
var text = ""
var text2 = ""

func _physics_process(delta):
    var dir = Input.get_vector("ui_left", "ui_right", "ui_up", "ui_down")
    player.velocity = dir * SPEED                # vector * number = scales the length
    player.position += player.velocity * delta
    player.position = player.position.clamp(Vector2(0, 0), screen_size)
    if dir.length() > 0:
        player.facing = dir.normalized()
    text = "dir = " + str(dir)
    text2 = "speed length = " + str(player.velocity.length())
`,
    },
    {
      scene: 'sandbox2d',
      controls: "arrows / WASD: move and watch how they follow you",
      code: `# Adaptation of "Chase the player, lerp and distance".
# Enemy 1: uses direction_to (fast and straight). Enemy 2: uses lerp (approaches smoothly, like a camera).
const SPEED = 120.0
var follower = {"position": Vector2(60, 350)}
enemies.append(follower)
var text = ""

func _physics_process(delta):
    var dir = Input.get_vector("ui_left", "ui_right", "ui_up", "ui_down")
    player.position += dir * 200 * delta

    var distance = enemy.position.distance_to(player.position)
    if distance > 30:
        # unit vector pointing toward the player
        var d = enemy.position.direction_to(player.position)
        enemy.position += d * SPEED * delta

    # lerp(a, b, t): a point in between; with a small t it approaches smoothly
    follower["position"] = follower["position"].lerp(player.position, 2.0 * delta)
    text = "distance to the enemy: " + str(int(distance))
`,
    },
  ],

  godot4: [
    {
      scene: 'sandbox2d',
      controls: "← → move",
      code: `# Adaptation of "Anatomy of a script: _ready, @export and @onready".
# _ready runs ONCE at startup; _physics_process runs every frame (~60 times per second).
@export var speed: float = 200.0      # in real Godot it would be editable from the Inspector
var frames = 0
var is_ready = false
var text = ""
var text2 = ""

func _ready() -> void:
    is_ready = true
    print("_ready ran only once")

func _physics_process(delta: float) -> void:
    frames += 1
    var dir := Input.get_axis("ui_left", "ui_right")
    player.position.x += dir * speed * delta
    text = "_ready has already run: " + str(is_ready)
    text2 = "_physics_process has been called " + str(frames) + " times"
`,
    },
    {
      scene: 'sandbox2d',
      controls: "space: add a coin · ← → move",
      code: `# Adaptation of "Numeric types: int, float and delta".
# Notice how the result changes depending on whether you mix int or float.
var coins_count: int = 7
var total: int = 10
var speed: float = 150.0
var text = ""
var text2 = ""
var text3 = ""

func calculate():
    text = "int / int      ->  " + str(coins_count / total)                     # integer division
    text2 = "float / int    ->  " + str(float(coins_count) / total)            # with decimals
    text3 = "percentage     ->  " + str(int(float(coins_count) / total * 100)) + " %"

calculate()

func _physics_process(delta: float) -> void:
    var dir = Input.get_axis("ui_left", "ui_right")
    player.position.x += dir * speed * delta      # float * float = float
    if Input.is_action_just_pressed("ui_select") and coins_count < total:
        coins_count += 1
        calculate()
`,
    },
  ],

  arrays: [
    {
      scene: 'sandbox2d',
      controls: "space: pick up a new item · ← → move · the enemy patrols the route",
      code: `# Adaptation of "Inventory and patrol points".
# The enemy goes through the points of the "route" array and goes back to the first one (modulo %).
var inventory = ["sword", "potion"]
var route = [Vector2(100, 300), Vector2(450, 300), Vector2(450, 100)]
var route_index = 0
var possible = ["key", "shield", "map", "bow"]
var n = 0
var text = ""
var text2 = ""
enemy.position = route[0]

func pick_up(item):
    if item in inventory:
        text2 = "You already have " + item
        return
    inventory.append(item)                # adds to the end
    text2 = "You picked up: " + item

func _physics_process(delta):
    var dir = Input.get_axis("ui_left", "ui_right")
    player.position.x += dir * 200 * delta
    if Input.is_action_just_pressed("ui_select"):
        pick_up(possible[n % possible.size()])
        n += 1

    var destination = route[route_index]  # access by index
    if enemy.position.distance_to(destination) < 5:
        route_index = (route_index + 1) % route.size()   # goes back to 0 at the end
    enemy.position += enemy.position.direction_to(destination) * 100 * delta
    text = "inventory (" + str(inventory.size()) + "): " + str(inventory)
`,
    },
    {
      scene: 'sandbox2d',
      controls: "space: remove the weak enemies (health < 20)",
      code: `# Adaptation of "Filter and sort enemies".
# Each enemy is a dictionary with "position" and "health" (the red number you see on top).
var text = ""
var text2 = ""

func is_weak(e):
    return e["health"] < 20

func is_strong(e):
    return e["health"] >= 20

func create():
    for i in range(7):
        enemies.append({"position": Vector2(60 + i * 80, 110 + (i % 2) * 170), "health": 5 + (i * 13) % 40})

create()

func _physics_process(delta):
    var dir = Input.get_vector("ui_left", "ui_right", "ui_up", "ui_down")
    player.position += dir * 200 * delta

    var weak = enemies.filter(is_weak)        # only those that meet the condition
    var total_health = 0
    for e in enemies:
        total_health += e["health"]
    text = "weak: " + str(weak.size()) + " of " + str(enemies.size())
    text2 = "total health of all of them: " + str(total_health)

    if Input.is_action_just_pressed("ui_select"):
        enemies = enemies.filter(is_strong)
        if enemies.size() == 0:
            create()
`,
    },
  ],

  diccionarios: [
    {
      scene: 'sandbox2d',
      controls: "space: attack +3 · ↑: add the \"speed\" key",
      code: `# Adaptation of "Stats and data of an object".
var stats = {"health": 100, "attack": 12, "defense": 5}
var text = ""
var text2 = ""
var text3 = ""

func show_stats():
    var lines = ""
    for key in stats:                     # goes through the keys
        lines += key + "=" + str(stats[key]) + "   "
    text = lines
    text2 = "has defense?: " + str(stats.has("defense")) + "   has magic?: " + str(stats.has("magic"))

show_stats()

func _physics_process(delta):
    var dir = Input.get_vector("ui_left", "ui_right", "ui_up", "ui_down")
    player.position += dir * 200 * delta
    if Input.is_action_just_pressed("ui_select"):
        stats["attack"] += 3              # modify
        show_stats()
    if Input.is_action_just_pressed("ui_up") and not stats.has("speed"):
        stats["speed"] = 200              # add a new key
        show_stats()
    text3 = "stats has " + str(stats.size()) + " keys"
`,
    },
    {
      scene: 'sandbox2d',
      controls: "arrows: move · space: save game · ↑: load (you go back to the saved point)",
      code: `# Adaptation of "Save and load game".
# In real Godot the dictionary is converted to JSON and saved to a file (user://).
# Here we stay in memory: you save your position and then come back to it.
var data = {"level": 1, "coins": 0, "position": {"x": 300.0, "y": 200.0}}
var mark = null
var text = "space: save   ·   ↑: load"
var text2 = ""

func save_game():
    data["position"]["x"] = player.position.x
    data["position"]["y"] = player.position.y
    mark = Vector2(data["position"]["x"], data["position"]["y"])
    text2 = "Saved at " + str(mark)

func load_game():
    if mark == null:
        text2 = "Nothing saved yet"
        return
    player.position = Vector2(data["position"]["x"], data["position"]["y"])
    text2 = "Game loaded"

func _physics_process(delta):
    var move = Vector2(Input.get_axis("ui_left", "ui_right"), Input.get_axis("ui_up", "ui_down"))
    player.position += move * 200 * delta
    if Input.is_action_just_pressed("ui_select"):
        save_game()
`,
    },
  ],

  tipado: [
    {
      scene: 'sandbox2d',
      controls: "← →: change weapon · space: attack",
      code: `# Adaptation of "Constants and enum for a weapon".
enum Weapon { FISTS, SWORD, BOW }
const DAMAGE = [5, 20, 12]                       # the damage of each weapon, in the enum order
const NAMES = ["FISTS", "SWORD", "BOW"]
var current_weapon: int = Weapon.FISTS
var ammo: int = 10
var enemy_health: int = 100
var text = ""
var text2 = ""

func change_weapon(new_weapon: int) -> void:
    current_weapon = new_weapon
    text2 = "Now using: " + NAMES[new_weapon]

func attack() -> int:
    if current_weapon == Weapon.BOW and ammo <= 0:
        text2 = "Out of arrows"
        return 0
    if current_weapon == Weapon.BOW:
        ammo -= 1
    return DAMAGE[current_weapon]

func _physics_process(delta):
    if Input.is_action_just_pressed("ui_right"):
        change_weapon((current_weapon + 1) % 3)
    if Input.is_action_just_pressed("ui_left"):
        change_weapon((current_weapon + 2) % 3)
    if Input.is_action_just_pressed("ui_select"):
        enemy_health -= attack()
        if enemy_health <= 0:
            enemy_health = 100
            text2 = "Enemy defeated! It respawns with 100"
    text = "Weapon: " + NAMES[current_weapon] + "   damage: " + str(DAMAGE[current_weapon]) + "   arrows: " + str(ammo)
    enemy.position.y = 80 + (100 - enemy_health) * 2      # the enemy goes down as it loses health
`,
    },
    {
      scene: 'sandbox2d',
      controls: "space: lose a life · ← → ↑ ↓ move (the enemy chases you)",
      code: `# Adaptation of "Static typing in game functions".
# Everything has a type: Godot warns about errors before running.
const MAX_LIVES: int = 3
var lives: int = MAX_LIVES
var time: float = 0.0
var active: bool = true
var invulnerable: float = 0.0
var text = ""
var text2 = ""

func two_digits(n: int) -> String:
    if n < 10:
        return "0" + str(n)
    return str(n)

func lose_life() -> void:
    lives -= 1
    invulnerable = 1.0
    if lives <= 0:
        active = false

func _physics_process(delta: float) -> void:
    if not active:
        text = "GAME OVER"
        return
    var dir = Input.get_vector("ui_left", "ui_right", "ui_up", "ui_down")
    player.position += dir * 200 * delta
    enemy.position = enemy.position.move_toward(player.position, 60 * delta)
    time += delta
    invulnerable -= delta
    if Input.is_action_just_pressed("ui_select") and invulnerable <= 0:
        lose_life()
    if enemy.position.distance_to(player.position) < 24 and invulnerable <= 0:
        lose_life()
    var sec := int(time)
    text = "Time " + two_digits(int(sec / 60)) + ":" + two_digits(sec % 60)
    text2 = "Lives: " + str(lives)
`,
    },
  ],

  clases: [
    {
      scene: 'sandbox2d',
      controls: "arrows: move · space: hit the nearby enemies (10 damage)",
      code: `# Adaptation of "Base enemy and enemies that inherit".
# Enemy is the base class; Slime reuses it and changes what makes it different.
class Enemy:
    var position = Vector2(0, 0)
    var health = 30
    var speed = 80.0

    func _init(pos, initial_health = 30):
        position = pos
        health = initial_health

    func take_damage(amount):
        health -= amount

    func move(delta, target):
        position = position.move_toward(target, speed * delta)

class Slime:
    extends Enemy             # inherits health, speed, move(), take_damage()...

    func _init(pos):
        position = pos
        health = 15          # the slime has less health...
        speed = 40.0         # ...and is slower

var text = ""

func create():
    enemies.append(Enemy.new(Vector2(80, 80)))
    enemies.append(Slime.new(Vector2(520, 320)))
    enemies.append(Enemy.new(Vector2(520, 80), 45))
    enemies.append(Slime.new(Vector2(80, 320)))

create()

func _physics_process(delta):
    var dir = Input.get_vector("ui_left", "ui_right", "ui_up", "ui_down")
    player.position += dir * 200 * delta
    var alive = []
    for e in enemies:
        e.move(delta, player.position)           # each class uses its own speed
        if Input.is_action_just_pressed("ui_select") and e.position.distance_to(player.position) < 90:
            e.take_damage(10)
        if e.health > 0:
            alive.append(e)
    enemies = alive
    if enemies.size() == 0:
        create()
    text = "The red number is the health. The slower ones are Slimes."
`,
    },
    {
      scene: 'sandbox2d',
      controls: "arrows: collect coins and watch the value of your backpack",
      code: `# Adaptation of "Inner class for an item's data".
class Item:
    var item_name
    var amount
    var price

    func _init(n, a, p):
        item_name = n
        amount = a
        price = p

    func total_value():
        return amount * price

    func describe():
        return "%s x%d" % [item_name, amount]

var backpack = []
var text = ""
var text2 = ""

func collect_coin():
    for item in backpack:
        if item.item_name == "Coin":
            item.amount += 1
            return
    backpack.append(Item.new("Coin", 1, 5))

func scatter():
    for i in range(5):
        coins.append(Vector2(randf_range(40, 560), randf_range(40, 360)))

scatter()

func _physics_process(delta):
    var dir = Input.get_vector("ui_left", "ui_right", "ui_up", "ui_down")
    player.position += dir * 220 * delta
    var remaining = []
    for c in coins:
        if c.distance_to(player.position) < 22:
            collect_coin()
        else:
            remaining.append(c)
    coins = remaining
    if coins.size() == 0:
        scatter()
    var total = 0
    var details = ""
    for item in backpack:
        total += item.total_value()
        details += item.describe() + " "
    text = "Backpack: " + details
    text2 = "Backpack value: " + str(total)
`,
    },
  ],

  senales: [
    {
      scene: 'sandbox2d',
      controls: "arrows: collect coins (the \"HUD\" reacts to the signal) · touching the enemy emits \"died\"",
      code: `# Adaptation of "Coin that notifies the HUD with a signal".
# The player only EMITS the signal; the "HUD" (the _on_... functions) connects and reacts.
signal coins_changed
signal died

var coins_count = 0
var text = "HUD: Coins: 0"
var text2 = ""

# --- "hud.gd" ---
func _on_coins_changed(total):
    text = "HUD: Coins: " + str(total)

func _on_player_died():
    text2 = "GAME OVER (the HUD reacted to the died signal)"
    coins_count = 0
    text = "HUD: Coins: 0"
    player.position = screen_size / 2

coins_changed.connect(_on_coins_changed)
died.connect(_on_player_died)

# --- "player.gd" ---
func add_coin():
    coins_count += 1
    coins_changed.emit(coins_count)       # notifies whoever is listening

func scatter():
    for i in range(5):
        coins.append(Vector2(randf_range(40, 560), randf_range(40, 360)))

scatter()

func _physics_process(delta):
    var dir = Input.get_vector("ui_left", "ui_right", "ui_up", "ui_down")
    player.position += dir * 220 * delta
    enemy.position = enemy.position.move_toward(player.position, 50 * delta)
    var remaining = []
    for c in coins:
        if c.distance_to(player.position) < 22:
            add_coin()
        else:
            remaining.append(c)
    coins = remaining
    if coins.size() == 0:
        scatter()
    if enemy.position.distance_to(player.position) < 24:
        died.emit()
        enemy.position = Vector2(520, 80)
`,
    },
    {
      scene: 'sandbox2d',
      controls: "arrows: enter the dotted circle (body_entered signal) · every 5 s the timeout fires",
      code: `# Adaptation of "Built-in signals: Area2D, Timer and Button".
# body_entered and timeout are signals that in real Godot are emitted by the Area2D and the Timer;
# here we emit them ourselves to see the same pattern.
signal body_entered
signal timeout

var zone = Vector2(450, 300)             # the dotted circle (the Area2D)
var inside = false
var times = 0
var time_left = 5.0
var text = ""
var text2 = ""

func _on_zone_body_entered():
    times += 1
    text2 = "The player entered the zone! (" + str(times) + " times)"

func _on_timer_timeout():
    enemy.position = Vector2(randf_range(40, 560), randf_range(40, 200))   # the enemy relocates

body_entered.connect(_on_zone_body_entered)
timeout.connect(_on_timer_timeout)

func _physics_process(delta):
    var dir = Input.get_vector("ui_left", "ui_right", "ui_up", "ui_down")
    player.position += dir * 200 * delta

    var now = player.position.distance_to(zone) < 40
    if now and not inside:
        body_entered.emit()              # Area2D.body_entered
    inside = now

    time_left -= delta
    if time_left <= 0:
        time_left = 5.0
        timeout.emit()                   # Timer.timeout
    text = "Timer: " + str(int(time_left) + 1) + " s"
`,
    },
  ],
};

// Une cada demo con su ejemplo: EXAMPLES_2D[tema].items[i].scene = { scene, controls, code }
(function () {
  for (const topic of Object.keys(EXAMPLES_2D_SCENES)) {
    const items = EXAMPLES_2D[topic] && EXAMPLES_2D[topic].items;
    if (!items) continue;
    EXAMPLES_2D_SCENES[topic].forEach((demo, i) => { if (items[i]) items[i].scene = demo; });
  }
})();
