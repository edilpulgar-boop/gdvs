// ---- i18n.js ----
// Idiomas de la app: español (original) e inglés.
// - L(es, en) devuelve el texto en el idioma activo. El español queda siempre como texto base.
// - El HTML estático se traduce al cargar con translateDom() usando i18n-html-en.js.
// - Cambiar de idioma guarda la elección y recarga la página (así todo se genera de nuevo en el idioma elegido).
const LS_LANG = 'gdconsola_lang_v1';
const SUPPORTED_LANGS = ['es', 'en'];

function detectLang() {
  try {
    const q = new URLSearchParams(location.search).get('lang');
    if (SUPPORTED_LANGS.includes(q)) { localStorage.setItem(LS_LANG, q); return q; }
  } catch (e) { /* sin acceso a la URL o al almacenamiento */ }
  try {
    const saved = localStorage.getItem(LS_LANG);
    if (SUPPORTED_LANGS.includes(saved)) return saved;
  } catch (e) { /* almacenamiento no disponible */ }
  return 'es';
}
const LANG = detectLang();
document.documentElement.lang = LANG;

function L(es, en) { return (LANG === 'en' && en !== undefined) ? en : es; }

function setLang(lang) {
  if (!SUPPORTED_LANGS.includes(lang) || lang === LANG) return;
  try {
    localStorage.setItem(LS_LANG, lang);
    // el ejercicio abierto está escrito en el idioma anterior: se cierra para no mezclar idiomas
    localStorage.removeItem('gdconsola_exercise_state_v1');
    localStorage.removeItem('gdconsola_exercise_state_en_v1');
  } catch (e) { /* almacenamiento no disponible */ }
  location.reload();
}

// traduce el HTML estático (textos y atributos) cuando el idioma es inglés
function translateDom() {
  const select = document.getElementById('languageSelect');
  if (select) {
    select.value = LANG;
    select.addEventListener('change', () => setLang(select.value));
  }
  if (LANG !== 'en' || typeof I18N_HTML_EN === 'undefined') return;
  const norm = s => s.replace(/\s+/g, ' ').trim();
  document.querySelectorAll('title, body *').forEach(el => {
    if (!el.isConnected || el.closest('script, style, [data-i18n-done]')) return;
    for (const attr of ['title', 'aria-label', 'placeholder', 'alt']) {
      const v = el.getAttribute(attr);
      if (v && I18N_ATTR_EN[v]) el.setAttribute(attr, I18N_ATTR_EN[v]);
    }
    const en = I18N_HTML_EN[norm(el.innerHTML)];
    if (en !== undefined) { el.innerHTML = en; el.setAttribute('data-i18n-done', ''); }
  });
}
