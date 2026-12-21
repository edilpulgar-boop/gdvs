// =====================================================================
//  Ejemplos reales de Godot 4 (2D) para cada tema de los ejercicios.
//  Son scripts de proyecto de verdad (extends Node2D, _process, etc.),
//  por eso la consola de GDConsola NO los ejecuta: sirven para LEER
//  cómo se usa cada tema dentro de un juego, y se pueden copiar al editor.
//  Estructura: EXAMPLES_2D[tema] = { label, items: [{ title, intro, code, notes[] }] }
//  Las claves de tema coinciden con las de EXERCISES (variables, bucles...).
// =====================================================================
const EXAMPLES_2D = {

  // ------------------------------------------------------------------
  variables: {
    label: 'Variables',
    items: [
      {
        title: "Health, speed and player nodes",
        intro: "Almost every character script starts by declaring its data: how much health it has, how fast it moves and which child nodes it needs to reach.",
        code: `extends CharacterBody2D

const MAX_SPEED = 300.0      # constant: never changes
@export var max_health: int = 100   # editable from the Inspector

var health = 100                 # normal variable, changes during the game
var speed := 0.0                 # := infers the type (float)
var player_name = "Player"       # String

@onready var sprite = $Sprite2D  # child node, ready once it enters the tree
@onready var label = $Label

func _ready():
	label.text = player_name + ": " + str(health)
	print("Starting health: ", health)

func _physics_process(delta):
	speed = MAX_SPEED * 0.5   # reassign whenever you want
	velocity.x = speed
	move_and_slide()`,
        notes: [
          "<code>const</code> is for fixed values (written in UPPERCASE by convention). If you try to change it, Godot gives an error.",
          "<code>@export</code> makes the variable show up in the Inspector: you can tune the health of each instance without touching the code.",
          "<code>:=</code> infers the type from the value on the right. <code>speed</code> stays a <code>float</code> forever.",
          "<code>@onready</code> waits until the scene is ready before looking up <code>$Sprite2D</code>. Without it, the node would not exist yet and you would get <code>null</code>.",
          "<code>str(health)</code> converts the number to text so it can be joined with <code>+</code>.",
        ],
      },
      {
        title: "Coin counter with HUD",
        intro: "A variable that changes during the game and is shown on screen. It is the most basic score pattern.",
        code: `extends Node2D

var coins = 0
var points = 0
var level_complete = false

@onready var coins_label = $HUD/CoinsLabel

func _ready():
	update_hud()

func collect_coin():
	coins += 1          # adds 1 to what was there
	points += 50
	update_hud()

func update_hud():
	# % fills the %d (integer) gaps in order
	coins_label.text = "Coins: %d  Points: %d" % [coins, points]`,
        notes: [
          "<code>coins += 1</code> is the same as <code>coins = coins + 1</code>.",
          "Variables declared outside a function (at the top of the script) are <b>fields</b>: they live as long as the node exists and every function can see them.",
          "<code>\"%d\" % [a, b]</code> is string formatting: each <code>%d</code> is replaced by a value from the list, in order.",
          "By putting <code>update_hud()</code> in its own function, you can call it from anywhere without repeating code.",
        ],
      },
    ],
  },

  // ------------------------------------------------------------------
  condicionales: {
    label: "Conditionals",
    items: [
      {
        title: "Jump only when on the floor",
        intro: "The most repeated if in platformers: combine the pressed key with a condition of the world (is it touching the floor?).",
        code: `extends CharacterBody2D

const JUMP_FORCE = -400.0
const GRAVITY = 900.0

func _physics_process(delta):
	# If NOT on the floor, fall
	if not is_on_floor():
		velocity.y += GRAVITY * delta

	# Jump: key just pressed AND standing on the floor
	if Input.is_action_just_pressed("jump") and is_on_floor():
		velocity.y = JUMP_FORCE

	# Horizontal direction: -1, 0 or 1
	var dir = Input.get_axis("move_left", "move_right")
	if dir != 0:
		velocity.x = dir * 250.0
	else:
		velocity.x = move_toward(velocity.x, 0, 20.0)  # brake

	move_and_slide()`,
        notes: [
          "<code>and</code> requires <b>both</b> conditions to be true. Without <code>is_on_floor()</code> the player could fly by jumping in mid-air.",
          "<code>is_action_just_pressed</code> is true only on the frame you press (not while you hold it), which is ideal for jumping.",
          "In Godot the positive Y axis points <b>down</b>, which is why the jump is a <b>negative</b> value.",
          "<code>if / else</code> decides whether the character speeds up or slows down depending on the input.",
        ],
      },
      {
        title: "Enemy states with if / elif / match",
        intro: "An enemy changes its behavior depending on the distance to the player (if/elif/else) and on its current state (match).",
        code: `extends CharacterBody2D

enum State { PATROL, CHASE, ATTACK }
var state = State.PATROL
var health = 30

@onready var player = get_node("../Player")

func _physics_process(delta):
	var distance = global_position.distance_to(player.global_position)

	# 1) Decide the state based on distance
	if distance < 40:
		state = State.ATTACK
	elif distance < 200:
		state = State.CHASE
	else:
		state = State.PATROL

	# 2) Act based on the state
	match state:
		State.PATROL:
			velocity = Vector2.ZERO
		State.CHASE:
			velocity = global_position.direction_to(player.global_position) * 120
		State.ATTACK:
			velocity = Vector2.ZERO
			print("Hit!")

	move_and_slide()

func take_damage(amount):
	health -= amount
	if health <= 0:
		queue_free()          # removes the node from the game`,
        notes: [
          "<code>if / elif / else</code> is evaluated from top to bottom and keeps the <b>first</b> true condition: that is why they go from the most restrictive (&lt; 40) to the widest.",
          "<code>enum</code> gives readable names to the states instead of loose numbers (0, 1, 2).",
          "<code>match</code> is like a chained if/elif but cleaner when you compare a single variable against several values.",
          "<code>queue_free()</code> safely deletes the node at the end of the frame.",
        ],
      },
    ],
  },

  // ------------------------------------------------------------------
  bucles: {
    label: "Loops",
    items: [
      {
        title: "Create a row of enemies with for",
        intro: "With a for you repeat an action N times: here we instantiate an enemy scene five times, each one further to the right.",
        code: `extends Node2D

# Scene that is loaded only once at the start
var enemy_scene = preload("res://enemy.tscn")

func _ready():
	create_row(5)

func create_row(amount: int):
	for i in range(amount):          # i is 0, 1, 2, 3, 4
		var enemy = enemy_scene.instantiate()
		enemy.position = Vector2(100 + i * 80, 200)
		add_child(enemy)             # puts it into the scene
		print("Enemy ", i, " at x = ", enemy.position.x)`,
        notes: [
          "<code>range(5)</code> produces 0, 1, 2, 3, 4 (the 5 is not included). <code>i</code> is the counter of the current round.",
          "<code>100 + i * 80</code> places each enemy 80 pixels after the previous one: in round 0 it is at x=100, in round 1 at x=180, and so on.",
          "<code>instantiate()</code> creates a new copy of the scene; without <code>add_child()</code> it would exist but it would not be seen or work.",
          "<code>preload</code> loads the resource when the script is compiled, so there are no stutters when creating enemies.",
        ],
      },
      {
        title: "Loop over a group and use break / while",
        intro: "Nodes can be tagged with groups (for example \"enemies\"). A for loops over all of them that exist at that moment.",
        code: `extends Node2D

func remove_far_enemies(center: Vector2, radius: float):
	for enemy in get_tree().get_nodes_in_group("enemies"):
		if enemy.global_position.distance_to(center) > radius:
			enemy.queue_free()

func is_enemy_nearby(center: Vector2) -> bool:
	for enemy in get_tree().get_nodes_in_group("enemies"):
		if enemy.global_position.distance_to(center) < 100:
			return true       # stops the loop and the function
	return false

# while: repeat as long as a condition holds
var occupied = [Vector2(0, 0), Vector2(64, 0)]

func free_position(start: Vector2) -> Vector2:
	var pos = start
	while occupied.has(pos):      # while the slot is taken...
		pos.x += 64               # ...move 64 px to the right
	return pos                    # first free slot`,
        notes: [
          "<code>for x in list</code> goes through the elements directly, with no need for indexes.",
          "<code>return true</code> inside the for exits as soon as it finds one: there is no need to check the rest.",
          "<code>while</code> repeats until the condition is false: here it looks for the first free slot. Make sure the condition eventually becomes false or the game freezes. To wait for time do NOT use while: use <code>delta</code> in <code>_process</code> or a <code>Timer</code>.",
          "<code>continue</code> jumps to the next round and <code>break</code> ends the whole loop.",
        ],
      },
    ],
  },

  // ------------------------------------------------------------------
  funciones: {
    label: "Functions",
    items: [
      {
        title: "Damage and healing with parameters and return",
        intro: "Grouping logic in small functions makes the code reusable: any enemy, trap or bullet calls the same function.",
        code: `extends CharacterBody2D

var health = 100
const MAX_HEALTH = 100

func take_damage(amount: int) -> void:
	health = max(health - amount, 0)     # never goes below 0
	print("Health: ", health)
	if is_dead():
		die()

func heal(amount: int) -> void:
	health = min(health + amount, MAX_HEALTH)   # never goes above the maximum

func is_dead() -> bool:
	return health <= 0

func health_percent() -> float:
	return float(health) / MAX_HEALTH * 100.0

func die():
	print("Game over")
	queue_free()`,
        notes: [
          "<code>(amount: int)</code> is a typed parameter: whoever calls it must pass an integer (<code>take_damage(25)</code>).",
          "<code>-> void</code> means \"returns nothing\"; <code>-> bool</code> and <code>-> float</code> say which type of value it returns with <code>return</code>.",
          "<code>max</code> and <code>min</code> prevent impossible values (negative health or above the maximum) in a single line.",
          "<code>float(health)</code> converts before dividing: otherwise dividing two integers would give an integer result (0 instead of 0.75).",
        ],
      },
      {
        title: "Shooting with default parameters",
        intro: "Parameters with a default value let you call the same function in a simple or a detailed way.",
        code: `extends Node2D

var bullet_scene = preload("res://bullet.tscn")

# If you pass no arguments, it shoots to the right at speed 400
func shoot(direction: Vector2 = Vector2.RIGHT, speed: float = 400.0):
	var bullet = bullet_scene.instantiate()
	bullet.global_position = $Cannon.global_position
	bullet.velocity = direction.normalized() * speed
	get_tree().current_scene.add_child(bullet)

func _unhandled_input(event):
	if event.is_action_pressed("shoot"):
		shoot()                             # uses the default values
	if event.is_action_pressed("heavy_shot"):
		shoot(Vector2.UP, 700.0)            # replaces them`,
        notes: [
          "<code>direction: Vector2 = Vector2.RIGHT</code>: if you omit that argument, it is <code>(1, 0)</code>.",
          "<code>normalized()</code> leaves the vector with length 1, so the speed does not depend on how \"long\" the direction passed in is.",
          "The same function works for the player, turrets or enemies: only what you pass to it changes.",
          "<code>_unhandled_input</code> is a special Godot function: the engine calls it only when there is an event (key, click).",
        ],
      },
    ],
  },

  // ------------------------------------------------------------------
  funciones2d: {
    label: "2D functions",
    items: [
      {
        title: "Gravity, screen limit and turning around",
        intro: "Small functions that solve one concrete 2D problem and that you later combine in _physics_process.",
        code: `extends CharacterBody2D

const GRAVITY = 900.0
const SCREEN_WIDTH = 1152.0
var direction = 1          # 1 = right, -1 = left

func apply_gravity(delta):
	if not is_on_floor():
		velocity.y += GRAVITY * delta

func is_inside_screen() -> bool:
	return position.x >= 0 and position.x <= SCREEN_WIDTH

func turn_around_at_wall():
	if is_on_wall():
		direction *= -1               # flips the direction
		$Sprite2D.flip_h = direction < 0   # mirrors the drawing

func _physics_process(delta):
	apply_gravity(delta)
	turn_around_at_wall()
	velocity.x = direction * 100.0
	move_and_slide()
	position.x = clamp(position.x, 0.0, SCREEN_WIDTH)`,
        notes: [
          "Multiplying by <code>delta</code> (seconds between frames) makes the fall last the same on a fast PC and on a slow one.",
          "<code>direction *= -1</code> flips the sign: 1 becomes -1 and vice versa. It is the classic way to make patrols.",
          "<code>flip_h</code> mirrors the Sprite2D horizontally; <code>direction &lt; 0</code> is a boolean that is assigned directly.",
          "<code>clamp(value, min, max)</code> keeps the value inside the range: the character does not leave the screen.",
        ],
      },
      {
        title: "Nearest enemy and rectangle collision",
        intro: "Typical 2D logic functions: find the closest target and check whether two boxes overlap.",
        code: `extends Node2D

func nearest_enemy(from: Vector2):
	var best = null
	var best_dist = INF                        # infinity: anything will be smaller
	for e in get_tree().get_nodes_in_group("enemies"):
		var d = from.distance_squared_to(e.global_position)
		if d < best_dist:
			best_dist = d
			best = e
	return best

func are_touching(a: Rect2, b: Rect2) -> bool:
	return a.intersects(b)

func _process(delta):
	var target = nearest_enemy($Turret.global_position)
	if target != null:
		$Turret.look_at(target.global_position)   # aims at it`,
        notes: [
          "<code>distance_squared_to</code> avoids the square root: it is faster and works the same for comparing \"which one is closer\".",
          "<code>INF</code> as the initial value guarantees that the first enemy always wins the first comparison.",
          "The function returns <code>null</code> if there are no enemies, which is why <code>!= null</code> is checked before using it.",
          "<code>Rect2.intersects()</code> detects the overlap of two rectangles: the basis of simple collisions without physics.",
        ],
      },
    ],
  },

  // ------------------------------------------------------------------
  vector2: {
    label: "Vector2 and math",
    items: [
      {
        title: "Move the player in 8 directions",
        intro: "A Vector2 stores x and y together. Here it is used to read the input, keep a constant speed on diagonals and move.",
        code: `extends CharacterBody2D

const SPEED = 220.0

func _physics_process(delta):
	# Vector2 with x and y between -1 and 1
	var dir = Input.get_vector("move_left", "move_right", "move_up", "move_down")

	# get_vector is already normalized; if you build it by hand:
	# var dir = Vector2(right - left, down - up).normalized()

	velocity = dir * SPEED       # vector * number = scales the length
	move_and_slide()

	# Examples of operations
	var target_pos = position + Vector2(50, 0)    # add vectors
	print("x = ", position.x, "  y = ", position.y)
	print("speed length: ", velocity.length())`,
        notes: [
          "<code>Input.get_vector</code> combines four actions into one vector. With a keyboard on a diagonal (1, 1) it would have length 1.41: that is why it is normalized.",
          "<code>normalized()</code> keeps the direction but forces the length to 1: without it, moving diagonally would be ~41% faster.",
          "<code>vector * number</code> multiplies both components; <code>vector + vector</code> adds x with x and y with y.",
          "<code>.x</code> and <code>.y</code> access each component; <code>.length()</code> gives the length (the real speed).",
        ],
      },
      {
        title: "Chase the player, lerp and distance",
        intro: "Vectors for aiming at a target: direction, distance and smoothing.",
        code: `extends CharacterBody2D

const SPEED = 120.0
@onready var player = get_node("../Player")

func _physics_process(delta):
	var distance = global_position.distance_to(player.global_position)

	if distance > 30:
		# unit vector pointing toward the player
		var dir = global_position.direction_to(player.global_position)
		velocity = dir * SPEED
	else:
		velocity = Vector2.ZERO          # it arrived, it stops
	move_and_slide()

# ------------------------------------------------
# camera.gd (script on the Camera2D): follows smoothly with lerp
# extends Camera2D
# func _process(delta):
#     global_position = global_position.lerp(player.global_position, 5.0 * delta)

# Health that goes down with a safety barrier
func lower_health(h, amount):
	return clamp(h - amount, 0, 100)`,
        notes: [
          "<code>direction_to</code> returns a vector of length 1 pointing from the enemy to the player (equivalent to <code>(b - a).normalized()</code>).",
          "<code>Vector2.ZERO</code> is <code>(0, 0)</code>: \"no movement\".",
          "<code>lerp(a, b, t)</code> gives a point between a and b. With a small t every frame, the camera approaches smoothly (a \"damping\" effect).",
          "<code>clamp</code> keeps a value between a minimum and a maximum.",
        ],
      },
    ],
  },

  // ------------------------------------------------------------------
  godot4: {
    label: "Godot 4: types and startup",
    items: [
      {
        title: "Anatomy of a script: _ready, @export and @onready",
        intro: "Godot 4 scripts follow a usual order: extends, constants, exported variables, variables, @onready and then the lifecycle functions.",
        code: `class_name Player
extends CharacterBody2D

signal died

@export var speed: float = 200.0      # visible in the Inspector
@export var max_health: int = 100

var health: int = 0

@onready var sprite: Sprite2D = $Sprite2D
@onready var anim: AnimationPlayer = $AnimationPlayer

func _ready() -> void:
	# Runs ONCE, when the node and its children already exist
	health = max_health
	anim.play("idle")

func _process(delta: float) -> void:
	# Runs EVERY frame (drawing, animations, UI)
	pass

func _physics_process(delta: float) -> void:
	# Runs at a fixed rate (60 times/s): movement and collisions
	var dir := Input.get_axis("move_left", "move_right")
	velocity.x = dir * speed
	move_and_slide()`,
        notes: [
          "<code>extends CharacterBody2D</code> says which type of node the script is; it inherits everything that node can do (<code>velocity</code>, <code>move_and_slide()</code>).",
          "<code>_ready</code> runs once when entering the scene; <code>_process</code> every frame; <code>_physics_process</code> at a fixed interval: use the last one to move physics bodies.",
          "In Godot 4 annotations start with <code>@</code>: <code>@export</code>, <code>@onready</code>. (In Godot 3 it was <code>export</code> and <code>onready</code> without the at sign.)",
          "<code>5 / 2</code> with integers gives 2; with <code>5.0 / 2</code> it gives 2.5. That is why speeds are written as <code>float</code> (200.0).",
        ],
      },
      {
        title: "Numeric types: int, float and delta",
        intro: "The most common mistakes when starting come from mixing int and float. This script shows where it matters.",
        code: `extends Node2D

var coins: int = 7
var total: int = 10
var speed: float = 150.0

func _ready():
	# Integer division: both are int -> int result
	print(coins / total)             # 0  (!)
	# Convert one to float to get decimals
	print(float(coins) / total)      # 0.7
	# Percentage ready to display
	var pct := int(float(coins) / total * 100)
	print(pct, "%")                  # 70%

func _process(delta: float) -> void:
	# delta is a float: seconds since the previous frame
	position.x += speed * delta      # float * float = float`,
        notes: [
          "Dividing <b>two integers</b> discards the decimals: <code>7 / 10</code> is 0. Godot 4 even warns you (<i>integer division</i>).",
          "<code>float(x)</code> and <code>int(x)</code> convert between types. <code>int()</code> truncates, it does not round (use <code>roundi()</code> to round).",
          "<code>delta</code> is always a float; when multiplied by a float speed, the movement is smooth and does not depend on the FPS.",
        ],
      },
    ],
  },

  // ------------------------------------------------------------------
  arrays: {
    label: 'Arrays',
    items: [
      {
        title: "Inventory and patrol points",
        intro: "An array stores an ordered list: inventory items, route positions, unlocked levels...",
        code: `extends CharacterBody2D

var inventory = ["sword", "potion"]
var route = [Vector2(100, 300), Vector2(400, 300), Vector2(400, 100)]
var route_index = 0

func pick_up(item: String):
	if item in inventory:
		print("You already have ", item)
		return
	inventory.append(item)                # adds to the end
	print("Inventory (", inventory.size(), "): ", inventory)

func use_potion():
	if inventory.has("potion"):
		inventory.erase("potion")         # removes the first match
		print("Healed")

func _physics_process(delta):
	var target = route[route_index]       # access by index
	if global_position.distance_to(target) < 5:
		route_index = (route_index + 1) % route.size()   # goes back to 0 at the end
	velocity = global_position.direction_to(target) * 100
	move_and_slide()`,
        notes: [
          "<code>append</code> adds to the end; <code>erase</code> removes a value; <code>size()</code> says how many elements there are; <code>has</code> / <code>in</code> check whether it exists.",
          "Indexes start at 0: <code>route[0]</code> is the first point and the last one is <code>route[route.size() - 1]</code> (or <code>route[-1]</code>).",
          "The <code>(i + 1) % size</code> trick makes the index wrap around: after the last point it goes back to the first, forming a circular patrol.",
          "An array can store any type, even <code>Vector2</code>.",
        ],
      },
      {
        title: "Filter and sort enemies",
        intro: "With arrays you can keep only what meets a condition, add up values or sort by a property.",
        code: `extends Node2D

var origin = Vector2.ZERO

# Sorting rule: true if "a" goes before "b"
func compare_distance(a, b) -> bool:
	return a.global_position.distance_to(origin) < b.global_position.distance_to(origin)

func _ready():
	var enemies = get_tree().get_nodes_in_group("enemies")

	# Only those with low health
	var weak = enemies.filter(func(e): return e.health < 20)

	# Build a list with their names
	var names = enemies.map(func(e): return e.name)

	# Total health of all of them
	var total_health = 0
	for e in enemies:
		total_health += e.health

	# Sort from the nearest to the farthest
	origin = $Player.global_position
	enemies.sort_custom(compare_distance)

	print("Weak: ", weak.size(), " Total health: ", total_health)
	if enemies.size() > 0:
		print("The nearest: ", enemies[0].name)`,
        notes: [
          "<code>filter</code> and <code>map</code> receive an anonymous function (<code>func(e): ...</code>) and apply it to each element.",
          "<code>sort_custom</code> sorts with your own rule: <code>compare_distance</code> receives two elements and returns <code>true</code> if <code>a</code> goes before <code>b</code>.",
          "Always check <code>size() &gt; 0</code> before reading <code>enemies[0]</code>: on an empty array it would give an index out of range error.",
        ],
      },
    ],
  },

  // ------------------------------------------------------------------
  diccionarios: {
    label: "Dictionaries",
    items: [
      {
        title: "Stats and data of an object",
        intro: "A dictionary associates a key with a value: perfect for named data, such as a character's stats or an item.",
        code: `extends Node2D

var stats = {
	"health": 100,
	"attack": 12,
	"defense": 5,
}

var items = {
	"potion": {"name": "Potion", "heals": 30, "price": 15},
	"sword": {"name": "Sword", "damage": 20, "price": 80},
}

func _ready():
	print(stats["attack"])                # 12
	stats["attack"] += 3                  # modify
	stats["speed"] = 200                  # add a new key

	if stats.has("defense"):
		print("Defense: ", stats["defense"])

	for key in stats:                     # goes through the keys
		print(key, " = ", stats[key])

	var price = items["sword"]["price"]   # dictionary inside another
	print("It costs ", price)

	# .get() avoids errors if the key does not exist
	print(stats.get("magic", 0))`,
        notes: [
          "You access it with the key in brackets: <code>stats[\"health\"]</code>. Assigning to a key that does not exist <b>creates</b> it.",
          "<code>has(key)</code> checks whether it exists; <code>get(key, default)</code> returns a default value instead of giving an error.",
          "A <code>for</code> over a dictionary goes through its <b>keys</b> (you can also use <code>.keys()</code> and <code>.values()</code>).",
          "Dictionaries can be nested: ideal for a shop with many objects and several properties each.",
        ],
      },
      {
        title: "Save and load game",
        intro: "Dictionaries convert easily to JSON, which is why they are the basis of almost every save system.",
        code: `extends Node

const SAVE_PATH = "user://savegame.json"

var data = {
	"level": 1,
	"coins": 0,
	"position": {"x": 0.0, "y": 0.0},
}

func save_game(player):
	data["position"]["x"] = player.position.x
	data["position"]["y"] = player.position.y
	var file = FileAccess.open(SAVE_PATH, FileAccess.WRITE)
	file.store_string(JSON.stringify(data))   # dict -> text

func load_game(player):
	if not FileAccess.file_exists(SAVE_PATH):
		return
	var file = FileAccess.open(SAVE_PATH, FileAccess.READ)
	var loaded = JSON.parse_string(file.get_as_text())  # text -> dict
	if loaded != null:
		data = loaded
		player.position = Vector2(data["position"]["x"], data["position"]["y"])`,
        notes: [
          "<code>user://</code> is the player's data folder (always writable, on any operating system).",
          "<code>JSON.stringify</code> turns the dictionary into text to save it; <code>JSON.parse_string</code> turns it back into a dictionary.",
          "Since JSON does not know <code>Vector2</code>, the position is saved as two numbers (<code>x</code> and <code>y</code>) and rebuilt on load.",
        ],
      },
    ],
  },

  // ------------------------------------------------------------------
  tipado: {
    label: "Typing, const and enum",
    items: [
      {
        title: "Constants and enum for a weapon",
        intro: "const avoids \"magic numbers\" and enum gives clear names to closed options (weapon type, state, direction).",
        code: `extends Node2D

enum Weapon { FISTS, SWORD, BOW }

const DAMAGE = {
	Weapon.FISTS: 5,
	Weapon.SWORD: 20,
	Weapon.BOW: 12,
}
const MAX_RANGE: float = 300.0

var current_weapon: Weapon = Weapon.FISTS
var ammo: int = 10

func change_weapon(new_weapon: Weapon) -> void:
	current_weapon = new_weapon
	print("Now using: ", Weapon.keys()[new_weapon])   # "SWORD", ...

func attack() -> int:
	if current_weapon == Weapon.BOW and ammo <= 0:
		print("Out of arrows")
		return 0
	if current_weapon == Weapon.BOW:
		ammo -= 1
	return DAMAGE[current_weapon]

func _ready():
	change_weapon(Weapon.SWORD)
	print("Damage: ", attack())`,
        notes: [
          "<code>enum Weapon { FISTS, SWORD, BOW }</code> creates named values 0, 1, 2; in the code you write <code>Weapon.SWORD</code> instead of a 1 that nobody understands.",
          "<code>const DAMAGE = {...}</code> is a fixed table: changing the game balance means editing a single place.",
          "<code>var x: int</code> declares the type: Godot warns you if you assign something incompatible and the editor offers better autocompletion.",
          "<code>-&gt; int</code> and <code>new_weapon: Weapon</code> also type the parameters and the returned value.",
        ],
      },
      {
        title: "Static typing in game functions",
        intro: "Adding types helps catch errors before running and makes the code faster and easier to read.",
        code: `extends Node2D

const GRAVITY: float = 980.0
const MAX_LIVES: int = 3

var lives: int = MAX_LIVES
var time: float = 0.0
var level_name: String = "Level 1"
var positions: Array[Vector2] = []     # typed array
var active: bool = true

func add(a: int, b: int) -> int:
	return a + b

func distance(a: Vector2, b: Vector2) -> float:
	return a.distance_to(b)

func lose_life() -> void:
	lives -= 1
	if lives <= 0:
		active = false

func _process(delta: float) -> void:
	if not active:
		return
	time += delta
	var sec := int(time)                # := infers int
	$Clock.text = "%02d:%02d" % [floori(sec / 60.0), sec % 60]`,
        notes: [
          "<code>Array[Vector2]</code> is an array that only accepts <code>Vector2</code>: if you try to put text in it, Godot flags it as an error.",
          "With <code>:=</code> the type is inferred and stays fixed; with <code>: type =</code> you declare it explicitly.",
          "A bare <code>return</code> leaves the function when there is nothing left to do (here, if the game is over).",
          "<code>\"%02d:%02d\"</code> pads with zeros on the left: 5 seconds is shown as <code>00:05</code>.",
        ],
      },
    ],
  },

  // ------------------------------------------------------------------
  clases: {
    label: "Classes",
    items: [
      {
        title: "Base enemy and enemies that inherit",
        intro: "A base class gathers what is common (health, taking damage) and the child classes change only what makes them different.",
        code: `# enemy.gd
class_name Enemy
extends CharacterBody2D

var health: int = 30
var speed: float = 80.0

func _init(initial_health: int = 30):
	health = initial_health

func take_damage(amount: int) -> void:
	health -= amount
	if health <= 0:
		die()

func die() -> void:
	queue_free()

func move(delta: float) -> void:
	position.x -= speed * delta

# ------------------------------------------------
# slime.gd  (another file)
class_name Slime
extends Enemy

func _init():
	super(15)                  # calls the parent's _init
	speed = 40.0

# Overrides a method of the parent
func die() -> void:
	print("The slime melts away")
	super.die()                # also does the parent's part (queue_free)`,
        notes: [
          "<code>class_name</code> registers the class with a global name: you can write <code>Enemy.new()</code> or use it as a type in any script.",
          "<code>extends Enemy</code> makes <code>Slime</code> inherit health, speed and all the methods without copying them.",
          "A method with the same name in the child <b>replaces</b> it; <code>super.die()</code> lets you also run the parent's version.",
          "<code>_init</code> is the constructor: it runs when you do <code>Slime.new()</code>, before the node enters the scene.",
        ],
      },
      {
        title: "Inner class for an item's data",
        intro: "To group data without creating a new file you can declare a class inside your script.",
        code: `extends Node2D

class Item:
	var item_name: String
	var amount: int
	var price: int

	func _init(n: String, a: int, p: int):
		item_name = n
		amount = a
		price = p

	func total_value() -> int:
		return amount * price

	func describe() -> String:
		return "%s x%d" % [item_name, amount]

var backpack: Array[Item] = []

func _ready():
	backpack.append(Item.new("Potion", 3, 15))
	backpack.append(Item.new("Arrow", 20, 2))

	var total := 0
	for item in backpack:
		print(item.describe(), " = ", item.total_value())
		total += item.total_value()
	print("Backpack value: ", total)`,
        notes: [
          "Each <code>Item.new(...)</code> creates an independent <b>instance</b> with its own name, amount and price values.",
          "The class methods (<code>total_value</code>) use the data of their own instance; this keeps the code tidy and readable.",
          "<code>Array[Item]</code> is an array typed with your own class.",
          "If the class grows big, move it to its own file with <code>class_name</code>.",
        ],
      },
    ],
  },

  // ------------------------------------------------------------------
  senales: {
    label: "Signals",
    items: [
      {
        title: "Coin that notifies the HUD with a signal",
        intro: "Signals let a node announce \"something happened\" without knowing who is interested. This way the player and the interface do not get glued together.",
        code: `# player.gd
extends CharacterBody2D

signal coins_changed(total: int)
signal died

var coins: int = 0
var health: int = 3

func add_coin() -> void:
	coins += 1
	coins_changed.emit(coins)            # notifies whoever is listening

func take_damage() -> void:
	health -= 1
	if health <= 0:
		died.emit()

# ------------------------------------------------
# hud.gd  (another script)
extends CanvasLayer

@onready var label = $CoinsLabel

func _ready() -> void:
	var player = get_node("../Player")
	player.coins_changed.connect(_on_coins_changed)
	player.died.connect(_on_player_died)

func _on_coins_changed(total: int) -> void:
	label.text = "Coins: %d" % total

func _on_player_died() -> void:
	label.text = "GAME OVER"`,
        notes: [
          "<code>signal name(parameters)</code> declares the signal; <code>name.emit(values)</code> fires it.",
          "<code>object.signal.connect(function)</code> connects: when it is emitted, Godot calls that function with the same arguments.",
          "The player <b>does not know</b> the HUD exists. You can add sound, achievements or other reactions by connecting more functions, without touching player.gd.",
          "By convention, the receiving function is named <code>_on_node_signal</code>.",
        ],
      },
      {
        title: "Built-in signals: Area2D, Timer and Button",
        intro: "Godot nodes already come with ready-made signals. Connecting them from code is the same as with your own.",
        code: `extends Node2D

@onready var zone = $Area2D
@onready var timer = $Timer
@onready var button = $CanvasLayer/RestartButton

func _ready() -> void:
	# A body enters the area (coin, trap, goal...)
	zone.body_entered.connect(_on_zone_body_entered)
	# The Timer reaches zero
	timer.timeout.connect(_on_timer_timeout)
	timer.start(5.0)
	# A button is pressed
	button.pressed.connect(_on_button_pressed)

func _on_zone_body_entered(body: Node2D) -> void:
	if body.is_in_group("player"):
		print("The player entered the zone!")
		body.add_coin()

func _on_timer_timeout() -> void:
	print("5 seconds have passed")
	$Enemy.queue_free()

func _on_button_pressed() -> void:
	get_tree().reload_current_scene()`,
        notes: [
          "<code>body_entered</code> arrives with the body that touched the area; <code>is_in_group(\"player\")</code> filters so it reacts only to the player.",
          "<code>Timer.timeout</code> replaces waiting with a <code>while</code>: the engine notifies you when the time is up.",
          "You can also connect from the editor's <b>Node → Signals</b> panel; the result is the same and here you see it in code.",
        ],
      },
    ],
  },
};
