// ---------- Mini GDScript interpreter (subset) ----------

function stripComment(s) {
  let inStr = false, q = null;
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (inStr) {
      if (c === '\\') { i++; continue; }
      if (c === q) inStr = false;
    } else {
      if (c === '"' || c === "'") { inStr = true; q = c; }
      else if (c === '#') return s.slice(0, i);
    }
  }
  return s;
}

// Cuenta cuántos paréntesis/corchetes/llaves quedan abiertos (o cerrados de
// más, si da negativo) en un fragmento de texto, ignorando lo que esté
// dentro de strings. Sirve para saber si una línea "sigue" en la próxima
// (ej. un diccionario o array escrito en varias líneas).
function bracketDelta(text) {
  let depth = 0, inStr = false, q = null;
  for (let k = 0; k < text.length; k++) {
    const c = text[k];
    if (inStr) {
      if (c === '\\') { k++; continue; }
      if (c === q) inStr = false;
      continue;
    }
    if (c === '"' || c === "'") { inStr = true; q = c; continue; }
    if (c === '(' || c === '[' || c === '{') depth++;
    else if (c === ')' || c === ']' || c === '}') depth--;
  }
  return depth;
}

function splitLines(code) {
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

    // Si quedan paréntesis/corchetes/llaves sin cerrar, es una continuación:
    // seguir juntando las próximas líneas hasta que balanceen. Esto permite
    // escribir diccionarios, arrays o llamadas largas en varias líneas.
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
  return lines;
}

// ---------- Expression tokenizer ----------
function tokenize(expr) {
  const toks = [];
  let i = 0;
  const n = expr.length;
  while (i < n) {
    const c = expr[i];
    if (c === ' ') { i++; continue; }
    if (c === '"' || c === "'") {
      const q = c; let j = i + 1; let val = '';
      while (j < n && expr[j] !== q) {
        if (expr[j] === '\\' && j + 1 < n) { val += ({'n':'\n','t':'\t'}[expr[j+1]] ?? expr[j+1]); j += 2; }
        else { val += expr[j]; j++; }
      }
      toks.push({ type: 'str', value: val });
      i = j + 1; continue;
    }
    if (/[0-9]/.test(c) || (c === '.' && /[0-9]/.test(expr[i+1] || ''))) {
      let j = i; let isFloat = false;
      while (j < n && (/[0-9]/.test(expr[j]) || (expr[j] === '.' && !isFloat))) {
        if (expr[j] === '.') isFloat = true;
        j++;
      }
      toks.push({ type: 'num', value: isFloat ? parseFloat(expr.slice(i, j)) : parseInt(expr.slice(i, j), 10), isFloat });
      i = j; continue;
    }
    if (/[A-Za-z_]/.test(c)) {
      let j = i;
      while (j < n && /[A-Za-z0-9_]/.test(expr[j])) j++;
      const word = expr.slice(i, j);
      const kw = ['and', 'or', 'not', 'in', 'true', 'false', 'null'];
      toks.push({ type: kw.includes(word) ? word : 'ident', value: word });
      i = j; continue;
    }
    const two = expr.slice(i, i + 2);
    if (['==', '!=', '<=', '>=', '+=', '-=', '*=', '/='].includes(two)) {
      toks.push({ type: 'op', value: two }); i += 2; continue;
    }
    if ('+-*/%<>()[]{},.:'.includes(c)) {
      toks.push({ type: 'op', value: c }); i++; continue;
    }
    if (c === '=') { toks.push({ type: 'op', value: '=' }); i++; continue; }
    throw new Error(L(`Carácter inesperado '${c}'`, `Unexpected character '${c}'`));
  }
  toks.push({ type: 'eof' });
  return toks;
}

// ---------- Expression parser (Pratt / recursive descent) ----------
function parseExpr(tokens) {
  let pos = 0;
  const peek = () => tokens[pos];
  const next = () => tokens[pos++];
  const expect = (val) => {
    const t = next();
    if (t.value !== val) throw new Error(L(`Se esperaba '${val}' pero se encontró '${t.value ?? t.type}'`, `Expected '${val}' but found '${t.value ?? t.type}'`));
    return t;
  };

  function parseTernary() {
    const left = parseOr();
    if (peek().type === 'ident' && peek().value === 'if') {
      next();
      const cond = parseOr();
      if (!(peek().type === 'ident' && peek().value === 'else')) {
        throw new Error(L(`Se esperaba 'else' en expresión ternaria`, `Expected 'else' in ternary expression`));
      }
      next();
      const otherwise = parseTernary();
      return { type: 'ternary', cond, then: left, otherwise };
    }
    return left;
  }
  function parseOr() {
    let left = parseAnd();
    while (peek().type === 'or') { next(); left = { type: 'or', left, right: parseAnd() }; }
    return left;
  }
  function parseAnd() {
    let left = parseNot();
    while (peek().type === 'and') { next(); left = { type: 'and', left, right: parseNot() }; }
    return left;
  }
  function parseNot() {
    if (peek().type === 'not') { next(); return { type: 'not', value: parseNot() }; }
    return parseComparison();
  }
  function parseComparison() {
    let left = parseAdd();
    while (true) {
      if (peek().type === 'op' && ['==', '!=', '<', '>', '<=', '>='].includes(peek().value)) {
        const op = next().value;
        left = { type: 'cmp', op, left, right: parseAdd() };
      } else if (peek().type === 'in') {
        next();
        left = { type: 'in', left, right: parseAdd() };
      } else if (peek().type === 'not' && tokens[pos + 1] && tokens[pos + 1].type === 'in') {
        next(); next();
        left = { type: 'not', value: { type: 'in', left, right: parseAdd() } };
      } else {
        break;
      }
    }
    return left;
  }
  function parseAdd() {
    let left = parseMul();
    while (peek().type === 'op' && ['+', '-'].includes(peek().value)) {
      const op = next().value;
      left = { type: 'bin', op, left, right: parseMul() };
    }
    return left;
  }
  function parseMul() {
    let left = parseUnary();
    while (peek().type === 'op' && ['*', '/', '%'].includes(peek().value)) {
      const op = next().value;
      left = { type: 'bin', op, left, right: parseUnary() };
    }
    return left;
  }
  function parseUnary() {
    if (peek().type === 'op' && peek().value === '-') { next(); return { type: 'neg', value: parseUnary() }; }
    return parsePostfix();
  }
  function parsePostfix() {
    let node = parsePrimary();
    while (true) {
      if (peek().type === 'op' && peek().value === '.') {
        next();
        const name = expect_ident();
        if (peek().type === 'op' && peek().value === '(') {
          next();
          const args = parseArgs();
          node = { type: 'method', target: node, name, args };
        } else {
          node = { type: 'member', target: node, name };
        }
      } else if (peek().type === 'op' && peek().value === '[') {
        next();
        const idx = parseTernary();
        expect(']');
        node = { type: 'index', target: node, index: idx };
      } else if (peek().type === 'op' && peek().value === '(') {
        next();
        const args = parseArgs();
        node = { type: 'call', callee: node, args };
      } else break;
    }
    return node;
  }
  function expect_ident() {
    const t = next();
    if (t.type !== 'ident') throw new Error(L('Se esperaba un identificador', 'Expected an identifier'));
    return t.value;
  }
  function parseArgs() {
    const args = [];
    if (peek().type === 'op' && peek().value === ')') { next(); return args; }
    while (true) {
      args.push(parseTernary());
      if (peek().type === 'op' && peek().value === ',') { next(); continue; }
      expect(')');
      break;
    }
    return args;
  }
  function parsePrimary() {
    const t = peek();
    if (t.type === 'num') { next(); return { type: 'lit', value: t.isFloat ? mkF(t.value) : t.value }; }
    if (t.type === 'str') { next(); return { type: 'lit', value: t.value }; }
    if (t.type === 'true') { next(); return { type: 'lit', value: true }; }
    if (t.type === 'false') { next(); return { type: 'lit', value: false }; }
    if (t.type === 'null') { next(); return { type: 'lit', value: null }; }
    if (t.type === 'ident') { next(); return { type: 'var', name: t.value }; }
    if (t.type === 'op' && t.value === '(') {
      next(); const e = parseTernary(); expect(')'); return e;
    }
    if (t.type === 'op' && t.value === '[') {
      next();
      const items = [];
      if (!(peek().type === 'op' && peek().value === ']')) {
        while (true) {
          items.push(parseTernary());
          if (peek().type === 'op' && peek().value === ',') { next(); continue; }
          break;
        }
      }
      expect(']');
      return { type: 'array', items };
    }
    if (t.type === 'op' && t.value === '{') {
      next();
      const pairs = [];
      if (!(peek().type === 'op' && peek().value === '}')) {
        while (true) {
          const k = parseTernary();
          expect(':');
          const v = parseTernary();
          pairs.push([k, v]);
          if (peek().type === 'op' && peek().value === ',') { next(); continue; }
          break;
        }
      }
      expect('}');
      return { type: 'dict', pairs };
    }
    throw new Error(L(`Expresión inesperada cerca de '${t.value ?? t.type}'`, `Unexpected expression near '${t.value ?? t.type}'`));
  }

  const result = parseTernary();
  if (peek().type !== 'eof') throw new Error(L(`Token inesperado '${peek().value}'`, `Unexpected token '${peek().value}'`));
  return result;
}

function parseExprString(s) { return parseExpr(tokenize(s)); }

// ---------- Statement parser ----------
function findColonHeader(content) {
  // header ends with ':' (compound statement)
  return content.endsWith(':');
}

function parseBlock(lines, pos, indent) {
  const stmts = [];
  let pending = [];   // anotaciones escritas en su propia línea (@onready / @export)
  while (pos < lines.length && lines[pos].indent === indent) {
    const [stmt, newPos] = parseStatement(lines, pos, indent);
    pos = newPos;
    if (stmt.type === 'annotation') { pending = pending.concat(stmt.names); continue; }
    if (stmt.type === 'var' && pending.includes('onready')) stmt.onready = true;
    pending = [];
    stmts.push(stmt);
  }
  return [stmts, pos];
}

function parseNestedBlock(lines, pos, parentIndent) {
  if (pos >= lines.length || lines[pos].indent <= parentIndent) return [[], pos];
  const nestedIndent = lines[pos].indent;
  return parseBlock(lines, pos, nestedIndent);
}

function parseStatement(lines, pos, indent) {
  const line = lines[pos];
  let c = line.content;
  const lineNo = line.lineNo;

  // anotaciones de Godot 4: @export, @onready, @export_range(0, 10), @tool...
  let annotations = [];
  const annMatch = c.match(/^((?:@[A-Za-z_][A-Za-z0-9_]*(?:\([^)]*\))?\s*)+)(.*)$/);
  if (annMatch) {
    annotations = [...annMatch[1].matchAll(/@([A-Za-z_][A-Za-z0-9_]*)/g)].map(m => m[1]);
    c = annMatch[2].trim();
    if (c === '') return [{ type: 'annotation', names: annotations, lineNo }, pos + 1];
  }

  const kw = (word) => c === word || c.startsWith(word + ' ') || c.startsWith(word + ':') || c.startsWith(word + '(');

  try {
    if (kw('if') && findColonHeader(c)) {
      const cond = c.slice(2, -1).trim();
      pos++;
      const [body, p1] = parseNestedBlock(lines, pos, indent);
      pos = p1;
      const branches = [{ cond: parseExprString(cond), body }];
      let elseBody = [];
      while (pos < lines.length && lines[pos].indent === indent && (lines[pos].content.startsWith('elif ') )) {
        const econd = lines[pos].content.slice(5, -1).trim();
        pos++;
        const [ebody, p2] = parseNestedBlock(lines, pos, indent);
        pos = p2;
        branches.push({ cond: parseExprString(econd), body: ebody });
      }
      if (pos < lines.length && lines[pos].indent === indent && lines[pos].content === 'else:') {
        pos++;
        const [ebody, p3] = parseNestedBlock(lines, pos, indent);
        pos = p3;
        elseBody = ebody;
      }
      return [{ type: 'if', branches, elseBody, lineNo }, pos];
    }

    if (kw('for') && findColonHeader(c)) {
      const m = c.match(/^for\s+([A-Za-z_][A-Za-z0-9_]*)\s+in\s+(.+):$/);
      if (!m) throw new Error(L(`Sintaxis de 'for' inválida`, `Invalid 'for' syntax`));
      const varName = m[1];
      const iterExpr = m[2].trim();
      pos++;
      const [body, p1] = parseNestedBlock(lines, pos, indent);
      return [{ type: 'for', varName, iterExpr: parseIterExpr(iterExpr), body, lineNo }, p1];
    }

    if (kw('match') && findColonHeader(c)) {
      const exprStr = c.slice(5, -1).trim();
      const matchExpr = parseExprString(exprStr);
      pos++;
      const cases = [];
      if (pos < lines.length && lines[pos].indent > indent) {
        const caseIndent = lines[pos].indent;
        while (pos < lines.length && lines[pos].indent === caseIndent) {
          const caseLine = lines[pos];
          const cc = caseLine.content;
          if (!findColonHeader(cc)) throw new Error(L(`Línea ${caseLine.lineNo}: se esperaba un caso terminado en ':'`, `Line ${caseLine.lineNo}: expected a case ending with ':'`));
          const patternStr = cc.slice(0, -1).trim();
          pos++;
          const [body, p2] = parseNestedBlock(lines, pos, caseIndent);
          pos = p2;
          const patterns = patternStr === '_' ? null : splitTopLevelCommas(patternStr).map(s => parseExprString(s.trim()));
          cases.push({ patterns, body });
        }
      }
      return [{ type: 'match', expr: matchExpr, cases, lineNo }, pos];
    }

    if (kw('while') && findColonHeader(c)) {
      const cond = c.slice(5, -1).trim();
      pos++;
      const [body, p1] = parseNestedBlock(lines, pos, indent);
      return [{ type: 'while', cond: parseExprString(cond), body, lineNo }, p1];
    }

    if (kw('func') && findColonHeader(c)) {
      const m = c.match(/^func\s+([A-Za-z_][A-Za-z0-9_]*)\s*\((.*)\)\s*(->\s*([A-Za-z_][A-Za-z0-9_]*)(?:\[[^\]]*\])?\s*)?:$/);
      if (!m) throw new Error(L(`Sintaxis de 'func' inválida`, `Invalid 'func' syntax`));
      const name = m[1];
      const retType = m[4] || null;
      // quita ": tipo" (o el ":" suelto de "a := 5") y devuelve el nombre limpio
      const stripType = (s) => s.replace(/\s*:\s*([A-Za-z_][A-Za-z0-9_]*(\[[A-Za-z_][A-Za-z0-9_]*\])?)?\s*$/, '').trim();
      const typeOf = (s) => { const t = s.match(/:\s*([A-Za-z_][A-Za-z0-9_]*)(?:\[[A-Za-z_][A-Za-z0-9_]*\])?\s*$/); return t ? t[1] : null; };
      const params = m[2].trim() === '' ? [] : splitTopLevelCommas(m[2]).map(s => {
        const ps = s.trim();
        const eq = matchAssignment(ps);
        if (eq && eq.op === '=') return { name: stripType(eq.targetStr), type: typeOf(eq.targetStr), defaultExpr: parseExprString(eq.exprStr) };
        return { name: stripType(ps), type: typeOf(ps), defaultExpr: null };
      });
      pos++;
      const [body, p1] = parseNestedBlock(lines, pos, indent);
      return [{ type: 'func', name, params, retType, body, lineNo }, p1];
    }

    // class_name Nombre  (declara el nombre de la clase del script; no tiene efecto en la ejecución)
    if (c.startsWith('class_name ')) {
      const name = c.slice('class_name '.length).trim().split(/\s+/)[0];
      return [{ type: 'classname', name, lineNo }, pos + 1];
    }

    // extends Nombre  (a nivel de script raíz es informativo; dentro de un bloque 'class' define la clase base)
    if (c === 'extends' || c.startsWith('extends ')) {
      const name = c.slice('extends'.length).trim();
      return [{ type: 'extends', name, lineNo }, pos + 1];
    }

    // class Nombre:  (clase interna con var = campos, func = métodos, y opcionalmente _init)
    if (kw('class') && findColonHeader(c)) {
      const m = c.match(/^class\s+([A-Za-z_][A-Za-z0-9_]*)\s*:$/);
      if (!m) throw new Error(L(`Sintaxis de 'class' inválida`, `Invalid 'class' syntax`));
      const name = m[1];
      pos++;
      const [body, p1] = parseNestedBlock(lines, pos, indent);
      return [{ type: 'class', name, body, lineNo }, p1];
    }

    // signal nombre  o  signal nombre(a, b)
    if (kw('signal')) {
      const m = c.match(/^signal\s+([A-Za-z_][A-Za-z0-9_]*)\s*(\(.*\))?$/);
      if (!m) throw new Error(L(`Sintaxis de 'signal' inválida`, `Invalid 'signal' syntax`));
      return [{ type: 'signal', name: m[1], lineNo }, pos + 1];
    }

    // const NOMBRE = valor  (opcionalmente con anotación de tipo: const NOMBRE: int = valor)
    if (kw('const')) {
      const m = c.match(/^const\s+([A-Za-z_][A-Za-z0-9_]*)\s*(?::\s*([A-Za-z_][A-Za-z0-9_]*))?\s*(:?=)\s*(.+)$/);
      if (!m) throw new Error(L(`Sintaxis de 'const' inválida (debe declararse con un valor)`, `Invalid 'const' syntax (it must be declared with a value)`));
      return [{ type: 'const', name: m[1], expr: parseExprString(m[4].trim()), declType: m[2] || null, infer: m[3] === ':=', hasInit: true, lineNo }, pos + 1];
    }

    // enum Nombre { A, B, C }  o  enum { A, B, C }  (con valores opcionales: A = 5)
    if (kw('enum')) {
      const m = c.match(/^enum\s*([A-Za-z_][A-Za-z0-9_]*)?\s*\{(.*)\}\s*$/);
      if (!m) throw new Error(L(`Sintaxis de 'enum' inválida`, `Invalid 'enum' syntax`));
      const body = m[2].trim();
      const members = body === '' ? [] : splitTopLevelCommas(body).map(s => {
        const t = s.trim();
        const eq = t.match(/^([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.+)$/);
        if (eq) return { name: eq[1], valueExpr: parseExprString(eq[2].trim()) };
        return { name: t, valueExpr: null };
      });
      return [{ type: 'enum', name: m[1] || null, members, lineNo }, pos + 1];
    }

    if (c === 'pass') return [{ type: 'pass', lineNo }, pos + 1];
    if (c === 'break') return [{ type: 'break', lineNo }, pos + 1];
    if (c === 'continue') return [{ type: 'continue', lineNo }, pos + 1];

    if (c.startsWith('return')) {
      const rest = c.slice(6).trim();
      return [{ type: 'return', expr: rest ? parseExprString(rest) : null, lineNo }, pos + 1];
    }

    if (c.startsWith('print(') || c.startsWith('prints(') || c.startsWith('printerr(')) {
      const isErr = c.startsWith('printerr(');
      const argsStr = c.slice(c.indexOf('(') + 1, c.lastIndexOf(')'));
      const args = splitTopLevelCommas(argsStr).filter(s => s.trim() !== '').map(parseExprString);
      return [{ type: 'print', args, isErr, lineNo }, pos + 1];
    }

    if (kw('var')) {
      const mMulti = c.match(/^var\s+([A-Za-z_][A-Za-z0-9_]*(?:\s*,\s*[A-Za-z_][A-Za-z0-9_]*)+)\s*=\s*(.+)$/);
      if (mMulti) {
        const names = mMulti[1].split(',').map(s => s.trim());
        const expr = parseExprString(mMulti[2].trim());
        return [{ type: 'vardestruct', names, expr, lineNo }, pos + 1];
      }
      const m = c.match(/^var\s+([A-Za-z_][A-Za-z0-9_]*)\s*(?::\s*([A-Za-z_][A-Za-z0-9_]*)(?:\[[A-Za-z_][A-Za-z0-9_]*\])?)?\s*(:?=\s*(.+))?$/);
      if (!m) throw new Error(L(`Sintaxis de 'var' inválida`, `Invalid 'var' syntax`));
      const name = m[1];
      const hasInit = !!m[3];
      const expr = hasInit ? parseExprString(m[4].trim()) : { type: 'lit', value: null };
      return [{ type: 'var', name, expr, declType: m[2] || null, infer: hasInit && m[3].startsWith(':'), hasInit, onready: annotations.includes('onready'), lineNo }, pos + 1];
    }

    // assignment / compound assignment / bare expression (incl. method calls, .append, etc.)
    const assignMatch = matchAssignment(c);
    if (assignMatch) {
      const { targetStr, op, exprStr } = assignMatch;
      return [{ type: 'assign', target: parseExprString(targetStr), op, expr: parseExprString(exprStr), lineNo }, pos + 1];
    }

    // bare expression statement (e.g., function call, arr.append(x))
    return [{ type: 'exprstmt', expr: parseExprString(c), lineNo }, pos + 1];
  } catch (e) {
    throw new Error(L(`Línea ${lineNo}: ${e.message}`, `Line ${lineNo}: ${e.message}`));
  }
}

function splitTopLevelCommas(s) {
  const parts = []; let depth = 0; let cur = ''; let inStr = false, q = null;
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (inStr) {
      cur += c;
      if (c === '\\') { i++; cur += s[i]; continue; }
      if (c === q) inStr = false;
      continue;
    }
    if (c === '"' || c === "'") { inStr = true; q = c; cur += c; continue; }
    if ('([{'.includes(c)) depth++;
    if (')]}'.includes(c)) depth--;
    if (c === ',' && depth === 0) { parts.push(cur); cur = ''; continue; }
    cur += c;
  }
  if (cur.trim() !== '') parts.push(cur);
  return parts;
}

function matchAssignment(c) {
  // find top-level assignment operator not inside strings/brackets, and not '==' etc.
  let depth = 0, inStr = false, q = null;
  const ops = ['+=', '-=', '*=', '/=', '='];
  for (let i = 0; i < c.length; i++) {
    const ch = c[i];
    if (inStr) { if (ch === '\\') { i++; continue; } if (ch === q) inStr = false; continue; }
    if (ch === '"' || ch === "'") { inStr = true; q = ch; continue; }
    if ('([{'.includes(ch)) depth++;
    if (')]}'.includes(ch)) depth--;
    if (depth === 0) {
      for (const op of ops) {
        if (c.slice(i, i + op.length) === op) {
          // avoid matching == != <= >=
          const prev = c[i - 1]; const nextCh = c[i + op.length];
          if (op === '=' && (prev === '=' || prev === '!' || prev === '<' || prev === '>' || nextCh === '=')) continue;
          return { targetStr: c.slice(0, i).trim(), op, exprStr: c.slice(i + op.length).trim() };
        }
      }
    }
  }
  return null;
}

function parseIterExpr(s) {
  const m = s.match(/^range\((.*)\)$/);
  if (m) {
    const args = splitTopLevelCommas(m[1]).map(x => parseExprString(x.trim()));
    return { type: 'range', args };
  }
  return { type: 'expr', expr: parseExprString(s) };
}

// ---------- Evaluator ----------
class BreakSignal {}
class ContinueSignal {}
class ReturnSignal { constructor(v) { this.value = v; } }

// ---------- Números (int / float) y Vector2, estilo Godot 4 ----------
// En Godot 5 es un int y 5.0 es un float, pero en JS son el mismo número.
// Convención aquí:
//   · int                 -> number de JS entero            (5)
//   · float no entero     -> number de JS normal            (2.5)
//   · float de valor entero (5.0, sqrt(16), float(3)) -> GDFloat
// Así casi todo el intérprete sigue usando números normales, y el tipo solo
// importa en la división (5 / 2 = 2 pero 5 / 2.0 = 2.5) y al imprimir (5.0).
class GDFloat {
  constructor(v) { this.v = v; }
  valueOf() { return this.v; }      // para <, >, - y * sin desempacar a mano
  toString() { return String(this.v); }
  toJSON() { return this.v; }       // JSON.stringify(5.0) === JSON.stringify(5): así 5 == 5.0
}
const mkF = (x) => (Number.isInteger(x) ? new GDFloat(x) : x);          // "esto es un float"
const isF = (v) => v instanceof GDFloat || (typeof v === 'number' && !Number.isInteger(v));
const isNum = (v) => typeof v === 'number' || v instanceof GDFloat;
const nv = (v) => (v instanceof GDFloat ? v.v : v);                       // valor numérico "pelado"

// Godot >= 4.4 imprime los float con decimal (1.0); Godot <= 4.3 imprimía 1.
// Si usas una versión antigua, cambia esto a false.
const GD_FLOAT_DOT = true;

function gdFloatStr(n) {
  if (Number.isNaN(n)) return 'nan';
  if (n === Infinity) return 'inf';
  if (n === -Infinity) return '-inf';
  if (Object.is(n, -0)) return GD_FLOAT_DOT ? '-0.0' : '-0';
  let s = String(Number(n.toPrecision(14)));   // ~14 cifras: 0.1 + 0.2 -> 0.3
  if (GD_FLOAT_DOT && !/[.e]/.test(s)) s += '.0';
  return s;
}
function gdNum(v) { return isF(v) ? gdFloatStr(nv(v)) : String(nv(v)); }

// Vector2 es un tipo VALOR en Godot: al asignarlo o pasarlo a una función se
// copia (por eso cpv() en los puntos donde un valor "se guarda").
// Sus componentes son siempre float; aquí se guardan como number de JS y se
// convierten con mkF() al leerlos.
function makeVec(x, y) { return { __gdvec: 'Vector2', x: nv(x), y: nv(y) }; }
function isVec(v) { return v !== null && typeof v === 'object' && v.__gdvec === 'Vector2'; }
function cpv(v) { return isVec(v) ? makeVec(v.x, v.y) : v; }

function gdTypeName(v) {
  if (v === null || v === undefined) return 'null';
  if (isVec(v)) return 'Vector2';
  if (Array.isArray(v)) return 'Array';
  if (typeof v === 'string') return 'String';
  if (typeof v === 'boolean') return 'bool';
  if (isNum(v)) return isF(v) ? 'float' : 'int';
  return 'Dictionary';
}

// los componentes de un Vector2 se imprimen con 6 decimales como máximo
function gdVecComp(n) {
  if (!Number.isFinite(n)) return gdFloatStr(n);
  const s = String(Number(n.toFixed(6)));
  return GD_FLOAT_DOT && !/[.e]/.test(s) ? s + '.0' : s;
}

// igualdad de Godot: 1 == 1.0, y los arrays/diccionarios se comparan por contenido
function gdEq(a, b) {
  if (a === b) return true;
  if (isNum(a) && isNum(b)) return nv(a) === nv(b);
  if (a === null || b === null || typeof a !== 'object' || typeof b !== 'object') return false;
  try { return JSON.stringify(a) === JSON.stringify(b); } catch (e) { return false; }
}

const GD_CONSTS = { PI: Math.PI, TAU: Math.PI * 2, INF: Infinity, NAN: NaN };
const VEC2_CONSTS = { ZERO: [0, 0], ONE: [1, 1], UP: [0, -1], DOWN: [0, 1], LEFT: [-1, 0], RIGHT: [1, 0], INF: [Infinity, Infinity] };

function needNum(fname, ...vals) {
  for (const v of vals) {
    if (!isNum(v)) throw new Error(L(`${fname}() espera números, pero recibió ${gdTypeName(v)}`, `${fname}() expects numbers, but received ${gdTypeName(v)}`));
  }
}

function vecArith(op, l, r) {
  const lv = isVec(l), rv = isVec(r);
  const bad = () => new Error(L(`No se puede usar '${op}' entre ${gdTypeName(l)} y ${gdTypeName(r)}`, `Cannot use '${op}' between ${gdTypeName(l)} and ${gdTypeName(r)}`));
  if (op === '+' || op === '-') {
    if (!(lv && rv)) throw bad();
    return op === '+' ? makeVec(l.x + r.x, l.y + r.y) : makeVec(l.x - r.x, l.y - r.y);
  }
  if (op === '*') {
    if (lv && rv) return makeVec(l.x * r.x, l.y * r.y);
    if (lv && isNum(r)) return makeVec(l.x * nv(r), l.y * nv(r));
    if (rv && isNum(l)) return makeVec(nv(l) * r.x, nv(l) * r.y);
    throw bad();
  }
  if (op === '/') {
    if (lv && rv) return makeVec(l.x / r.x, l.y / r.y);
    if (lv && isNum(r)) return makeVec(l.x / nv(r), l.y / nv(r));
    throw bad();
  }
  throw bad();
}

// Aritmética completa de Godot: int con int da int (y 5 / 2 trunca a 2);
// si alguno es float, el resultado es float (5 / 2.0 = 2.5).
function arith(op, l, r) {
  if ((isVec(l) || isVec(r)) && !(op === '%' && typeof l === 'string')) return vecArith(op, l, r);
  if (isNum(l) && isNum(r)) {
    const a = nv(l), b = nv(r), f = isF(l) || isF(r);
    switch (op) {
      case '+': return f ? mkF(a + b) : a + b;
      case '-': return f ? mkF(a - b) : a - b;
      case '*': return f ? mkF(a * b) : a * b;
      case '/':
        if (f) return mkF(a / b);
        if (b === 0) throw new Error(L('División entre cero', 'Division by zero'));
        return Math.trunc(a / b);
      case '%':
        if (f) throw new Error(L("El operador % solo funciona con enteros; para decimales usa fmod(a, b)", "The % operator only works with integers; for floats use fmod(a, b)"));
        if (b === 0) throw new Error(L('División entre cero', 'Division by zero'));
        return a % b;
    }
  }
  switch (op) {
    case '+': return Array.isArray(l) ? l.concat(r) : l + r;
    case '-': return l - r;
    case '*': return l * r;
    case '/': return l / r;
    case '%': return typeof l === 'string' ? gdFormat(l, r) : l % r;
  }
  throw new Error(L(`Operador no soportado: ${op}`, `Unsupported operator: ${op}`));
}

const roundHalfAway = (v) => Math.sign(v) * Math.round(Math.abs(v));
const lerpNum = (a, b, t) => a + (b - a) * t;
const invLerp = (a, b, v) => (v - a) / (b - a);
const f1 = (name, fn) => (x) => { needNum(name, x); return mkF(fn(nv(x))); };   // función de 1 número que devuelve float

// funciones globales de matemática (las que no dependen del intérprete)
const GD_MATH = {
  Vector2: (...a) => {
    if (a.length === 0) return makeVec(0, 0);
    if (a.length === 1 && isVec(a[0])) return cpv(a[0]);
    if (a.length === 2) { needNum('Vector2', a[0], a[1]); return makeVec(a[0], a[1]); }
    throw new Error(L('Vector2() se crea con dos números: Vector2(x, y)', 'Vector2() is created with two numbers: Vector2(x, y)'));
  },
  sqrt: f1('sqrt', Math.sqrt), log: f1('log', Math.log), exp: f1('exp', Math.exp),
  sin: f1('sin', Math.sin), cos: f1('cos', Math.cos), tan: f1('tan', Math.tan),
  asin: f1('asin', Math.asin), acos: f1('acos', Math.acos), atan: f1('atan', Math.atan),
  deg_to_rad: f1('deg_to_rad', (d) => d * Math.PI / 180),
  rad_to_deg: f1('rad_to_deg', (r) => r * 180 / Math.PI),
  pow: (a, b) => { needNum('pow', a, b); return mkF(Math.pow(nv(a), nv(b))); },
  atan2: (y, x) => { needNum('atan2', y, x); return mkF(Math.atan2(nv(y), nv(x))); },
  // clamp devuelve uno de sus argumentos tal cual (clamp(15, 0, 10) es el int 10)
  clamp: (v, lo, hi) => { needNum('clamp', v, lo, hi); return nv(v) < nv(lo) ? lo : (nv(v) > nv(hi) ? hi : v); },
  // sign conserva el tipo: sign(-7) es el int -1 y sign(-7.5) el float -1.0
  sign: (v) => {
    if (isVec(v)) return makeVec(Math.sign(v.x) + 0, Math.sign(v.y) + 0);
    needNum('sign', v);
    const s = Math.sign(nv(v)) + 0;
    return isF(v) ? mkF(s) : s;
  },
  lerp: (a, b, t) => {
    if (isVec(a) && isVec(b)) { needNum('lerp', t); return makeVec(lerpNum(a.x, b.x, nv(t)), lerpNum(a.y, b.y, nv(t))); }
    needNum('lerp', a, b, t); return mkF(lerpNum(nv(a), nv(b), nv(t)));
  },
  inverse_lerp: (a, b, v) => { needNum('inverse_lerp', a, b, v); return mkF(invLerp(nv(a), nv(b), nv(v))); },
  remap: (v, a0, a1, b0, b1) => { needNum('remap', v, a0, a1, b0, b1); return mkF(lerpNum(nv(b0), nv(b1), invLerp(nv(a0), nv(a1), nv(v)))); },
  smoothstep: (a, b, x) => {
    needNum('smoothstep', a, b, x);
    const t = Math.min(1, Math.max(0, (nv(x) - nv(a)) / (nv(b) - nv(a))));
    return mkF(t * t * (3 - 2 * t));
  },
  move_toward: (from, to, delta) => {
    needNum('move_toward', from, to, delta);
    const f = nv(from), t = nv(to), d = nv(delta);
    return mkF(Math.abs(t - f) <= d ? t : f + Math.sign(t - f) * d);
  },
  fmod: (a, b) => { needNum('fmod', a, b); return mkF(nv(a) % nv(b)); },
  posmod: (a, b) => { needNum('posmod', a, b); return ((nv(a) % nv(b)) + nv(b)) % nv(b); },
  fposmod: (a, b) => { needNum('fposmod', a, b); return mkF(((nv(a) % nv(b)) + nv(b)) % nv(b)); },
  snapped: (v, step) => {
    needNum('snapped', v, step);
    const r = nv(step) === 0 ? nv(v) : roundHalfAway(nv(v) / nv(step)) * nv(step);
    return (isF(v) || isF(step)) ? mkF(r) : r;
  },
  is_equal_approx: (a, b) => {
    needNum('is_equal_approx', a, b);
    const x = nv(a), y = nv(b);
    if (x === y) return true;
    return Math.abs(x - y) < Math.max(1e-5 * Math.abs(x), 1e-5);
  },
  is_zero_approx: (x) => { needNum('is_zero_approx', x); return Math.abs(nv(x)) < 1e-6; },
  randf_range: (a, b) => { needNum('randf_range', a, b); return mkF(Math.random() * (nv(b) - nv(a)) + nv(a)); },
};
// variantes tipadas que existen en Godot 4: ...i devuelven int, ...f devuelven float
const asInt = (name, fn) => (...a) => { needNum(name, ...a); return fn(...a.map(nv)); };
const asFloat = (name, fn) => (...a) => { needNum(name, ...a); return mkF(fn(...a.map(nv))); };
Object.assign(GD_MATH, {
  clampi: asInt('clampi', (v, lo, hi) => (v < lo ? lo : (v > hi ? hi : v))),
  clampf: asFloat('clampf', (v, lo, hi) => (v < lo ? lo : (v > hi ? hi : v))),
  lerpf: asFloat('lerpf', lerpNum),
  signi: asInt('signi', (v) => Math.sign(v) + 0), signf: asFloat('signf', (v) => Math.sign(v) + 0),
  absi: asInt('absi', Math.abs), absf: asFloat('absf', Math.abs),
  floori: asInt('floori', Math.floor), floorf: asFloat('floorf', Math.floor),
  ceili: asInt('ceili', Math.ceil), ceilf: asFloat('ceilf', Math.ceil),
  roundi: asInt('roundi', roundHalfAway), roundf: asFloat('roundf', roundHalfAway),
  mini: asInt('mini', Math.min), minf: asFloat('minf', Math.min),
  maxi: asInt('maxi', Math.max), maxf: asFloat('maxf', Math.max),
});

function needVecArg(mname, v) {
  if (!isVec(v)) throw new Error(L(`Vector2.${mname}() espera un Vector2, pero recibió ${gdTypeName(v)}`, `Vector2.${mname}() expects a Vector2, but received ${gdTypeName(v)}`));
  return v;
}

function vec2Method(v, name, args) {
  const x = v.x, y = v.y;
  const len = () => Math.hypot(x, y);
  const norm = () => { const l = len(); return l === 0 ? makeVec(0, 0) : makeVec(x / l, y / l); };
  switch (name) {
    case 'length': return mkF(len());
    case 'length_squared': return mkF(x * x + y * y);
    case 'normalized': return norm();
    case 'distance_to': { const o = needVecArg(name, args[0]); return mkF(Math.hypot(o.x - x, o.y - y)); }
    case 'distance_squared_to': { const o = needVecArg(name, args[0]); return mkF((o.x - x) * (o.x - x) + (o.y - y) * (o.y - y)); }
    case 'direction_to': { const o = needVecArg(name, args[0]); return vec2Method(makeVec(o.x - x, o.y - y), 'normalized', []); }
    case 'dot': { const o = needVecArg(name, args[0]); return mkF(x * o.x + y * o.y); }
    case 'cross': { const o = needVecArg(name, args[0]); return mkF(x * o.y - y * o.x); }
    case 'angle': return mkF(Math.atan2(y, x));
    case 'angle_to': { const o = needVecArg(name, args[0]); return mkF(Math.atan2(x * o.y - y * o.x, x * o.x + y * o.y)); }
    case 'angle_to_point': { const o = needVecArg(name, args[0]); return mkF(Math.atan2(o.y - y, o.x - x)); }
    case 'lerp': { const o = needVecArg(name, args[0]); needNum('Vector2.lerp', args[1]); const t = nv(args[1]); return makeVec(lerpNum(x, o.x, t), lerpNum(y, o.y, t)); }
    case 'move_toward': {
      const o = needVecArg(name, args[0]); needNum('Vector2.move_toward', args[1]);
      const step = nv(args[1]);
      const dx = o.x - x, dy = o.y - y, d = Math.hypot(dx, dy);
      if (d <= step || d < 1e-5) return makeVec(o.x, o.y);
      return makeVec(x + dx / d * step, y + dy / d * step);
    }
    case 'rotated': { needNum('Vector2.rotated', args[0]); const a = nv(args[0]); const s = Math.sin(a), c = Math.cos(a); return makeVec(x * c - y * s, x * s + y * c); }
    case 'orthogonal': return makeVec(y, -x);
    case 'reflect': { const n = needVecArg(name, args[0]); const d = x * n.x + y * n.y; return makeVec(2 * n.x * d - x, 2 * n.y * d - y); }
    case 'bounce': { const r = vec2Method(v, 'reflect', args); return makeVec(-r.x, -r.y); }
    case 'slide': { const n = needVecArg(name, args[0]); const d = x * n.x + y * n.y; return makeVec(x - n.x * d, y - n.y * d); }
    case 'project': { const b = needVecArg(name, args[0]); const k = (x * b.x + y * b.y) / (b.x * b.x + b.y * b.y); return makeVec(b.x * k, b.y * k); }
    case 'limit_length': {
      const m = args.length ? nv(args[0]) : 1; needNum('Vector2.limit_length', m);
      const l = len();
      return (l > 0 && m < l) ? makeVec(x / l * m, y / l * m) : makeVec(x, y);
    }
    case 'abs': return makeVec(Math.abs(x), Math.abs(y));
    case 'sign': return makeVec(Math.sign(x) + 0, Math.sign(y) + 0);
    case 'floor': return makeVec(Math.floor(x), Math.floor(y));
    case 'ceil': return makeVec(Math.ceil(x), Math.ceil(y));
    case 'round': return makeVec(roundHalfAway(x), roundHalfAway(y));
    case 'clamp': { const a = needVecArg(name, args[0]), b = needVecArg(name, args[1]); return makeVec(Math.min(Math.max(x, a.x), b.x), Math.min(Math.max(y, a.y), b.y)); }
    case 'snapped': { const s = needVecArg(name, args[0]); return makeVec(s.x === 0 ? x : roundHalfAway(x / s.x) * s.x, s.y === 0 ? y : roundHalfAway(y / s.y) * s.y); }
    case 'is_zero_approx': return Math.abs(x) < 1e-6 && Math.abs(y) < 1e-6;
    case 'is_equal_approx': { const o = needVecArg(name, args[0]); return GD_MATH.is_equal_approx(x, o.x) && GD_MATH.is_equal_approx(y, o.y); }
  }
  throw new Error(L(`Vector2 no tiene el método '.${name}()'`, `Vector2 has no method '.${name}()'`));
}

function gdStr(v) {
  if (v === null || v === undefined) return 'null';
  if (typeof v === 'boolean') return v ? 'true' : 'false';
  if (v instanceof GDFloat) return gdFloatStr(v.v);
  if (Array.isArray(v)) return '[' + v.map(gdStr).join(', ') + ']';
  if (isVec(v)) return `(${gdVecComp(v.x)}, ${gdVecComp(v.y)})`;
  if (typeof v === 'object' && v.__gdns) return `<${v.__gdns}>`;
  if (typeof v === 'object' && v.__gdfunc) return `<Callable: ${v.__gdfunc}>`;
  if (typeof v === 'object' && v.__gdclass_instance) return `<${v.__gdclass_instance} instance>`;
  if (typeof v === 'object' && v.__gdclass) return `<class ${v.__gdclass}>`;
  if (typeof v === 'object' && v.__gdsignal) return `<Signal: ${v.__gdsignal}>`;
  if (typeof v === 'object' && v.__gd_input) return `<Input>`;
  if (typeof v === 'object') {
    return '{' + Object.entries(v).map(([k, val]) => `${JSON.stringify(k)}: ${gdStr(val)}`).join(', ') + '}';
  }
  if (typeof v === 'number') return gdNum(v);
  return String(v);
}

function gdFormat(fmt, arg) {
  const args = Array.isArray(arg) ? arg.slice() : [arg];
  let i = 0;
  return fmt.replace(/%[sd%f]/g, (m) => {
    if (m === '%%') return '%';
    const val = args[i++];
    if (m === '%d') return String(Math.trunc(Number(val)));
    if (m === '%f') return String(Number(val));
    return gdStr(val);
  });
}

function truthy(v) {
  if (v instanceof GDFloat) return v.v !== 0;
  if (isVec(v)) return v.x !== 0 || v.y !== 0;
  if (Array.isArray(v)) return v.length > 0;
  if (v === null || v === undefined) return false;
  return !!v;
}

class Interpreter {
  constructor(onPrint, onStep) {
    this.functions = {};
    this.classes = {};
    this.constNames = new Set();
    this.globals = {};
    this.onPrint = onPrint || (() => {});
    this.onStep = onStep || null;
    this.steps = 0;
    this.MAX_STEPS = 200000;
    this.floatDecl = new WeakMap();   // qué variables se declararon como float (para convertir int -> float al asignar)
    this.onreadyQueue = [];           // @onready var ...: se inicializan justo antes de _ready
  }

  tick() {
    this.steps++;
    if (this.steps > this.MAX_STEPS) throw new Error(L('Se excedió el límite de ejecución (¿bucle infinito?)', 'Execution limit exceeded (infinite loop?)'));
  }

  run(code) {
    this.onreadyQueue = [];
    const lines = splitLines(code);
    const [stmts] = parseBlock(lines, 0, lines.length ? lines[0].indent : 0);
    // hoist funcs y clases (para poder usarlas antes de donde aparecen declaradas)
    for (const s of stmts) if (s.type === 'func') this.functions[s.name] = s;
    for (const s of stmts) if (s.type === 'class') this.execStmtInner(s, this.globals);
    const scope = this.globals;
    for (const s of stmts) {
      if (s.type === 'func' || s.type === 'class') continue;
      this.execStmt(s, scope);
    }
    this.runReady();
  }

  execBlock(stmts, scope) {
    for (const s of stmts) this.execStmt(s, scope);
  }

  execStmt(s, scope) {
    if (this.onStep) this.onStep(s, scope);
    try {
      this.tick();
      return this.execStmtInner(s, scope);
    } catch (e) {
      if (e instanceof BreakSignal || e instanceof ContinueSignal || e instanceof ReturnSignal) throw e;
      if (e instanceof Error && !e.__lineTagged && s.lineNo) {
        e.message = L(`Línea ${s.lineNo}: ${e.message}`, `Line ${s.lineNo}: ${e.message}`);
        e.__lineTagged = true;
      }
      throw e;
    }
  }

  execStmtInner(s, scope) {
    switch (s.type) {
      case 'var': {
        if (s.onready && scope === this.globals) {   // @onready: se evalúa justo antes de _ready
          scope[s.name] = null;
          this.onreadyQueue.push(s);
          return;
        }
        scope[s.name] = this.declare(scope, s, this.eval(s.expr, scope));
        return;
      }
      case 'vardestruct': {
        const val = this.eval(s.expr, scope);
        if (!Array.isArray(val)) throw new Error(L(`Se esperaba un Array para repartir en ${s.names.length} variables`, `Expected an Array to unpack into ${s.names.length} variables`));
        s.names.forEach((name, i) => { scope[name] = val[i] !== undefined ? cpv(val[i]) : null; });
        return;
      }
      case 'assign': {
        const val = this.eval(s.expr, scope);
        this.assignTo(s.target, s.op, val, scope);
        return;
      }
      case 'print': {
        const parts = s.args.map(a => gdStr(this.eval(a, scope)));
        this.onPrint(parts.join(''), s.isErr);
        return;
      }
      case 'if': {
        for (const b of s.branches) {
          if (truthy(this.eval(b.cond, scope))) { this.execBlock(b.body, scope); return; }
        }
        this.execBlock(s.elseBody, scope);
        return;
      }
      case 'for': {
        const iter = this.resolveIter(s.iterExpr, scope);
        for (const v of iter) {
          scope[s.varName] = cpv(v);
          try { this.execBlock(s.body, scope); }
          catch (e) { if (e instanceof BreakSignal) break; if (e instanceof ContinueSignal) continue; throw e; }
        }
        return;
      }
      case 'match': {
        const val = this.eval(s.expr, scope);
        for (const c of s.cases) {
          if (c.patterns === null) { this.execBlock(c.body, scope); return; }
          for (const p of c.patterns) {
            if (gdEq(this.eval(p, scope), val)) { this.execBlock(c.body, scope); return; }
          }
        }
        return;
      }
      case 'while': {
        while (truthy(this.eval(s.cond, scope))) {
          this.tick();
          try { this.execBlock(s.body, scope); }
          catch (e) { if (e instanceof BreakSignal) break; if (e instanceof ContinueSignal) continue; throw e; }
        }
        return;
      }
      case 'func':
        this.functions[s.name] = s;
        return;
      case 'const': {
        scope[s.name] = this.declare(scope, s, this.eval(s.expr, scope));
        this.constNames.add(s.name);
        return;
      }
      case 'enum': {
        const obj = {};
        let next = 0;
        for (const mem of s.members) {
          if (mem.valueExpr) next = this.eval(mem.valueExpr, scope);
          obj[mem.name] = next;
          next++;
        }
        if (s.name) {
          scope[s.name] = obj;
          this.constNames.add(s.name);
        } else {
          for (const k of Object.keys(obj)) { scope[k] = obj[k]; this.constNames.add(k); }
        }
        return;
      }
      case 'signal':
        scope[s.name] = { __gdsignal: s.name, listeners: [] };
        return;
      case 'classname':
      case 'extends':
        return; // informativos, sin efecto en la ejecución de este subconjunto
      case 'class': {
        let extendsName = null;
        const fields = [];
        const methods = {};
        for (const st of s.body) {
          if (st.type === 'extends') extendsName = st.name;
          else if (st.type === 'var') fields.push(st);
          else if (st.type === 'func') methods[st.name] = st;
        }
        this.classes[s.name] = { name: s.name, extendsName, fields, methods };
        scope[s.name] = { __gdclass: s.name };
        return;
      }
      case 'return':
        throw new ReturnSignal(s.expr ? this.eval(s.expr, scope) : null);
      case 'break':
        throw new BreakSignal();
      case 'continue':
        throw new ContinueSignal();
      case 'pass':
        return;
      case 'exprstmt':
        this.eval(s.expr, scope);
        return;
      default:
        throw new Error(L(`Sentencia no soportada: ${s.type}`, `Unsupported statement: ${s.type}`));
    }
  }

  resolveIter(iterExpr, scope) {
    if (iterExpr.type === 'range') {
      const vals = iterExpr.args.map(a => nv(this.eval(a, scope)));
      let start = 0, stop, step = 1;
      if (vals.length === 1) stop = vals[0];
      else if (vals.length === 2) { start = vals[0]; stop = vals[1]; }
      else { start = vals[0]; stop = vals[1]; step = vals[2]; }
      const out = [];
      if (step > 0) for (let i = start; i < stop; i += step) out.push(i);
      else if (step < 0) for (let i = start; i > stop; i += step) out.push(i);
      return out;
    }
    const v = this.eval(iterExpr.expr, scope);
    if (v instanceof GDFloat) throw new Error(L('No se puede iterar sobre un float', 'Cannot iterate over a float'));
    if (typeof v === 'number') return this.resolveIter({ type: 'range', args: [{ type: 'lit', value: v }] }, scope);
    if (Array.isArray(v)) return v;
    if (typeof v === 'string') return v.split('');
    if (isVec(v)) throw new Error(L('No se puede iterar sobre un Vector2 (usa .x y .y)', 'Cannot iterate over a Vector2 (use .x and .y)'));
    if (v && typeof v === 'object') return Object.keys(v);
    throw new Error(L('No se puede iterar sobre este valor', 'Cannot iterate over this value'));
  }

  assignTo(target, op, val, scope) {
    const combine = (old) => (op === '=' ? cpv(val) : arith(op.slice(0, -1), old, val));
    // guarda el valor; si la variable se declaró float (var x: float), el int se convierte a float
    const store = (obj, key) => {
      let r = combine(obj[key]);
      if (this.isFloatDecl(obj, key) && isNum(r)) r = mkF(nv(r));
      obj[key] = r;
    };
    if (target.type === 'var') {
      const name = target.name;
      if (this.constNames.has(name)) throw new Error(L(`No se puede reasignar la constante '${name}'`, `Cannot reassign the constant '${name}'`));
      if (scope.hasOwnProperty(name)) {
        store(scope, name);
      } else {
        // como en GDScript: primero locales, luego los campos de la clase (dentro de un método), luego las variables del script
        const selfObj = scope.hasOwnProperty('self') ? scope.self : null;
        if (selfObj && selfObj.__gdclass_instance && Object.prototype.hasOwnProperty.call(selfObj, name)) store(selfObj, name);
        else if (this.globals.hasOwnProperty(name)) store(this.globals, name);
        else scope[name] = combine(undefined);
      }
      return;
    }
    if (target.type === 'index') {
      const obj = this.eval(target.target, scope);
      const idx = this.eval(target.index, scope);
      obj[idx] = combine(obj[idx]);
      return;
    }
    if (target.type === 'member') {
      const obj = this.eval(target.target, scope);
      if (isVec(obj)) {
        if (target.name !== 'x' && target.name !== 'y') throw new Error(L(`Vector2 solo tiene 'x' e 'y', no '${target.name}'`, `Vector2 only has 'x' and 'y', not '${target.name}'`));
        obj[target.name] = nv(combine(mkF(obj[target.name])));   // los componentes son float
        return;
      }
      store(obj, target.name);
      return;
    }
    throw new Error(L('Destino de asignación no válido', 'Invalid assignment target'));
  }

  // ---- variables con tipo: var x: float = 5  guarda 5.0 ----
  markFloat(obj, name) {
    let set = this.floatDecl.get(obj);
    if (!set) { set = new Set(); this.floatDecl.set(obj, set); }
    set.add(name);
  }
  isFloatDecl(obj, name) {
    const set = this.floatDecl.get(obj);
    return !!set && set.has(name);
  }
  defaultFor(t) {   // valor de "var x: tipo" sin inicializar
    switch (t) {
      case 'int': return 0;
      case 'float': return new GDFloat(0);
      case 'bool': return false;
      case 'String': return '';
      case 'Array': return [];
      case 'Dictionary': return {};
      default: return null;
    }
  }
  declare(scopeObj, s, rawVal) {
    let v = s.hasInit === false ? this.defaultFor(s.declType) : cpv(rawVal);
    if (s.declType === 'float' || (s.infer && isF(v))) {   // ":= 5.0" también infiere float
      if (isNum(v)) v = mkF(nv(v));
      this.markFloat(scopeObj, s.name);
    }
    return v;
  }
  bindParams(def, args, local) {
    def.params.forEach((p, i) => {
      let v;
      if (i < args.length && args[i] !== undefined) v = cpv(args[i]);
      else if (p.defaultExpr) v = this.eval(p.defaultExpr, local);
      else v = null;
      if (p.type === 'float') {
        if (isNum(v)) v = mkF(nv(v));
        this.markFloat(local, p.name);
      }
      local[p.name] = v;
    });
  }
  coerceRet(def, v) {   // func f() -> float: return 5  devuelve 5.0
    return def.retType === 'float' && isNum(v) ? mkF(nv(v)) : v;
  }

  // Cuando el script "entra a la escena": primero se inicializan los @onready y luego se llama _ready()
  runReady() {
    const queue = this.onreadyQueue;
    this.onreadyQueue = [];
    for (const s of queue) this.globals[s.name] = this.declare(this.globals, s, this.eval(s.expr, this.globals));
    if (this.functions['_ready']) this.callFunction('_ready', [], this.globals);
  }

  callFunction(name, args, scope) {
    // dentro de un método, una llamada sin "self." busca primero los métodos de la clase
    const selfObj = scope && Object.prototype.hasOwnProperty.call(scope, 'self') ? scope.self : null;
    if (selfObj && selfObj.__gdclass_instance) {
      const found = this.findMethod(selfObj.__gdclass_instance, name);
      if (found) return this.invokeMethod(selfObj, found.def, args);
    }
    const flat = (a) => (a.length === 1 && Array.isArray(a[0]) ? a[0] : a);
    // built-ins
    const builtins = {
      len: (v) => { if (isVec(v)) throw new Error(L('len() no funciona con Vector2; usa .length() para su magnitud', 'len() does not work with Vector2; use .length() for its magnitude')); return Array.isArray(v) ? v.length : (typeof v === 'string' ? v.length : Object.keys(v).length); },
      str: (v) => gdStr(v),
      int: (v) => Math.trunc(Number(v)),
      float: (v) => mkF(Number(v)),
      abs: (v) => isVec(v) ? makeVec(Math.abs(v.x), Math.abs(v.y)) : (isF(v) ? mkF(Math.abs(nv(v))) : Math.abs(v)),
      min: (...a) => { const xs = flat(a); const r = Math.min(...xs.map(nv)); return xs.some(isF) ? mkF(r) : r; },
      max: (...a) => { const xs = flat(a); const r = Math.max(...xs.map(nv)); return xs.some(isF) ? mkF(r) : r; },
      // floor/ceil/round conservan el tipo: floor(3.7) es el float 3.0 y floor(3) el int 3 (floori() siempre da int)
      floor: (v) => isVec(v) ? makeVec(Math.floor(v.x), Math.floor(v.y)) : (isF(v) ? mkF(Math.floor(nv(v))) : Math.floor(v)),
      ceil: (v) => isVec(v) ? makeVec(Math.ceil(v.x), Math.ceil(v.y)) : (isF(v) ? mkF(Math.ceil(nv(v))) : Math.ceil(v)),
      round: (v) => isVec(v) ? makeVec(roundHalfAway(v.x), roundHalfAway(v.y)) : (isF(v) ? mkF(roundHalfAway(nv(v))) : roundHalfAway(v)),
      randi: () => Math.floor(Math.random() * 2147483647),
      randf: () => mkF(Math.random()),
      randi_range: (a, b) => Math.floor(Math.random() * (nv(b) - nv(a) + 1)) + nv(a),
      typeof: (v) => isVec(v) ? 'Vector2' : Array.isArray(v) ? 'Array' : (v === null ? 'Nil' : (v && typeof v === 'object' && v.__gdclass_instance) ? v.__gdclass_instance : v instanceof GDFloat ? 'float' : typeof v === 'object' ? 'Dictionary' : typeof v === 'string' ? 'String' : typeof v === 'boolean' ? 'bool' : isF(v) ? 'float' : 'int'),
      range: (...a) => this.resolveIter({ type: 'range', args: a.map(x => ({ type: 'lit', value: x })) }, scope),
      keys: (d) => Object.keys(d),
      values: (d) => Object.values(d),
    };
    if (this.functions[name]) {
      const def = this.functions[name];
      const local = {};
      this.bindParams(def, args, local);
      try {
        this.execBlock(def.body, local);
      } catch (e) {
        if (e instanceof ReturnSignal) return this.coerceRet(def, e.value);
        throw e;
      }
      return null;
    }
    if (builtins[name]) return builtins[name](...args);
    if (Object.prototype.hasOwnProperty.call(GD_MATH, name)) return GD_MATH[name](...args);
    throw new Error(L(`Función no definida: ${name}`, `Undefined function: ${name}`));
  }

  eval(node, scope) {
    this.tick();
    switch (node.type) {
      case 'lit': return node.value;
      case 'var': {
        if (scope.hasOwnProperty(node.name)) return scope[node.name];
        const selfObj = scope.hasOwnProperty('self') ? scope.self : null;   // campo de la clase, sin escribir "self."
        if (selfObj && selfObj.__gdclass_instance && Object.prototype.hasOwnProperty.call(selfObj, node.name)) return selfObj[node.name];
        if (this.globals.hasOwnProperty(node.name)) return this.globals[node.name];
        if (this.functions[node.name]) return { __gdfunc: node.name };
        if (Object.prototype.hasOwnProperty.call(GD_CONSTS, node.name)) return GD_CONSTS[node.name];
        if (node.name === 'Vector2') return { __gdns: 'Vector2' };
        throw new Error(L(`Variable no definida: ${node.name}`, `Undefined variable: ${node.name}`));
      }
      case 'array': return node.items.map(i => cpv(this.eval(i, scope)));
      case 'dict': {
        const o = {};
        for (const [k, v] of node.pairs) o[this.eval(k, scope)] = cpv(this.eval(v, scope));
        return o;
      }
      case 'ternary': return truthy(this.eval(node.cond, scope)) ? this.eval(node.then, scope) : this.eval(node.otherwise, scope);
      case 'neg': {
        const x = this.eval(node.value, scope);
        if (isVec(x)) return makeVec(-x.x, -x.y);
        if (x instanceof GDFloat) return mkF(-x.v);
        return x === 0 ? 0 : -x;
      }
      case 'not': return !truthy(this.eval(node.value, scope));
      case 'and': return truthy(this.eval(node.left, scope)) ? truthy(this.eval(node.right, scope)) : false;
      case 'or': return truthy(this.eval(node.left, scope)) ? true : truthy(this.eval(node.right, scope));
      case 'in': {
        const left = this.eval(node.left, scope);
        const right = this.eval(node.right, scope);
        if (typeof right === 'string') return right.includes(left);
        if (Array.isArray(right)) return right.some(v => gdEq(v, left));
        if (right && typeof right === 'object') return Object.prototype.hasOwnProperty.call(right, left);
        throw new Error(L(`'in' no se puede usar con ese tipo de valor`, `'in' cannot be used with that type of value`));
      }
      case 'cmp': {
        const l = this.eval(node.left, scope), r = this.eval(node.right, scope);
        switch (node.op) {
          case '==': return gdEq(l, r);
          case '!=': return !gdEq(l, r);
          case '<': return l < r; case '>': return l > r;
          case '<=': return l <= r; case '>=': return l >= r;
        }
      }
      case 'bin': return arith(node.op, this.eval(node.left, scope), this.eval(node.right, scope));
      case 'index': {
        const obj = this.eval(node.target, scope);
        const idx = this.eval(node.index, scope);
        return obj[idx];
      }
      case 'member': {
        const obj = this.eval(node.target, scope);
        return this.memberOf(obj, node.name);
      }
      case 'method': {
        const obj = this.eval(node.target, scope);
        const args = node.args.map(a => this.eval(a, scope));
        return this.callMethod(obj, node.name, args);
      }
      case 'call': {
        if (node.callee.type === 'var') {
          const args = node.args.map(a => this.eval(a, scope));
          return this.callFunction(node.callee.name, args, scope);
        }
        throw new Error(L('Llamada no soportada', 'Unsupported call'));
      }
      default:
        throw new Error(L(`Nodo no soportado: ${node.type}`, `Unsupported node: ${node.type}`));
    }
  }

  memberOf(obj, name) {
    if (obj && typeof obj === 'object' && obj.__gdns) {
      const c = VEC2_CONSTS[name];
      if (!c) throw new Error(L(`Vector2 no tiene la constante '${name}'`, `Vector2 has no constant '${name}'`));
      return makeVec(c[0], c[1]);
    }
    if (isVec(obj) && name !== 'x' && name !== 'y') throw new Error(L(`Vector2 solo tiene 'x' e 'y', no '${name}'`, `Vector2 only has 'x' and 'y', not '${name}'`));
    if (isVec(obj)) return mkF(obj[name]);   // los componentes de un Vector2 son float
    if (name === 'size') return () => (Array.isArray(obj) ? obj.length : Object.keys(obj).length);
    return obj[name];
  }

  instantiateClass(name, args) {
    const chain = [];
    let cur = name;
    while (cur) {
      const def = this.classes[cur];
      if (!def) throw new Error(L(`Clase no definida: ${cur}`, `Undefined class: ${cur}`));
      chain.unshift(def);
      cur = def.extendsName;
    }
    const instance = { __gdclass_instance: name };
    for (const def of chain) {
      for (const f of def.fields) instance[f.name] = this.declare(instance, f, this.eval(f.expr, instance));
    }
    const found = this.findMethod(name, '_init');
    if (found) this.invokeMethod(instance, found.def, args);
    return instance;
  }

  findMethod(className, methodName) {
    let cur = className;
    while (cur) {
      const def = this.classes[cur];
      if (!def) return null;
      if (def.methods[methodName]) return { def: def.methods[methodName] };
      cur = def.extendsName;
    }
    return null;
  }

  invokeMethod(instance, methodDef, args) {
    const local = { self: instance };
    this.bindParams(methodDef, args, local);
    try {
      this.execBlock(methodDef.body, local);
    } catch (e) {
      if (e instanceof ReturnSignal) return this.coerceRet(methodDef, e.value);
      throw e;
    }
    return null;
  }

  callCallable(fn, args) {
    if (fn && typeof fn === 'object' && fn.__gdfunc) return this.callFunction(fn.__gdfunc, args, this.globals);
    throw new Error(L('Se esperaba una función (Callable), ej. pasar el nombre de una función sin paréntesis', 'Expected a function (Callable), e.g. pass a function\'s name without parentheses'));
  }

  callMethod(obj, name, args) {
    if (obj && typeof obj === 'object' && obj.__gdns) {
      if (name === 'from_angle') { needNum('Vector2.from_angle', args[0]); return makeVec(Math.cos(args[0]), Math.sin(args[0])); }
      throw new Error(L(`Vector2 no tiene la función '.${name}()'`, `Vector2 has no function '.${name}()'`));
    }
    if (isVec(obj)) return vec2Method(obj, name, args);
    if (obj && typeof obj === 'object' && obj.__gdclass) {
      if (name === 'new') return this.instantiateClass(obj.__gdclass, args);
      throw new Error(L(`No se puede llamar '.${name}()' sobre una clase; ¿quisiste decir '.new()'?`, `Cannot call '.${name}()' on a class; did you mean '.new()'?`));
    }
    if (obj && typeof obj === 'object' && obj.__gdclass_instance) {
      const found = this.findMethod(obj.__gdclass_instance, name);
      if (!found) throw new Error(L(`La clase '${obj.__gdclass_instance}' no tiene el método '.${name}()'`, `Class '${obj.__gdclass_instance}' has no method '.${name}()'`));
      return this.invokeMethod(obj, found.def, args);
    }
    if (obj && typeof obj === 'object' && obj.__gdsignal) {
      if (name === 'connect') { obj.listeners.push(args[0]); return null; }
      if (name === 'emit') { for (const l of obj.listeners.slice()) this.callCallable(l, args); return null; }
      throw new Error(L(`La señal '${obj.__gdsignal}' no tiene el método '.${name}()'`, `Signal '${obj.__gdsignal}' has no method '.${name}()'`));
    }
    if (obj && typeof obj === 'object' && obj.__gd_input) {
      if (name === 'is_action_pressed') return obj.heldActions.has(args[0]);
      if (name === 'is_action_just_pressed') return obj.justPressedActions.has(args[0]);
      if (name === 'get_axis') return mkF((obj.heldActions.has(args[1]) ? 1 : 0) - (obj.heldActions.has(args[0]) ? 1 : 0));
      if (name === 'get_vector') {
        const h = (a) => (obj.heldActions.has(a) ? 1 : 0);
        const iv = makeVec(h(args[1]) - h(args[0]), h(args[3]) - h(args[2]));
        return iv.x !== 0 && iv.y !== 0 ? vec2Method(iv, 'normalized', []) : iv;
      }
      throw new Error(L(`Input no tiene el método '.${name}()'`, `Input has no method '.${name}()'`));
    }
    if (Array.isArray(obj)) {
      switch (name) {
        case 'append': obj.push(cpv(args[0])); return null;
        case 'push_back': obj.push(cpv(args[0])); return null;
        case 'pop_back': return obj.pop();
        case 'pop_front': return obj.shift();
        case 'size': return obj.length;
        case 'has': return obj.some(v => gdEq(v, args[0]));
        case 'find': return obj.findIndex(v => gdEq(v, args[0]));
        case 'erase': { const i = obj.findIndex(v => gdEq(v, args[0])); if (i >= 0) obj.splice(i, 1); return null; }
        case 'reverse': obj.reverse(); return null;
        case 'sort': obj.sort((a, b) => a < b ? -1 : a > b ? 1 : 0); return null;
        case 'clear': obj.length = 0; return null;
        case 'duplicate': return obj.slice();
        case 'slice': return obj.slice(args[0], args[1]);
        case 'count': return obj.filter(v => gdEq(v, args[0])).length;
        case 'insert': obj.splice(args[0], 0, cpv(args[1])); return null;
        case 'join': return obj.map(v => gdStr(v)).join(args[0] ?? '');
        case 'map': return obj.map(v => this.callCallable(args[0], [v]));
        case 'filter': return obj.filter(v => truthy(this.callCallable(args[0], [v])));
        case 'reduce': {
          if (obj.length === 0 && args.length < 2) throw new Error(L("reduce() en un Array vacío necesita un valor inicial", "reduce() on an empty Array needs an initial value"));
          let acc = args.length > 1 ? args[1] : obj[0];
          const start = args.length > 1 ? 0 : 1;
          for (let i = start; i < obj.length; i++) acc = this.callCallable(args[0], [acc, obj[i]]);
          return acc;
        }
      }
    } else if (typeof obj === 'string') {
      switch (name) {
        case 'to_upper': return obj.toUpperCase();
        case 'to_lower': return obj.toLowerCase();
        case 'length': return obj.length;
        case 'strip_edges': return obj.trim();
        case 'split': return obj.split(args[0] ?? ' ');
        case 'begins_with': return obj.startsWith(args[0]);
        case 'ends_with': return obj.endsWith(args[0]);
        case 'replace': return obj.split(args[0]).join(args[1]);
        case 'count': return args[0] ? obj.split(args[0]).length - 1 : 0;
        case 'substr': return args[1] !== undefined ? obj.substr(args[0], args[1]) : obj.substr(args[0]);
        case 'find': return obj.indexOf(args[0]);
        case 'format': return gdFormat(obj, args[0]);
      }
    } else if (obj && typeof obj === 'object') {
      switch (name) {
        case 'keys': return Object.keys(obj);
        case 'values': return Object.values(obj);
        case 'has': return Object.prototype.hasOwnProperty.call(obj, args[0]);
        case 'size': return Object.keys(obj).length;
        case 'erase': { delete obj[args[0]]; return null; }
        case 'duplicate': return { ...obj };
      }
    }
    throw new Error(L(`Método no soportado: .${name}()`, `Unsupported method: .${name}()`));
  }
}


