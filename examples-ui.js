// ---- Botón "📚 Ejemplos Godot 2D": abre en el panel de salida ejemplos reales del tema elegido ----
(function () {
  const btn = document.getElementById('examplesBtn');
  const topicsEl = document.getElementById('ex2dTopics');
  const tabsEl = document.getElementById('ex2dTabs');
  const bodyEl = document.getElementById('ex2dBody');
  const topicSelect = document.getElementById('exerciseTopic');
  let curTopic = 'variables';
  let curIndex = 0;

  function mkBtn(cls, text, onClick) {
    const b = document.createElement('button');
    b.type = 'button'; b.className = cls; b.textContent = text;
    b.addEventListener('click', onClick);
    return b;
  }

  function render() {
    const topic = EXAMPLES_2D[curTopic];
    topicsEl.innerHTML = '';
    for (const key of Object.keys(EXAMPLES_2D)) {
      topicsEl.appendChild(mkBtn('ex2d-chip' + (key === curTopic ? ' active' : ''), EXAMPLES_2D[key].label,
        () => { curTopic = key; curIndex = 0; render(); }));
    }
    tabsEl.innerHTML = '';
    topic.items.forEach((it, i) => {
      tabsEl.appendChild(mkBtn('ex2d-tab' + (i === curIndex ? ' active' : ''), (i + 1) + '. ' + it.title,
        () => { curIndex = i; render(); }));
    });

    const ex = topic.items[curIndex];
    bodyEl.innerHTML = '';
    const h = document.createElement('div'); h.className = 'ex2d-title'; h.textContent = ex.title;
    const p = document.createElement('p'); p.className = 'ex2d-intro'; p.textContent = ex.intro;
    const pre = document.createElement('pre'); pre.className = 'ex2d-code';
    const code = document.createElement('code'); code.innerHTML = highlightToHtml(ex.code);
    pre.appendChild(code);
    const actions = document.createElement('div'); actions.className = 'ex2d-actions';
    actions.appendChild(mkBtn('btn btn-ghost', '⇄ Copy to editor', () => {
      setEditorValue(ex.code, ex.code.length, true);
    }));
    if (ex.scene) {
      actions.appendChild(mkBtn('btn btn-run', '🎮 View in scene', () => {
        openSceneDemo(ex.scene.scene, ex.scene.code, ex.scene.controls);
      }));
    }
    const nt = document.createElement('div'); nt.className = 'ex2d-notes-title'; nt.textContent = '🔎 What happens here';
    const ul = document.createElement('ul'); ul.className = 'ex2d-notes';
    ex.notes.forEach(n => { const li = document.createElement('li'); li.innerHTML = n; ul.appendChild(li); });
    const warn = document.createElement('div'); warn.className = 'ex2d-warn';
    warn.textContent = ex.scene
      ? 'This is Godot 4 project code (nodes, input, physics). 🎮 View in scene opens a version adapted to GDConsola, with the same logic, so you can see it work; the normal console does not run this code.'
      : 'This is Godot 4 project code (nodes, input, physics): read it and copy it here; the GDConsola console does not run it.';
    if (ex.scene && ex.scene.controls) {
      const c = document.createElement('div'); c.className = 'ex2d-controls'; c.textContent = '🎮 Controls: ' + ex.scene.controls;
      actions.after(c);
    }
    bodyEl.append(h, p, pre, actions, nt, ul, warn);
    bodyEl.scrollTop = 0;
  }

  btn.addEventListener('click', () => {
    const sel = topicSelect.value;
    if (EXAMPLES_2D[sel]) { curTopic = sel; curIndex = 0; }   // usa el tema elegido en el desplegable
    render();
    showExamplesPanel();
  });

  // si cambias el tema del desplegable con los ejemplos abiertos, se actualizan
  topicSelect.addEventListener('change', () => {
    if (examplesActive && EXAMPLES_2D[topicSelect.value]) { curTopic = topicSelect.value; curIndex = 0; render(); }
  });
})();
