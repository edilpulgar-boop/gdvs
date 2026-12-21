// ---- modo dibujo (✏️) ----
// Un botón en la cabecera del editor activa una capa transparente (canvas)
// encima del código para dibujar a mano alzada. Al volver a tocar el lápiz,
// se borran los trazos y se regresa al modo normal de escribir código.
(function () {
  const drawBtn = document.getElementById('drawBtn');
  const layer = document.getElementById('drawLayer');
  const area = document.getElementById('splitEl');          // el canvas cubre el editor Y la salida
  const codeArea = document.getElementById('codeArea');
  const codeEl = document.getElementById('code');
  if (!drawBtn || !layer || !area || !codeEl) return;

  const ctx = layer.getContext('2d');
  const COLORS = ['#2f7bff', '#ff3b3b', '#ffd60a', '#ffffff', '#000000'];  // azul, rojo, amarillo, blanco, negro
  let colorIdx = 0;
  const undoBtn = document.getElementById('drawUndo');
  const redoBtn = document.getElementById('drawRedo');
  const lineBtn = document.getElementById('drawLine');
  let straight = false;   // modo línea recta
  const textBtn = document.getElementById('drawText');
  let textMode = false;   // modo texto (T)
  let textInput = null;   // <input> flotante mientras se escribe
  const TEXT_SIZE = 16, TEXT_H = 22, TEXT_PAD = 3;   // 1px de borde + 2px de padding del input
  const colorBtn = document.getElementById('drawColor');
  const colorDot = document.getElementById('drawColorDot');
  const extra = document.getElementById('drawExtra');
  const WIDTH = 3;
  let drawing = false;
  let active = false;
  let strokes = [];   // cada trazo: { color, pts: [{x, y}] } en coordenadas del contenido
  let undone = [];    // trazos borrados con < que se pueden devolver con >
  let current = null;

  function resize() {
    const dpr = window.devicePixelRatio || 1;
    layer.width = Math.max(1, Math.round(area.clientWidth * dpr));
    layer.height = Math.max(1, Math.round(area.clientHeight * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    redraw();
  }

  // Los puntos que caen sobre el editor se guardan sumando el scroll del código
  // (a: true), así se quedan "pegados" al código si haces scroll. Los que caen
  // sobre la salida (o fuera del código) quedan fijos en su lugar.
  function toContent(e) {
    const r = layer.getBoundingClientRect();
    const c = codeArea.getBoundingClientRect();
    const onCode = e.clientX >= c.left && e.clientX <= c.right && e.clientY >= c.top && e.clientY <= c.bottom;
    return {
      x: e.clientX - r.left + (onCode ? codeEl.scrollLeft : 0),
      y: e.clientY - r.top + (onCode ? codeEl.scrollTop : 0),
      a: onCode,
    };
  }

  function drawText(t) {
    const x = t.x - (t.a ? codeEl.scrollLeft : 0);
    const y = t.y - (t.a ? codeEl.scrollTop : 0);
    ctx.font = TEXT_SIZE + "px 'JetBrains Mono', monospace";
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';
    const ty = y + TEXT_H / 2 + 1;
    // el negro lleva borde blanco para que se vea sobre el fondo oscuro
    if (t.color === '#000000') {
      ctx.lineWidth = 3;
      ctx.strokeStyle = '#ffffff';
      ctx.strokeText(t.text, x + TEXT_PAD, ty);
    }
    ctx.fillStyle = t.color;
    ctx.fillText(t.text, x + TEXT_PAD, ty);
  }

  function drawStroke(stroke) {
    if (stroke.text !== undefined) { drawText(stroke); return; }
    const pts = stroke.pts;
    if (!pts.length) return;
    const ox = codeEl.scrollLeft, oy = codeEl.scrollTop;
    const px = (q) => q.x - (q.a ? ox : 0);
    const py = (q) => q.y - (q.a ? oy : 0);
    const path = () => {
      ctx.beginPath();
      ctx.moveTo(px(pts[0]), py(pts[0]));
      if (pts.length === 1) ctx.lineTo(px(pts[0]) + 0.1, py(pts[0]) + 0.1);
      for (let i = 1; i < pts.length; i++) ctx.lineTo(px(pts[i]), py(pts[i]));
    };
    // el negro lleva un borde blanco fino para que se vea sobre el fondo oscuro
    if (stroke.color === '#000000') {
      path();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = WIDTH + 3;
      ctx.stroke();
    }
    path();
    ctx.strokeStyle = stroke.color;
    ctx.lineWidth = WIDTH;
    ctx.stroke();
  }

  function updateButtons() {
    undoBtn.disabled = strokes.length === 0;
    redoBtn.disabled = undone.length === 0;
    colorDot.style.background = COLORS[colorIdx];
  }

  function redraw() {
    ctx.clearRect(0, 0, layer.width, layer.height);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    strokes.forEach(drawStroke);
  }

  // ---- texto flotante ----
  function commitText() {
    if (!textInput) return;
    const inp = textInput;
    textInput = null;                       // antes de quitarlo, para que el blur no lo repita
    const text = inp.value.replace(/\s+$/, '');
    const pos = inp._pos;
    inp.remove();
    if (!text.trim()) return;
    strokes.push({ color: inp._color, text, x: pos.x, y: pos.y, a: pos.a });
    undone = [];
    redraw(); updateButtons();
  }

  function cancelText() {
    if (!textInput) return;
    const inp = textInput;
    textInput = null;
    inp.remove();
    if (inp._orig) { strokes.push(inp._orig); redraw(); updateButtons(); }   // Escape al editar: se queda como estaba
  }

  // e: evento (o {clientX, clientY}); existing: texto ya guardado que se está editando
  function openText(e, existing) {
    commitText();
    const r = layer.getBoundingClientRect();
    const inp = document.createElement('input');
    inp.type = 'text';
    inp.className = 'draw-text-input';
    inp.spellcheck = false;
    inp.autocomplete = 'off';
    inp.setAttribute('aria-label', 'Text to leave on the drawing');
    inp._pos = existing ? { x: existing.x, y: existing.y, a: existing.a } : toContent(e);
    inp._color = existing ? existing.color : COLORS[colorIdx];
    inp._orig = existing || null;
    if (existing) inp.value = existing.text;
    inp.style.left = (existing ? existing.x - (existing.a ? codeEl.scrollLeft : 0) : e.clientX - r.left) + 'px';
    inp.style.top = (existing ? existing.y - (existing.a ? codeEl.scrollTop : 0) : e.clientY - r.top) + 'px';
    inp.style.color = inp._color;
    const fit = () => { inp.style.width = Math.max(60, inp.value.length * 9.7 + 12) + 'px'; };
    inp.addEventListener('input', fit);
    inp.addEventListener('keydown', (ev) => {
      ev.stopPropagation();   // que no se cuele a atajos del editor
      if (ev.key === 'Enter') { ev.preventDefault(); commitText(); }
      else if (ev.key === 'Escape') { ev.preventDefault(); cancelText(); }
    });
    inp.addEventListener('blur', () => { if (textInput === inp) commitText(); });
    fit();
    area.appendChild(inp);
    textInput = inp;
    inp.focus();
    if (existing) inp.setSelectionRange(inp.value.length, inp.value.length);
  }

  // ¿hay un texto bajo el puntero? (devuelve el índice en strokes, o -1)
  function textAt(e) {
    const p = toContent(e);
    ctx.font = TEXT_SIZE + "px 'JetBrains Mono', monospace";
    for (let i = strokes.length - 1; i >= 0; i--) {
      const t = strokes[i];
      if (t.text === undefined) continue;
      const w = ctx.measureText(t.text).width + TEXT_PAD * 2;
      const tx = t.x - (t.a ? codeEl.scrollLeft : 0), ty = t.y - (t.a ? codeEl.scrollTop : 0);
      const px = e.clientX - layer.getBoundingClientRect().left, py = e.clientY - layer.getBoundingClientRect().top;
      if (px >= tx - 2 && px <= tx + w + 2 && py >= ty - 2 && py <= ty + TEXT_H + 2) return i;
    }
    return -1;
  }

  let dragText = null;        // { item, dx, dy, sx, sy, moved }
  let suppressClick = false;  // tras tocar/arrastrar un texto, el 'click' no debe abrir una caja nueva

  layer.addEventListener('click', (e) => {
    if (!active || !textMode) return;
    if (suppressClick) { suppressClick = false; return; }
    openText(e);
  });

  function onTextDown(e) {
    commitText();
    suppressClick = false;
    const i = textAt(e);
    if (i < 0) return;
    suppressClick = true;
    const item = strokes[i];
    const r = layer.getBoundingClientRect();
    const sx = item.x - (item.a ? codeEl.scrollLeft : 0), sy = item.y - (item.a ? codeEl.scrollTop : 0);
    dragText = { item, dx: e.clientX - r.left - sx, dy: e.clientY - r.top - sy, cx: e.clientX, cy: e.clientY, moved: false };
    layer.setPointerCapture(e.pointerId);
  }

  function onTextMove(e) {
    if (dragText) {
      if (!dragText.moved && Math.hypot(e.clientX - dragText.cx, e.clientY - dragText.cy) < 4) return;
      dragText.moved = true;
      layer.style.cursor = 'grabbing';
      const p = toContent({ clientX: e.clientX - dragText.dx, clientY: e.clientY - dragText.dy });
      dragText.item.x = p.x; dragText.item.y = p.y; dragText.item.a = p.a;
      redraw();
    } else {
      layer.style.cursor = textAt(e) >= 0 ? 'move' : '';
    }
  }

  function onTextUp() {
    if (!dragText) return;
    const d = dragText;
    dragText = null;
    layer.style.cursor = '';
    if (d.moved) return;    // solo se movió
    const i = strokes.indexOf(d.item);
    if (i < 0) return;
    strokes.splice(i, 1);   // clic sin arrastrar: se edita
    redraw(); updateButtons();
    openText(null, d.item);
  }

  function setTextMode(on) {
    textMode = on;
    if (!on) { commitText(); layer.style.cursor = ''; }
    textBtn.classList.toggle('active', on);
    textBtn.setAttribute('aria-pressed', String(on));
    layer.classList.toggle('text-mode', on);
    if (on && straight) {
      straight = false;
      lineBtn.classList.remove('active');
      lineBtn.setAttribute('aria-pressed', 'false');
    }
  }

  layer.addEventListener('pointerdown', (e) => {
    if (!active) return;
    if (textMode) { e.preventDefault(); onTextDown(e); return; }   // en modo texto el clic abre una caja (o edita/mueve un texto), no dibuja
    e.preventDefault();
    layer.setPointerCapture(e.pointerId);
    drawing = true;
    current = [toContent(e)];
    strokes.push({ color: COLORS[colorIdx], pts: current });
    undone = [];
    redraw();
    updateButtons();
  });

  layer.addEventListener('pointermove', (e) => {
    if (textMode) { onTextMove(e); return; }
    if (!drawing) return;
    e.preventDefault();
    const pt = toContent(e);
    if (straight) current.splice(1, current.length, pt);  // solo punto inicial y final
    else current.push(pt);
    redraw();
  });

  function endStroke() { drawing = false; current = null; updateButtons(); }

  undoBtn.addEventListener('click', () => {
    if (!strokes.length) return;
    undone.push(strokes.pop());
    redraw(); updateButtons();
  });
  redoBtn.addEventListener('click', () => {
    if (!undone.length) return;
    strokes.push(undone.pop());
    redraw(); updateButtons();
  });
  lineBtn.addEventListener('click', () => {
    straight = !straight;
    if (straight && textMode) setTextMode(false);
    lineBtn.classList.toggle('active', straight);
    lineBtn.setAttribute('aria-pressed', String(straight));
  });
  textBtn.addEventListener('click', () => setTextMode(!textMode));
  colorBtn.addEventListener('click', () => {
    colorIdx = (colorIdx + 1) % COLORS.length;
    updateButtons();
  });
  layer.addEventListener('pointerup', () => { if (textMode) onTextUp(); else endStroke(); });
  layer.addEventListener('pointercancel', () => { dragText = null; endStroke(); });

  // la rueda del mouse sigue moviendo lo que haya debajo (código, salida...)
  // aunque el canvas esté encima
  function scrollableAt(x, y) {
    for (const el of document.elementsFromPoint(x, y)) {
      if (el === layer) continue;
      const st = getComputedStyle(el);
      const canY = /(auto|scroll)/.test(st.overflowY) && el.scrollHeight > el.clientHeight;
      const canX = /(auto|scroll)/.test(st.overflowX) && el.scrollWidth > el.clientWidth;
      if (canY || canX) return el;
    }
    return null;
  }
  layer.addEventListener('wheel', (e) => {
    const el = scrollableAt(e.clientX, e.clientY);
    if (el) { el.scrollTop += e.deltaY; el.scrollLeft += e.deltaX; }
    e.preventDefault();
  }, { passive: false });

  codeEl.addEventListener('scroll', () => { if (active) redraw(); });

  function enterDraw() {
    // el modo consulta (🔍) y el dibujo no pueden convivir
    if (typeof exitInspectMode === 'function') exitInspectMode();
    active = true;
    area.classList.add('draw-mode');
    drawBtn.classList.add('active');
    drawBtn.setAttribute('aria-pressed', 'true');
    extra.classList.add('open');
    codeEl.blur();
    resize();
  }

  function exitDraw() {
    if (!active) return;
    cancelText();
    setTextMode(false);
    active = false;
    drawing = false;
    strokes = [];
    undone = [];
    current = null;
    extra.classList.remove('open');
    straight = false;
    lineBtn.classList.remove('active');
    lineBtn.setAttribute('aria-pressed', 'false');
    area.classList.remove('draw-mode');
    drawBtn.classList.remove('active');
    drawBtn.setAttribute('aria-pressed', 'false');
    ctx.clearRect(0, 0, layer.width, layer.height);
    updateButtons();
  }

  updateButtons();
  drawBtn.addEventListener('click', () => { if (active) exitDraw(); else enterDraw(); });

  // al activar la lupa, se sale del modo dibujo (y se borran los trazos)
  const inspectBtn = document.getElementById('inspectBtn');
  if (inspectBtn) inspectBtn.addEventListener('click', exitDraw);

  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') exitDraw(); });

  if (window.ResizeObserver) new ResizeObserver(() => { if (active) resize(); }).observe(area);
  window.addEventListener('resize', () => { if (active) resize(); });
})();
