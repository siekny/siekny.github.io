/**
 * Korean learning page (korean-learning.html): KIIP word list, flashcards, quiz, write and match.
 *
 * Words come from assets/js/kiip-vocab.js; interface texts from assets/js/translations.js
 * (the kl_ keys). Stars, "known" marks, settings and best match times are kept in this
 * browser only (localStorage). Pronunciation uses the browser's own Korean voice.
 */
(function () {
  'use strict';

  const page = document.querySelector('.kl-page');
  if (!page || typeof KIIP_LEVELS === 'undefined') return;

  const ROUND_SIZE = 10;      // questions per quiz / write round
  const MATCH_PAIRS = 6;      // pairs per match game
  const PENALTY_MS = 1000;    // added to the match time for a wrong pair
  const STORE_PROGRESS = 'kiip-progress';
  const STORE_PREFS = 'kiip-prefs';
  const STORE_BEST = 'kiip-match-best';
  const DEFAULT_LEVEL = '4';

  /* ---------- Text helpers ---------- */

  const esc = s => String(s).replace(/[&<>"']/g, c =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const stripNotes = s => String(s).replace(/\([^)]*\)/g, ' ');

  // English answers: lower case, no accents, punctuation or notes, and no leading "to", "be", "a", "the".
  function normEn(s) {
    let out = stripNotes(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
      .replace(/['’`]/g, '').replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
    while (/^(to|be|a|an|the) ./.test(out)) out = out.replace(/^\S+ /, '');
    return out;
  }
  // Korean answers: letters and digits only (spaces and punctuation don't count).
  const normKo = s => stripNotes(s).replace(/[^\p{L}\p{N}]/gu, '');

  // All accepted English answers for a meaning such as "to see; to watch".
  function meanings(en) {
    const parts = stripNotes(en).split(/[;,]/).map(normEn).filter(Boolean);
    const whole = normEn(en);
    if (whole && !parts.includes(whole)) parts.push(whole);
    return parts;
  }

  // Khmer answers: no spaces, invisible joiners, punctuation or notes.
  const normKm = s => stripNotes(s).replace(/[\s\u200b\u200c\u200d\u2060\u17d4\u17d5\u17d6.,;:!?'"“”‘’]/g, '');
  const kmMeanings = km => (km ? stripNotes(km).split(/[;,]/).map(normKm).filter(Boolean) : []);

  function editDistance(a, b) {
    if (Math.abs(a.length - b.length) > 1) return 2;
    const row = Array.from({ length: b.length + 1 }, (_, j) => j);
    for (let i = 1; i <= a.length; i++) {
      let diag = row[0];
      row[0] = i;
      for (let j = 1; j <= b.length; j++) {
        const above = row[j];
        row[j] = Math.min(row[j] + 1, row[j - 1] + 1, diag + (a[i - 1] === b[j - 1] ? 0 : 1));
        diag = above;
      }
    }
    return row[b.length];
  }

  /* ---------- Words ---------- */

  const levels = [];
  const allWords = [];
  const byId = new Map();
  const failedFiles = [];

  // "Korean | English | Khmer" -> ['Korean', 'English', 'Khmer'] (missing parts are '').
  const splitParts = line => line.split('|').map(part => part.trim());
  function splitTriple(line) {
    const [ko = '', en = '', km = ''] = splitParts(line);
    return [ko, en, km];
  }

  // A word line, in one of these forms:
  //   Korean | English
  //   Korean | English | Khmer
  //   Korean | English | Korean example | English example
  //   Korean | English | Khmer | Korean example | English example | Khmer example
  function parseWordLine(line) {
    const p = splitParts(line);
    if (p.length >= 5) return { ko: p[0], en: p[1], km: p[2], ex: { ko: p[3], en: p[4] || '', km: p[5] || '' } };
    if (p.length === 4) return { ko: p[0], en: p[1], km: '', ex: { ko: p[2], en: p[3], km: '' } };
    return { ko: p[0] || '', en: p[1] || '', km: p[2] || '', ex: null };
  }

  // A lesson file: a title line ("1과: 한국 생활 적응 | English title | Khmer title"), then sections
  // that start with "[Korean | English | Khmer]". [어휘] holds the words; the others are shown as text.
  function parseLesson(text) {
    const lesson = { n: null, ko: '', en: '', km: '', words: [], sections: [] };
    let section = null;
    text.replace(/\r/g, '').split('\n').forEach(raw => {
      const line = raw.trim();
      if (!line || line.startsWith('#')) return;
      const head = line.match(/^\[(.+)\]$/);
      if (head) {
        const [ko, en, km] = splitTriple(head[1]);
        section = { ko, en, km, items: [] };
        if (ko === '어휘') section.words = true; else lesson.sections.push(section);
        return;
      }
      if (!lesson.ko) {
        const [ko, en, km] = splitTriple(line);
        const m = ko.match(/^(\d+)\s*과\s*[:：.]?\s*(.*)$/);
        lesson.n = m ? Number(m[1]) : null;
        lesson.ko = m ? m[2] : ko;
        lesson.en = en;
        lesson.km = km;
        return;
      }
      if (!section) section = { ko: '어휘', en: 'Vocabulary', km: '', words: true, items: [] };
      if (section.words) lesson.words.push(line);
      else {
        const [ko, en, km] = splitTriple(line);
        section.items.push({ ko, en, km });
      }
    });
    return lesson;
  }

  // Build levels, units and words. `files` maps a lesson file's path to its text.
  function buildData(files) {
    KIIP_LEVELS.forEach(L => {
      const level = { level: L.level, ko: L.ko, en: L.en, units: [] };
      L.units.forEach((u, i) => {
        const unit = { level, idx: i + 1, n: u.n, ko: u.ko, en: u.en, km: u.km || '', words: [], sections: [] };
        let lines = u.words ? u.words.split('\n') : [];
        if (u.file) {
          const text = files.get(u.file);
          if (text == null) {
            unit.ko = unit.ko || u.file.split('/').pop();
          } else {
            const lesson = parseLesson(text);
            unit.n = lesson.n != null ? lesson.n : u.n;
            unit.ko = lesson.ko || u.ko;
            unit.en = lesson.en || u.en || '';
            unit.km = lesson.km || unit.km;
            unit.sections = lesson.sections.filter(s => s.items.length);
            lines = lesson.words;
          }
        }
        lines.forEach(line => {
          if (!line.trim() || line.trim().startsWith('#')) return;
          const { ko, en, km, ex } = parseWordLine(line);
          const id = L.level + '.' + unit.idx + '.' + ko;
          if (!ko || !en || byId.has(id)) return;
          const word = { id, ko, en, km, unit, answers: meanings(en), answersKm: kmMeanings(km), ex: ex && ex.ko ? ex : null };
          unit.words.push(word);
          allWords.push(word);
          byId.set(id, word);
        });
        level.units.push(unit);
      });
      levels.push(level);
    });
  }

  // Read every lesson file named in kiip-vocab.js.
  function loadFiles() {
    const paths = [...new Set(KIIP_LEVELS.flatMap(L => L.units.map(u => u.file).filter(Boolean)))];
    const files = new Map();
    return Promise.all(paths.map(path =>
      fetch(path, { cache: 'no-cache' })
        .then(r => { if (!r.ok) throw new Error(r.status); return r.text(); })
        .then(text => { files.set(path, text); })
        .catch(err => { failedFiles.push(path); console.warn('Could not read ' + path, err); })
    )).then(() => files);
  }

  // Two words can't share a quiz question or a match board when they look like the same answer.
  const overlaps = (a, b) => a.ko === b.ko || a.answers.some(m => b.answers.includes(m)) ||
    a.answersKm.some(m => b.answersKm.includes(m));

  function checkAnswer(word, input, lang) {
    if (lang === 'ko') {
      const a = normKo(input);
      return !!a && a === normKo(word.ko);
    }
    // Meanings may be answered in Khmer (when the word has one) or in English.
    const k = normKm(input);
    if (k && word.answersKm.includes(k)) return true;
    const a = normEn(input);
    if (!a) return false;
    return word.answers.some(m => m === a || (m.length >= 6 && editDistance(m, a) <= 1));
  }

  /* ---------- Saved data ---------- */

  function load(key, fallback) {
    try {
      const value = JSON.parse(localStorage.getItem(key));
      return value && typeof value === 'object' ? value : fallback;
    } catch (e) {
      return fallback;
    }
  }
  function save(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* storage unavailable */ }
  }

  const progress = load(STORE_PROGRESS, {});
  const starred = new Set(Array.isArray(progress.starred) ? progress.starred : []);
  const known = new Set(Array.isArray(progress.known) ? progress.known : []);
  const saveProgress = () => save(STORE_PROGRESS, { starred: [...starred], known: [...known] });
  const best = load(STORE_BEST, {});

  /* ---------- Interface language ---------- */

  const lang = () => {
    const l = document.documentElement.lang;
    return l === 'ko' || l === 'km' ? l : 'en';
  };
  function t(key, vars) {
    const all = typeof i18n !== 'undefined' ? i18n : {};
    let s = (all[lang()] && all[lang()][key]) || (all.en && all.en[key]) || key;
    if (vars) s = s.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m));
    return s;
  }
  const num = n => Number(n).toLocaleString(lang() === 'ko' ? 'ko-KR' : 'en-US');
  const wordCount = n => (n === 1 ? t('kl_count_one') : t('kl_count', { n: num(n) }));

  /* ---------- State ---------- */

  const MODE_NAMES = ['cards', 'quiz', 'write', 'match'];
  function savedSiteLang() {
    try { return localStorage.getItem('lang'); } catch (e) { return null; }
  }
  const prefs = load(STORE_PREFS, {});
  const state = {
    level: prefs.level != null ? String(prefs.level) : DEFAULT_LEVEL,
    unit: prefs.unit != null ? String(prefs.unit) : 'all',
    show: ['all', 'starred', 'learning'].includes(prefs.show) ? prefs.show : 'all',
    mode: MODE_NAMES.includes(prefs.mode) ? prefs.mode : 'cards',
    dir: prefs.dir === 'en' ? 'en' : 'ko',
    mean: ['en', 'km'].includes(prefs.mean) ? prefs.mean : savedSiteLang() === 'km' ? 'km' : 'en',
    query: '',
  };
  const params = new URLSearchParams(location.search);
  if (params.has('level')) {
    state.level = params.get('level');
    state.unit = params.get('unit') || 'all';
  }

  const findLevel = v => levels.find(L => String(L.level) === String(v)) || null;
  function currentUnit() {
    const L = findLevel(state.level);
    return L && state.unit !== 'all' ? L.units[Number(state.unit) - 1] || null : null;
  }

  let set = [];          // the words currently selected
  let userActed = false; // focus fields only after the visitor has interacted

  function computeSet() {
    const L = findLevel(state.level);
    const U = currentUnit();
    let words = U ? U.words : L ? L.units.flatMap(u => u.words) : allWords;
    if (state.show === 'starred') words = words.filter(w => starred.has(w.id));
    else if (state.show === 'learning') words = words.filter(w => !known.has(w.id));
    const q = state.query.trim().toLowerCase();
    if (q) {
      const qKo = normKo(q);
      words = words.filter(w => w.en.toLowerCase().includes(q) || w.km.includes(q) || (qKo && normKo(w.ko).includes(qKo)));
    }
    set = words;
  }

  function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }
  // A random pick that puts words not marked as known first.
  function sample(words, n) {
    return shuffle(words.slice()).sort((a, b) => known.has(a.id) - known.has(b.id)).slice(0, n);
  }
  function distractors(word, k) {
    const pools = [set, word.unit.words, word.unit.level.units.flatMap(u => u.words), allWords];
    const out = [];
    for (const pool of pools) {
      const options = shuffle(pool.filter(x => !overlaps(x, word) && !out.some(o => overlaps(o, x))));
      while (out.length < k && options.length) {
        const x = options.pop();
        if (!out.some(o => overlaps(o, x))) out.push(x);
      }
      if (out.length >= k) break;
    }
    return out;
  }

  /* ---------- Elements ---------- */

  const el = {
    picker: page.querySelector('.kl-picker'),
    levels: page.querySelector('#kl-levels'),
    unit: page.querySelector('#kl-unit'),
    search: page.querySelector('#kl-search'),
    show: page.querySelector('#kl-show'),
    count: page.querySelector('#kl-count'),
    modes: page.querySelectorAll('[data-mode]'),
    dirs: page.querySelectorAll('[data-dir]'),
    means: page.querySelectorAll('[data-mean]'),
    stage: page.querySelector('#kl-stage'),
    list: page.querySelector('#kl-list'),
  };

  /* ---------- Shared pieces ---------- */

  const unitName = U => (U.n ? U.n + '과 ' : '') + U.ko;
  const unitPath = U => U.level.ko + ' · ' + unitName(U);
  // Meanings, example translations and titles follow the "Meanings in" switch;
  // anything without a Khmer text falls back to English.
  const useKm = obj => state.mean === 'km' && !!obj.km;
  const mean = obj => (useKm(obj) ? obj.km : obj.en);
  const meanLang = obj => (useKm(obj) ? 'km' : 'en');
  // 'ko' is the Korean side of a word; 'en' stands for its meaning side.
  const side = (w, l) => (l === 'ko' ? w.ko : mean(w));
  const sideLang = (w, l) => (l === 'ko' ? 'ko' : meanLang(w));
  const other = l => (l === 'ko' ? 'en' : 'ko');
  const wordText = (w, l, cls) => `<span class="${cls}" lang="${sideLang(w, l)}">${esc(side(w, l))}</span>`;

  function iconButton(act, label, icon, pressed) {
    const p = pressed === undefined ? '' : ` aria-pressed="${pressed}"`;
    return `<button type="button" class="kl-icon kl-icon--${act}" data-act="${act}"${p} aria-label="${esc(label)}" title="${esc(label)}"><i class="bi ${icon}" aria-hidden="true"></i></button>`;
  }
  const speakBtn = () => iconButton('speak', t('kl_speak'), 'bi-volume-up');
  const starBtn = w => iconButton('star', t('kl_star'), starred.has(w.id) ? 'bi-star-fill' : 'bi-star', starred.has(w.id));
  const knownBtn = w => iconButton('known', t('kl_mark_known'), known.has(w.id) ? 'bi-check-circle-fill' : 'bi-check-circle', known.has(w.id));

  function emptyHtml() {
    let key = 'kl_empty';
    if (!state.query && state.show === 'starred') key = 'kl_empty_starred';
    if (!state.query && state.show === 'learning') key = 'kl_empty_learning';
    return `<p class="kl-empty">${esc(t(key))}</p>`;
  }

  function rowHtml(w) {
    return `<li class="kl-word${known.has(w.id) ? ' is-known' : ''}" data-id="${esc(w.id)}">` +
      `<span class="kl-word-ko" lang="ko">${esc(w.ko)}</span>` +
      `<span class="kl-word-en" lang="${meanLang(w)}">${esc(mean(w))}</span>` +
      `<span class="kl-word-actions">${speakBtn()}${knownBtn(w)}${starBtn(w)}</span>` +
      (w.ex ? `<div class="kl-word-ex" data-say="${esc(w.ex.ko)}">` +
        `<div class="kl-ex-text"><p class="kl-ex-ko" lang="ko">${esc(w.ex.ko)}</p>` +
        (mean(w.ex) ? `<p class="kl-ex-en" lang="${meanLang(w.ex)}">${esc(mean(w.ex))}</p>` : '') + `</div>${speakBtn()}</div>` : '') +
      `</li>`;
  }

  // The example sentence as plain lines (used on the flashcard and after an answer).
  function exampleLines(w, tag) {
    if (!w.ex) return '';
    return `<${tag} class="kl-ex-ko" lang="ko">${esc(w.ex.ko)}</${tag}>` +
      (mean(w.ex) ? `<${tag} class="kl-ex-en" lang="${meanLang(w.ex)}">${esc(mean(w.ex))}</${tag}>` : '');
  }

  function resultHtml(score, total, missed) {
    const title = score === total ? t('kl_perfect') : t('kl_result', { c: num(score), n: num(total) });
    return `<div class="kl-result">
      <p class="kl-result-big">${num(score)}<small> / ${num(total)}</small></p>
      <h3>${esc(title)}</h3>
      ${missed.length ? `<h4>${esc(t('kl_missed'))}</h4><ul class="kl-words kl-words--compact">${missed.map(rowHtml).join('')}</ul>` : ''}
      <div class="kl-result-actions">
        ${missed.length ? `<button type="button" class="kl-btn kl-btn--primary" data-act="retry">${esc(t('kl_retry_missed'))}</button>` : ''}
        <button type="button" class="kl-btn${missed.length ? '' : ' kl-btn--primary'}" data-act="new">${esc(t('kl_new_round'))}</button>
      </div>
    </div>`;
  }

  function roundTop(i, total, score, answered) {
    const pct = Math.round(((i + (answered ? 1 : 0)) / total) * 100);
    return `<div class="kl-q-top"><span>${esc(t('kl_q_progress', { i: num(i + 1), n: num(total) }))}</span>` +
      `<span class="kl-q-score"><i class="bi bi-check-circle" aria-hidden="true"></i> ${num(score)}</span></div>` +
      `<div class="kl-bar" aria-hidden="true"><span style="width:${pct}%"></span></div>`;
  }

  function promptHtml(w, l) {
    return `<div class="kl-q-prompt" data-id="${esc(w.id)}">${wordText(w, l, 'kl-q-word kl-q-word--' + l)}${l === 'ko' ? speakBtn() : ''}</div>`;
  }

  const answerLine = w =>
    `<p class="kl-answer"><span lang="ko">${esc(w.ko)}</span> <span aria-hidden="true">—</span> <span lang="${meanLang(w)}">${esc(mean(w))}</span></p>` +
    (w.ex ? `<div class="kl-answer-ex">${exampleLines(w, 'p')}</div>` : '');

  let timer = null;
  const later = (fn, ms) => { clearTimeout(timer); timer = setTimeout(fn, ms); };
  function focusIn(selector) {
    const target = el.stage.querySelector(selector);
    if (!target || !userActed) return;
    // Don't pull the cursor out of the search box or a menu while the visitor uses it.
    const active = document.activeElement;
    if (active && !el.stage.contains(active) && /^(INPUT|SELECT|TEXTAREA)$/.test(active.tagName)) return;
    target.focus({ preventScroll: true });
  }

  /* ---------- Pronunciation ---------- */

  let koVoice = null;
  function pickVoice() {
    if (!('speechSynthesis' in window)) {
      page.classList.add('kl-no-tts');
      return;
    }
    const voices = window.speechSynthesis.getVoices();
    koVoice = voices.find(v => /^ko([-_]|$)/i.test(v.lang)) || null;
    // Hide the speaker buttons when the browser has voices but none for Korean.
    page.classList.toggle('kl-no-tts', voices.length > 0 && !koVoice);
  }
  function speak(text) {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(stripNotes(text).trim());
    u.lang = 'ko-KR';
    if (koVoice) u.voice = koVoice;
    u.rate = 0.9;
    window.speechSynthesis.speak(u);
  }

  /* ---------- Flashcards ---------- */

  const cards = {
    order: [], pos: 0, flipped: false, shuffled: false,

    start() {
      this.order = set.slice();
      if (this.shuffled) shuffle(this.order);
      this.pos = 0;
      this.flipped = false;
      this.render();
    },

    progressHtml() {
      const k = set.filter(w => known.has(w.id)).length;
      const pct = set.length ? Math.round((k / set.length) * 100) : 0;
      const label = t('kl_known_of', { k: num(k), n: num(set.length) });
      return `<div class="kl-bar kl-bar--known" role="progressbar" aria-valuemin="0" aria-valuemax="${set.length}" aria-valuenow="${k}" aria-label="${esc(label)}"><span style="width:${pct}%"></span></div>` +
        `<p class="kl-progress-text">${esc(label)}</p>`;
    },
    renderProgress() {
      const box = el.stage.querySelector('.kl-progress');
      if (box) box.innerHTML = this.progressHtml();
    },

    render() {
      if (!set.length) { el.stage.innerHTML = emptyHtml(); return; }
      if (this.pos >= this.order.length) { this.renderDone(); return; }
      const w = this.order[this.pos];
      const front = state.dir;
      const back = other(front);
      el.stage.innerHTML = `
        <div class="kl-flash">
          <div class="kl-flash-top" data-id="${esc(w.id)}">
            <span class="kl-flash-unit" lang="ko">${esc(unitPath(w.unit))}</span>
            <span class="kl-flash-tools">
              ${iconButton('shuffle', t('kl_shuffle'), 'bi-shuffle', this.shuffled)}${speakBtn()}${knownBtn(w)}${starBtn(w)}
            </span>
          </div>
          <button type="button" class="kl-card${this.flipped ? ' is-flipped' : ''}" data-act="flip" title="${esc(t('kl_flip'))}">
            <span class="kl-card-inner">
              <span class="kl-card-face kl-card-front"${this.flipped ? ' aria-hidden="true"' : ''}>${wordText(w, front, 'kl-card-text kl-card-text--' + front)}</span>
              <span class="kl-card-face kl-card-back"${this.flipped ? '' : ' aria-hidden="true"'}>${wordText(w, back, 'kl-card-text kl-card-text--' + back)}${w.ex ? `<span class="kl-card-ex">${exampleLines(w, 'span')}</span>` : ''}</span>
            </span>
          </button>
          <div class="kl-flash-nav">
            <button type="button" class="kl-round" data-act="prev" aria-label="${esc(t('kl_prev'))}"${this.pos === 0 ? ' disabled' : ''}><i class="bi bi-arrow-left" aria-hidden="true"></i></button>
            <span class="kl-flash-pos">${num(this.pos + 1)} / ${num(this.order.length)}</span>
            <button type="button" class="kl-round" data-act="next" aria-label="${esc(t('kl_next'))}"><i class="bi bi-arrow-right" aria-hidden="true"></i></button>
          </div>
          <div class="kl-flash-rate">
            <button type="button" class="kl-btn kl-btn--learning" data-act="rate-learning"><i class="bi bi-x-lg" aria-hidden="true"></i> ${esc(t('kl_learning'))}</button>
            <button type="button" class="kl-btn kl-btn--know" data-act="rate-know"><i class="bi bi-check-lg" aria-hidden="true"></i> ${esc(t('kl_know'))}</button>
          </div>
          <div class="kl-progress">${this.progressHtml()}</div>
          <p class="kl-hint">${esc(t('kl_flip_hint'))}</p>
        </div>`;
    },

    renderDone() {
      const left = set.filter(w => !known.has(w.id)).length;
      el.stage.innerHTML = `
        <div class="kl-result">
          <p class="kl-result-icon" aria-hidden="true"><i class="bi bi-flag-fill"></i></p>
          <h3>${esc(t('kl_cards_done', { n: num(this.order.length) }))}</h3>
          <div class="kl-progress">${this.progressHtml()}</div>
          <div class="kl-result-actions">
            ${left && state.show !== 'learning' ? `<button type="button" class="kl-btn kl-btn--primary" data-act="study-learning">${esc(t('kl_study_learning', { n: num(left) }))}</button>` : ''}
            <button type="button" class="kl-btn${left && state.show !== 'learning' ? '' : ' kl-btn--primary'}" data-act="restart">${esc(t('kl_start_over'))}</button>
          </div>
        </div>`;
    },

    flip() {
      const card = el.stage.querySelector('.kl-card');
      if (!card) return;
      this.flipped = !this.flipped;
      card.classList.toggle('is-flipped', this.flipped);
      card.querySelector('.kl-card-front').toggleAttribute('aria-hidden', this.flipped);
      card.querySelector('.kl-card-back').toggleAttribute('aria-hidden', !this.flipped);
    },

    go(step) {
      const pos = this.pos + step;
      if (pos < 0 || pos > this.order.length) return;
      this.pos = pos;
      this.flipped = false;
      this.render();
    },

    rate(isKnown) {
      const w = this.order[this.pos];
      if (!w) return;
      if (isKnown) known.add(w.id); else known.delete(w.id);
      saveProgress();
      updateMarks(w);
      this.go(1);
    },

    onAction(act) {
      if (act === 'flip') this.flip();
      else if (act === 'prev') this.go(-1);
      else if (act === 'next') this.go(1);
      else if (act === 'rate-know') this.rate(true);
      else if (act === 'rate-learning') this.rate(false);
      else if (act === 'shuffle') { this.shuffled = !this.shuffled; this.start(); }
      else if (act === 'restart') refresh();
      else if (act === 'study-learning') { state.show = 'learning'; el.show.value = 'learning'; refresh(); }
    },

    onKey(e) {
      if (e.key === ' ' || e.key === 'ArrowUp' || e.key === 'ArrowDown') { e.preventDefault(); this.flip(); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); this.go(-1); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); this.go(1); }
    },
  };

  /* ---------- Quiz (multiple choice) ---------- */

  const quiz = {
    qs: [], i: 0, score: 0, missed: [], picked: null, done: false,

    start(words) {
      const pool = words && words.length ? shuffle(words.slice()) : sample(set, ROUND_SIZE);
      this.qs = pool.map(w => ({ w, opts: shuffle([w].concat(distractors(w, 3))) }));
      this.i = 0; this.score = 0; this.missed = []; this.picked = null; this.done = false;
      this.render();
    },

    render() {
      if (!this.qs.length) { el.stage.innerHTML = emptyHtml(); return; }
      if (this.done) { el.stage.innerHTML = resultHtml(this.score, this.qs.length, this.missed); return; }
      const q = this.qs[this.i];
      const pl = state.dir;
      const al = other(pl);
      const answered = this.picked !== null;
      const right = answered && q.opts[this.picked] === q.w;
      const options = q.opts.map((o, k) => {
        let cls = 'kl-option';
        if (answered && o === q.w) cls += ' is-correct';
        else if (answered && k === this.picked) cls += ' is-wrong';
        return `<button type="button" class="${cls}" data-act="pick" data-k="${k}"${answered ? ' disabled' : ''}>` +
          `<span class="kl-key" aria-hidden="true">${k + 1}</span>${wordText(o, al, 'kl-option-text')}</button>`;
      }).join('');
      let feedback = '';
      if (answered && right) {
        feedback = `<p class="kl-good"><i class="bi bi-check-circle-fill" aria-hidden="true"></i> ${esc(t('kl_correct'))}</p>`;
      } else if (answered) {
        feedback = `<p class="kl-bad"><i class="bi bi-x-circle-fill" aria-hidden="true"></i> ${esc(t('kl_wrong'))}</p>${answerLine(q.w)}` +
          `<button type="button" class="kl-btn kl-btn--primary" data-act="continue">${esc(t('kl_continue'))}</button>`;
      }
      el.stage.innerHTML = `
        <div class="kl-q">
          ${roundTop(this.i, this.qs.length, this.score, answered)}
          ${promptHtml(q.w, pl)}
          <p class="kl-q-ask">${esc(t(al === 'en' ? 'kl_q_choose_en' : 'kl_q_choose_ko'))}</p>
          <div class="kl-options">${options}</div>
          <div class="kl-feedback" aria-live="polite">${feedback}</div>
        </div>`;
      if (answered && !right) focusIn('[data-act="continue"]');
    },

    pick(k) {
      if (this.done || this.picked !== null || !this.qs[this.i] || !this.qs[this.i].opts[k]) return;
      const q = this.qs[this.i];
      this.picked = k;
      const right = q.opts[k] === q.w;
      if (right) this.score++; else this.missed.push(q.w);
      this.render();
      if (right) later(() => this.next(), 900);
    },

    next() {
      clearTimeout(timer);
      this.i++;
      this.picked = null;
      if (this.i >= this.qs.length) this.done = true;
      this.render();
    },

    onAction(act, btn) {
      if (act === 'pick') this.pick(Number(btn.dataset.k));
      else if (act === 'continue') this.next();
      else if (act === 'retry') this.start(this.missed.slice());
      else if (act === 'new') this.start();
    },

    onKey(e) {
      if (/^[1-4]$/.test(e.key)) { e.preventDefault(); this.pick(Number(e.key) - 1); }
      else if (e.key === 'Enter' && this.picked !== null && !this.done) { e.preventDefault(); this.next(); }
    },
  };

  /* ---------- Write (type the answer) ---------- */

  const write = {
    qs: [], i: 0, score: 0, missed: [], result: null, done: false,

    start(words) {
      this.qs = words && words.length ? shuffle(words.slice()) : sample(set, ROUND_SIZE);
      this.i = 0; this.score = 0; this.missed = []; this.result = null; this.done = false;
      this.render();
    },

    render() {
      if (!this.qs.length) { el.stage.innerHTML = emptyHtml(); return; }
      if (this.done) { el.stage.innerHTML = resultHtml(this.score, this.qs.length, this.missed); return; }
      const w = this.qs[this.i];
      const pl = state.dir;
      const al = other(pl);
      const r = this.result;
      let feedback = '';
      if (r && r.ok) {
        feedback = `<p class="kl-good"><i class="bi bi-check-circle-fill" aria-hidden="true"></i> ${esc(t('kl_correct'))}</p>${answerLine(w)}`;
      } else if (r) {
        feedback = `<p class="kl-bad"><i class="bi bi-x-circle-fill" aria-hidden="true"></i> ${esc(t('kl_wrong'))}</p>${answerLine(w)}` +
          (r.input ? `<p class="kl-yours">${esc(t('kl_w_you'))}: <span lang="${sideLang(w, al)}">${esc(r.input)}</span></p>` : '') +
          `<div class="kl-result-actions">` +
          `<button type="button" class="kl-btn kl-btn--primary" data-act="continue">${esc(t('kl_continue'))}</button>` +
          (r.input ? `<button type="button" class="kl-btn" data-act="override">${esc(t('kl_w_override'))}</button>` : '') +
          `</div>`;
      }
      const typeKm = al !== 'ko' && useKm(w);
      const label = t(al === 'ko' ? 'kl_w_type_ko' : typeKm ? 'kl_w_type_km' : 'kl_w_type_en');
      el.stage.innerHTML = `
        <div class="kl-q">
          ${roundTop(this.i, this.qs.length, this.score, !!r)}
          ${promptHtml(w, pl)}
          <p class="kl-q-ask" id="kl-write-label">${esc(label)}</p>
          <form class="kl-write" autocomplete="off" novalidate>
            <input id="kl-answer" class="kl-input${r ? (r.ok ? ' is-correct' : ' is-wrong') : ''}" type="text" lang="${sideLang(w, al)}"
              aria-labelledby="kl-write-label" placeholder="${esc(t(al === 'ko' ? 'kl_w_ph_ko' : typeKm ? 'kl_w_ph_km' : 'kl_w_ph_en'))}"
              autocapitalize="off" autocorrect="off" spellcheck="false" value="${r ? esc(r.input) : ''}"${r ? ' readonly' : ''}>
            ${r ? '' : `<button type="submit" class="kl-btn kl-btn--primary">${esc(t('kl_w_check'))}</button>
              <button type="button" class="kl-btn" data-act="dontknow">${esc(t('kl_w_dontknow'))}</button>`}
          </form>
          <div class="kl-feedback" aria-live="polite">${feedback}</div>
        </div>`;
      if (!r) focusIn('#kl-answer');
      else if (!r.ok) focusIn('[data-act="continue"]');
    },

    check() {
      if (this.result || this.done) return;
      const input = el.stage.querySelector('#kl-answer');
      const value = input ? input.value.trim() : '';
      if (!value) return;
      const w = this.qs[this.i];
      const ok = checkAnswer(w, value, other(state.dir));
      this.result = { ok, input: value };
      if (ok) this.score++; else this.missed.push(w);
      this.render();
      if (ok) later(() => this.next(), 1100);
    },

    giveUp() {
      if (this.result || this.done) return;
      this.result = { ok: false, input: '' };
      this.missed.push(this.qs[this.i]);
      this.render();
    },

    override() {
      const w = this.qs[this.i];
      if (!this.result || this.result.ok) return;
      this.score++;
      this.missed = this.missed.filter(x => x !== w);
      this.next();
    },

    next() {
      clearTimeout(timer);
      this.i++;
      this.result = null;
      if (this.i >= this.qs.length) this.done = true;
      this.render();
    },

    onAction(act) {
      if (act === 'dontknow') this.giveUp();
      else if (act === 'continue') this.next();
      else if (act === 'override') this.override();
      else if (act === 'retry') this.start(this.missed.slice());
      else if (act === 'new') this.start();
    },

    onKey(e) {
      if (e.key === 'Enter' && this.result && !this.done) { e.preventDefault(); this.next(); }
    },
  };

  /* ---------- Match ---------- */

  const match = {
    phase: 'intro', tiles: [], sel: null, t0: 0, penalty: 0, elapsed: 0, tick: null, newBest: false,

    key() { return state.level + '|' + state.unit; },
    now() { return performance.now() - this.t0 + this.penalty; },
    fmt(ms) { return t('kl_seconds', { t: (ms / 1000).toFixed(1) }); },

    start() {
      this.stop();
      this.phase = 'intro';
      this.render();
    },
    stop() { clearInterval(this.tick); this.tick = null; },

    play() {
      const pairs = [];
      for (const w of sample(set, set.length)) {
        if (!pairs.some(p => overlaps(p, w))) pairs.push(w);
        if (pairs.length === MATCH_PAIRS) break;
      }
      if (pairs.length < 2) { this.phase = 'few'; this.render(); return; }
      this.tiles = shuffle(pairs.flatMap(w => [{ w, l: 'ko', done: false }, { w, l: 'en', done: false }]));
      this.sel = null;
      this.penalty = 0;
      this.t0 = performance.now();
      this.phase = 'play';
      this.render();
      this.stop();
      this.tick = setInterval(() => {
        const clock = el.stage.querySelector('.kl-clock');
        if (clock) clock.textContent = this.fmt(this.now());
      }, 100);
    },

    render() {
      if (!set.length) { el.stage.innerHTML = emptyHtml(); return; }
      const bestMs = best[this.key()];
      const bestLine = bestMs ? `<p class="kl-best"><i class="bi bi-trophy" aria-hidden="true"></i> ${esc(t('kl_m_best', { t: this.fmt(bestMs) }))}</p>` : '';
      if (this.phase === 'intro' || this.phase === 'few') {
        el.stage.innerHTML = `
          <div class="kl-result">
            <p class="kl-result-icon" aria-hidden="true"><i class="bi bi-grid-3x2-gap-fill"></i></p>
            <p>${esc(t('kl_m_intro'))}</p>
            ${bestLine}
            ${this.phase === 'few' ? `<p class="kl-empty">${esc(t('kl_m_few'))}</p>` : ''}
            <div class="kl-result-actions"><button type="button" class="kl-btn kl-btn--primary" data-act="play">${esc(t('kl_m_start'))}</button></div>
          </div>`;
        return;
      }
      if (this.phase === 'done') {
        el.stage.innerHTML = `
          <div class="kl-result">
            <p class="kl-result-big">${esc(this.fmt(this.elapsed))}</p>
            <h3>${esc(this.newBest ? t('kl_m_newbest') : t('kl_m_done'))}</h3>
            ${this.newBest ? '' : bestLine}
            <div class="kl-result-actions"><button type="button" class="kl-btn kl-btn--primary" data-act="play">${esc(t('kl_m_again'))}</button></div>
          </div>`;
        return;
      }
      el.stage.innerHTML = `
        <div class="kl-match">
          <div class="kl-match-top">
            <span class="kl-clock">${esc(this.fmt(this.now()))}</span>
            <button type="button" class="kl-link" data-act="quit">${esc(t('kl_m_quit'))}</button>
          </div>
          <div class="kl-tiles">${this.tiles.map((tile, k) =>
            `<button type="button" class="kl-tile${tile.done ? ' is-done' : ''}" data-act="tile" data-k="${k}" aria-pressed="${this.sel === k}"${tile.done ? ' disabled' : ''}>` +
            `${wordText(tile.w, tile.l, 'kl-tile-text kl-tile-text--' + tile.l)}</button>`).join('')}
          </div>
        </div>`;
    },

    tileEl(k) { return el.stage.querySelector('.kl-tile[data-k="' + k + '"]'); },
    paintSelection() {
      el.stage.querySelectorAll('.kl-tile').forEach(b => b.setAttribute('aria-pressed', String(Number(b.dataset.k) === this.sel)));
    },

    tap(k) {
      const tile = this.tiles[k];
      if (this.phase !== 'play' || !tile || tile.done) return;
      if (this.sel === null || this.sel === k || this.tiles[this.sel].l === tile.l) {
        this.sel = this.sel === k ? null : k;
        this.paintSelection();
        return;
      }
      const first = this.sel;
      const pair = this.tiles[first];
      this.sel = null;
      if (pair.w === tile.w) {
        pair.done = tile.done = true;
        [first, k].forEach(i => {
          const b = this.tileEl(i);
          if (b) { b.classList.add('is-done'); b.disabled = true; }
        });
        if (this.tiles.every(x => x.done)) this.finish();
      } else {
        this.penalty += PENALTY_MS;
        [first, k].forEach(i => {
          const b = this.tileEl(i);
          if (!b) return;
          b.classList.remove('is-wrong');
          void b.offsetWidth; // restart the shake animation
          b.classList.add('is-wrong');
          setTimeout(() => b.classList.remove('is-wrong'), 450);
        });
      }
      this.paintSelection();
    },

    finish() {
      this.stop();
      this.elapsed = this.now();
      const key = this.key();
      this.newBest = !best[key] || this.elapsed < best[key];
      if (this.newBest) { best[key] = Math.round(this.elapsed); save(STORE_BEST, best); }
      this.phase = 'done';
      later(() => this.render(), 350);
    },

    onAction(act, btn) {
      if (act === 'play') this.play();
      else if (act === 'tile') this.tap(Number(btn.dataset.k));
      else if (act === 'quit') this.start();
    },
  };

  const modes = { cards, quiz, write, match };

  /* ---------- Picker, word list and page updates ---------- */

  function renderLevels() {
    const chips = [{ v: 'all', main: t('kl_level_all'), sub: wordCount(allWords.length), ko: false }]
      .concat(levels.map(L => ({ v: String(L.level), main: L.ko, sub: t('kl_level_n', { n: L.level }), ko: true })));
    el.levels.innerHTML = chips.map(c =>
      `<button type="button" class="kl-chip" data-level="${c.v}" aria-pressed="${state.level === c.v}">` +
      `<span class="kl-chip-main"${c.ko ? ' lang="ko"' : ''}>${esc(c.main)}</span><span class="kl-chip-sub">${esc(c.sub)}</span></button>`).join('');
  }

  function renderUnits() {
    const L = findLevel(state.level);
    const options = [`<option value="all">${esc(t('kl_unit_all'))}</option>`];
    if (L) {
      L.units.forEach(U => {
        const label = unitName(U) + (lang() === 'ko' && state.mean === 'en' ? '' : ' · ' + mean(U));
        options.push(`<option value="${U.idx}">${esc(label)}</option>`);
      });
    }
    el.unit.innerHTML = options.join('');
    el.unit.disabled = !L;
    el.unit.value = L ? state.unit : 'all';
  }

  function renderCount() {
    el.count.textContent = wordCount(set.length);
  }

  // Example sentences, notes and other sections from a lesson file, Korean then English.
  function sectionsHtml(unit) {
    if (state.show !== 'all' || !unit.sections.length) return '';
    const q = state.query.trim().toLowerCase();
    const qKo = normKo(q);
    return unit.sections.map(section => {
      const items = q
        ? section.items.filter(it => it.en.toLowerCase().includes(q) || it.km.includes(q) || (qKo && normKo(it.ko).includes(qKo)))
        : section.items;
      if (!items.length) return '';
      return `<div class="kl-extra">
          <h4><span lang="ko">${esc(section.ko)}</span>${mean(section) ? ` <small lang="${meanLang(section)}">${esc(mean(section))}</small>` : ''}</h4>
          <ul class="kl-sentences">${items.map(it => `
            <li class="kl-sentence" data-say="${esc(it.ko)}">
              <div class="kl-sentence-text">
                <p class="kl-sentence-ko" lang="ko">${esc(it.ko)}</p>
                ${mean(it) ? `<p class="kl-sentence-en" lang="${meanLang(it)}">${esc(mean(it))}</p>` : ''}
              </div>
              ${speakBtn()}
            </li>`).join('')}
          </ul>
        </div>`;
    }).join('');
  }

  function renderList() {
    // Browsers don't let a page opened from disk (file://) read other files, so say how to preview it.
    const failed = !failedFiles.length ? ''
      : location.protocol === 'file:'
        ? `<p class="kl-empty kl-load-error">${esc(t('kl_load_error_file'))}</p>`
        : `<p class="kl-empty kl-load-error">${esc(t('kl_load_error'))} <code>${failedFiles.map(esc).join(', ')}</code></p>`;
    if (!set.length) { el.list.innerHTML = failed + emptyHtml(); return; }
    const groups = [];
    let group = null;
    set.forEach(w => {
      if (!group || group.unit !== w.unit) groups.push(group = { unit: w.unit, words: [] });
      group.words.push(w);
    });
    const oneUnit = !!currentUnit();
    el.list.innerHTML = failed + groups.map(g => `
      <section class="kl-group">
        <div class="kl-group-head">
          <h3><span lang="ko">${esc(unitPath(g.unit))}</span> <small lang="${meanLang(g.unit)}">${esc(mean(g.unit))}</small></h3>
          <span class="kl-group-count">${esc(wordCount(g.words.length))}</span>
          ${oneUnit ? '' : `<button type="button" class="kl-link" data-study="${g.unit.level.level}.${g.unit.idx}">${esc(t('kl_study_unit'))} <i class="bi bi-arrow-right" aria-hidden="true"></i></button>`}
        </div>
        <ul class="kl-words">${g.words.map(rowHtml).join('')}</ul>
        ${sectionsHtml(g.unit)}
      </section>`).join('');
  }

  // Refresh the star and "known" buttons of one word wherever it is shown.
  function updateMarks(w) {
    page.querySelectorAll('[data-id="' + CSS.escape(w.id) + '"]').forEach(holder => {
      const isKnown = known.has(w.id);
      const isStarred = starred.has(w.id);
      holder.classList.toggle('is-known', isKnown);
      const k = holder.querySelector('[data-act="known"]');
      if (k) { k.setAttribute('aria-pressed', String(isKnown)); k.firstElementChild.className = 'bi ' + (isKnown ? 'bi-check-circle-fill' : 'bi-check-circle'); }
      const s = holder.querySelector('[data-act="star"]');
      if (s) { s.setAttribute('aria-pressed', String(isStarred)); s.firstElementChild.className = 'bi ' + (isStarred ? 'bi-star-fill' : 'bi-star'); }
    });
    if (state.mode === 'cards') cards.renderProgress();
  }

  function toggleMark(store, w) {
    if (store.has(w.id)) store.delete(w.id); else store.add(w.id);
    saveProgress();
    updateMarks(w);
  }

  function savePrefs() {
    save(STORE_PREFS, { level: state.level, unit: state.unit, show: state.show, mode: state.mode, dir: state.dir, mean: state.mean });
  }

  function syncUrl() {
    const p = new URLSearchParams();
    if (state.level !== 'all') {
      p.set('level', state.level);
      if (state.unit !== 'all') p.set('unit', state.unit);
    }
    const q = p.toString();
    const url = location.pathname + (q ? '?' + q : '') + location.hash;
    if (url !== location.pathname + location.search + location.hash) history.replaceState(null, '', url);
  }

  function stopTimers() {
    clearTimeout(timer);
    match.stop();
  }

  function startMode() {
    stopTimers();
    el.modes.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.mode === state.mode)));
    el.dirs.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.dir === state.dir)));
    el.means.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.mean === state.mean)));
    modes[state.mode].start();
  }

  function refresh() {
    computeSet();
    renderLevels();
    renderUnits();
    renderCount();
    renderList();
    startMode();
    savePrefs();
    syncUrl();
  }

  // Interface language changed: redraw the texts made here (translations.js does the rest).
  function onLanguage() {
    renderLevels();
    renderUnits();
    renderCount();
    renderList();
    modes[state.mode].render();
  }

  /* ---------- Events ---------- */

  page.addEventListener('click', e => {
    const btn = e.target.closest('button');
    if (!btn || !page.contains(btn)) return;
    userActed = true;

    if (btn.dataset.level !== undefined) {
      if (state.level === btn.dataset.level) return;
      state.level = btn.dataset.level;
      state.unit = 'all';
      refresh();
      return;
    }
    if (btn.dataset.mode) {
      state.mode = btn.dataset.mode;
      savePrefs();
      startMode();
      return;
    }
    if (btn.dataset.dir) {
      state.dir = btn.dataset.dir;
      savePrefs();
      el.dirs.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.dir === state.dir)));
      if (state.mode === 'cards') { cards.flipped = false; cards.render(); } else startMode();
      return;
    }
    if (btn.dataset.mean) {
      state.mean = btn.dataset.mean;
      savePrefs();
      el.means.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.mean === state.mean)));
      renderUnits();
      renderList();
      modes[state.mode].render();
      return;
    }
    if (btn.dataset.study) {
      const [level, unit] = btn.dataset.study.split('.');
      Object.assign(state, { level, unit, show: 'all', query: '' });
      el.search.value = '';
      el.show.value = 'all';
      refresh();
      el.picker.scrollIntoView({ block: 'start' });
      return;
    }

    const act = btn.dataset.act;
    if (!act) return;
    const holder = btn.closest('[data-id]');
    const word = holder ? byId.get(holder.dataset.id) : null;
    if (act === 'speak') {
      const sentence = btn.closest('[data-say]');
      if (sentence) speak(sentence.dataset.say); else if (word) speak(word.ko);
      return;
    }
    if (act === 'star' && word) { toggleMark(starred, word); return; }
    if (act === 'known' && word) { toggleMark(known, word); return; }

    const mode = modes[state.mode];
    if (mode.onAction) mode.onAction(act, btn);
    // A keyboard press re-draws the panel; put focus back on the same control.
    if (e.detail === 0 && !el.stage.contains(document.activeElement)) {
      const again = el.stage.querySelector('[data-act="' + act + '"]:not([disabled])');
      if (again) again.focus({ preventScroll: true });
    }
  });

  page.addEventListener('submit', e => {
    if (!e.target.classList.contains('kl-write')) return;
    e.preventDefault();
    userActed = true;
    // Wait one tick so a Korean syllable still being typed is committed first.
    setTimeout(() => write.check(), 0);
  });

  el.unit.addEventListener('change', () => { state.unit = el.unit.value; refresh(); });
  el.show.addEventListener('change', () => { state.show = el.show.value; refresh(); });

  let searchTimer = null;
  el.search.addEventListener('input', () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => { state.query = el.search.value; refresh(); }, 200);
  });

  document.addEventListener('keydown', e => {
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey || e.isComposing) return;
    const target = e.target;
    if (/^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName) || target.isContentEditable) return;
    // Enter and Space on a focused button or link press that control.
    if ((target.tagName === 'BUTTON' || target.tagName === 'A') && (e.key === 'Enter' || e.key === ' ')) return;
    const box = el.stage.getBoundingClientRect();
    if (box.bottom < 0 || box.top > window.innerHeight) return;
    const mode = modes[state.mode];
    if (mode.onKey) { userActed = true; mode.onKey(e); }
  });

  /* ---------- Start ---------- */

  function init() {
    if (state.level !== 'all' && !findLevel(state.level)) state.level = DEFAULT_LEVEL;
    const L = findLevel(state.level);
    const u = Number(state.unit);
    if (!L || !(u >= 1 && u <= L.units.length)) state.unit = 'all';
    el.show.value = state.show;

    pickVoice();
    if ('speechSynthesis' in window && window.speechSynthesis.addEventListener) {
      window.speechSynthesis.addEventListener('voiceschanged', pickVoice);
    }

    refresh();
    new MutationObserver(onLanguage).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  }

  // Read the lesson files first, then build the words and draw the page.
  const filesReady = loadFiles();
  function start() {
    filesReady.then(files => { buildData(files); init(); });
  }

  // translations.js applies the saved language on DOMContentLoaded; start right after it.
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
