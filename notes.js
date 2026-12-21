// ---- bloc de notas (📖) ----
// Un botón junto al lápiz abre una ventanita de notas sobre el editor. Se puede
// agrandar arrastrando su borde izquierdo, su borde de abajo o la esquina.
// Cada ejercicio tiene SU nota (se guarda en localStorage y no se borra al cambiar
// de ejercicio ni al cerrar la página). Sin ejercicio abierto hay una nota "libre".
(function () {
  const LS_NOTES = 'gdconsola_notes_v1';
  const LS_NOTES_UI = 'gdconsola_notes_ui_v1';
  const wrap = document.querySelector('.editor-wrap');
  const drawTools = document.getElementById('drawTools');
  const drawBtn = document.getElementById('drawBtn');
  if (!wrap || !drawTools || !drawBtn) return;

  let notes = {};
  try { notes = JSON.parse(localStorage.getItem(LS_NOTES) || '{}') || {}; } catch (e) { notes = {}; }
  let ui = { open: false, w: 260, h: 290 };
  try { ui = Object.assign(ui, JSON.parse(localStorage.getItem(LS_NOTES_UI) || '{}')); } catch (e) { /* valores por defecto */ }

  // ---- botón 📖 (junto al lápiz) ----
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.id = 'notesBtn';
  btn.className = 'pane-draw-btn notes-btn';
  btn.textContent = '📖';
  btn.setAttribute('aria-pressed', 'false');
  btn.title = 'Notepad for this exercise';
  btn.setAttribute('aria-label', btn.title);
  drawTools.insertBefore(btn, drawBtn);

  // ---- ventanita ----
  const panel = document.createElement('div');
  panel.className = 'notes-panel';
  panel.id = 'notesPanel';
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-label', 'Notepad');
  panel.innerHTML =
    '<div class="notes-head">' +
      '<span class="notes-title">📖 <span class="notes-title-txt"></span></span>' +
      '<span class="notes-saved"></span>' +
      '<button type="button" class="notes-close" aria-label="Close">✕</button>' +
    '</div>' +
    '<div class="notes-ex"></div>' +
    '<textarea class="notes-text" spellcheck="false"></textarea>' +
    '<div class="notes-h notes-h-left" title=""></div>' +
    '<div class="notes-h notes-h-bottom"></div>' +
    '<div class="notes-h notes-h-corner"></div>';
  wrap.appendChild(panel);

  const area = panel.querySelector('.notes-text');
  const exLabel = panel.querySelector('.notes-ex');
  const savedEl = panel.querySelector('.notes-saved');
  panel.querySelector('.notes-title-txt').textContent = 'Notes';
  panel.querySelector('.notes-close').title = 'Close (the note stays saved)';
  area.placeholder = 'Write your notes for this exercise here…';
  panel.querySelector('.notes-h-left').title = 'Drag to change the width';
  panel.querySelector('.notes-h-bottom').title = 'Drag to change the height';
  panel.querySelector('.notes-h-corner').title = 'Drag to resize';

  // ---- a qué ejercicio pertenece la nota ----
  let curKey = null;
  function keyNow() {
    try {
      if (typeof currentExercise !== 'undefined' && currentExercise &&
          typeof exercisePanelEl !== 'undefined' && exercisePanelEl.classList.contains('visible')) {
        return 'ex:' + currentExercise.id;
      }
    } catch (e) { /* sin ejercicio */ }
    return 'free';
  }
  function labelNow() {
    try {
      if (curKey !== 'free' && typeof currentExercise !== 'undefined' && currentExercise) return currentExercise.title;
    } catch (e) { /* nada */ }
    return 'Free code (no exercise)';
  }
  function updateDot() { btn.classList.toggle('has-note', !!(notes[curKey] && notes[curKey].trim())); }

  function syncKey() {
    const k = keyNow();
    if (k === curKey) return;
    curKey = k;
    area.value = notes[k] || '';
    exLabel.textContent = labelNow();
    savedEl.textContent = '';
    updateDot();
  }

  // ---- guardado automático ----
  let timer = null;
  function persist() {
    timer = null;
    try { localStorage.setItem(LS_NOTES, JSON.stringify(notes)); savedEl.textContent = '✓ saved'; }
    catch (e) { savedEl.textContent = 'could not save'; }
  }
  area.addEventListener('input', () => {
    syncKey();
    if (area.value.trim()) notes[curKey] = area.value; else delete notes[curKey];
    updateDot();
    savedEl.textContent = '…';
    clearTimeout(timer);
    timer = setTimeout(persist, 300);
  });
  window.addEventListener('pagehide', () => { if (timer) { clearTimeout(timer); persist(); } });
  area.addEventListener('blur', () => { if (timer) { clearTimeout(timer); persist(); } });

  // ---- abrir / cerrar ----
  function saveUi() { try { localStorage.setItem(LS_NOTES_UI, JSON.stringify(ui)); } catch (e) { /* no pasa nada */ } }
  function clampSize() {
    const maxW = Math.max(140, wrap.clientWidth - 16), maxH = Math.max(100, wrap.clientHeight - 16);
    ui.w = Math.min(Math.max(ui.w, 160), maxW);
    ui.h = Math.min(Math.max(ui.h, 110), maxH);
  }
  function applySize() { clampSize(); panel.style.width = ui.w + 'px'; panel.style.height = ui.h + 'px'; }
  function setOpen(open) {
    ui.open = open;
    panel.classList.toggle('open', open);
    btn.classList.toggle('active', open);
    btn.setAttribute('aria-pressed', String(open));
    if (open) { syncKey(); applySize(); }
    saveUi();
  }
  btn.addEventListener('click', () => setOpen(!ui.open));
  panel.querySelector('.notes-close').addEventListener('click', () => setOpen(false));

  // ---- cambiar de tamaño arrastrando los bordes ----
  function startResize(e, dirX, dirY) {
    e.preventDefault();
    const h = e.currentTarget;
    h.setPointerCapture(e.pointerId);
    const sx = e.clientX, sy = e.clientY, sw = ui.w, sh = ui.h;
    panel.classList.add('resizing');
    const move = (ev) => {
      if (dirX) ui.w = sw + (sx - ev.clientX);   // el panel está pegado a la derecha: arrastrar a la izquierda lo agranda
      if (dirY) ui.h = sh + (ev.clientY - sy);
      applySize();
    };
    const up = () => {
      h.removeEventListener('pointermove', move);
      h.removeEventListener('pointerup', up);
      h.removeEventListener('pointercancel', up);
      panel.classList.remove('resizing');
      saveUi();
    };
    h.addEventListener('pointermove', move);
    h.addEventListener('pointerup', up);
    h.addEventListener('pointercancel', up);
  }
  panel.querySelector('.notes-h-left').addEventListener('pointerdown', (e) => startResize(e, true, false));
  panel.querySelector('.notes-h-bottom').addEventListener('pointerdown', (e) => startResize(e, false, true));
  panel.querySelector('.notes-h-corner').addEventListener('pointerdown', (e) => startResize(e, true, true));

  window.addEventListener('resize', () => { if (ui.open) applySize(); });
  if (window.ResizeObserver) new ResizeObserver(() => { if (ui.open) applySize(); }).observe(wrap);

  // ---- seguir el ejercicio actual (cambia desde muchos lugares de la app) ----
  syncKey();
  setInterval(syncKey, 250);
  setOpen(!!ui.open);
})();
