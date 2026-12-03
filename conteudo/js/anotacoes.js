(() => {
  const article = document.querySelector('article.essay, article.article');
  if (!article) return;
  const slug = location.pathname.match(/\/artigos\/([^/]+)\//)?.[1] || 'artigo';
  const storageKey = `epc:${slug}:anotacoes:v1`;
  const visibilityKey = `epc:${slug}:grifos-visiveis:v1`;
  const colorKey = 'epc:anotacoes:cor:v1';
  const palette = { amber: 'Dourado', coral: 'Coral', mint: 'Verde', blue: 'Azul' };
  const icon = {
    pen: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m4 20 4.5-1 10-10a2.1 2.1 0 0 0-3-3l-10 10L4 20Z"/><path d="m13.5 8.5 3 3"/></svg>',
    eye: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>',
    eyeOff: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3 21 21M9.9 6.2A11.8 11.8 0 0 1 12 6c6.5 0 10 6 10 6a14 14 0 0 1-3.2 3.6M6.2 8.2C3.5 10 2 12 2 12s3.5 6 10 6c1.5 0 2.9-.3 4.1-.8"/><path d="M10 10a3 3 0 0 0 4 4"/></svg>',
    close: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5 19 19M19 5 5 19"/></svg>'
  };
  const sections = [...article.querySelectorAll('.essay-intro, .essay-chapter, .article-body')];
  if (!sections.length) return;
  const blocks = new Map();
  for (const section of sections) {
    const sectionId = section.id || (section.classList.contains('article-body') ? 'artigo' : 'introducao');
    const candidates = [...section.querySelectorAll('p, li, h2, h3')]
      .filter(el => !el.closest('.essay-figure, .image-slot, .mobile-toc, figure, table, .article-note') && !el.closest('li p'));
    candidates.forEach((el, index) => {
      const id = `${sectionId}-${index}`;
      el.dataset.annotationBlock = id;
      blocks.set(id, el);
    });
  }

  let notes = [];
  let highlightsVisible = localStorage.getItem(visibilityKey) !== '0';
  let selectedColor = localStorage.getItem(colorKey) || 'amber';
  if (!palette[selectedColor]) selectedColor = 'amber';
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
    if (Array.isArray(saved)) notes = saved.filter(n => n && typeof n.quote === 'string' && typeof n.blockId === 'string');
  } catch { /* Uma cópia exportada ainda pode recuperar as anotações. */ }

  const root = document.createElement('div');
  root.id = 'annotation-root';
  root.innerHTML = `
    <div class="annotation-toolbar" hidden role="toolbar" aria-label="Marcar texto selecionado">
      <button type="button" data-action="highlight">Grifar</button>
      <button type="button" data-action="comment">Comentar</button>
    </div>
    <div class="annotation-dock" aria-label="Ferramentas de estudo">
      <button type="button" class="annotation-toggle" aria-controls="annotation-panel" aria-expanded="false" aria-label="Abrir anotações" title="Anotações">${icon.pen}<b>0</b></button>
      <button type="button" class="annotation-visibility" aria-pressed="true" aria-label="Ocultar grifos" title="Ocultar grifos">${icon.eye}</button>
      <button type="button" class="annotation-color-toggle" aria-controls="annotation-colors" aria-expanded="false" aria-label="Escolher cor do grifo" title="Cor do grifo"><span class="annotation-current-color"></span></button>
      <button type="button" class="annotation-help-toggle" aria-controls="annotation-help" aria-expanded="false" aria-label="Como usar as anotações" title="Como usar as anotações">?</button>
    </div>
    <div class="annotation-popover annotation-colors" id="annotation-colors" hidden><strong>Cor do próximo grifo</strong><div class="annotation-color-options"></div></div>
    <div class="annotation-popover annotation-help" id="annotation-help" hidden><strong>Como usar</strong><p>Selecione uma frase do artigo e escolha <b>Grifar</b> ou <b>Comentar</b>. A caneta abre suas notas; o olho esconde ou mostra os grifos. Escolha uma cor para os próximos trechos ou altere uma marcação nas notas.</p><p>As anotações ficam neste navegador, separadas por artigo. Exporte um JSON para guardar uma cópia ou importar depois.</p></div>
    <aside class="annotation-panel" id="annotation-panel" aria-label="Suas anotações" hidden>
      <div class="annotation-panel__head"><h2>Suas anotações</h2><button type="button" class="annotation-close" aria-label="Fechar anotações">${icon.close}</button></div>
      <p class="annotation-panel__help">Selecione um trecho para grifar ou comentar. Suas notas ficam neste navegador, separadas por artigo.</p>
      <div class="annotation-panel__actions"><button type="button" data-action="export">Exportar JSON</button><button type="button" data-action="import">Importar JSON</button><input type="file" accept="application/json,.json" hidden></div>
      <div class="annotation-list"></div>
    </aside>
    <div class="annotation-toast" role="status" aria-live="polite" hidden></div>`;
  document.body.append(root);
  const toolbar = root.querySelector('.annotation-toolbar');
  const panel = root.querySelector('.annotation-panel');
  const list = root.querySelector('.annotation-list');
  const toggle = root.querySelector('.annotation-toggle');
  const visibilityToggle = root.querySelector('.annotation-visibility');
  const colorToggle = root.querySelector('.annotation-color-toggle');
  const colorMenu = root.querySelector('.annotation-colors');
  const helpToggle = root.querySelector('.annotation-help-toggle');
  const helpMenu = root.querySelector('.annotation-help');
  const toast = root.querySelector('.annotation-toast');
  const fileInput = root.querySelector('input[type=file]');
  let pending = null;
  let toastTimer;

  function updateVisibility() {
    document.body.classList.toggle('annotations-hidden', !highlightsVisible);
    visibilityToggle.setAttribute('aria-pressed', String(highlightsVisible));
    visibilityToggle.setAttribute('aria-label', highlightsVisible ? 'Ocultar grifos' : 'Mostrar grifos');
    visibilityToggle.title = highlightsVisible ? 'Ocultar grifos' : 'Mostrar grifos';
    visibilityToggle.innerHTML = highlightsVisible ? icon.eye : icon.eyeOff;
    if (!highlightsVisible) { pending = null; toolbar.hidden = true; }
  }

  function message(text) {
    toast.textContent = text;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toast.hidden = true; }, 3600);
  }
  function persist() {
    try { localStorage.setItem(storageKey, JSON.stringify(notes)); }
    catch { message('Não foi possível salvar aqui. Exporte suas anotações.'); }
    const badge = toggle.querySelector('b');
    badge.textContent = String(notes.length);
    badge.dataset.empty = String(notes.length === 0);
  }
  function sectionFor(block) { return block.closest('.essay-chapter, .essay-intro, .article-body'); }
  function titleFor(block) {
    const section = sectionFor(block);
    if (section?.classList.contains('article-body')) {
      const headings = [...section.querySelectorAll('h2, h3')];
      return headings.filter(heading => heading === block || Boolean(heading.compareDocumentPosition(block) & Node.DOCUMENT_POSITION_FOLLOWING)).at(-1)?.textContent || article.querySelector('h1')?.textContent || 'Artigo';
    }
    return section?.querySelector('.chapter-heading h2')?.textContent || 'Introdução';
  }
  function offsetIn(block, node, offset) {
    const range = document.createRange();
    range.selectNodeContents(block);
    range.setEnd(node, offset);
    return range.toString().length;
  }
  function selectedAnchor() {
    const selection = window.getSelection();
    if (!selection || selection.isCollapsed || !selection.toString().trim()) return null;
    const range = selection.getRangeAt(0);
    const startEl = range.startContainer.nodeType === Node.ELEMENT_NODE ? range.startContainer : range.startContainer.parentElement;
    const endEl = range.endContainer.nodeType === Node.ELEMENT_NODE ? range.endContainer : range.endContainer.parentElement;
    if (!article.contains(startEl) && !article.contains(endEl)) return null;
    const first = startEl?.closest('[data-annotation-block]');
    const last = endEl?.closest('[data-annotation-block]');
    if (!first || !last || !article.contains(first) || first !== last) return { invalid: true };
    const start = offsetIn(first, range.startContainer, range.startOffset);
    const end = offsetIn(first, range.endContainer, range.endOffset);
    if (start >= end) return null;
    return { blockId: first.dataset.annotationBlock, sectionId: sectionFor(first)?.id || 'introducao', chapter: titleFor(first), start, end, quote: first.textContent.slice(start, end) };
  }
  function updateToolbar() {
    if (!highlightsVisible) { pending = null; toolbar.hidden = true; return; }
    const anchor = selectedAnchor();
    if (anchor?.invalid) { pending = null; toolbar.hidden = true; message('Selecione um trecho dentro de um único parágrafo.'); return; }
    pending = anchor && !anchor.invalid ? anchor : null;
    toolbar.hidden = !pending;
    if (!pending) return;
    const rect = window.getSelection().getRangeAt(0).getBoundingClientRect();
    const width = toolbar.offsetWidth;
    const height = toolbar.offsetHeight;
    toolbar.style.left = `${Math.max(8, Math.min(window.innerWidth - width - 8, rect.left + rect.width / 2 - width / 2))}px`;
    toolbar.style.top = `${Math.max(8, Math.min(window.innerHeight - height - 8, rect.top - height - 8))}px`;
  }

  function locate(note) {
    const movedInvitation = note.sectionId === 'cap-11' && !document.getElementById('cap-11');
    const sectionId = movedInvitation ? 'cap-10' : note.sectionId;
    let block = blocks.get(movedInvitation ? note.blockId.replace(/^cap-11-/, 'cap-10-') : note.blockId);
    if (block && block.textContent.slice(note.start, note.end) === note.quote) return { block, start: note.start, end: note.end };
    const sectionBlocks = [...blocks.values()].filter(b => (sectionFor(b)?.id || (sectionFor(b)?.classList.contains('article-body') ? 'artigo' : 'introducao')) === sectionId);
    for (const candidate of [block, ...sectionBlocks]) {
      if (!candidate) continue;
      const start = candidate.textContent.indexOf(note.quote);
      if (start >= 0) return { block: candidate, start, end: start + note.quote.length };
    }
    return null;
  }
  function wrapText(block, start, end, note) {
    const walker = document.createTreeWalker(block, NodeFilter.SHOW_TEXT);
    const pieces = [];
    let node, position = 0;
    while ((node = walker.nextNode())) {
      const next = position + node.length;
      if (next > start && position < end) pieces.push({ node, start: Math.max(0, start - position), end: Math.min(node.length, end - position) });
      position = next;
    }
    for (let i = pieces.length - 1; i >= 0; i--) {
      const piece = pieces[i];
      const range = document.createRange();
      range.setStart(piece.node, piece.start);
      range.setEnd(piece.node, piece.end);
      const mark = document.createElement('mark');
      mark.className = 'annotation-mark';
      mark.dataset.annotationColor = palette[note.color] ? note.color : 'amber';
      if (note.comment && i === pieces.length - 1) mark.classList.add('annotation-mark--comment');
      mark.dataset.annotationId = note.id;
      mark.title = note.comment ? 'Abrir comentário' : 'Abrir marcação';
      range.surroundContents(mark);
    }
  }
  function paint() {
    root.ownerDocument.querySelectorAll('mark.annotation-mark').forEach(mark => mark.replaceWith(document.createTextNode(mark.textContent)));
    blocks.forEach(block => block.normalize());
    for (const note of notes) {
      const found = locate(note);
      if (found) wrapText(found.block, found.start, found.end, note);
    }
    persist();
  }
  function openPanel(id) {
    panel.hidden = false;
    toggle.setAttribute('aria-expanded', 'true');
    toggle.setAttribute('aria-label', 'Fechar anotações');
    colorMenu.hidden = true;
    colorToggle.setAttribute('aria-expanded', 'false');
    helpMenu.hidden = true;
    helpToggle.setAttribute('aria-expanded', 'false');
    toolbar.hidden = true;
    renderList();
    if (id) {
      const item = [...list.querySelectorAll('[data-note-id]')].find(el => el.dataset.noteId === id);
      item?.scrollIntoView({ block: 'nearest' });
      item?.querySelector('textarea')?.focus();
    }
  }
  function closePanel() { panel.hidden = true; toggle.setAttribute('aria-expanded', 'false'); toggle.setAttribute('aria-label', 'Abrir anotações'); toggle.focus(); }
  function renderList() {
    list.replaceChildren();
    if (!notes.length) {
      const empty = document.createElement('p');
      empty.className = 'annotation-empty';
      empty.textContent = 'Nenhuma marcação ainda. Selecione uma frase que você queira revisitar.';
      list.append(empty);
      return;
    }
    for (const note of [...notes].reverse()) {
      const item = document.createElement('section');
      item.className = 'annotation-item';
      item.dataset.noteId = note.id;
      const chapter = document.createElement('span');
      chapter.className = 'annotation-item__chapter';
      chapter.textContent = note.chapter || 'Trecho do ensaio';
      const quote = document.createElement('blockquote');
      quote.textContent = note.quote;
      quote.dataset.annotationColor = palette[note.color] ? note.color : 'amber';
      const colors = document.createElement('div');
      colors.className = 'annotation-item__colors';
      colors.setAttribute('role', 'group');
      colors.setAttribute('aria-label', 'Cor desta marcação');
      for (const [color, label] of Object.entries(palette)) {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'annotation-color-choice';
        button.dataset.color = color;
        button.setAttribute('aria-label', label);
        button.setAttribute('aria-pressed', String((note.color || 'amber') === color));
        button.title = label;
        button.addEventListener('click', () => {
          note.color = color;
          quote.dataset.annotationColor = color;
          colors.querySelectorAll('button').forEach(choice => choice.setAttribute('aria-pressed', String(choice.dataset.color === color)));
          document.querySelectorAll(`mark[data-annotation-id="${note.id}"]`).forEach(mark => { mark.dataset.annotationColor = color; });
          persist();
        });
        colors.append(button);
      }
      const field = document.createElement('textarea');
      field.rows = 3;
      field.placeholder = 'Seu comentário…';
      field.setAttribute('aria-label', `Comentário sobre ${note.quote.slice(0, 55)}`);
      field.value = note.comment || '';
      field.addEventListener('input', () => {
        note.comment = field.value;
        persist();
        document.querySelectorAll(`mark[data-annotation-id="${note.id}"]`).forEach(mark => mark.classList.remove('annotation-mark--comment'));
        if (note.comment) [...document.querySelectorAll(`mark[data-annotation-id="${note.id}"]`)].at(-1)?.classList.add('annotation-mark--comment');
      });
      const actions = document.createElement('div');
      actions.className = 'annotation-item__actions';
      const jump = document.createElement('button');
      jump.type = 'button';
      jump.textContent = 'Ir ao trecho';
      jump.addEventListener('click', () => {
        const mark = document.querySelector(`mark[data-annotation-id="${note.id}"]`);
        if (mark) {
          if (!highlightsVisible) {
            highlightsVisible = true;
            try { localStorage.setItem(visibilityKey, '1'); } catch { /* A preferência vale nesta página. */ }
            updateVisibility();
          }
          mark.scrollIntoView({ behavior: 'smooth', block: 'center' });
          mark.classList.add('annotation-mark--flash');
          setTimeout(() => mark.classList.remove('annotation-mark--flash'), 1800);
        }
        else message('Trecho não localizado após a edição do texto. Seu comentário continua salvo.');
      });
      const remove = document.createElement('button');
      remove.type = 'button';
      remove.textContent = 'Excluir';
      remove.addEventListener('click', () => {
        if (!window.confirm('Excluir esta marcação e seu comentário?')) return;
        notes = notes.filter(entry => entry.id !== note.id);
        paint();
        renderList();
      });
      actions.append(jump, remove);
      item.append(chapter, quote, colors, field, actions);
      if (!locate(note)) {
        const missing = document.createElement('p');
        missing.className = 'annotation-item__missing';
        missing.textContent = 'Trecho não localizado nesta edição; comentário preservado.';
        item.append(missing);
      }
      list.append(item);
    }
  }
  function createNote(withComment) {
    if (!pending) return;
    const overlap = notes.some(n => n.blockId === pending.blockId && pending.start < n.end && pending.end > n.start);
    if (overlap) { message('Este trecho já tem uma marcação. Abra-a para comentar.'); toolbar.hidden = true; return; }
    const note = { ...pending, id: crypto.randomUUID?.() || String(Date.now()), comment: '', color: selectedColor, createdAt: new Date().toISOString() };
    notes.push(note);
    window.getSelection()?.removeAllRanges();
    toolbar.hidden = true;
    pending = null;
    paint();
    if (withComment) openPanel(note.id);
    else message('Trecho grifado. Clique nele para adicionar um comentário.');
  }

  function updateSelectedColor() {
    colorToggle.dataset.annotationColor = selectedColor;
    colorMenu.querySelectorAll('.annotation-color-choice').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.color === selectedColor)));
  }
  const colorOptions = root.querySelector('.annotation-color-options');
  for (const [color, label] of Object.entries(palette)) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'annotation-color-choice';
    button.dataset.color = color;
    button.setAttribute('aria-label', label);
    button.title = label;
    button.addEventListener('click', () => {
      selectedColor = color;
      try { localStorage.setItem(colorKey, color); } catch { /* A cor vale nesta página. */ }
      updateSelectedColor();
      colorMenu.hidden = true;
      colorToggle.setAttribute('aria-expanded', 'false');
      colorToggle.focus();
    });
    colorOptions.append(button);
  }
  updateSelectedColor();

  root.querySelectorAll('.annotation-toolbar button').forEach(button => button.addEventListener('pointerdown', event => event.preventDefault()));
  toolbar.querySelector('[data-action=highlight]').addEventListener('click', () => createNote(false));
  toolbar.querySelector('[data-action=comment]').addEventListener('click', () => createNote(true));
  toggle.addEventListener('click', () => panel.hidden ? openPanel() : closePanel());
  colorToggle.addEventListener('click', () => {
    const opening = colorMenu.hidden;
    colorMenu.hidden = !opening;
    colorToggle.setAttribute('aria-expanded', String(opening));
    helpMenu.hidden = true;
    helpToggle.setAttribute('aria-expanded', 'false');
  });
  helpToggle.addEventListener('click', () => {
    const opening = helpMenu.hidden;
    helpMenu.hidden = !opening;
    helpToggle.setAttribute('aria-expanded', String(opening));
    colorMenu.hidden = true;
    colorToggle.setAttribute('aria-expanded', 'false');
  });
  visibilityToggle.addEventListener('click', () => {
    highlightsVisible = !highlightsVisible;
    try { localStorage.setItem(visibilityKey, highlightsVisible ? '1' : '0'); }
    catch { message('A preferência de leitura não pôde ser salva neste navegador.'); }
    updateVisibility();
  });
  root.querySelector('.annotation-close').addEventListener('click', closePanel);
  document.addEventListener('pointerup', event => { if (!event.target.closest?.('#annotation-root')) setTimeout(updateToolbar, 50); });
  document.addEventListener('keyup', event => { if (!event.target.closest('#annotation-root')) setTimeout(updateToolbar, 0); });
  document.addEventListener('selectionchange', () => { if (window.getSelection()?.isCollapsed && !toolbar.matches(':hover')) toolbar.hidden = true; });
  document.addEventListener('click', event => {
    if (!event.target.closest?.('#annotation-root')) {
      colorMenu.hidden = true;
      colorToggle.setAttribute('aria-expanded', 'false');
      helpMenu.hidden = true;
      helpToggle.setAttribute('aria-expanded', 'false');
    }
    const mark = event.target.closest?.('mark.annotation-mark');
    if (!mark || !highlightsVisible) return;
    event.preventDefault();
    openPanel(mark.dataset.annotationId);
  }, true);
  document.addEventListener('keydown', event => { if (event.key === 'Escape') { toolbar.hidden = true; colorMenu.hidden = true; colorToggle.setAttribute('aria-expanded', 'false'); helpMenu.hidden = true; helpToggle.setAttribute('aria-expanded', 'false'); if (!panel.hidden) closePanel(); } });
  root.querySelector('[data-action=export]').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify({ article: slug, exportedAt: new Date().toISOString(), notes }, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${slug}-anotacoes.json`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
  root.querySelector('[data-action=import]').addEventListener('click', () => fileInput.click());
  fileInput.addEventListener('change', async () => {
    const file = fileInput.files?.[0];
    if (!file) return;
    try {
      const data = JSON.parse(await file.text());
      if (!Array.isArray(data.notes)) throw Error('Formato inválido');
      if (data.article && data.article !== slug) throw Error('Arquivo de outro artigo');
      const known = new Set(notes.map(n => n.id));
      const incoming = data.notes.filter(n => n && typeof n.id === 'string' && typeof n.quote === 'string' && typeof n.blockId === 'string' && !known.has(n.id)).map(n => ({ ...n, color: palette[n.color] ? n.color : 'amber' }));
      notes.push(...incoming);
      paint();
      renderList();
      message(`${incoming.length} anotações importadas.`);
    } catch { message('Não foi possível importar esse arquivo JSON.'); }
    fileInput.value = '';
  });
  window.addEventListener('storage', event => { if (event.key === storageKey) { try { notes = JSON.parse(event.newValue || '[]'); paint(); if (!panel.hidden) renderList(); } catch { /* ignora */ } } });
  updateVisibility();
  paint();
})();
