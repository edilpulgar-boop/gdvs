// ---------- UI wiring ----------
const codeEl = document.getElementById('code');
const gutterEl = document.getElementById('gutter');
const consoleEl = document.getElementById('console');
const runBtn = document.getElementById('runBtn');
const clearBtn = document.getElementById('clearBtn');
const examplesEl = document.getElementById('examples');
const highlightCodeEl = document.getElementById('highlightCode');
const highlightEl = document.getElementById('highlight');
const codeAreaEl = document.getElementById('codeArea');
const autocompleteEl = document.getElementById('autocomplete');
const debugBtn = document.getElementById('debugBtn');
const debugLineHighlightEl = document.getElementById('debugLineHighlight');
const errorMarkerEl = document.getElementById('errorLineMarker');
const errorLabelEl = document.getElementById('errorLineLabel');
const errorBoxWrapEl = document.getElementById('errorLineBoxWrap');
document.getElementById('errorLineClose').addEventListener('click', () => { errorBoxWrapEl.style.display = 'none'; codeEl.focus({ preventScroll: true }); });
let errorLineNo = null;   // línea marcada en rojo (al hacer clic en un error de la consola)
const debugViewEl = document.getElementById('debugView');
const debugVarsEl = document.getElementById('debugVars');
const debugExplainEl = document.getElementById('debugExplain');
const debugVarsLabelEl = document.getElementById('debugVarsLabel');
const debugConsoleEl = document.getElementById('debugConsole');
const debugErrorEl = document.getElementById('debugError');
const debugStepCountEl = document.getElementById('debugStepCount');
const debugPrevBtn = document.getElementById('debugPrevBtn');
const debugNextBtn = document.getElementById('debugNextBtn');
const debugExitBtn = document.getElementById('debugExitBtn');
const consolePaneLabelEl = document.getElementById('consolePaneLabel');
const paneConsoleEl = document.getElementById('paneConsole');
const consoleCloseBtn = document.getElementById('consoleCloseBtn');
const sceneBtn = document.getElementById('sceneBtn');
const sceneViewEl = document.getElementById('sceneView');
const sceneCanvasEl = document.getElementById('sceneCanvas');
const scenePlayBtn = document.getElementById('scenePlayBtn');
const sceneStopBtn = document.getElementById('sceneStopBtn');
const sceneExitBtn = document.getElementById('sceneExitBtn');
const sceneErrorEl = document.getElementById('sceneError');
const sceneErrorTextEl = document.getElementById('sceneErrorText');
document.getElementById('sceneErrorClose').addEventListener('click', () => { sceneErrorEl.style.display = 'none'; });
const sceneTouchControlsEl = document.getElementById('sceneTouchControls');
const sceneTouchLeftBtn = document.getElementById('sceneTouchLeft');
const sceneTouchRightBtn = document.getElementById('sceneTouchRight');
const sceneTouchJumpBtn = document.getElementById('sceneTouchJump');
const sceneTouchAction2Btn = document.getElementById('sceneTouchAction2');
const sceneTouchUpBtn = document.getElementById('sceneTouchUp');
const sceneTouchDownBtn = document.getElementById('sceneTouchDown');
const sceneSelectEl = document.getElementById('sceneSelect');
const sceneHintEl = document.getElementById('sceneHint');
const docTooltipEl = document.getElementById('docTooltip');
const inspectBtn = document.getElementById('inspectBtn');

const EXAMPLES = {
  ["Variables and types"]: `var name = "Ana"
var age = 30
var active = true

print("Name: ", name)
print("Age: ", age)
print("Active: ", active)`,

  ["Conditionals"]: `var age = 16

if age < 13:
    print("You are a child")
elif age < 18:
    print("You are a teenager")
else:
    print("You are an adult")`,

  ["For loop + range"]: `for i in range(1, 6):
    print("Iteration ", i)

var fruits = ["apple", "pear", "grape"]
for f in fruits:
    print("Fruit: ", f)`,

  ["While loop"]: `var counter = 0
while counter < 5:
    print("Counter: ", counter)
    counter += 1`,

  ["Functions and recursion"]: `func factorial(n):
    if n <= 1:
        return 1
    return n * factorial(n - 1)

func is_even(n):
    return n % 2 == 0

print("5! = ", factorial(5))
print("Is 8 even? ", is_even(8))`,

  "Arrays (Array)": `var numbers = [4, 1, 7, 3]
numbers.append(9)
numbers.sort()

print("Array: ", numbers)
print("Size: ", numbers.size())
print("Has 7?: ", numbers.has(7))

for n in numbers:
    print(n, " squared is ", n * n)`,

  ["Dictionaries (Dictionary)"]: `var player = {"name": "Rex", "health": 100, "level": 3}

print("Player: ", player["name"])
player["level"] += 1

for key in player.keys():
    print(key, " -> ", player[key])`,

  "FizzBuzz": `for i in range(1, 21):
    if i % 15 == 0:
        print("FizzBuzz")
    elif i % 3 == 0:
        print("Fizz")
    elif i % 5 == 0:
        print("Buzz")
    else:
        print(i)`,

  ["Typing, const and enum"]: `enum State { IDLE, RUNNING, JUMPING }

const MAX_HEALTH = 100
const GAME_NAME: String = "GD Adventure"

var health: int = MAX_HEALTH
var current_state: int = State.IDLE

func describe_state(state: int) -> String:
    if state == State.IDLE:
        return "idle"
    elif state == State.RUNNING:
        return "running"
    return "jumping"

print(GAME_NAME)
print("Health: ", health, " / ", MAX_HEALTH)
print("State: ", describe_state(current_state))`,

  ["Basic classes"]: `class Character:
    var name = "Unnamed"
    var health = 100

    func _init(n, h = 100):
        self.name = n
        self.health = h

    func take_damage(amount):
        self.health -= amount
        if self.health < 0:
            self.health = 0

    func is_alive():
        return self.health > 0

class Mage:
    extends Character
    var mana = 50

    func cast_spell():
        return self.name + " casts a fireball!"

var hero = Character.new("Kai", 80)
var gandalf = Mage.new("Gandalf")

hero.take_damage(30)
print(hero.name, " has ", hero.health, " health")
print("Alive? ", hero.is_alive())
print(gandalf.cast_spell())
print(gandalf.name, " inherits ", gandalf.health, " health from Character")`,

  ["Signals"]: `signal health_changed
signal died

var health = 100

func on_health_changed(new_health):
    print("Health changed to ", new_health)

func on_died():
    print("The player died")

func take_damage(amount):
    health -= amount
    health_changed.emit(health)
    if health <= 0:
        died.emit()

health_changed.connect(on_health_changed)
died.connect(on_died)

take_damage(40)
take_damage(70)`,
};

for (const name of Object.keys(EXAMPLES)) {
  const opt = document.createElement('option');
  opt.value = name;
  opt.textContent = name;
  examplesEl.appendChild(opt);
}
examplesEl.addEventListener('change', () => {
  if (examplesEl.value) {
    setEditorValue(EXAMPLES[examplesEl.value], EXAMPLES[examplesEl.value].length, true);
    examplesEl.value = '';
    codeEl.focus();
  }
});

// ---- gutter (line numbers) sync ----
// siempre quedan 10 líneas vacías (con su número) debajo del código, para escribir con comodidad
const EXTRA_BLANK_LINES = 10;
function updateGutter() {
  const real = codeEl.value.split('\n').length;
  let out = '';
  for (let i = 1; i <= real; i++) out += (i === errorLineNo ? '<span class="gutter-err">' + i + '</span>' : i) + '\n';
  // las líneas vacías extra llevan el número en rojo para distinguirlas
  out += '<span class="gutter-extra">';
  for (let i = real + 1; i <= real + EXTRA_BLANK_LINES; i++) out += i + '\n';
  out += '</span>';
  gutterEl.innerHTML = out;
}

// ---- syntax highlighting ----
function escapeHtml(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

const HL_KEYWORDS = new Set(['var','if','elif','else','for','in','while','func','return','break','continue','pass','and','or','not','match','class','class_name','extends','signal','const','enum','self']);
const HL_CONSTS = new Set(['true','false','null','PI','TAU','INF','NAN']);
const HL_BUILTINS = new Set(['len','str','int','float','abs','min','max','floor','ceil','round','randi','randf','randi_range','typeof','range','keys','values','print','prints','printerr','Vector2','floori','ceili','roundi','sqrt','pow','log','exp','sin','cos','tan','asin','acos','atan','atan2','deg_to_rad','rad_to_deg','clamp','clampi','clampf','sign','lerp','inverse_lerp','remap','smoothstep','move_toward','fmod','posmod','fposmod','snapped','is_equal_approx','is_zero_approx','randf_range']);
const HL_RE = /(#[^\n]*)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|\b(\d+\.\d+|\d+)\b|\b([A-Za-z_]\w*)\b|(@[A-Za-z_]\w*)/g;

function highlightToHtml(code) {
  let out = '';
  let last = 0;
  let m;
  let prevWasFunc = false;
  HL_RE.lastIndex = 0;
  while ((m = HL_RE.exec(code))) {
    out += escapeHtml(code.slice(last, m.index));
    last = HL_RE.lastIndex;
    if (m[1] !== undefined) {
      out += `<span class="tok-comment">${escapeHtml(m[1])}</span>`;
      prevWasFunc = false;
    } else if (m[2] !== undefined) {
      out += `<span class="tok-str">${escapeHtml(m[2])}</span>`;
      prevWasFunc = false;
    } else if (m[3] !== undefined) {
      out += `<span class="tok-num">${escapeHtml(m[3])}</span>`;
      prevWasFunc = false;
    } else if (m[4] !== undefined) {
      const word = m[4];
      if (prevWasFunc) {
        out += `<span class="tok-func">${escapeHtml(word)}</span>`;
      } else if (HL_KEYWORDS.has(word) || HL_CONSTS.has(word)) {
        out += `<span class="tok-kw">${escapeHtml(word)}</span>`;
      } else if (HL_BUILTINS.has(word)) {
        out += `<span class="tok-builtin">${escapeHtml(word)}</span>`;
      } else if (/^\s*\(/.test(code.slice(last))) {
        out += `<span class="tok-func">${escapeHtml(word)}</span>`;
      } else {
        out += escapeHtml(word);
      }
      prevWasFunc = (word === 'func');
    } else if (m[5] !== undefined) {
      out += `<span class="tok-kw">${escapeHtml(m[5])}</span>`;   // anotaciones: @export, @onready...
      prevWasFunc = false;
    }
  }
  out += escapeHtml(code.slice(last));
  return out;
}

function updateHighlight() {
  highlightCodeEl.innerHTML = highlightToHtml(codeEl.value) + '\n'.repeat(EXTRA_BLANK_LINES + 1);
}

function syncOverlayScroll() {
  gutterEl.scrollTop = codeEl.scrollTop;
  highlightEl.scrollTop = codeEl.scrollTop;
  highlightEl.scrollLeft = codeEl.scrollLeft;
  if (debugLineHighlightEl) debugLineHighlightEl.style.transform = 'translateY(' + (-codeEl.scrollTop) + 'px)';
  if (errorMarkerEl) errorMarkerEl.style.transform = 'translateY(' + (-codeEl.scrollTop) + 'px)';
  if (errorBoxWrapEl) errorBoxWrapEl.style.transform = 'translateY(' + (-codeEl.scrollTop) + 'px)';
}

// ---- undo / redo history ----
let editHistory = [''];
let historyIndex = 0;
let historyTimer = null;
const MAX_HISTORY = 300;

function commitHistory() {
  const v = codeEl.value;
  if (v === editHistory[historyIndex]) return;
  editHistory = editHistory.slice(0, historyIndex + 1);
  editHistory.push(v);
  if (editHistory.length > MAX_HISTORY) editHistory.shift();
  historyIndex = editHistory.length - 1;
  updateUndoRedoButtons();
}

function scheduleHistoryCommit() {
  clearTimeout(historyTimer);
  historyTimer = setTimeout(commitHistory, 450);
}

function updateUndoRedoButtons() {
  // los botones de deshacer/rehacer se quitaron de la UI (Ctrl+Z / Ctrl+Y siguen funcionando por teclado)
}

// ---- guardar el código automáticamente (localStorage) ----
const CODE_STORAGE_KEY = 'gdconsola_saved_code';
let saveCodeTimer = null;

function saveCodeNow() {
  try { localStorage.setItem(CODE_STORAGE_KEY, codeEl.value); } catch (e) { /* almacenamiento no disponible, no pasa nada */ }
}
function scheduleSaveCode() {
  clearTimeout(saveCodeTimer);
  saveCodeTimer = setTimeout(saveCodeNow, 400);
}
function loadSavedCode() {
  try { return localStorage.getItem(CODE_STORAGE_KEY); } catch (e) { return null; }
}

function afterProgrammaticEdit() {
  updateGutter();
  updateHighlight();
  closeAutocomplete();
  scheduleSaveCode();
}

// sets editor content programmatically (examples, snippets, undo/redo) and records history
let keepSceneOnEdit = false;   // true mientras se cambia de escena (cargar código no debe sacarnos del modo escena)
function setEditorValue(text, cursorPos, commitNow) {
  exitDebugMode();
  if (!keepSceneOnEdit && !sceneExerciseActive) exitSceneMode();
  exitInspectMode();
  clearTimeout(historyTimer);
  if (commitNow) commitHistory();
  clearEditorError();
  codeEl.value = text;
  codeEl.selectionStart = codeEl.selectionEnd = (cursorPos === undefined ? text.length : cursorPos);
  afterProgrammaticEdit();
  commitHistory();
}

function undo() {
  clearTimeout(historyTimer);
  commitHistory();
  if (historyIndex > 0) {
    historyIndex--;
    codeEl.value = editHistory[historyIndex];
    codeEl.selectionStart = codeEl.selectionEnd = codeEl.value.length;
    afterProgrammaticEdit();
    updateUndoRedoButtons();
  }
}

function redo() {
  if (historyIndex < editHistory.length - 1) {
    historyIndex++;
    codeEl.value = editHistory[historyIndex];
    codeEl.selectionStart = codeEl.selectionEnd = codeEl.value.length;
    afterProgrammaticEdit();
    updateUndoRedoButtons();
  }
}

// (Ctrl+Z / Ctrl+Y siguen funcionando: ver el listener de keydown más abajo)

// ---- snippets / autocomplete ----
const SNIPPETS = {
  'if': { template: 'if «cond»:\n    ', desc: 'condicional' },
  'elif': { template: 'elif «cond»:\n    ', desc: 'condicional adicional' },
  'else': { template: 'else:\n    ', desc: 'alternativa' },
  'for': { template: 'for i in range(«n»):\n    ', desc: 'bucle for' },
  'while': { template: 'while «cond»:\n    ', desc: 'bucle while' },
  'func': { template: 'func «name»(«params»):\n    ', desc: 'function' },
  'var': { template: 'var «name» = «value»', desc: 'variable' },
  'print': { template: 'print(«value»)', desc: 'imprimir' },
  'return': { template: 'return «value»', desc: 'retornar' },
  'break': { template: 'break', desc: 'exit the loop' },
  'continue': { template: 'continue', desc: 'next iteration' },
  'pass': { template: 'pass', desc: 'no-op' },
  'range': { template: 'range(«n»)', desc: 'builtin' },
  'len': { template: 'len(«value»)', desc: 'builtin' },
  'match': { template: 'match «value»:\n    «case»:\n        pass\n    _:\n        pass', desc: 'sentencia match' },
  'class': { template: 'class «Name»:\n    var «field» = «value»\n\n    func _init(«args»):\n        pass', desc: 'clase interna' },
  'signal': { template: 'signal «name»', desc: 'declare a signal' },
  '_ready': { template: 'func _ready():\n    ', desc: 'called on init' },
  '@export': { template: '@export var «name» = «value»', desc: 'editable in the Inspector' },
  '@onready': { template: '@onready var «name» = «value»', desc: 'initialized before _ready' },
  'const': { template: 'const «NAME» = «value»', desc: 'constant' },
  'enum': { template: 'enum «Name» { «A», «B», «C» }', desc: 'enumeration' },
  'class_name': { template: 'class_name «Name»', desc: 'names the script\'s class' },
  'extends': { template: 'extends «Base»', desc: 'clase base' },
  'Vector2': { template: 'Vector2(«x», «y»)', desc: 'vector 2D' },
  'sqrt': { template: 'sqrt(«value»)', desc: 'square root' },
  'pow': { template: 'pow(«base», «exponent»)', desc: 'potencia' },
  'clamp': { template: 'clamp(«value», «min», «max»)', desc: 'clamp between min and max' },
  'lerp': { template: 'lerp(«from», «to», «t»)', desc: 'interpolar' },
  'sign': { template: 'sign(«value»)', desc: '-1, 0 or 1' },
  'move_toward': { template: 'move_toward(«from», «to», «step»)', desc: 'approach without overshooting' },
};
const SNIPPET_KEYS = Object.keys(SNIPPETS);

// ---- identificadores propios del código (variables, funciones, clases...) ----
function extractUserIdentifiers(code) {
  const found = new Map(); // nombre -> etiqueta

  const simple = [
    [/\bvar\s+([A-Za-z_]\w*)/g, 'variable'],
    [/\bconst\s+([A-Za-z_]\w*)/g, 'constant'],
    [/\bfunc\s+([A-Za-z_]\w*)\s*\(/g, 'function'],
    [/\bclass\s+([A-Za-z_]\w*)/g, 'class'],
    [/\bsignal\s+([A-Za-z_]\w*)/g, 'signal'],
    [/\benum\s+([A-Za-z_]\w*)/g, 'enum'],
    [/\bfor\s+([A-Za-z_]\w*)\s+in\b/g, 'variable'],
  ];
  for (const [re, label] of simple) {
    let m;
    while ((m = re.exec(code))) {
      if (!found.has(m[1])) found.set(m[1], label);
    }
  }

  // var a, b, c = [...]  (varias variables de una)
  const destructRe = /\bvar\s+([A-Za-z_]\w*(?:\s*,\s*[A-Za-z_]\w*)+)\s*=/g;
  let dm;
  while ((dm = destructRe.exec(code))) {
    dm[1].split(',').map(s => s.trim()).forEach(name => {
      if (name && !found.has(name)) found.set(name, 'variable');
    });
  }

  // parámetros de función: func nombre(a, b: int, c = 5):
  const paramsRe = /\bfunc\s+[A-Za-z_]\w*\s*\(([^)]*)\)/g;
  let pm;
  while ((pm = paramsRe.exec(code))) {
    pm[1].split(',').forEach(raw => {
      const name = raw.trim().split(/[:=]/)[0].trim();
      if (/^[A-Za-z_]\w*$/.test(name) && !found.has(name)) found.set(name, 'parameter');
    });
  }

  return found;
}

function buildSnippetInsertion(template) {
  let result = '';
  let selStart = -1, selEnd = -1;
  let firstDone = false;
  let i = 0;
  while (i < template.length) {
    if (template[i] === '«') {
      const end = template.indexOf('»', i);
      const word = template.slice(i + 1, end);
      if (!firstDone) { selStart = result.length; }
      result += word;
      if (!firstDone) { selEnd = result.length; firstDone = true; }
      i = end + 1;
    } else {
      result += template[i]; i++;
    }
  }
  if (selStart === -1) { selStart = selEnd = result.length; }
  return { text: result, selStart, selEnd };
}

let acItems = [];
let acIndex = 0;
let acWordStart = 0, acWordEnd = 0;

function getCurrentWord() {
  const pos = codeEl.selectionStart;
  const text = codeEl.value;
  let start = pos;
  while (start > 0 && /[A-Za-z_0-9]/.test(text[start - 1])) start--;
  return { word: text.slice(start, pos), start, end: pos };
}

function getCaretCoords(textarea, position) {
  const div = document.createElement('div');
  const style = getComputedStyle(textarea);
  ['boxSizing','width','paddingTop','paddingRight','paddingBottom','paddingLeft','borderTopWidth','borderRightWidth','borderBottomWidth','borderLeftWidth','fontFamily','fontSize','fontWeight','lineHeight','letterSpacing','tabSize'].forEach(p => { div.style[p] = style[p]; });
  div.style.position = 'absolute';
  div.style.visibility = 'hidden';
  div.style.whiteSpace = 'pre';
  div.style.top = '0';
  div.style.left = '-9999px';
  document.body.appendChild(div);
  div.textContent = textarea.value.substring(0, position);
  const span = document.createElement('span');
  span.textContent = textarea.value.substring(position) || '.';
  div.appendChild(span);
  const rect = span.getBoundingClientRect();
  const divRect = div.getBoundingClientRect();
  const coords = { top: rect.top - divRect.top, left: rect.left - divRect.left };
  document.body.removeChild(div);
  return coords;
}

function closeAutocomplete() {
  autocompleteEl.classList.remove('open');
  autocompleteEl.innerHTML = '';
  acItems = [];
}

// ---- documentación: "modo consulta" (🔍) ----
function getWordAtPosition(pos) {
  const text = codeEl.value;
  let start = pos, end = pos;
  while (start > 0 && /[A-Za-z_0-9]/.test(text[start - 1])) start--;
  while (end < text.length && /[A-Za-z_0-9]/.test(text[end])) end++;
  return text.slice(start, end);
}

function hideDocTooltip() {
  docTooltipEl.classList.remove('open');
  docTooltipEl.innerHTML = '';
}

function showDocTooltip(word, clientX, clientY) {
  const senses = DOCS[word];
  if (!senses) { hideDocTooltip(); return; }

  docTooltipEl.innerHTML = '';
  const closeBtn = document.createElement('button');
  closeBtn.className = 'doc-tooltip-close';
  closeBtn.textContent = '✕';
  closeBtn.addEventListener('click', hideDocTooltip);
  docTooltipEl.appendChild(closeBtn);

  senses.forEach(sense => {
    const div = document.createElement('div');
    div.className = 'doc-sense';
    div.innerHTML = `
      <div class="doc-kind">${sense.kind}</div>
      <div class="doc-sig">${sense.sig}</div>
      <div class="doc-desc"></div>
      ${sense.example ? '<div class="doc-example"></div>' : ''}
    `;
    div.querySelector('.doc-desc').textContent = sense.desc;
    if (sense.example) div.querySelector('.doc-example').textContent = sense.example;
    docTooltipEl.appendChild(div);
  });

  // posicionar cerca del punto tocado, sin salirse de la pantalla
  docTooltipEl.classList.add('open');
  const codeAreaRect = codeAreaEl.getBoundingClientRect();
  let left = clientX - codeAreaRect.left + 12;
  let top = clientY - codeAreaRect.top + 16;
  const maxLeft = codeAreaEl.clientWidth - docTooltipEl.offsetWidth - 8;
  if (left > maxLeft) left = Math.max(8, maxLeft);
  const maxTop = codeAreaEl.clientHeight - docTooltipEl.offsetHeight - 8;
  if (top > maxTop) top = Math.max(8, clientY - codeAreaRect.top - docTooltipEl.offsetHeight - 10);
  docTooltipEl.style.left = left + 'px';
  docTooltipEl.style.top = top + 'px';
}

// El modo consulta evita pelear con los gestos nativos del celular
// (mantener presionado abre el menú de Cortar/Copiar/Pegar del sistema, y
// el doble-tap es incómodo de acertar). Con el botón 🔍 activado, el
// editor se pone de solo lectura (así ni siquiera aparece el teclado) y
// un solo toque sobre una palabra muestra su documentación.
let inspectMode = false;

function enterInspectMode() {
  exitDebugMode();
  if (!sceneExerciseActive) exitSceneMode();
  inspectMode = true;
  codeEl.readOnly = true;
  codeAreaEl.classList.add('inspect-mode');
  inspectBtn.classList.add('active');
}

function exitInspectMode() {
  if (!inspectMode) return;
  inspectMode = false;
  codeEl.readOnly = false;
  codeAreaEl.classList.remove('inspect-mode');
  inspectBtn.classList.remove('active');
  hideDocTooltip();
}

inspectBtn.addEventListener('click', () => {
  if (inspectMode) exitInspectMode(); else enterInspectMode();
});

codeEl.addEventListener('click', () => {
  if (!inspectMode) return;
  const word = getWordAtPosition(codeEl.selectionStart);
  if (!word || !DOCS[word]) { hideDocTooltip(); return; }
  const coords = getCaretCoords(codeEl, codeEl.selectionStart);
  const codeElRect = codeEl.getBoundingClientRect();
  showDocTooltip(word, codeElRect.left + coords.left, codeElRect.top + coords.top);
});

document.addEventListener('click', (e) => {
  if (!docTooltipEl.contains(e.target) && e.target !== codeEl) hideDocTooltip();
});
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { hideDocTooltip(); exitInspectMode(); } });

function renderAutocomplete() {
  autocompleteEl.innerHTML = '';
  acItems.forEach((item, idx) => {
    const div = document.createElement('div');
    div.className = 'ac-item' + (idx === acIndex ? ' active' : '') + (item.kind === 'id' ? ' ac-item-id' : '');
    div.innerHTML = `<span>${item.key}</span><span class="ac-hint">${item.hint}</span>`;
    div.addEventListener('mousedown', (e) => { e.preventDefault(); applyAcItem(item); });
    autocompleteEl.appendChild(div);
  });
}

function openAutocompleteAt(start) {
  const coords = getCaretCoords(codeEl, start);
  autocompleteEl.style.left = (coords.left - codeEl.scrollLeft) + 'px';
  autocompleteEl.style.top = (coords.top - codeEl.scrollTop + 21) + 'px';
  autocompleteEl.classList.add('open');
}

function updateAutocomplete() {
  const { word, start, end } = getCurrentWord();
  if (!word) { closeAutocomplete(); return; }
  const lower = word.toLowerCase();

  const snippetMatches = SNIPPET_KEYS
    .filter(k => k.replace(/^@/, '').toLowerCase().startsWith(lower))   // "exp" encuentra @export
    .map(k => ({ key: k, kind: 'snippet', hint: SNIPPETS[k].desc }));

  const idMatches = [];
  for (const [name, label] of extractUserIdentifiers(codeEl.value)) {
    if (name === word) continue; // ya está completo, no aporta nada
    if (name.toLowerCase().startsWith(lower) && !SNIPPETS[name]) {
      idMatches.push({ key: name, kind: 'id', hint: label });
    }
  }

  const list = [...snippetMatches, ...idMatches];
  if (list.length === 0) { closeAutocomplete(); return; }
  acItems = list;
  acIndex = 0;
  acWordStart = start; acWordEnd = end;
  renderAutocomplete();
  openAutocompleteAt(start);
}

function applyAcItem(item) {
  let text, selStart, selEnd;
  if (item.kind === 'snippet') {
    const built = buildSnippetInsertion(SNIPPETS[item.key].template);
    text = built.text; selStart = built.selStart; selEnd = built.selEnd;
  } else {
    text = item.key;
    selStart = selEnd = text.length;
  }
  let before = codeEl.value.slice(0, acWordStart);
  const after = codeEl.value.slice(acWordEnd);
  // si ya escribiste el '@' y el snippet también lo trae, no lo repitas
  if (item.kind === 'snippet' && item.key.startsWith('@') && before.endsWith('@')) before = before.slice(0, -1);
  clearTimeout(historyTimer);
  commitHistory();
  codeEl.value = before + text + after;
  codeEl.selectionStart = before.length + selStart;
  codeEl.selectionEnd = before.length + selEnd;
  afterProgrammaticEdit();
  commitHistory();
  codeEl.focus();
}

// ---- indentation checker ----
function checkIndentation(code) {
  const rawLines = code.split('\n');
  const lines = [];
  let i = 0;
  while (i < rawLines.length) {
    const raw = rawLines[i].replace(/\t/g, '    ');
    const noComment = stripComment(raw);
    let content = noComment.trim();
    const lineNo = i + 1;
    if (content === '') { i++; continue; }
    const indent = noComment.length - noComment.trimStart().length;

    // igual que en el intérprete: si queda un ( [ { sin cerrar, esa línea
    // "sigue" en la próxima (diccionario/array/llamada multilínea), así que
    // no se le aplican las reglas de indentación de bloques.
    let depth = bracketDelta(content);
    let j = i + 1;
    while (depth > 0 && j < rawLines.length) {
      const nextNoComment = stripComment(rawLines[j].replace(/\t/g, '    '));
      const nextContent = nextNoComment.trim();
      if (nextContent !== '') {
        content += ' ' + nextContent;
        depth += bracketDelta(nextContent);
      }
      j++;
    }
    lines.push({ indent, content, lineNo });
    i = j;
  }
  const errors = [];
  const warnings = [];
  const stack = [0];
  let expectIndent = false;
  for (const line of lines) {
    if (line.indent % 4 !== 0) {
      warnings.push(`Line ${line.lineNo}: indentation (${line.indent} spaces) is not a multiple of 4`);
    }
    if (expectIndent) {
      if (line.indent <= stack[stack.length - 1]) {
        errors.push(`Line ${line.lineNo}: expected an indented block after ':'`);
      } else {
        stack.push(line.indent);
      }
      expectIndent = false;
    } else if (line.indent > stack[stack.length - 1]) {
      errors.push(`Line ${line.lineNo}: unexpected indentation (the previous line does not end with ':')`);
      stack.push(line.indent);
    } else if (line.indent < stack[stack.length - 1]) {
      while (stack.length > 1 && stack[stack.length - 1] > line.indent) stack.pop();
      if (stack[stack.length - 1] !== line.indent) {
        errors.push(`Line ${line.lineNo}: indentation does not match any previous block`);
        stack.push(line.indent);
      }
    }
    if (line.content.endsWith(':')) expectIndent = true;
  }
  return { errors, warnings };
}

// Detección básica (no perfecta, no puede serlo) de bucles casi seguros de
// quedarse pegados: un "while true:" / "while 1:" que no tiene ningún
// "break" en todo su bloque. No agarra TODOS los bucles infinitos posibles
// (ej. "while x > 0:" si x nunca cambia), pero sí el error más común.
function checkInfiniteLoopRisk(code) {
  const rawLines = code.split('\n');
  const warnings = [];
  for (let i = 0; i < rawLines.length; i++) {
    const noComment = stripComment(rawLines[i].replace(/\t/g, '    '));
    const trimmed = noComment.trim();
    if (!/^while\s+(true|1)\s*:$/.test(trimmed)) continue;
    const indent = noComment.length - noComment.trimStart().length;

    let hasBreak = false;
    for (let j = i + 1; j < rawLines.length; j++) {
      const jNoComment = stripComment(rawLines[j].replace(/\t/g, '    '));
      const jTrimmed = jNoComment.trim();
      if (jTrimmed === '') continue;
      const jIndent = jNoComment.length - jNoComment.trimStart().length;
      if (jIndent <= indent) break; // salimos del bloque de este while
      if (/\bbreak\b/.test(jTrimmed)) { hasBreak = true; break; }
    }
    if (!hasBreak) {
      warnings.push(`Line ${i + 1}: "while true:" with no "break" inside — it will never stop.`);
    }
  }
  return warnings;
}
codeEl.addEventListener('input', () => {
  clearEditorError();
  updateGutter();
  updateHighlight();
  scheduleHistoryCommit();
  updateAutocomplete();
  scheduleSaveCode();
});
// Click en un <code> del enunciado -> lo inserta en el editor, en la posición del cursor
const exercisePromptClickEl = document.getElementById('exercisePrompt');
if (exercisePromptClickEl) {
  exercisePromptClickEl.addEventListener('click', (e) => {
    const target = e.target.closest && e.target.closest('code');
    if (!target || !exercisePromptClickEl.contains(target)) return;
    const text = target.textContent;
    if (!text) return;
    codeEl.focus();
    // execCommand conserva el historial nativo de deshacer (Ctrl+Z); si falla, usa setRangeText
    let ok = false;
    try { ok = document.execCommand('insertText', false, text); } catch (err) { ok = false; }
    if (!ok) {
      const s = codeEl.selectionStart, en = codeEl.selectionEnd;
      codeEl.setRangeText(text, s, en, 'end');
      codeEl.dispatchEvent(new Event('input', { bubbles: true }));
    }
    target.classList.add('inserted');
    setTimeout(() => target.classList.remove('inserted'), 300);
  });
}
codeEl.addEventListener('scroll', syncOverlayScroll);
codeEl.addEventListener('click', closeAutocomplete);
codeEl.addEventListener('blur', () => setTimeout(closeAutocomplete, 150));

function selectWordOrNextOccurrence() {
  const text = codeEl.value;
  const s = codeEl.selectionStart, en = codeEl.selectionEnd;
  const isWordChar = (ch) => ch !== undefined && /[A-Za-z0-9_]/.test(ch);
  if (s === en) {
    // nada seleccionado: selecciona la palabra bajo el cursor
    let start = s, end = s;
    while (start > 0 && isWordChar(text[start - 1])) start--;
    while (end < text.length && isWordChar(text[end])) end++;
    if (start === end) return; // el cursor está sobre un espacio o símbolo, no hay palabra
    codeEl.selectionStart = start;
    codeEl.selectionEnd = end;
  } else {
    // ya hay algo seleccionado: salta a la siguiente aparición del mismo texto
    const selected = text.slice(s, en);
    if (!selected.trim()) return;
    let idx = text.indexOf(selected, en);
    if (idx === -1) idx = text.indexOf(selected, 0); // da la vuelta al principio
    if (idx === -1) return;
    codeEl.selectionStart = idx;
    codeEl.selectionEnd = idx + selected.length;
  }
}

function insertTabAtCursor() {
  clearTimeout(historyTimer);
  commitHistory();
  const s = codeEl.selectionStart, en = codeEl.selectionEnd;
  codeEl.value = codeEl.value.slice(0, s) + '    ' + codeEl.value.slice(en);
  codeEl.selectionStart = codeEl.selectionEnd = s + 4;
  afterProgrammaticEdit();
  commitHistory();
  codeEl.focus();
}

// inserta un símbolo/snippet del modal "Símbolos" en la posición del cursor (reemplaza la selección).
// Pares como ( ) { } [ ] ' ' " " dejan el cursor en medio; los operadores llevan espacios alrededor.
const SYM_PAIRS = { '(': ')', '[': ']', '{': '}', "'": "'", '"': '"' };
const SYM_SPACED = new Set(['=','==','!=','<','>','<=','>=','+=','-=','*=','/=','+','-','*','/','%','and','or','not']);
function insertSymbolAtCursor(raw) {
  if (codeEl.readOnly) return false;
  let text = raw.trim();
  let back = 0;                                   // cuántos caracteres retroceder el cursor
  const pair = text.match(/^(\S) (\S)$/);
  if (pair && SYM_PAIRS[pair[1]] === pair[2]) { text = pair[1] + pair[2]; back = 1; }
  if (text === '===') text = '==';                // en GDScript solo existe ==
  const s = codeEl.selectionStart, en = codeEl.selectionEnd;
  const before = codeEl.value.slice(0, s), after = codeEl.value.slice(en);
  if (SYM_SPACED.has(text)) {
    if (before && !/[\s(\[{]$/.test(before)) text = ' ' + text;
    if (!/^\s/.test(after)) text += ' ';
  } else if (text === ',' && !/^\s/.test(after)) {
    text += ' ';
  }
  clearTimeout(historyTimer);
  commitHistory();
  codeEl.value = before + text + after;
  codeEl.selectionStart = codeEl.selectionEnd = s + text.length - back;
  afterProgrammaticEdit();
  commitHistory();
  codeEl.focus();
  return true;
}

function duplicateCurrentLine() {
  const pos = codeEl.selectionStart;
  const value = codeEl.value;
  const lineStart = value.lastIndexOf('\n', pos - 1) + 1;
  let lineEnd = value.indexOf('\n', pos);
  if (lineEnd === -1) lineEnd = value.length;
  const line = value.slice(lineStart, lineEnd);
  const offsetInLine = pos - lineStart;

  clearTimeout(historyTimer);
  commitHistory();
  codeEl.value = value.slice(0, lineEnd) + '\n' + line + value.slice(lineEnd);
  const newLineStart = lineEnd + 1;
  codeEl.selectionStart = codeEl.selectionEnd = newLineStart + offsetInLine;
  afterProgrammaticEdit();
  commitHistory();
  codeEl.focus();
}

function toggleCommentCurrentLine() {
  const pos = codeEl.selectionStart;
  const value = codeEl.value;
  const lineStart = value.lastIndexOf('\n', pos - 1) + 1;
  let lineEnd = value.indexOf('\n', pos);
  if (lineEnd === -1) lineEnd = value.length;
  const line = value.slice(lineStart, lineEnd);
  const indentMatch = line.match(/^[ ]*/);
  const indent = indentMatch[0];
  const rest = line.slice(indent.length);

  let newRest, delta;
  if (rest.startsWith('# ')) { newRest = rest.slice(2); delta = -2; }
  else if (rest.startsWith('#')) { newRest = rest.slice(1); delta = -1; }
  else { newRest = '# ' + rest; delta = 2; }

  clearTimeout(historyTimer);
  commitHistory();
  const newLine = indent + newRest;
  codeEl.value = value.slice(0, lineStart) + newLine + value.slice(lineEnd);
  const newPos = Math.max(lineStart, Math.min(pos + delta, lineStart + newLine.length));
  codeEl.selectionStart = codeEl.selectionEnd = newPos;
  afterProgrammaticEdit();
  commitHistory();
  codeEl.focus();
}

// ---- auto-cierre de ( ) [ ] { } " ' ----
const AUTO_CLOSE_PAIRS = { '(': ')', '[': ']', '{': '}', '"': '"', "'": "'" };
const AUTO_CLOSE_CLOSERS = new Set(Object.values(AUTO_CLOSE_PAIRS));

// Devuelve true si ya se encargó de insertar/mover el cursor (y hay que
// hacer preventDefault); false si hay que dejar que pase la inserción normal.
function tryAutoClosePair(char) {
  const s = codeEl.selectionStart, en = codeEl.selectionEnd;
  const value = codeEl.value;

  // Hay texto seleccionado y se escribe una apertura: envolverlo, ej. "hola" -> "(hola)"
  if (s !== en) {
    if (!AUTO_CLOSE_PAIRS[char]) return false;
    const selected = value.slice(s, en);
    clearTimeout(historyTimer);
    commitHistory();
    codeEl.value = value.slice(0, s) + char + selected + AUTO_CLOSE_PAIRS[char] + value.slice(en);
    codeEl.selectionStart = s + 1;
    codeEl.selectionEnd = s + 1 + selected.length;
    afterProgrammaticEdit();
    commitHistory();
    return true;
  }

  const nextChar = value[s] || '';

  // Ya hay un cierre puesto justo después: en vez de duplicarlo, saltar sobre él
  if (AUTO_CLOSE_CLOSERS.has(char) && nextChar === char) {
    codeEl.selectionStart = codeEl.selectionEnd = s + 1;
    return true;
  }

  // Auto-cerrar una apertura, salvo que el cursor esté pegado a una palabra
  // (para no meter un paréntesis en medio de un identificador existente)
  if (AUTO_CLOSE_PAIRS[char] && !/[A-Za-z0-9_]/.test(nextChar)) {
    clearTimeout(historyTimer);
    commitHistory();
    codeEl.value = value.slice(0, s) + char + AUTO_CLOSE_PAIRS[char] + value.slice(s);
    codeEl.selectionStart = codeEl.selectionEnd = s + 1;
    afterProgrammaticEdit();
    commitHistory();
    return true;
  }

  return false;
}

// Backspace sobre un par vacío recién auto-cerrado, ej. "(|)" -> borra los dos de una
function tryDeleteEmptyPair() {
  if (codeEl.selectionStart !== codeEl.selectionEnd) return false;
  const pos = codeEl.selectionStart;
  const value = codeEl.value;
  const before = value[pos - 1];
  const after = value[pos];
  if (before && AUTO_CLOSE_PAIRS[before] === after) {
    clearTimeout(historyTimer);
    commitHistory();
    codeEl.value = value.slice(0, pos - 1) + value.slice(pos + 1);
    codeEl.selectionStart = codeEl.selectionEnd = pos - 1;
    afterProgrammaticEdit();
    commitHistory();
    return true;
  }
  return false;
}

// ---- borrado inteligente de indentación (4 espacios de una) ----
// Si el cursor está parado solo entre espacios de indentación (nada de
// código antes en esa línea), borra hasta el múltiplo de 4 anterior de
// una sola vez, en vez de un espacio a la vez. Devuelve true si borró algo.
function trySmartBackspace() {
  if (codeEl.selectionStart !== codeEl.selectionEnd) return false;
  const pos = codeEl.selectionStart;
  const before = codeEl.value.slice(0, pos);
  const lineStart = before.lastIndexOf('\n') + 1;
  const linePrefix = before.slice(lineStart);
  if (linePrefix.length === 0 || !/^ +$/.test(linePrefix)) return false;

  const col = linePrefix.length;
  const removeCount = Math.min(col, col % 4 === 0 ? 4 : col % 4);
  clearTimeout(historyTimer);
  commitHistory();
  codeEl.value = codeEl.value.slice(0, pos - removeCount) + codeEl.value.slice(pos);
  codeEl.selectionStart = codeEl.selectionEnd = pos - removeCount;
  afterProgrammaticEdit();
  commitHistory();
  return true;
}

// Teclado físico
codeEl.addEventListener('keydown', (e) => {
  if (autocompleteEl.classList.contains('open')) {
    if (e.key === 'ArrowDown') { e.preventDefault(); acIndex = (acIndex + 1) % acItems.length; renderAutocomplete(); return; }
    if (e.key === 'ArrowUp') { e.preventDefault(); acIndex = (acIndex - 1 + acItems.length) % acItems.length; renderAutocomplete(); return; }
    if (e.key === 'Enter' || e.key === 'Tab') { e.preventDefault(); applyAcItem(acItems[acIndex]); return; }
    if (e.key === 'Escape') { e.preventDefault(); closeAutocomplete(); return; }
  }

  if ((e.ctrlKey || e.metaKey) && !e.shiftKey && e.key.toLowerCase() === 'z') {
    e.preventDefault();
    undo();
    return;
  }
  if ((e.ctrlKey || e.metaKey) && !e.shiftKey && e.key.toLowerCase() === 'd') {
    e.preventDefault();
    selectWordOrNextOccurrence();
    return;
  }
  if (((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'z') || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'y')) {
    e.preventDefault();
    redo();
    return;
  }

  if (e.key === 'Tab') {
    e.preventDefault();
    insertTabAtCursor();
  }
  if (e.key === 'Backspace' && !e.ctrlKey && !e.metaKey && !e.altKey) {
    if (tryDeleteEmptyPair() || trySmartBackspace()) e.preventDefault();
  }
  if (!e.ctrlKey && !e.metaKey && !e.altKey && e.key.length === 1 && (AUTO_CLOSE_PAIRS[e.key] || AUTO_CLOSE_CLOSERS.has(e.key))) {
    if (tryAutoClosePair(e.key)) e.preventDefault();
  }
  if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
    e.preventDefault();
    executeCode();
  }
  if (e.key === 'Enter') {
    // auto-indent: keep same indent as current line, add 4 more if line ends with ':'
    const s = codeEl.selectionStart;
    const before = codeEl.value.slice(0, s);
    const lineStart = before.lastIndexOf('\n') + 1;
    const currentLine = before.slice(lineStart);
    const indentMatch = currentLine.match(/^[ ]*/);
    let indent = indentMatch ? indentMatch[0] : '';
    if (currentLine.trim().endsWith(':')) indent += '    ';
    if (indent) {
      e.preventDefault();
      clearTimeout(historyTimer);
      commitHistory();
      const en = codeEl.selectionEnd;
      const insert = '\n' + indent;
      codeEl.value = codeEl.value.slice(0, s) + insert + codeEl.value.slice(en);
      codeEl.selectionStart = codeEl.selectionEnd = s + insert.length;
      afterProgrammaticEdit();
      commitHistory();
    }
  }
});

// Teclado táctil / virtual (Android, iOS): algunos teclados (Gboard con
// predictivo/autocorrector activo, por ejemplo) después de un rato de uso
// dejan de reportar teclas como '(' ' " ' etc. de forma normal por keydown
// (las mandan como parte de "texto compuesto" en vez de una tecla suelta),
// así que el auto-cierre dejaba de dispararse aunque todo lo demás siguiera
// funcionando bien. beforeinput sí recibe el carácter real en esos casos.
// (Antes había un manejo de Backspace aquí también, pensando que rompía el
// gesto de Android de "arrastrar la barra espaciadora para mover el
// cursor" — pero se comprobó que ese problema persiste incluso sin este
// listener, así que no era la causa: el borrado inteligente se deja solo
// en keydown porque ahí ya funciona bien y no hace falta duplicarlo.)
codeEl.addEventListener('beforeinput', (e) => {
  if (e.inputType === 'insertText' && e.data && e.data.length === 1 &&
      (AUTO_CLOSE_PAIRS[e.data] || AUTO_CLOSE_CLOSERS.has(e.data))) {
    if (tryAutoClosePair(e.data)) e.preventDefault();
  }
});

// ---- console rendering ----
function printLine(text, cls) {
  const div = document.createElement('div');
  div.className = 'console-line ' + (cls || 'stdout');
  div.textContent = text;
  consoleEl.appendChild(div);
  consoleEl.scrollTop = consoleEl.scrollHeight;
}

function printIndentBanner(errors) {
  const div = document.createElement('div');
  div.className = 'indent-error';
  div.textContent = '✗ Indentation errors — fix them before running:\n' + errors.map(e => '· ' + e).join('\n');
  consoleEl.appendChild(div);
}

function printLoopRiskBanner(warnings) {
  const div = document.createElement('div');
  div.className = 'loop-risk-banner';
  div.textContent = '⚠ Risk of infinite loop — not run:\n' + warnings.map(w => '· ' + w).join('\n') + '\n\nAdd a "break" to exit the loop at some point, or change "while true:" to a condition that becomes false.';
  consoleEl.appendChild(div);
}

function clearConsole() {
  consoleEl.innerHTML = '';
  clearEditorError();
}

// ---- errores: clic en la consola -> marca la línea exacta y el error en el editor ----
function clearEditorError() {
  if (errorLineNo === null) return;
  errorLineNo = null;
  errorMarkerEl.style.display = 'none';
  errorBoxWrapEl.style.display = 'none';
  updateGutter();
}

// pista extra según lo que haya escrito en la línea con el error
function errorLineHint(text, msg) {
  const t = text.trim();
  if (!t) return '';
  const opens = (t.match(/[(\[{]/g) || []).length, closes = (t.match(/[)\]}]/g) || []).length;
  if (opens !== closes) return 'This line has unclosed parentheses or brackets.';
  if ((t.replace(/\\./g, '').match(/"/g) || []).length % 2 === 1) return 'A quote is not closed.';
  const startsWithKeyword = /^(if|elif|else|for|while|match|func|class|static|signal|enum|extends|@|var|const|return|pass|break|continue|#)/.test(t);
  if (t.endsWith(':') && !startsWithKeyword) {
    return 'It ends with ":" but does not start with if, elif, else, for, while, func… did you forget the keyword at the start?';
  }
  if (/^(if|elif|while|for|func|match|else)\b/.test(t) && !t.endsWith(':')) return 'The ":" at the end of the line is missing.';
  return '';
}

// marca la línea con el error en el editor, la selecciona y se coloca ahí
function showEditorError(lineNo, msg) {
  const lines = codeEl.value.split('\n');
  if (!lineNo || lineNo < 1 || lineNo > lines.length) return;
  errorLineNo = lineNo;
  const hint = errorLineHint(lines[lineNo - 1], msg);
  errorLabelEl.textContent = '';
  const m = document.createElement('div');
  m.className = 'error-line-msg';
  m.textContent = '✗ ' + msg;
  errorLabelEl.appendChild(m);
  if (hint) {
    const hEl = document.createElement('div');
    hEl.className = 'error-line-hint';
    hEl.textContent = '💬 ' + hint;
    errorLabelEl.appendChild(hEl);
  }
  errorMarkerEl.style.top = (14 + (lineNo - 1) * 21) + 'px';
  errorMarkerEl.style.display = 'block';
  errorBoxWrapEl.style.top = errorMarkerEl.style.top;
  errorBoxWrapEl.style.display = 'block';
  updateGutter();
  // selecciona el texto de la línea (sin la sangría) y la centra en el editor
  let start = 0;
  for (let i = 0; i < lineNo - 1; i++) start += lines[i].length + 1;
  const line = lines[lineNo - 1];
  const indent = line.length - line.trimStart().length;
  if (!codeEl.disabled) {
    codeEl.focus({ preventScroll: true });
    codeEl.setSelectionRange(start + indent, start + line.trimEnd().length);
  }
  codeEl.scrollTop = Math.max(0, (lineNo - 1) * 21 - codeEl.clientHeight / 2);
  syncOverlayScroll();
  errorMarkerEl.classList.remove('flash');
  void errorMarkerEl.offsetWidth;
  errorMarkerEl.classList.add('flash');
}

// imprime un error en la consola; si se conoce la línea, se puede hacer clic para ir a ella
function printErrorBlock(ge) {
  const box = document.createElement('div');
  box.className = 'console-error-block';
  const head = document.createElement('div');
  head.className = 'console-line error';
  head.textContent = ge.head;
  box.appendChild(head);
  if (ge.tip) {
    const tip = document.createElement('div');
    tip.className = 'console-line error';
    tip.textContent = '💬 ' + ge.tip.replace(/<[^>]+>/g, '');
    tip.classList.add('console-error-tip');
    box.appendChild(tip);
  }
  if (ge.line) {
    box.classList.add('clickable');
    box.tabIndex = 0;
    box.title = `Click to jump to line ${ge.line}`;
    const go = document.createElement('div');
    go.className = 'console-error-go';
    go.textContent = `📍 Go to line ${ge.line}`;
    box.appendChild(go);
    const jump = () => showEditorError(ge.line, ge.msg || ge.head);
    box.addEventListener('click', jump);
    box.addEventListener('keydown', (ev) => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); jump(); } });
  }
  consoleEl.appendChild(box);
  consoleEl.scrollTop = consoleEl.scrollHeight;
}

// ---- visibilidad del panel de salida ----
// El panel (consola / depurador / escena) solo ocupa espacio cuando hace falta:
// la consola aparece al ejecutar; el depurador y la escena lo muestran mientras están activos.
let outputVisible = false;
let hintsActive = false;      // el panel inferior muestra las pistas
let solutionActive = false;   // el panel inferior muestra la solución (no la consola)
let examplesActive = false;   // el panel inferior muestra los ejemplos de Godot 2D
const examplesViewEl = document.getElementById('examplesView');
const solutionViewEl = document.getElementById('solutionView');
const solutionCodeEl = document.getElementById('solutionCode');
let solutionText = '';
function syncPaneConsole() {
  // en un ejercicio de escena, 💡 y 🔒 se abren en el panel de la escena (con ✕ para volver a ella)
  const overlay = sceneActive && sceneExerciseActive && (hintsActive || solutionActive);
  const sceneShown = sceneActive && !overlay;
  const needed = outputVisible || debugActive || sceneActive || solutionActive || hintsActive || examplesActive;
  paneConsoleEl.classList.toggle('pane-hidden', !needed);
  consoleCloseBtn.style.display = (debugActive || sceneShown) ? 'none' : '';
  if (typeof consoleExpandBtn !== 'undefined') {
    consoleExpandBtn.style.display = debugActive ? 'none' : '';
    if (!needed || debugActive) setPaneExpanded(false);   // sin panel (o depurando) el editor vuelve a verse
  }
  if ((sceneShown || debugActive) && typeof setEditorExpanded === 'function') setEditorExpanded(false);
  const showEx = examplesActive && !debugActive && !sceneShown;
  const showSol = solutionActive && !showEx && !debugActive && !sceneShown;
  const showHints = hintsActive && !showSol && !showEx && !debugActive && !sceneShown;
  solutionViewEl.style.display = showSol ? 'flex' : 'none';
  solutionViewEl.classList.toggle('in-scene-exercise', sceneExerciseActive);
  hintsViewEl.style.display = showHints ? 'block' : 'none';
  examplesViewEl.style.display = showEx ? 'flex' : 'none';
  if (sceneActive) {
    sceneViewEl.style.display = sceneShown ? 'flex' : 'none';
    sceneTouchControlsEl.classList.toggle('visible', sceneShown);
    if (sceneShown) consoleEl.style.display = 'none';
  }
  if (!debugActive && !sceneShown) {
    consoleEl.style.display = (showSol || showHints || showEx || sceneActive) ? 'none' : '';
    consolePaneLabelEl.textContent = showEx ? 'Godot 2D examples' : showSol ? 'solution' : showHints ? 'hints' : 'output';
  } else if (sceneShown) {
    consolePaneLabelEl.textContent = 'scene';
  }
}
const hintsViewEl = document.getElementById('hintsView');
function showOutput() { if (typeof setEditorExpanded === 'function') setEditorExpanded(false); solutionActive = false; hintsActive = false; examplesActive = false; outputVisible = true; syncPaneConsole(); }
function hideOutput() { solutionActive = false; hintsActive = false; examplesActive = false; outputVisible = false; syncPaneConsole(); }
function showExamplesPanel() { solutionActive = false; hintsActive = false; examplesActive = true; syncPaneConsole(); }
// muestra las pistas en el panel de abajo (mismo tamaño que la solución, con scroll y ✕ para cerrar)
function showHintsPanel(html, keepScroll) {
  const top = hintsViewEl.scrollTop;
  hintsViewEl.innerHTML = html;
  hintsActive = true; solutionActive = false; examplesActive = false;
  syncPaneConsole();
  hintsViewEl.scrollTop = keepScroll ? top : hintsViewEl.scrollHeight;   // al pedir una pista nueva, baja hasta ella
}
function hideHintsPanel() { if (!hintsActive) return; hintsActive = false; syncPaneConsole(); }
// muestra la solución en el panel de abajo, sin tocar el código del editor
function showSolutionPanel(code) {
  solutionText = code;
  solutionCodeEl.innerHTML = highlightToHtml(code);
  hintsActive = false;
  examplesActive = false;
  solutionActive = true;
  syncPaneConsole();
  solutionViewEl.scrollTop = 0;
}
consoleCloseBtn.addEventListener('click', hideOutput);

// botón ⤢: el panel de salida/ejemplos se amplía sobre el editor; otro toque lo devuelve a su sitio
const consoleExpandBtn = document.getElementById('consoleExpandBtn');
const splitEl = document.getElementById('splitEl');
const editorExpandBtn = document.getElementById('editorExpandBtn');
function setEditorExpanded(on) {
  splitEl.classList.toggle('editor-expanded', on);
  if (on) setPaneExpanded(false);
  editorExpandBtn.textContent = on ? '⤡' : '⤢';
  const t = on ? 'Restore size' : 'Expand the editor to full screen';
  editorExpandBtn.title = t; editorExpandBtn.setAttribute('aria-label', t);
}
editorExpandBtn.addEventListener('click', () => setEditorExpanded(!splitEl.classList.contains('editor-expanded')));
function setPaneExpanded(on) {
  if (on) splitEl.classList.remove('editor-expanded'), editorExpandBtn.textContent = '⤢';
  splitEl.classList.toggle('pane-expanded', on);
  consoleExpandBtn.textContent = on ? '⤡' : '⤢';
  const t = on ? 'Restore size' : 'Expand over the editor';
  consoleExpandBtn.title = t; consoleExpandBtn.setAttribute('aria-label', t);
}
consoleExpandBtn.addEventListener('click', () => setPaneExpanded(!splitEl.classList.contains('pane-expanded')));

function executeCode() {
  if (runBtn.disabled) return;
  solutionActive = false;
  exitDebugMode();
  clearConsole();
  showOutput();
  const code = codeEl.value;

  const { errors, warnings } = checkIndentation(code);
  if (errors.length > 0) {
    printIndentBanner(errors);
    return;
  }
  const loopWarnings = checkInfiniteLoopRisk(code);
  if (loopWarnings.length > 0) {
    printLoopRiskBanner(loopWarnings);
    return;
  }
  warnings.forEach(w => printLine('⚠ ' + w, 'system'));

  const interp = new Interpreter((msg, isErr) => printLine(msg, isErr ? 'stderr' : 'stdout'));
  const t0 = performance.now();
  try {
    interp.run(code);
    const ms = (performance.now() - t0).toFixed(1);
    printLine(`— run finished in ${ms} ms —`, 'system');
  } catch (e) {
    const ge = (typeof godotError === 'function') ? godotError(e.message) : { head: e.message, tip: '' };
    printErrorBlock(ge);
  }
  const row = document.createElement('div');
  row.className = 'prompt-row';
  row.innerHTML = 'gd&gt; <span class="cursor"></span>';
  consoleEl.appendChild(row);
  consoleEl.scrollTop = consoleEl.scrollHeight;
}

runBtn.addEventListener('click', executeCode);
clearBtn.addEventListener('click', () => { clearConsole(); hideOutput(); });
document.getElementById('clearCodeBtn').addEventListener('click', () => {
  if (codeEl.value.trim() === '') return;
  setEditorValue('', 0, true);
  codeEl.focus();
});

// ---- depurar paso a paso ----
let debugSteps = [];
let debugIndex = 0;
let debugActive = false;
let debugDetail = false;   // por defecto el depurado es simple (solo variables y consola); el botón 💡 muestra las explicaciones
const debugDetailBtn = document.getElementById('debugDetailBtn');
function applyDebugDetail() {
  debugViewEl.classList.toggle('debug-simple', !debugDetail);
  debugDetailBtn.classList.toggle('active', debugDetail);
  debugDetailBtn.textContent = debugDetail ? '✕ Simple' : '💡 Details';
  debugDetailBtn.title = debugDetail
    ? 'Hide the explanations and go back to simple debugging'
    : 'Show the step-by-step explanation';
}
debugDetailBtn.addEventListener('click', () => { debugDetail = !debugDetail; applyDebugDetail(); });

function enterDebugMode() {
  exitSceneMode();
  exitInspectMode();
  solutionActive = false;
  if (typeof closeExercisePanel === 'function' && exercisePanelEl.classList.contains('visible')) closeExercisePanel();
  const code = codeEl.value;
  const { errors, warnings } = checkIndentation(code);
  clearConsole();
  if (errors.length > 0) {
    printIndentBanner(errors);
    showOutput();
    return;
  }
  const loopWarnings = checkInfiniteLoopRisk(code);
  if (loopWarnings.length > 0) {
    printLoopRiskBanner(loopWarnings);
    showOutput();
    return;
  }
  warnings.forEach(w => printLine('⚠ ' + w, 'system'));

  const { steps } = buildTrace(code);
  if (steps.length === 0) return;

  debugSteps = steps;
  debugIndex = 0;
  debugActive = true;
  debugDetail = false;   // al activar, siempre empieza en simple
  applyDebugDetail();

  codeEl.disabled = true;
  debugBtn.classList.add('active');
  consoleEl.style.display = 'none';
  debugViewEl.style.display = 'flex';
  debugLineHighlightEl.style.display = 'block';
  consolePaneLabelEl.textContent = 'depurando';
  syncPaneConsole();
  renderDebugStep();
}

function exitDebugMode() {
  if (!debugActive) return;
  debugActive = false;
  codeEl.disabled = false;
  debugBtn.classList.remove('active');
  consoleEl.style.display = '';
  debugViewEl.style.display = 'none';
  debugLineHighlightEl.style.display = 'none';
  consolePaneLabelEl.textContent = 'output';
  syncPaneConsole();
}

function renderDebugExplain(step) {
  const ex = step.explain;
  debugExplainEl.innerHTML = '';
  if (!ex) { debugExplainEl.style.display = 'none'; return; }
  debugExplainEl.style.display = '';
  const head = document.createElement('div');
  head.className = 'dx-head';
  if (ex.end) {
    head.innerHTML = '<span class="dx-badge"></span>';
    head.firstChild.textContent = 'End';
  } else {
    head.innerHTML = '<span class="dx-badge"></span><code class="dx-src"></code>';
    head.querySelector('.dx-badge').textContent = `Line ${ex.lineNo}`;
    head.querySelector('.dx-src').textContent = ex.src;
  }
  debugExplainEl.appendChild(head);
  const intro = document.createElement('div');
  intro.className = 'dx-intro';
  intro.textContent = ex.end ? '' : 'What will happen when this line runs:';
  if (!ex.end) debugExplainEl.appendChild(intro);
  for (const ln of ex.lines) {
    const div = document.createElement('div');
    div.className = 'dx-line dx-' + ln.k;
    div.innerHTML = dxMarkup(ln.t);
    debugExplainEl.appendChild(div);
  }
}

function renderDebugStep() {
  const step = debugSteps[debugIndex];
  const prevVars = debugIndex > 0 ? debugSteps[debugIndex - 1].vars : {};

  debugStepCountEl.textContent = `Step ${debugIndex + 1}/${debugSteps.length}`;
  debugPrevBtn.disabled = debugIndex === 0;
  debugNextBtn.disabled = debugIndex === debugSteps.length - 1;

  // explicación en lenguaje simple de lo que hace esta línea
  renderDebugExplain(step);

  // variables (con el porqué de cada cambio)
  const prevStep = debugIndex > 0 ? debugSteps[debugIndex - 1] : null;
  debugVarsLabelEl.textContent = (step.explain && step.explain.local)
    ? 'Local variables (green = changed)'
    : 'Variables (green = changed)';
  debugVarsEl.innerHTML = '';
  for (const [name, value] of Object.entries(step.vars)) {
    const changed = prevVars[name] !== value;
    const row = document.createElement('div');
    row.className = 'debug-var-row' + (changed ? ' changed' : '');
    const typeLbl = step.types && step.types[name] ? step.types[name] : '';
    row.innerHTML = `<div class="debug-var-main"><span class="debug-var-name"></span><span class="debug-var-eq">=</span><span class="debug-var-value"></span><span class="debug-var-type"></span></div>`;
    row.querySelector('.debug-var-name').textContent = name;
    row.querySelector('.debug-var-value').textContent = value;
    row.querySelector('.debug-var-type').textContent = typeLbl;
    if (changed) {
      let reason = (step.explain && step.explain.loopReasons && step.explain.loopReasons[name])
        || (prevStep && prevStep.explain && prevStep.explain.effects && prevStep.explain.effects[name]) || '';
      const rich = (step.rich && step.rich[name]) || value;
      if (reason) reason = reason.split('{v}').join('<c>' + rich + '</c>');
      else if (!(name in prevVars)) reason = 'Appears here: it was created at this point of the program.';
      else reason = `It changed because of what line ${prevStep && prevStep.lineNo ? prevStep.lineNo : 'before'} did.`;
      const why = document.createElement('div');
      why.className = 'debug-var-why';
      why.innerHTML = '<span class="debug-var-why-ico">💡</span><span>' + dxMarkup(reason) + '</span>';
      row.appendChild(why);
    }
    debugVarsEl.appendChild(row);
  }

  // consola acumulada hasta este paso
  debugConsoleEl.innerHTML = '';
  for (const line of step.consoleLines) {
    const div = document.createElement('div');
    div.className = 'console-line ' + (line.isErr ? 'stderr' : 'stdout');
    div.textContent = line.text;
    debugConsoleEl.appendChild(div);
  }
  debugConsoleEl.scrollTop = debugConsoleEl.scrollHeight;

  // error final, si lo hubo
  if (step.finalError) {
    debugErrorEl.style.display = 'block';
    debugErrorEl.textContent = '✗ ' + step.finalError;
  } else {
    debugErrorEl.style.display = 'none';
  }

  // línea resaltada en el editor
  if (step.lineNo) {
    debugLineHighlightEl.style.display = 'block';
    debugLineHighlightEl.style.top = (14 + (step.lineNo - 1) * 21) + 'px';
    const targetScroll = Math.max(0, (step.lineNo - 1) * 21 - codeEl.clientHeight / 2);
    codeEl.scrollTop = targetScroll;
    syncOverlayScroll();
  } else {
    debugLineHighlightEl.style.display = 'none';
  }
}

debugBtn.addEventListener('click', () => {
  if (debugActive) exitDebugMode(); else enterDebugMode();
});
debugExitBtn.addEventListener('click', exitDebugMode);
debugPrevBtn.addEventListener('click', () => {
  if (debugIndex > 0) { debugIndex--; renderDebugStep(); }
});
debugNextBtn.addEventListener('click', () => {
  if (debugIndex < debugSteps.length - 1) { debugIndex++; renderDebugStep(); }
});

// ---- botón de atajos táctiles (Deshacer/Rehacer/Tab/Duplicar/Comentar) ----
document.getElementById('shortcutUndoBtn').addEventListener('click', () => { undo(); codeEl.focus(); });
document.getElementById('shortcutRedoBtn').addEventListener('click', () => { redo(); codeEl.focus(); });
document.getElementById('shortcutTabBtn').addEventListener('click', insertTabAtCursor);
document.getElementById('shortcutDuplicateBtn').addEventListener('click', duplicateCurrentLine);
document.getElementById('shortcutCommentBtn').addEventListener('click', toggleCommentCurrentLine);

// guardado inmediato por si se cierra la página antes de que el debounce dispare
window.addEventListener('pagehide', saveCodeNow);
window.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') saveCodeNow(); });

// ---- escenas jugables (Character2D / TopDown2D) ----
let sceneActive = false;
let sceneExerciseActive = false;   // modo de ejercicios "🎮 Escenas": el selector lista ejercicios, no plantillas
let prevSceneKey = 'character2d';
let sceneRuntime = null;
let currentSceneKey = 'character2d';
const sceneCodes = {};   // el código de cada escena, para no perderlo al cambiar de una a otra

// rellena el selector con las escenas que existen en scene.js
function fillSceneSelectDefault() {
  sceneSelectEl.innerHTML = '';
  Object.keys(SCENE_TEMPLATES).forEach((key) => {
    if (SCENE_TEMPLATES[key].exerciseOnly) return;   // la escena de un ejercicio solo se juega desde su ejercicio
    const opt = document.createElement('option');
    opt.value = key;
    opt.textContent = SCENE_TEMPLATES[key].label;
    sceneSelectEl.appendChild(opt);
  });
}
fillSceneSelectDefault();

// en el modo de ejercicios de escena el selector lista los ejercicios: items = [{ value, label }]
function setSceneSelectItems(items, selected) {
  sceneSelectEl.innerHTML = '';
  items.forEach((it) => {
    const opt = document.createElement('option');
    opt.value = it.value;
    opt.textContent = it.label;
    sceneSelectEl.appendChild(opt);
  });
  sceneSelectEl.value = selected || '';
}

// adapta pista, botón de acción y botones táctiles a la escena elegida
function applySceneUi() {
  const template = SCENE_TEMPLATES[currentSceneKey];
  if (!sceneExerciseActive) sceneSelectEl.value = currentSceneKey;
  sceneHintEl.textContent = template.hint || '';
  sceneTouchJumpBtn.textContent = template.touchLabel || 'Action';
  // segundo botón de acción (p. ej. jump en la escena de plataformas)
  sceneViewEl.dataset.action2 = template.touchAction2 ? '1' : '0';
  if (template.touchAction2) sceneTouchAction2Btn.textContent = template.touchLabel2 || template.touchAction2;
  sceneViewEl.dataset.scene = currentSceneKey;
  sceneViewEl.dataset.dirs = ['topdown2d', 'sandbox2d', 'movimiento', 'personaje'].includes(currentSceneKey) ? '4' : '2';
}

function resizeSceneCanvas() {
  // tamaño de dibujo interno fijo (600x400, lo que usa scene.js para las
  // coordenadas); acá solo calculamos el tamaño VISUAL en pantalla, a mano,
  // porque el aspect-ratio de CSS no se comporta igual en todos los
  // navegadores móviles. Además lo topamos por alto disponible, para que
  // los controles táctiles (que flotan sobre el canvas) siempre queden a
  // la vista sin tener que hacer scroll.
  const wrapWidth = sceneViewEl.clientWidth - 24;
  const availableHeight = Math.max(160, window.innerHeight - sceneViewEl.getBoundingClientRect().top - 90);
  let w = Math.min(600, wrapWidth);
  let h = w * (400 / 600);
  if (h > availableHeight) {
    h = availableHeight;
    w = h * (600 / 400);
  }
  w = Math.max(220, Math.round(w));
  h = Math.round(w * (400 / 600));
  sceneCanvasEl.style.width = w + 'px';
  sceneCanvasEl.style.height = h + 'px';
}
window.addEventListener('resize', () => { if (sceneActive) resizeSceneCanvas(); });

function enterSceneMode() {
  exitDebugMode();
  exitInspectMode();
  if (!sceneExerciseActive && typeof closeExercisePanel === 'function' && exercisePanelEl.classList.contains('visible')) closeExercisePanel();
  const template = SCENE_TEMPLATES[currentSceneKey];
  applySceneUi();

  // si el código ya parece de esta escena, lo dejamos tal cual (para no
  // pisar lo que el usuario ya venía escribiendo); si no, cargamos la base.
  // (en un ejercicio de escena el editor lo maneja el ejercicio: empieza vacío)
  if (!sceneExerciseActive && !codeEl.value.includes('_physics_process')) {
    setEditorValue(template.starterCode, 0, true);
  }

  sceneActive = true;
  solutionActive = false;
  syncPaneConsole();   // el panel tiene que estar visible antes de medir el canvas
  runBtn.disabled = true;
  sceneBtn.classList.add('active');
  consoleEl.style.display = 'none';
  sceneViewEl.style.display = 'flex';
  sceneTouchControlsEl.classList.add('visible');
  consolePaneLabelEl.textContent = 'scene';
  sceneErrorEl.style.display = 'none';
  scenePlayBtn.disabled = false;
  sceneStopBtn.disabled = true;
  resizeSceneCanvas();
  const ctx = sceneCanvasEl.getContext('2d');
  ctx.clearRect(0, 0, sceneCanvasEl.width, sceneCanvasEl.height);
}

function exitSceneMode() {
  if (!sceneActive) return;
  sceneFromExamples = false;
  if (sceneRuntime) { sceneRuntime.stop(); sceneRuntime = null; }
  sceneActive = false;
  runBtn.disabled = false;
  codeEl.disabled = false;
  sceneBtn.classList.remove('active');
  consoleEl.style.display = '';
  sceneViewEl.style.display = 'none';
  sceneTouchControlsEl.classList.remove('visible');
  consolePaneLabelEl.textContent = 'output';
  if (sceneExerciseActive) {
    // salir de la escena = salir del modo de ejercicios de escena
    sceneExerciseActive = false;
    fillSceneSelectDefault();
    currentSceneKey = prevSceneKey;
    if (typeof onSceneExerciseClosed === 'function') onSceneExerciseClosed();
  }
  syncPaneConsole();
}

// abre el panel de la escena para los ejercicios de escena (sin tocar el código del editor)
function enterSceneExerciseUi(sceneKey) {
  if (sceneActive && !sceneExerciseActive) exitSceneMode();
  if (!sceneExerciseActive) prevSceneKey = currentSceneKey;
  sceneExerciseActive = true;
  currentSceneKey = sceneKey;
  enterSceneMode();
}

// botón +/- : muestra u oculta los botones táctiles (por defecto ocultos; se recuerda la elección)
const LS_TOUCH_CONTROLS = 'gdconsola_scene_touch_v1';
let sceneTouchShown = false;
try { sceneTouchShown = localStorage.getItem(LS_TOUCH_CONTROLS) === '1'; } catch (e) { /* sin almacenamiento */ }
const sceneTouchToggleBtn = document.createElement('button');
sceneTouchToggleBtn.type = 'button';
sceneTouchToggleBtn.id = 'sceneTouchToggle';
sceneTouchToggleBtn.className = 'btn scene-touch-toggle';
sceneExitBtn.insertAdjacentElement('beforebegin', sceneTouchToggleBtn);
function applyTouchToggle() {
  sceneViewEl.classList.toggle('touch-hidden', !sceneTouchShown);
  sceneTouchToggleBtn.textContent = sceneTouchShown ? '-' : '+';
  const t = sceneTouchShown ? 'Hide the touch buttons' : 'Show the touch buttons';
  sceneTouchToggleBtn.title = t; sceneTouchToggleBtn.setAttribute('aria-label', t);
  sceneTouchToggleBtn.setAttribute('aria-pressed', String(sceneTouchShown));
}
sceneTouchToggleBtn.addEventListener('click', () => {
  sceneTouchShown = !sceneTouchShown;
  try { localStorage.setItem(LS_TOUCH_CONTROLS, sceneTouchShown ? '1' : '0'); } catch (e) { /* sin almacenamiento */ }
  applyTouchToggle();
});
applyTouchToggle();

function showSceneError(msg, isHtml) {
  sceneErrorEl.className = 'scene-error';
  sceneErrorEl.style.display = 'block';
  if (isHtml) sceneErrorTextEl.innerHTML = '✗ ' + msg;   // los mensajes de los ejercicios llevan <code>
  else sceneErrorTextEl.textContent = '✗ ' + msg;
}
function showSceneOk(msg) {
  sceneErrorEl.className = 'scene-error scene-ok';
  sceneErrorEl.style.display = 'block';
  sceneErrorTextEl.textContent = '✓ ' + msg;
}

function playScene() {
  const { errors } = checkIndentation(codeEl.value);
  if (errors.length > 0) {
    showSceneError(errors[0]);
    return;
  }
  const loopWarnings = checkInfiniteLoopRisk(codeEl.value);
  if (loopWarnings.length > 0) {
    showSceneError(loopWarnings[0] + ' Add a "break", or the scene will freeze.');
    return;
  }
  // ejercicio de escena: solo se puede jugar si el script se comporta como se pidió
  let okMsg = '';
  if (sceneExerciseActive && typeof validateSceneExerciseBeforePlay === 'function') {
    const res = validateSceneExerciseBeforePlay(codeEl.value);
    if (!res.ok) { showSceneError(res.message, true); return; }
    okMsg = res.message || '';
  }
  sceneErrorEl.style.display = 'none';
  if (okMsg) showSceneOk(okMsg);
  scenePlayBtn.disabled = true;
  sceneStopBtn.disabled = false;
  codeEl.disabled = true;
  sceneRuntime = runScene(currentSceneKey, codeEl.value, sceneCanvasEl, {
    onPrint: () => { /* en la escena no mostramos consola, para no saturar a 60fps */ },
    onError: (msg) => {
      showSceneError(msg);
      scenePlayBtn.disabled = false;
      sceneStopBtn.disabled = true;
      codeEl.disabled = false;
      sceneRuntime = null;
    },
  });
}

function stopScene() {
  if (sceneRuntime) { sceneRuntime.stop(); sceneRuntime = null; }
  scenePlayBtn.disabled = false;
  sceneStopBtn.disabled = true;
  codeEl.disabled = false;
}

sceneBtn.addEventListener('click', () => {
  if (sceneActive) exitSceneMode(); else enterSceneMode();
});
// abre un ejemplo de Godot 2D en la escena indicada y lo pone a correr (botón "🎮 Ver en escena")
let sceneFromExamples = false;
function openSceneDemo(key, code, controls) {
  if (!SCENE_TEMPLATES[key]) return;
  if (sceneActive) stopScene();
  currentSceneKey = key;
  enterSceneMode();                 // si ya estábamos en una escena, solo la reajusta
  keepSceneOnEdit = true;
  setEditorValue(code, 0, true);    // (Ctrl+Z recupera lo que tenías antes)
  keepSceneOnEdit = false;
  applySceneUi();
  if (controls) sceneHintEl.textContent = controls;
  sceneFromExamples = true;
  playScene();
}
sceneExitBtn.addEventListener('click', () => {
  const back = sceneFromExamples;
  exitSceneMode();
  if (back) showExamplesPanel();    // al salir de la escena volvemos a la lista de ejemplos
});
sceneSelectEl.addEventListener('change', () => {
  if (sceneExerciseActive) {   // aquí el selector lista ejercicios
    if (typeof loadSceneExercise === 'function') loadSceneExercise(sceneSelectEl.value);
    return;
  }
  const nextKey = sceneSelectEl.value;
  if (nextKey === currentSceneKey || !SCENE_TEMPLATES[nextKey]) return;
  stopScene();
  sceneCodes[currentSceneKey] = codeEl.value;     // guardamos lo que venía escribiendo
  currentSceneKey = nextKey;
  keepSceneOnEdit = true;
  setEditorValue(sceneCodes[nextKey] || SCENE_TEMPLATES[nextKey].starterCode, 0, true);
  keepSceneOnEdit = false;
  applySceneUi();
  sceneErrorEl.style.display = 'none';
});
scenePlayBtn.addEventListener('click', playScene);
sceneStopBtn.addEventListener('click', stopScene);

// ---- botones táctiles (mover / saltar) para cuando no hay teclado ----
function wireTouchButton(btnEl, actionOrFn) {
  const act = () => (typeof actionOrFn === 'function' ? actionOrFn() : actionOrFn);
  const press = (e) => {
    e.preventDefault();
    btnEl.classList.add('pressed');
    if (sceneRuntime && sceneRuntime.input) sceneRuntime.input.press(act());
  };
  const release = (e) => {
    e.preventDefault();
    btnEl.classList.remove('pressed');
    if (sceneRuntime && sceneRuntime.input) sceneRuntime.input.release(act());
  };
  btnEl.addEventListener('pointerdown', press);
  btnEl.addEventListener('pointerup', release);
  btnEl.addEventListener('pointerleave', release);
  btnEl.addEventListener('pointercancel', release);
}
wireTouchButton(sceneTouchLeftBtn, 'ui_left');
wireTouchButton(sceneTouchRightBtn, 'ui_right');
wireTouchButton(sceneTouchJumpBtn, () => (SCENE_TEMPLATES[currentSceneKey] && SCENE_TEMPLATES[currentSceneKey].touchAction) || 'ui_select');
wireTouchButton(sceneTouchAction2Btn, () => (SCENE_TEMPLATES[currentSceneKey] && SCENE_TEMPLATES[currentSceneKey].touchAction2) || 'jump');
wireTouchButton(sceneTouchUpBtn, 'ui_up');
wireTouchButton(sceneTouchDownBtn, 'ui_down');

