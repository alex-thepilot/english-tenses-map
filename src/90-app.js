/* ═══════════════════════════════════════════════════════════
   ТРЕНАЖЁР · один компонент на все блоки заданий
   Показывает по одному вопросу. После ответа — разбор:
   почему верный вариант верный и чем плох выбранный.
   ═══════════════════════════════════════════════════════════ */
function makeQuiz(root, questions, opts) {
  opts = opts || {};
  const title = opts.title || 'Проверь себя';
  let i = 0, score = 0, answered = false;

  root.innerHTML = `
    <div class="drill__top">
      <span class="eyebrow" data-r="num"></span>
      <div class="drill__bar"><i data-r="bar"></i></div>
      <span class="drill__score" data-r="score"></span>
    </div>
    <div class="drill__body">
      <div class="qz__q" data-r="q"></div>
      <div class="qz__opts" data-r="opts"></div>
      <div class="qz__fb" data-r="fb"></div>
      <div class="qz__nav">
        <button class="btn" data-r="next" hidden>Дальше →</button>
        <button class="btn ghost" data-r="again" hidden>Пройти заново</button>
        <span class="qz__done" data-r="done"></span>
      </div>
    </div>`;

  const el = {};
  root.querySelectorAll('[data-r]').forEach(n => el[n.dataset.r] = n);

  function render() {
    const q = questions[i];
    answered = false;
    el.num.textContent = `${title} · ${i + 1} / ${questions.length}`;
    el.bar.style.width = (i / questions.length * 100) + '%';
    el.score.textContent = `${score} верно`;
    el.q.innerHTML = q.s.split('___').join('<u></u>');
    /* в данных верный вариант может стоять где угодно — порядок на экране каждый раз новый,
       а в data-k остаётся номер варианта в задании */
    const order = q.o.map((o, k) => k);
    for (let n = order.length - 1; n > 0; n--) {
      const m = Math.floor(Math.random() * (n + 1));
      [order[n], order[m]] = [order[m], order[n]];
    }
    el.opts.innerHTML = order.map(k => `<button data-k="${k}">${q.o[k].t}</button>`).join('');
    el.fb.innerHTML = '';
    el.next.hidden = true;
    el.again.hidden = true;
    el.done.textContent = '';
  }

  el.opts.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b || answered) return;
    answered = true;

    const q = questions[i], pick = +b.dataset.k;
    const right = q.o.findIndex(o => o.ok);
    [...el.opts.children].forEach(btn => {
      const k = +btn.dataset.k;
      btn.disabled = true;
      if (k === right) btn.classList.add('right');
      else if (k === pick) btn.classList.add('wrong');
    });

    const rows = [];
    if (pick !== right) {
      rows.push(`<div class="qz__row bad"><b>✗ ${q.o[pick].t}</b><span>${q.o[pick].w}</span></div>`);
    } else {
      score++;
    }
    rows.push(`<div class="qz__row good"><b>✓ ${q.o[right].t}</b><span>${q.o[right].w}</span></div>`);
    el.fb.innerHTML = rows.join('');

    el.score.textContent = `${score} верно`;
    el.bar.style.width = ((i + 1) / questions.length * 100) + '%';

    if (i < questions.length - 1) {
      el.next.hidden = false;
    } else {
      el.again.hidden = false;
      const pct = score / questions.length;
      el.done.innerHTML = `<b>Итог: ${score} из ${questions.length}.</b> ` + (
        pct >= 0.9 ? 'Тема закрыта — можно идти дальше.' :
        pct >= 0.7 ? 'База крепкая, слабые места видно по разборам выше.' :
                     'Стоит перечитать блок и вернуться к заданиям.');
    }
  });

  el.next.addEventListener('click', () => { i++; render(); root.scrollIntoView({ block: 'nearest' }); });
  el.again.addEventListener('click', () => { i = 0; score = 0; render(); });
  render();
}

/* ═══════════════════════════════════════════════════════════
   СТАНЦИЯ · общая для всех вкладок
   ═══════════════════════════════════════════════════════════ */
function stationHTML(it, cfg) {
  const blocks = it.blocks.map((b, i) => `
    <div class="blk callout ${b.kind === 'trap' ? 'trap' : b.kind === 'key' ? 'key' : ''}"
         id="${it.id}-block-${i + 1}"
         ${b.kind === 'plain' ? 'style="border-left-color:var(--line)"' : ''}>
      <h4>${b.h}</h4><p>${b.p}</p>
    </div>`).join('');

  const ex = it.ex.map(e => `
    <li><span class="en">${e.en}</span><span class="ru">${e.ru}</span>${e.nb ? `<span class="nb">${e.nb}</span>` : ''}</li>`).join('');

  return `
  <article class="station z-${it.zone}" id="${it.id}">
    <div class="st__top">
      <div>
        <div class="eyebrow"><span class="st__idx">${String(it.idx).padStart(2, '0')}</span> · ${cfg.kindLabel(it)}</div>
        <h3>${it.name}</h3>
        <div class="mono" style="color:var(--text-mute);font-size:.85rem;margin-top:8px">${it.core}</div>
      </div>
      <button class="mark-btn" data-mark="${it.id}">изучено</button>
    </div>

    <p class="st__thesis">«${it.thesis}»</p>

    ${cfg.figure(it)}

    <div class="st__grid">
      <div class="prose">
        <p class="lead">${it.lead}</p>
        ${blocks}
        <div class="blk" id="${it.id}-examples">
          <h4>Как это звучит</h4>
          <ul class="ex-list">${ex}</ul>
        </div>
      </div>
      <aside class="side">
        <div class="forms" id="${it.id}-forms" role="group" aria-label="Формы предложений: ${it.name}">
          <div class="p" id="${it.id}-form-p"><i>+</i><code>${it.forms.p}</code></div>
          <div class="n" id="${it.id}-form-n"><i>−</i><code>${it.forms.n}</code></div>
          <div class="q" id="${it.id}-form-q"><i>?</i><code>${it.forms.q}</code></div>
        </div>
        <div class="chips">
          <h4 class="eyebrow">Слова-маркеры</h4>
          <ul>${it.markers.map(m => `<li>${m}</li>`).join('')}</ul>
        </div>
      </aside>
    </div>

    <div class="drill" id="drill-${it.id}"></div>
  </article>`;
}

function renderRoadmap(rootId, levels, items, cfg) {
  const rm = document.getElementById(rootId);
  rm.innerHTML = levels.map(L => `
    <section class="level" id="${cfg.pid}-lvl${L.n}">
      <div class="level__n">Уровень ${L.n} · ${L.ru}</div>
      <h2>${L.title} <code>${L.code}</code></h2>
      <p>${L.txt}</p>
    </section>
    ${items.filter(x => x.level === L.n).map(x => stationHTML(x, cfg)).join('')}
  `).join('');

  items.forEach(x => {
    const host = document.getElementById('drill-' + x.id);
    const qs = cfg.drills[x.id];
    if (host && qs) makeQuiz(host, qs, { title: 'Задание' });
    else if (host) host.remove();
  });
}

/* ═══════════════════════════════════════════════════════════
   ВКЛАДКА «ВРЕМЕНА»
   ═══════════════════════════════════════════════════════════ */
document.getElementById('legend').innerHTML = LEG.map((l, i) => `
  <div class="legend__c z-${l.z}">
    <svg viewBox="0 0 160 62" role="img" aria-label="Графический знак аспекта ${l.t}">${l.d(i)}</svg>
    <h4>${l.t}</h4>
    <span class="mono">${l.c}</span>
    <p>${l.p}</p>
  </div>`).join('');

const byCell = (z, a) => T.find(t => t.zone === z && t.aspect === a);
const mx = document.getElementById('matrix');
let mxHTML = '<div></div>' + ZONES.map(z => `<div class="mx-h z-${z.key}">${z.label}</div>`).join('');
ASPECTS.forEach(a => {
  mxHTML += `<div class="mx-r"><b>${a.name}</b><span>${a.core}</span></div>`;
  ZONES.forEach(z => {
    const t = byCell(z.key, a.key);
    mxHTML += `<button class="mx-c z-${z.key}" data-id="${t.id}" aria-pressed="false">
      <b>${t.name}</b><i>${t.core}</i><em>${t.thesis}</em></button>`;
  });
});
mx.innerHTML = mxHTML;

function parts(t) {
  if (t.id === 'present-simple') return ['', 'глагол; с he / she / it добавляем окончание -s'];
  if (t.id === 'past-simple') return ['', 'к глаголу добавляем окончание -ed; у неправильных берём вторую форму'];
  const aux = { past: { simple: 'did', continuous: 'was / were', perfect: 'had', perfectcont: 'had been' },
                present: { simple: 'do / does', continuous: 'am / is / are', perfect: 'have / has', perfectcont: 'have / has been' },
                future: { simple: 'will', continuous: 'will be', perfect: 'will have', perfectcont: 'will have been' } };
  const form = { simple: 'глагол без изменений', continuous: 'глагол с окончанием -ing', perfect: 'третья форма глагола', perfectcont: 'глагол с окончанием -ing' };
  return [aux[t.zone][t.aspect], form[t.aspect]];
}

const mxout = document.getElementById('mxout');
function showCell(id) {
  const t = T.find(x => x.id === id);
  const [aux, form] = parts(t);
  mxout.className = 'mxout z-' + t.zone;
  mxout.innerHTML = `
    <div class="mxout__l">
      <div class="eyebrow">${ZONES.find(z => z.key === t.zone).label.split(' · ')[1]} × ${ASPECTS.find(a => a.key === t.aspect).short}</div>
      <h3>${t.name}</h3>
      <p>${t.thesis}. ${t.lead.replace(/<\/?b>/g, '')}</p>
      <div class="ex">${t.ex[0].en}<i>${t.ex[0].ru}</i></div>
    </div>
    <div class="build">
      ${aux ? `<span class="aux">${aux}</span><span class="plus">+</span>` : ''}<span>${form}</span>
      <a href="#${t.id}">Разобрать →</a>
    </div>`;
  mx.querySelectorAll('.mx-c').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.id === id)));
}
mx.addEventListener('click', e => {
  const b = e.target.closest('.mx-c');
  if (b) showCell(b.dataset.id);
});
showCell('present-perfect');

renderRoadmap('t-road', LEVELS, T, {
  pid: 't',
  drills: DRILLS,
  kindLabel: it => ASPECTS.find(a => a.key === it.aspect).name.toUpperCase(),
  figure: it => `<figure class="tl"><div class="tl__in">${timeline(it.id)}</div><figcaption>${it.tlCap}</figcaption></figure>`
});

function renderDuels(hostId, list, figFn) {
  document.getElementById(hostId).innerHTML = list.map((d, i) => `
    <div class="duel">
      <div class="duel__q">${d.q}</div>
      <div class="duel__b">
        ${[d.a, d.b].map((s, k) => `
          <div class="duel__s z-${s.z}">
            <div class="eyebrow">${s.n}</div>
            ${(s.tl || s.tr) ? `<div class="tlbox">${figFn(s.tl || s.tr, 'd' + hostId + i + k)}</div>` : ''}
            <p class="en">${s.en}</p>
            <p class="ru">${s.ru}</p>
            <p class="why">${s.why}</p>
          </div>`).join('')}
      </div>
      <div class="duel__r"><b>Признак</b><span>${d.r}</span></div>
    </div>`).join('');
}
renderDuels('duels', DUELS, (id, uid) => timeline(id, uid));

makeQuiz(document.getElementById('tQuiz'), QUIZ_T, { title: 'Вопрос' });

document.getElementById('sheetBody').innerHTML = T.map(t => `
  <tr class="z-${t.zone}">
    <td class="nm"><b>${t.name}</b></td>
    <td class="fm"><code>${t.core}</code></td>
    <td class="mk">${t.markers.slice(0, 4).join(' · ')}</td>
    <td class="ex">${t.ex[0].en.replace(/<\/?i[^>]*>/g, '')}</td>
  </tr>`).join('');

/* ═══════════════════════════════════════════════════════════
   ВКЛАДКА «УСЛОВНЫЕ»
   ═══════════════════════════════════════════════════════════ */
renderRoadmap('c-road', CLEVELS, C, {
  pid: 'c',
  drills: CDRILLS,
  kindLabel: it => it.short.toUpperCase(),
  figure: it => `<figure class="cf"><div class="cf__in">${CDRAW[it.id]()}</div><figcaption>${it.figCap}</figcaption></figure>`
});

renderDuels('cDuels', CDUELS, () => '');
makeQuiz(document.getElementById('cQuiz'), QUIZ_C, { title: 'Вопрос' });

document.getElementById('cSheetBody').innerHTML = C.map(c => `
  <tr class="z-${c.zone}">
    <td class="nm"><b>${c.name}</b></td>
    <td class="fm"><code>${c.core}</code></td>
    <td class="mk">${c.markers.slice(0, 3).join(' · ')}</td>
    <td class="ex">${c.mxEx}</td>
  </tr>`).join('');

/* ── определитель типа ───────────────────────────────────── */
const DET = {
  start: {
    q: 'Сколько «бы» в русском переводе?',
    opts: [
      { t: 'Ни одного', i: '«Если пойдёт дождь, я останусь дома»', go: 'real' },
      { t: 'Два — «если бы… то… бы»', i: '«Если бы пошёл дождь, я бы остался дома»', go: 'unreal' }
    ]
  },
  real: {
    q: 'Это работает всегда — или речь про один случай в будущем?',
    opts: [
      { t: 'Работает всегда', i: 'закон природы, инструкция, привычка', res: 'zero' },
      { t: 'Один случай в будущем', i: 'может произойти, а может и нет', res: 'first' }
    ]
  },
  unreal: {
    q: 'Про какое время речь?',
    opts: [
      { t: 'Про сейчас', i: '«если бы у меня были деньги» — сейчас их нет', res: 'second' },
      { t: 'Про тогда, в прошлом', i: '«если бы я знал» — тогда не знал, поезд ушёл', res: 'third' },
      { t: 'Условие тогда, а результат сейчас', i: '«если бы выучился, был бы врачом сейчас»', res: 'mixed' }
    ]
  }
};

const detQ = document.getElementById('detQ');
const detOpts = document.getElementById('detOpts');
const detOut = document.getElementById('detOut');
const detCrumbs = document.getElementById('detCrumbs');
let detPath = [];

function detStep(key) {
  const node = DET[key];
  detQ.textContent = node.q;
  detOpts.innerHTML = node.opts.map((o, k) =>
    `<button data-k="${k}" data-node="${key}">${o.t}<i>${o.i}</i></button>`).join('');
  detCrumbs.innerHTML = detPath.map(p => `<span>${p}</span>`).join('') +
    (detPath.length ? '<span data-reset style="cursor:pointer">↺ заново</span>' : '');
}

function detResult(id) {
  const c = C.find(x => x.id === id);
  detOut.parentElement.parentElement.className = 'det z-' + c.zone;
  detQ.textContent = 'Готово — вот ваш тип.';
  detOpts.innerHTML = '<button data-reset>Определить ещё раз<i>вернуться к первому вопросу</i></button>';
  detOut.innerHTML = `
    <div class="eyebrow">${c.short} тип</div>
    <h4>${c.name}</h4>
    <code>${c.core}</code>
    <p>${c.thesis}.</p>
    <p style="font-family:var(--f-mono);font-size:.82rem;color:var(--text-dim)">${c.mxEx}</p>
    <a href="#${c.id}">Разобрать подробно →</a>`;
  detCrumbs.innerHTML = detPath.map(p => `<span>${p}</span>`).join('') +
    '<span data-reset style="cursor:pointer">↺ заново</span>';
}

function detReset() {
  detPath = [];
  detOut.parentElement.parentElement.className = 'det z-present';
  detOut.innerHTML = `<div class="eyebrow">Результат</div>
    <h4 style="color:var(--text-mute)">Ответьте на вопрос слева</h4>
    <p>Определитель повторяет ту же логику, что и три шага выше: сначала «бы», потом время.</p>`;
  detStep('start');
}

document.getElementById('detector').addEventListener('click', e => {
  const b = e.target.closest('button, [data-reset]');
  if (!b) return;
  if (b.hasAttribute('data-reset')) { detReset(); return; }
  const node = DET[b.dataset.node];
  if (!node) return;
  const o = node.opts[+b.dataset.k];
  detPath.push(o.t);
  if (o.res) detResult(o.res); else detStep(o.go);
});
detReset();

/* ═══════════════════════════════════════════════════════════
   ВКЛАДКА «ОСНОВА»
   ═══════════════════════════════════════════════════════════ */
function trainHTML(tr) {
  return tr.map(([role, text, flag]) => role === 'end'
    ? `<span class="chip end" data-key="end">${text}</span>`
    : `<span class="chip r-${role}${flag ? ' ' + flag : ''}" data-key="${role}">${text}</span>`).join('');
}

/* строка ячеек → обычный текст: спрятанный помощник пропускаем, знак препинания без пробела */
function plainSentence(tr) {
  return tr.filter(c => c[2] !== 'ghost')
    .reduce((acc, [role, text]) => role === 'end' ? acc + text : (acc ? acc + ' ' : '') + text, '');
}

/* схема станции: строки «русский / английский» из ячеек — общая для «Основы» и «Местоимений» */
const sFigure = it => `<figure class="sfig"><div class="sfig__rows">${it.fig.rows.map(r => `
      <div class="sfig__row">
        <span class="sfig__lbl">${r.l}</span>
        ${r.tr ? `<div class="train">${trainHTML(r.tr)}</div>` : `<div class="sfig__ru">${r.ru}</div>`}
      </div>`).join('')}
    </div><figcaption>${it.fig.cap}</figcaption></figure>`;

renderRoadmap('s-road', SLEVELS, S, {
  pid: 's',
  drills: SDRILLS,
  kindLabel: it => it.short.toUpperCase(),
  figure: sFigure
});

renderDuels('sDuels', SDUELS, tr => `<div class="train">${trainHTML(tr)}</div>`);
makeQuiz(document.getElementById('sQuiz'), QUIZ_S, { title: 'Вопрос' });

document.getElementById('sSheetBody').innerHTML = BUILD_TYPES.map(ty => `
  <tr>
    <td class="nm"><b>${ty.t}</b></td>
    <td class="fm"><code>${ty.sch}</code></td>
    ${BUILD_KINDS.map(k => `<td class="ex">${plainSentence(BUILD[k.key][ty.key].tr)}</td>`).join('')}
  </tr>`).join('');

/* ── конструктор предложения ──
   Ячейки узнаются по роли (data-key), поэтому при перестройке помощник
   видимо переезжает в начало, а не появляется на новом месте из ниоткуда. */
const bu = { kind: 'do', type: 'q' };
const buKind = document.getElementById('buKind');
const buType = document.getElementById('buType');
const buTrain = document.getElementById('buTrain');

buKind.innerHTML = BUILD_KINDS.map(k => `<button data-v="${k.key}" aria-pressed="false">${k.t}<i>${k.i}</i></button>`).join('');
buType.innerHTML = BUILD_TYPES.map(t => `<button data-v="${t.key}" aria-pressed="false">${t.t}</button>`).join('');
document.getElementById('buRoles').innerHTML = ROLES.map(r =>
  `<span class="r-${r.r}"><i></i>${r.t}${r.i ? ` <em>· ${r.i}</em>` : ''}</span>`).join('');

function flipTrain(host, html) {
  const animate = host.children.length > 0 && typeof host.animate === 'function' && motionOK();
  const before = {};
  if (animate) host.querySelectorAll('[data-key]').forEach(n => { before[n.dataset.key] = n.getBoundingClientRect(); });
  host.innerHTML = html;
  if (!animate) return;
  host.querySelectorAll('[data-key]').forEach((n, i) => {
    const b = before[n.dataset.key];
    const a = n.getBoundingClientRect();
    if (b) {
      const dx = b.left - a.left, dy = b.top - a.top;
      if (Math.abs(dx) > .5 || Math.abs(dy) > .5) {
        n.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: 'none' }],
                  { duration: 480, easing: 'cubic-bezier(.34,1.3,.5,1)' });
      }
    } else {
      n.animate([{ opacity: 0, transform: 'translateY(-12px) scale(.85)' }, { opacity: 1, transform: 'none' }],
                { duration: 340, delay: 80 + i * 30, easing: 'cubic-bezier(.22,.9,.3,1)', fill: 'backwards' });
    }
  });
}

function renderBuild() {
  const cell = BUILD[bu.kind][bu.type];
  const k = BUILD_KINDS.find(x => x.key === bu.kind);
  const t = BUILD_TYPES.find(x => x.key === bu.type);
  buKind.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.v === bu.kind)));
  buType.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.v === bu.type)));
  document.getElementById('buRu').innerHTML = `<b>ПО-РУССКИ</b>«${cell.ru}»`;
  flipTrain(buTrain, trainHTML(cell.tr));
  document.getElementById('buSchema').textContent = 'Схема: ' + cell.s;
  document.getElementById('buNote').innerHTML = `${k.note} ${t.note}`;
}
buKind.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { bu.kind = b.dataset.v; renderBuild(); } });
buType.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { bu.type = b.dataset.v; renderBuild(); } });
renderBuild();

/* ═══════════════════════════════════════════════════════════
   ВКЛАДКА «МЕСТОИМЕНИЯ»
   ═══════════════════════════════════════════════════════════ */
renderRoadmap('p-road', PLEVELS, P, {
  pid: 'p',
  drills: PDRILLS,
  kindLabel: it => it.short.toUpperCase(),
  figure: sFigure
});

renderDuels('pDuels', PDUELS, tr => `<div class="train">${trainHTML(tr)}</div>`);
makeQuiz(document.getElementById('pQuiz'), QUIZ_P, { title: 'Вопрос' });

document.getElementById('pSheetBody').innerHTML = PERSONS.map(p => `
  <tr>
    <td class="nm"><b>${p.t}</b></td>
    <td class="fm"><code>${p.nom}</code><span class="tx">${p.nomRu}</span></td>
    <td class="fm"><code>${p.acc}</code><span class="tx">${p.accRu}</span></td>
    <td class="fm"><code>${p.pos}</code><span class="tx">${p.posRu}</span></td>
    <td class="ex">${p.ex}</td>
  </tr>`).join('');

/* ── конструктор местоимения: слово × вид, ячейки узнаются по роли ── */
const pb = { who: 'she', form: 'acc' };
const pbWho = document.getElementById('pbWho');
const pbForm = document.getElementById('pbForm');
const pbTrain = document.getElementById('pbTrain');

pbWho.innerHTML = PERSONS.map(p => `<button data-v="${p.key}" aria-pressed="false">${p.t}</button>`).join('');
document.getElementById('pbRoles').innerHTML = PROLES.map(r =>
  `<span class="r-${r.r}"><i></i>${r.t}${r.i ? ` <em>· ${r.i}</em>` : ''}</span>`).join('');

function renderPron() {
  const p = PERSONS.find(x => x.key === pb.who);
  const cell = PB[pb.who][pb.form];
  pbWho.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.v === pb.who)));
  pbForm.innerHTML = PB_FORMS.map(f => `<button data-v="${f.key}" aria-pressed="${f.key === pb.form}">${f.t}<i>${f.key === 'nom' ? p.nomRu : p.accRu}</i></button>`).join('');
  /* <b> в самом предложении — это выделенное слово; свой <b> в .bu__ru занят подписью */
  const ru = cell.ru.replace(/<b>/g, `<span class="hl r-${pb.form}">`).replace(/<\/b>/g, '</span>');
  document.getElementById('pbRu').innerHTML = `<b>ПО-РУССКИ</b>«${ru}»`;
  flipTrain(pbTrain, trainHTML(cell.tr));
  document.getElementById('pbSchema').textContent = 'Проверка: ' + cell.s;
  document.getElementById('pbNote').innerHTML = PB[pb.who].note;
}
pbWho.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { pb.who = b.dataset.v; renderPron(); } });
pbForm.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { pb.form = b.dataset.v; renderPron(); } });
renderPron();

/* ═══════════════════════════════════════════════════════════
   ВКЛАДКА «СТЕПЕНИ»
   ═══════════════════════════════════════════════════════════ */
renderRoadmap('d-road', DLEVELS, D, {
  pid: 'd',
  drills: DDRILLS,
  kindLabel: it => it.short.toUpperCase(),
  figure: sFigure
});

renderDuels('dDuels', DDUELS, tr => `<div class="train">${trainHTML(tr)}</div>`);
makeQuiz(document.getElementById('dQuiz'), QUIZ_D, { title: 'Вопрос' });

document.getElementById('dSheetBody').innerHTML = DADJ.map(a => `
  <tr class="z-${a.type}">
    <td class="nm"><b>${a.base}</b><span class="tx">${a.ru}</span></td>
    <td class="ex">${DTYPES[a.type]}</td>
    <td class="fm"><code>${a.cmp}</code></td>
    <td class="fm"><code>${a.type === 'more' ? a.sup : 'the ' + a.sup}</code></td>
    <td class="ex">${a.note}</td>
  </tr>`).join('');

/* ── конструктор степеней: слово × степень, роли ячеек — по способу образования ── */
const db = { word: 'beautiful', deg: 'c' };
const dbWord = document.getElementById('dbWord');
const dbDeg = document.getElementById('dbDeg');
const dbTrain = document.getElementById('dbTrain');

dbWord.innerHTML = DADJ.map(a => `<button data-v="${a.key}" aria-pressed="false">${a.base}<i>${a.ru}</i></button>`).join('');
dbDeg.innerHTML = DB_DEGREES.map(d => `<button data-v="${d.key}" aria-pressed="false">${d.t}<i>${d.i}</i></button>`).join('');
document.getElementById('dbRoles').innerHTML = DROLES.map(r =>
  `<span class="r-${r.r}"><i></i>${r.t}${r.i ? ` <em>· ${r.i}</em>` : ''}</span>`).join('');

function renderDeg() {
  const a = DADJ.find(x => x.key === db.word);
  dbWord.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.v === db.word)));
  dbDeg.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.v === db.deg)));
  /* <b> в самом предложении — выделенное слово; свой <b> в .bu__ru занят подписью */
  const ru = a.s[db.deg].ru.replace(/<b>/g, `<span class="hl r-${a.type}">`).replace(/<\/b>/g, '</span>');
  document.getElementById('dbRu').innerHTML = `<b>ПО-РУССКИ</b>«${ru}»`;
  flipTrain(dbTrain, trainHTML(degTrain(a, db.deg)));
  document.getElementById('dbSchema').textContent = 'Проверка на слух: ' + a.ear;
  document.getElementById('dbNote').innerHTML = a.note;
}
dbWord.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { db.word = b.dataset.v; renderDeg(); } });
dbDeg.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { db.deg = b.dataset.v; renderDeg(); } });
renderDeg();

/* Пассив: те же ячейки, что в конструкторе предложения. */
renderRoadmap('v-road', VLEVELS, V, {
  pid: 'v', drills: VDRILLS, kindLabel: item => item.short,
  figure: item => item.fig ? sFigure(item) : ''
});
renderDuels('vDuels', VDUELS);
makeQuiz(document.getElementById('vQuiz'), QUIZ_V, { title: 'Вопрос' });

const vBuildTime = document.getElementById('vBuildTime');
const vBuildType = document.getElementById('vBuildType');
const vBuildTrain = document.getElementById('vBuildTrain');
const vBuildRu = document.getElementById('vBuildRu');
const vBuildExamples = [
  { aux: 'is', tail: '', time: 'every day', ru: ['Эту комнату убирают каждый день.', 'Эту комнату не убирают каждый день.', 'Эту комнату убирают каждый день?'] },
  { aux: 'was', tail: '', time: 'yesterday', ru: ['Эту комнату убрали вчера.', 'Эту комнату не убрали вчера.', 'Эту комнату убрали вчера?'] },
  { aux: 'will', tail: 'be ', time: 'tomorrow', ru: ['Эту комнату уберут завтра.', 'Эту комнату не уберут завтра.', 'Эту комнату уберут завтра?'] }
];

function renderPassiveBuild() {
  const time = vBuildTime.querySelector('[aria-pressed="true"]').dataset.v;
  const type = vBuildType.querySelector('[aria-pressed="true"]').dataset.v;
  const example = vBuildExamples[time];
  const question = type === 'q';
  const subject = ['subj', question ? 'this room' : 'This room'];
  const auxText = question ? example.aux[0].toUpperCase() + example.aux.slice(1) : example.aux;
  const aux = ['aux', type === 'n' ? auxText + ' not' : auxText];
  const row = question ? [aux, subject] : [subject, aux];
  row.push(['verb', example.tail + 'cleaned'], ['rest', example.time], ['end', question ? '?' : '.']);
  vBuildRu.textContent = example.ru['pnq'.indexOf(type)];
  flipTrain(vBuildTrain, trainHTML(row));
}

[vBuildTime, vBuildType].forEach(group => group.addEventListener('click', event => {
  const button = event.target.closest('button[data-v]');
  if (!button) return;
  group.querySelector('[aria-pressed="true"]').setAttribute('aria-pressed', 'false');
  button.setAttribute('aria-pressed', 'true');
  renderPassiveBuild();
}));
renderPassiveBuild();

renderRoadmap('a-road', ALEVELS, A, {
  pid: 'a', drills: ADRILLS, kindLabel: item => item.short,
  figure: () => ''
});
renderDuels('aDuels', ADUELS);
makeQuiz(document.getElementById('aQuiz'), QUIZ_A, { title: 'Вопрос' });

const articleScenes = [
  { ru: 'Мне нужна чашка. Подойдёт любая.', head: 'I need', article: 'a', noun: 'cup', note: 'Нужна одна чашка из многих. Cup начинается с согласного звука.' },
  { ru: 'Чашка у чайника чистая.', head: '', article: 'The', noun: 'cup', tail: 'by the kettle is clean', note: 'Слова «у чайника» показывают, какая именно чашка.' },
  { ru: 'Я коллекционирую чашки.', head: 'I collect', article: '', noun: 'cups', note: 'Речь о чашках во множественном числе без уточнения.' },
  { ru: 'Мне нужна пустая чашка. Подойдёт любая пустая.', head: 'I need', article: 'an', noun: 'empty cup', note: 'Сразу после артикля стоит empty. Первый звук гласный, поэтому an.' },
  { ru: 'Я ищу свою чашку.', head: 'I’m looking for', article: 'my', noun: 'cup', note: 'My уже говорит, чья чашка. Перед ним артикль не нужен.' }
];
const aBuild = document.getElementById('aBuild');
const aBuildTrain = document.getElementById('aBuildTrain');
const aBuildRu = document.getElementById('aBuildRu');
const aBuildNote = document.getElementById('aBuildNote');

function renderArticleBuild(button) {
  const scene = articleScenes[button.dataset.v];
  aBuild.querySelector('[aria-pressed="true"]').setAttribute('aria-pressed', 'false');
  button.setAttribute('aria-pressed', 'true');
  const row = [];
  if (scene.head) row.push(['rest', scene.head]);
  if (scene.article) row.push(['aux', scene.article]);
  row.push(['subj', scene.noun]);
  if (scene.tail) row.push(['verb', scene.tail]);
  row.push(['end', '.']);
  aBuildRu.textContent = scene.ru;
  aBuildNote.textContent = scene.note;
  flipTrain(aBuildTrain, trainHTML(row));
}
aBuild.addEventListener('click', event => {
  const button = event.target.closest('button[data-v]');
  if (button) renderArticleBuild(button);
});
renderArticleBuild(aBuild.querySelector('[aria-pressed="true"]'));

renderRoadmap('m-road', MLEVELS, M, {
  pid: 'm', drills: MDRILLS, kindLabel: item => item.short, figure: () => ''
});
renderDuels('mDuels', MDUELS);
makeQuiz(document.getElementById('mQuiz'), QUIZ_M, { title: 'Вопрос' });

const obligationScenes = [
  ['Тебе стоит купить три конфеты. Тогда и тебе хватит.', 'should', 'buy', 'three candies', 'Подсказываю, как будет лучше. После should сразу ставлю buy.'],
  ['Ты должен купить три конфеты. Мы уже договорились.', 'have to', 'buy', 'three candies', 'Напоминаю об уговоре. С you говорю have to.'],
  ['Ты обязан ей помочь. Она твоя дочь.', 'must', 'help', 'her', 'Прямо говорю, что помочь обязательно. После must сразу ставлю help.'],
  ['Тебе стоило купить три конфеты. А ты купил две.', 'should have', 'bought', 'three candies', 'Смотрю назад и говорю, как стоило поступить. К should have добавляю bought, третью форму глагола buy.'],
  ['Тогда ты был обязан ей помочь. Она твоя дочь.', 'had to', 'help', 'her', 'Обязанность была тогда. Говорю had to help.']
];
const mBuild = document.getElementById('mBuild');
const mBuildTrain = document.getElementById('mBuildTrain');
const mBuildRu = document.getElementById('mBuildRu');
const mBuildNote = document.getElementById('mBuildNote');

function renderObligationBuild(button) {
  const [ru, form, verb, rest, note] = obligationScenes[button.dataset.v];
  mBuild.querySelector('[aria-pressed="true"]').setAttribute('aria-pressed', 'false');
  button.setAttribute('aria-pressed', 'true');
  mBuildRu.textContent = ru;
  mBuildNote.textContent = note;
  flipTrain(mBuildTrain, trainHTML([['subj', 'You'], ['aux', form], ['verb', verb], ['rest', rest], ['end', '.']]));
}
mBuild.addEventListener('click', event => {
  const button = event.target.closest('button[data-v]');
  if (button) renderObligationBuild(button);
});
renderObligationBuild(mBuild.querySelector('[aria-pressed="true"]'));

renderRoadmap('l-road', LLEVELS, L, {
  pid: 'l', drills: LDRILLS, kindLabel: item => item.short, figure: () => ''
});
renderDuels('lDuels', LDUELS);
makeQuiz(document.getElementById('lQuiz'), QUIZ_L, { title: 'Вопрос' });

const modalScenes = [
  ['Ты умеешь плавать.', [['subj', 'You'], ['aux', 'can'], ['verb', 'swim'], ['end', '.']],
    'После can сразу называю действие, без to.'],
  ['Ты не умеешь плавать.', [['subj', 'You'], ['aux', 'can’t'], ['verb', 'swim'], ['end', '.']],
    'Добавляю к can слово not. Короткая форма — can’t, полная — cannot.'],
  ['Ты умеешь плавать?', [['aux', 'Can'], ['subj', 'you'], ['verb', 'swim'], ['end', '?']],
    'Переставляю can перед you. Слово do здесь лишнее.']
];
const lBuild = document.getElementById('lBuild');
const lBuildRu = document.getElementById('lBuildRu');
const lBuildNote = document.getElementById('lBuildNote');
const lBuildTrain = document.getElementById('lBuildTrain');

function renderModalBuild(button) {
  const [ru, row, note] = modalScenes[button.dataset.v];
  lBuild.querySelector('[aria-pressed="true"]').setAttribute('aria-pressed', 'false');
  button.setAttribute('aria-pressed', 'true');
  lBuildRu.textContent = ru;
  lBuildNote.textContent = note;
  flipTrain(lBuildTrain, trainHTML(row));
}
lBuild.addEventListener('click', event => {
  const button = event.target.closest('button[data-v]');
  if (button) renderModalBuild(button);
});
renderModalBuild(lBuild.querySelector('[aria-pressed="true"]'));

renderRoadmap('h-road', CLOCK_LEVELS, CLOCK_STATIONS, {
  pid: 'h', drills: CLOCK_DRILLS, kindLabel: item => item.short,
  figure: item => {
    const [hour, minute] = item.clock;
    return `<figure class="clock-example">${clockFace(hour, minute, true, 'Циферблат показывает ' + clockTime(hour, minute))}</figure>`;
  }
});
renderDuels('hDuels', CLOCK_DUELS);
makeQuiz(document.getElementById('hQuiz'), QUIZ_CLOCK, { title: 'Вопрос' });

const hPresets = [...document.querySelectorAll('#hPresets button')];
const hHour = document.getElementById('hHour');
const hMinute = document.getElementById('hMinute');
const hMinuteValue = document.getElementById('hMinuteValue');
const hDial = document.getElementById('hDial');
const hTime = document.getElementById('hTime');
const hAnswer = document.getElementById('hAnswer');
const hNote = document.getElementById('hNote');

function renderClock() {
  const hour = Number(hHour.value);
  const minute = hMinute.valueAsNumber;
  const next = hour % 12 + 1;
  const time = clockTime(hour, minute);
  const [amount, direction, target] = clockParts(hour, minute);
  hDial.innerHTML = clockFace(hour, minute, true);
  hTime.textContent = time;
  hMinuteValue.textContent = minute;
  hAnswer.dataset.direction = direction;
  hAnswer.innerHTML = `It’s ${amount} <b>${direction}</b>${target ? ' ' + target : ''}.`;
  if (minute === 0) {
    hNote.textContent = 'На часах ровно ' + hour + ':00. Называем час и добавляем o’clock.';
  } else if (minute === 30) {
    hNote.textContent = 'После ' + hour + ':00 прошло полчаса. С half past называем текущий час.';
  } else if (minute > 30) {
    hNote.textContent = 'До ' + next + ':00 осталось ' + (60 - minute) + ' мин. С to называем следующий час.';
  } else {
    hNote.textContent = 'После ' + hour + ':00 прошло ' + minute + ' мин. С past называем текущий час.';
  }
  for (const preset of hPresets) {
    const presetMinute = Number(preset.dataset.minute);
    preset.textContent = clockTime(hour, presetMinute);
    preset.setAttribute('aria-pressed', String(presetMinute === minute));
  }
}
hHour.addEventListener('change', renderClock);
hMinute.addEventListener('input', renderClock);
for (const button of hPresets) {
  button.addEventListener('click', () => {
    hMinute.value = button.dataset.minute;
    renderClock();
  });
}
renderClock();

renderRoadmap('n-road', NUMBER_LEVELS, NUMBER_STATIONS, {
  pid: 'n', drills: NUMBER_DRILLS, kindLabel: item => item.short, figure: () => ''
});
renderDuels('nDuels', NUMBER_DUELS);
makeQuiz(document.getElementById('nQuiz'), QUIZ_NUMBERS, { title: 'Вопрос' });

const nValue = document.getElementById('nValue');
const nMode = document.getElementById('nMode');
const nError = document.getElementById('nError');
const nOutput = document.getElementById('nOutput');
const nDigits = document.getElementById('nDigits');
const nAnswer = document.getElementById('nAnswer');
const nChunks = document.getElementById('nChunks');
const nNote = document.getElementById('nNote');
const numberFormat = new Intl.NumberFormat('en-US');

function renderNumberBuilder() {
  const raw = nValue.value.trim();
  const valid = /^\d{1,9}$|^\d{1,3}(?:,\d{3}){1,2}$|^\d{1,3}(?:[ \u00a0\u202f]\d{3}){1,2}$/.test(raw);
  nOutput.hidden = !valid;
  const invalid = raw !== '' && !valid;
  nValue.setAttribute('aria-invalid', String(invalid));
  nError.textContent = invalid ? 'Введи целое число до 999 999 999. Например, 152365 или 152,365.' : '';
  if (!valid) return;

  const value = Number(raw.replace(/[^\d]/g, ''));
  const ordinal = nMode.querySelector('[aria-pressed="true"]').dataset.ordinal === 'true';
  const parts = numberChunks(value, ordinal);
  nDigits.textContent = numberFormat.format(value) + (ordinal ? numberOrdinalSuffix(value) : '');
  nAnswer.textContent = parts.join(' ');
  nChunks.hidden = parts.length === 1;
  nChunks.innerHTML = parts.map(part => {
    const scale = /^(thousand|million)(th)?$/.test(part) ? ' number-chunk--scale' : '';
    return `<code class="number-chunk${scale}">${part}</code>`;
  }).join('<span>+</span>');
  nNote.textContent = ordinal
    ? 'Собираем число как обычно, а в конце меняем последнее слово.'
    : 'Читаем кусочки слева направо. Thousand обозначает тысячи, million — миллионы.';
}

nValue.addEventListener('input', renderNumberBuilder);
nMode.addEventListener('click', event => {
  const button = event.target.closest('button[data-ordinal]');
  if (!button) return;
  nMode.querySelector('[aria-pressed="true"]').setAttribute('aria-pressed', 'false');
  button.setAttribute('aria-pressed', 'true');
  renderNumberBuilder();
});
document.getElementById('nPresets').addEventListener('click', event => {
  const button = event.target.closest('button[data-number]');
  if (!button) return;
  nValue.value = button.dataset.number;
  renderNumberBuilder();
});
renderNumberBuilder();

function renderNumberReference(id, values) {
  document.getElementById(id).innerHTML = values.map(value =>
    `<div><dt>${value}</dt><dd lang="en">${spellNumber(value)}</dd></div>`).join('');
}
renderNumberReference('nSmallNumbers', Array.from({length: 21}, (_, i) => i));
renderNumberReference('nTens', NUMBER_TENS.slice(2).map((_, i) => (i + 2) * 10));

renderRoadmap('g-road', NEGATION_LEVELS, NEGATION_STATIONS, {
  pid: 'g', drills: NEGATION_DRILLS, kindLabel: item => item.short, figure: () => ''
});
renderDuels('gDuels', NEGATION_DUELS);
makeQuiz(document.getElementById('gQuiz'), QUIZ_NEGATION, { title: 'Вопрос' });
document.getElementById('gWords').innerHTML = NEGATION_WORDS.map(([word, meaning, en, ru]) =>
  `<tr><td><code>${word}</code></td><td>${meaning}</td><td><span lang="en">${en}</span><br>${ru}</td></tr>`).join('');

const gBuild = document.getElementById('gBuild');
function renderNegationBuilder(button) {
  const [ru, row, note] = NEGATION_SCENES[Number(button.dataset.v)];
  gBuild.querySelector('[aria-pressed="true"]').setAttribute('aria-pressed', 'false');
  button.setAttribute('aria-pressed', 'true');
  document.getElementById('gBuildRu').textContent = ru;
  document.getElementById('gBuildNote').textContent = note;
  flipTrain(document.getElementById('gBuildTrain'), trainHTML(row));
}
gBuild.addEventListener('click', event => {
  const button = event.target.closest('button[data-v]');
  if (button) renderNegationBuilder(button);
});
renderNegationBuilder(gBuild.querySelector('[aria-pressed="true"]'));

renderRoadmap('f-road', FUTURE_PLAN_LEVELS, FUTURE_PLAN_STATIONS, {
  pid:'f', drills:FUTURE_PLAN_DRILLS, kindLabel:item=>item.short, figure:()=>''
});
renderDuels('fDuels', FUTURE_PLAN_DUELS);
makeQuiz(document.getElementById('fQuiz'), QUIZ_FUTURE_PLAN, {title:'Вопрос'});

const fBuild = document.getElementById('fBuild');
function renderFuturePlanBuilder() {
  const kind = fBuild.querySelector('[data-future-kind][aria-pressed="true"]').dataset.futureKind;
  const form = fBuild.querySelector('[data-future-form][aria-pressed="true"]').dataset.futureForm;
  const question = form === 'q';
  const negative = form === 'n';
  const row = [];
  if (question) row.push(['aux',kind === 'plan' ? 'Are' : 'Will'],['subj','you']);
  else row.push(['subj','I'],['aux',kind === 'plan' ? 'am' : 'will']);
  if (negative) row.push(['neg','not']);
  if (kind === 'process') row.push(['aux','be']);
  row.push(['verb',kind === 'will' ? 'fly' : 'flying'],['rest','to Moscow']);
  if (kind === 'process') row.push(['rest','at ten']);
  row.push(['rest','tomorrow'],['end',question ? '?' : '.']);
  const translations = {
    will:{p:'Тогда я завтра полечу в Москву.',n:'Я завтра не полечу в Москву.',q:'Ты завтра полетишь в Москву?'},
    plan:{p:'Я завтра лечу в Москву.',n:'Я завтра не лечу в Москву.',q:'Ты завтра летишь в Москву?'},
    process:{p:'Завтра в десять я буду лететь в Москву.',n:'Завтра в десять я не буду лететь в Москву.',q:'Завтра в десять ты будешь лететь в Москву?'}
  };
  const notes = {
    will:'Will и глагол без изменений: fly. В подходящем разговоре так выражаем решение, обещание или сообщаем о будущем. Это тоже правильный способ рассказать о завтрашней поездке.',
    plan:'Am / is / are и глагол с окончанием -ing: flying. Здесь представляем поездку как готовый план. I will fly тоже может быть правильным, но подача будет зависеть от разговора.',
    process:'Will be и глагол с окончанием -ing: flying. Выбрали десять утра и смотрим, будет ли полёт идти в этот момент. Без такого акцента Future Continuous тоже может сообщать о планах.'
  };
  document.getElementById('fBuildRu').textContent = translations[kind][form];
  document.getElementById('fBuildNote').textContent = notes[kind] +
    (negative ? ' Not ставим после первого помощника.' : question ? ' В вопросе первый помощник выходит перед you.' : '');
  flipTrain(document.getElementById('fBuildTrain'),trainHTML(row));
}
fBuild.addEventListener('click',event=>{
  const button = event.target.closest('button[data-future-kind],button[data-future-form]');
  if (!button) return;
  const selector = button.hasAttribute('data-future-kind') ? '[data-future-kind]' : '[data-future-form]';
  fBuild.querySelector(selector+'[aria-pressed="true"]').setAttribute('aria-pressed','false');
  button.setAttribute('aria-pressed','true');
  renderFuturePlanBuilder();
});
renderFuturePlanBuilder();

renderRoadmap('u-road', USED_TO_LEVELS, USED_TO_STATIONS, {
  pid:'u',drills:USED_TO_DRILLS,kindLabel:item=>item.short,figure:()=>''
});
renderDuels('uDuels',USED_TO_DUELS);
makeQuiz(document.getElementById('uQuiz'),QUIZ_USED_TO,{title:'Вопрос'});

const uBuild=document.getElementById('uBuild');
function renderUsedToBuilder() {
  const mode=uBuild.querySelector('[data-used-mode][aria-pressed="true"]').dataset.usedMode;
  const form=uBuild.querySelector('[data-used-form][aria-pressed="true"]').dataset.usedForm;
  const question=form==='q',negative=form==='n';
  let helper='';
  if(mode==='past'||mode==='got') helper=question||negative?'did':'';
  else if(mode==='state'||mode==='now') helper=question?'are':'am';
  else if(mode==='then') helper=question?'were':'was';
  else helper='will';
  const row=question
    ? [['aux',helper[0].toUpperCase()+helper.slice(1)],['subj','you']]
    : [['subj','I']];
  if(!question&&helper)row.push(['aux',helper]);
  if(negative)row.push(['neg','not']);
  if(mode==='past')row.push(['verb',helper?'use to':'used to'],['verb','work']);
  else {
    if(mode==='got')row.push(['verb',helper?'get':'got']);
    if(mode==='now'||mode==='then')row.push(['verb','getting']);
    if(mode==='futureprocess')row.push(['aux','be'],['verb','getting']);
    if(mode==='futureget')row.push(['verb','get']);
    row.push(['rest','used to'],['verb','working']);
  }
  row.push(['rest','at night']);
  if(mode==='futureprocess')row.push(['rest','during'],['rest',question?'your first week':'my first week']);
  row.push(['end',question?'?':'.']);
  const ru={
    past:{p:'Раньше я работал по ночам.',n:'Раньше я не работал по ночам.',q:'Ты раньше работал по ночам?'},
    state:{p:'Я привык работать по ночам: для меня это уже обычно.',n:'Я не привык работать по ночам.',q:'Ты привык работать по ночам?'},
    got:{p:'Я привык работать по ночам: освоился с этим графиком.',n:'Я так и не привык работать по ночам.',q:'Ты привык работать по ночам?'},
    now:{p:'Я сейчас привыкаю работать по ночам.',n:'Я сейчас не привыкаю работать по ночам.',q:'Ты сейчас привыкаешь работать по ночам?'},
    then:{p:'Я тогда привыкал работать по ночам.',n:'Я тогда не привыкал работать по ночам.',q:'Ты тогда привыкал работать по ночам?'},
    futureprocess:{p:'Первую неделю я буду привыкать работать по ночам.',n:'Первую неделю я не буду привыкать работать по ночам.',q:'Первую неделю ты будешь привыкать работать по ночам?'},
    futureget:{p:'Я привыкну работать по ночам.',n:'Я не привыкну работать по ночам.',q:'Ты привыкнешь работать по ночам?'}
  };
  const notes={
    past:'Прежняя глава жизни: used to и work без изменений. Это не обещание никогда не возвращаться к ночной работе.',
    state:'Am used to сообщает, что ночная работа уже привычна. Working объясняет, к чему привык. Getting здесь нет — процесс привыкания не показываем.',
    got:'Get — как будто получаем привычку. Got used to выделяет, что привыкание произошло. Working называет то, к чему привыкли.',
    now:'Am getting used to — привычку ещё получаю, то есть привыкаю. Getting показывает само привыкание, working — к чему привыкаю.',
    then:'Was getting used to — привыкание шло в тот период. С you в вопросе берём were. Закончилось ли привыкание, нужно понять из рассказа.',
    futureprocess:'Will be getting used to показывает будущий процесс привыкания. Getting — приобретаю привычку, working — ночная работа, к которой привыкаю.',
    futureget:'Will get used to — привыкну, освоюсь. После will глагол get берём без изменений. Если хотим показать будущий процесс, выбираем will be getting used to.'
  };
  let note=notes[mode];
  if(helper==='did')note+=mode==='past'?' После did пишем use to, без последней d.':' После did берём get без изменений, а used to сохраняем целиком.';
  else if(negative)note+=' Not ставим после первого помощника.';
  else if(question)note+=' В вопросе первый помощник выходит перед you.';
  document.getElementById('uBuildRu').textContent=ru[mode][form];
  document.getElementById('uBuildNote').textContent=note;
  flipTrain(document.getElementById('uBuildTrain'),trainHTML(row));
}
uBuild.addEventListener('click',event=>{
  const button=event.target.closest('button[data-used-mode],button[data-used-form]');
  if(!button)return;
  const selector=button.hasAttribute('data-used-mode')?'[data-used-mode]':'[data-used-form]';
  uBuild.querySelector(selector+'[aria-pressed="true"]').setAttribute('aria-pressed','false');
  button.setAttribute('aria-pressed','true');
  renderUsedToBuilder();
});
renderUsedToBuilder();

renderRoadmap('b-road',ABILITY_LEVELS,ABILITY_STATIONS,{
  pid:'b',drills:ABILITY_DRILLS,kindLabel:item=>item.short,figure:()=>''
});
renderDuels('bDuels',ABILITY_DUELS);
makeQuiz(document.getElementById('bQuiz'),QUIZ_ABILITY,{title:'Вопрос'});
const bSceneButtons=document.getElementById('bSceneButtons');
bSceneButtons.innerHTML=ABILITY_SCENES.map((scene,index)=>`<button type="button" data-ability-scene="${index}" aria-pressed="${index===5}">${scene.label}<i>${scene.hint}</i></button>`).join('');
function renderAbilityBuilder(index){
  const scene=ABILITY_SCENES[index];
  bSceneButtons.querySelectorAll('button').forEach(button=>button.setAttribute('aria-pressed',String(Number(button.dataset.abilityScene)===index)));
  document.getElementById('bBuildRu').textContent=scene.ru;
  document.getElementById('bBuildNote').textContent=scene.note;
  flipTrain(document.getElementById('bBuildTrain'),trainHTML(scene.row));
}
bSceneButtons.addEventListener('click',event=>{
  const button=event.target.closest('button[data-ability-scene]');
  if(button)renderAbilityBuilder(Number(button.dataset.abilityScene));
});
renderAbilityBuilder(5);

/* ═══════════════════════════════════════════════════════════
   НАВИГАЦИЯ: вкладки, оглавление, меню, точки, прогресс
   ═══════════════════════════════════════════════════════════ */
const TABDEF = {
  home: {
    panel: 'tab-home', items: [],
    nav: [
      { id: 'home-course', n: 'Программа', e: 'Содержание' },
      { id: 'home-guide', n: 'Как заниматься', e: 'Маршрут' },
      { id: 'home-practice', n: 'Дополнительный тренажёр', e: 'Практика' }
    ]
  },
  sentence: {
    panel: 'tab-sentence', toc: 'sToc', items: S, total: 8,
    nav: [
      { id: 's-algo', n: 'Что спрашивать у себя', s: 'Три вопроса к любому предложению', e: 'Старт' },
      { id: 's-system', n: 'Как устроено предложение', s: 'Ячейки и конструктор', e: 'Уровень 0' },
      { id: 's-lvl1', n: 'Утверждение', s: 'be, глагол, порядок слов', e: 'Уровень 1' },
      { id: 's-lvl2', n: 'Вопрос', s: 'Помощник и вопросительное слово', e: 'Уровень 2' },
      { id: 's-lvl3', n: 'Отрицание и модальные', s: 'not и can без помощника', e: 'Уровень 3' },
      { id: 's-duels', n: 'Сравнение конструкций', s: 'Пять пар, которые путают', e: 'Разбор' },
      { id: 's-quiz', n: 'Общая проверка', s: '16 предложений вперемешку', e: 'Тренажёр' },
      { id: 's-sheet', n: 'Шпаргалка', s: 'Все схемы одной таблицей', e: 'Итог' }
    ]
  },
  tenses: {
    panel: 'tab-tenses', toc: 'tToc', items: T, total: 12,
    nav: [
      { id: 't-algo', n: 'Что спрашивать у себя', s: 'Три вопроса вместо двенадцати правил', e: 'Старт' },
      { id: 't-system', n: 'Как это устроено', s: 'Время собирается из двух деталей', e: 'Уровень 0' },
      { id: 't-lvl1', n: 'Simple', s: 'Факты: было, есть, будет', e: 'Уровень 1' },
      { id: 't-lvl2', n: 'Continuous', s: 'Процессы в моменте', e: 'Уровень 2' },
      { id: 't-lvl3', n: 'Perfect', s: 'Результат к какому-то моменту', e: 'Уровень 3' },
      { id: 't-lvl4', n: 'Perfect Continuous', s: 'Процесс и его счётчик', e: 'Уровень 4' },
      { id: 't-duels', n: 'Сравнение времён', s: 'Пять пар, в которых путаются все', e: 'Разбор' },
      { id: 't-quiz', n: 'Общая проверка', s: '24 предложения вперемешку', e: 'Тренажёр' },
      { id: 't-sheet', n: 'Шпаргалка', s: 'Все двенадцать одной таблицей', e: 'Итог' }
    ]
  },
  cond: {
    panel: 'tab-cond', toc: 'cToc', items: C, total: 7,
    nav: [
      { id: 'c-algo', n: 'Что спрашивать у себя', s: 'Два вопроса и определитель типа', e: 'Старт' },
      { id: 'c-system', n: 'Механика шага назад', s: 'Часть с if всегда на время раньше', e: 'Основа' },
      { id: 'c-lvl1', n: 'Реальность', s: 'Zero и First — без «бы»', e: 'Уровень 1' },
      { id: 'c-lvl2', n: 'Воображение', s: 'Second и Third — два «бы»', e: 'Уровень 2' },
      { id: 'c-lvl3', n: 'Гибриды', s: 'Mixed, инверсия, I wish', e: 'Уровень 3' },
      { id: 'c-duels', n: 'Сравнение типов', s: 'Пять пар, в которых путаются все', e: 'Разбор' },
      { id: 'c-quiz', n: 'Общая проверка', s: '14 предложений на все типы', e: 'Тренажёр' },
      { id: 'c-sheet', n: 'Шпаргалка', s: 'Все типы одной таблицей', e: 'Итог' }
    ]
  },
  pron: {
    panel: 'tab-pron', toc: 'pToc', items: P, total: 8,
    nav: [
      { id: 'p-algo', n: 'Что спрашивать у себя', s: 'Три вопроса к любому местоимению', e: 'Старт' },
      { id: 'p-system', n: 'Две формы', s: 'Конструктор местоимения', e: 'Уровень 0' },
      { id: 'p-lvl1', n: 'Две формы', s: 'Проверка по-русски, I и me', e: 'Уровень 1' },
      { id: 'p-lvl2', n: 'Особые случаи', s: 'you, it, двое, нравится', e: 'Уровень 2' },
      { id: 'p-lvl3', n: 'Чей?', s: 'my, his, her, their', e: 'Уровень 3' },
      { id: 'p-duels', n: 'Сравнение форм', s: 'Пять пар, которые путают', e: 'Разбор' },
      { id: 'p-quiz', n: 'Общая проверка', s: '16 предложений вперемешку', e: 'Тренажёр' },
      { id: 'p-sheet', n: 'Шпаргалка', s: 'Все слова одной таблицей', e: 'Итог' }
    ]
  },
  articles: {
    panel: 'tab-articles', toc: 'aToc', items: A, total: A.length,
    nav: [
      { id: 'a-system', n: 'Конструктор', s: 'Меняем ситуацию', e: 'Старт' },
      { id: 'a-lvl1', n: 'Один из многих', s: 'A и an на слух', e: 'Уровень 1' },
      { id: 'a-lvl2', n: 'Та самая вещь', s: 'Когда понятно, о чём речь', e: 'Уровень 2' },
      { id: 'a-lvl3', n: 'Без артикля', s: 'В целом, my, this и числа', e: 'Уровень 3' },
      { id: 'a-duels', n: 'Сравнение форм', s: 'Три пары', e: 'Разбор' },
      { id: 'a-quiz', n: 'Общая проверка', s: '12 предложений', e: 'Тренажёр' },
      { id: 'a-sheet', n: 'Шпаргалка', s: 'Как выбрать за несколько секунд', e: 'Итог' }
    ]
  },
  obligation: {
    panel: 'tab-obligation', toc: 'mToc', items: M, total: M.length,
    nav: [
      { id: 'm-system', n: 'Конструктор', s: 'Пять ситуаций', e: 'Старт' },
      { id: 'm-lvl1', n: 'Совет, уговор и обязанность', s: 'Should, have to и must', e: 'Уровень 1' },
      { id: 'm-lvl2', n: 'Отрицания и прошлое', s: 'От «нельзя» до «надо было»', e: 'Уровень 2' },
      { id: 'm-duels', n: 'Сравнение форм', s: 'Три пары', e: 'Разбор' },
      { id: 'm-quiz', n: 'Общая проверка', s: '10 предложений', e: 'Тренажёр' },
      { id: 'm-sheet', n: 'Шпаргалка', s: 'Все формы одной таблицей', e: 'Итог' }
    ]
  },
  modals: {
    panel: 'tab-modals', toc: 'lToc', items: L, total: L.length,
    nav: [
      { id: 'l-system', n: 'Конструктор', s: 'Фраза, отрицание и вопрос', e: 'Старт' },
      { id: 'l-lvl1', n: 'Могу или умею', s: 'Can и could', e: 'Уровень 1' },
      { id: 'l-lvl2', n: 'Просьбы и догадки', s: '«Можно?» и «может быть»', e: 'Уровень 2' },
      { id: 'l-duels', n: 'Сравнение фраз', s: 'Смотрим на смысл', e: 'Разбор' },
      { id: 'l-quiz', n: 'Общая проверка', s: '10 предложений', e: 'Тренажёр' },
      { id: 'l-sheet', n: 'Шпаргалка', s: 'Все формы одной таблицей', e: 'Итог' }
    ]
  },
  clock: {
    panel: 'tab-clock', toc: 'hToc', items: CLOCK_STATIONS, total: CLOCK_STATIONS.length,
    nav: [
      { id: 'h-system', n: 'Интерактивные часы', s: 'Передвинь стрелки', e: 'Старт' },
      { id: 'h-lvl1', n: 'Past и to', s: 'Сколько прошло и сколько осталось', e: 'Уровень 1' },
      { id: 'h-lvl2', n: 'Четверть, половина и ровный час', s: 'Quarter, half и o’clock', e: 'Уровень 2' },
      { id: 'h-duels', n: 'Сравнение фраз', s: '12:20 или 12:40', e: 'Разбор' },
      { id: 'h-quiz', n: 'Общая проверка', s: '10 заданий', e: 'Тренажёр' },
      { id: 'h-sheet', n: 'Шпаргалка', s: 'Шесть отметок на часах', e: 'Итог' }
    ]
  },
  numbers: {
    panel: 'tab-numbers', toc: 'nToc', items: NUMBER_STATIONS, total: NUMBER_STATIONS.length,
    nav: [
      { id: 'n-system', n: 'Конструктор чисел', s: 'Введи своё число', e: 'Старт' },
      { id: 'n-lvl1', n: 'Сколько?', s: 'От единиц до миллионов', e: 'Уровень 1' },
      { id: 'n-lvl2', n: 'Который по счёту?', s: 'От first до twenty-first', e: 'Уровень 2' },
      { id: 'n-duels', n: 'Сравнение чисел', s: 'Two и second, fifteen и fifty', e: 'Разбор' },
      { id: 'n-quiz', n: 'Общая проверка', s: '10 заданий', e: 'Тренажёр' },
      { id: 'n-sheet', n: 'Шпаргалка', s: 'Первые числа, десятки и формы по счёту', e: 'Итог' }
    ]
  },
  negation: {
    panel: 'tab-negation', toc: 'gToc', items: NEGATION_STATIONS, total: NEGATION_STATIONS.length,
    nav: [
      { id: 'g-system', n: 'Конструктор фразы', s: 'Выбери смысл, собери слова', e: 'Старт' },
      { id: 'g-lvl1', n: 'Одно отрицание', s: 'Never, nobody, nothing и вопросы', e: 'Уровень 1' },
      { id: 'g-lvl2', n: 'Или, ни, и', s: 'Either, neither и both', e: 'Уровень 2' },
      { id: 'g-duels', n: 'Сравнение фраз', s: 'Два способа и три смысла', e: 'Разбор' },
      { id: 'g-quiz', n: 'Общая проверка', s: '12 заданий', e: 'Тренажёр' },
      { id: 'g-sheet', n: 'Шпаргалка', s: 'Слова с отрицанием и пары связок', e: 'Итог' }
    ]
  },
  futureplans: {
    panel:'tab-futureplans',toc:'fToc',items:FUTURE_PLAN_STATIONS,total:FUTURE_PLAN_STATIONS.length,
    nav:[
      {id:'f-system',n:'Конструктор смысла',s:'Один полёт тремя способами',e:'Старт'},
      {id:'f-lvl1',n:'Один будущий день',s:'Готовый план, will и процесс',e:'Уровень 1'},
      {id:'f-lvl2',n:'Собираем фразу',s:'Вопросы, отрицания и границы правила',e:'Уровень 2'},
      {id:'f-duels',n:'Сравнение способов',s:'Оба варианта могут быть правильными',e:'Разбор'},
      {id:'f-quiz',n:'Общая проверка',s:'12 заданий вперемешку',e:'Тренажёр'},
      {id:'f-sheet',n:'Шпаргалка',s:'Решение, план, процесс и расписание',e:'Итог'}
    ]
  },
  usedto:{
    panel:'tab-usedto',toc:'uToc',items:USED_TO_STATIONS,total:USED_TO_STATIONS.length,
    nav:[
      {id:'u-system',n:'Конструктор привычки',s:'Семь смыслов, вопросы и отрицания',e:'Старт'},
      {id:'u-lvl1',n:'Четыре истории',s:'Прежняя жизнь, привычно, привык, привыкаю',e:'Уровень 1'},
      {id:'u-lvl2',n:'Собираем фразу',s:'Окончание -ing, вопросы и отрицания',e:'Уровень 2'},
      {id:'u-duels',n:'Сравнение фраз',s:'Used to work и am used to working',e:'Разбор'},
      {id:'u-quiz',n:'Общая проверка',s:'12 заданий вперемешку',e:'Тренажёр'},
      {id:'u-sheet',n:'Шпаргалка',s:'Раньше, привык, привыкаю, буду привыкать',e:'Итог'}
    ]
  },
  ability:{
    panel:'tab-ability',toc:'bToc',items:ABILITY_STATIONS,total:ABILITY_STATIONS.length,
    nav:[
      {id:'b-system',n:'Конструктор смысла',s:'Умею, смогу, уважительная просьба, возможно',e:'Старт'},
      {id:'b-lvl1',n:'Умею и могу',s:'Can, be able to и прежнее умение',e:'Уровень 1'},
      {id:'b-lvl2',n:'Просим и предполагаем',s:'Could I have, could you, may и might',e:'Уровень 2'},
      {id:'b-duels',n:'Сравнение фраз',s:'Три пары с разным смыслом',e:'Разбор'},
      {id:'b-quiz',n:'Общая проверка',s:'12 заданий вперемешку',e:'Тренажёр'},
      {id:'b-sheet',n:'Шпаргалка',s:'Возможности, просьбы и предположения',e:'Итог'}
    ]
  },
  passive: {
    panel: 'tab-passive', toc: 'vToc', items: V, total: V.length,
    nav: [
      { id: 'v-system', n: 'Конструктор', s: 'Время, вопрос и отрицание', e: 'Старт' },
      { id: 'v-lvl1', n: 'Что с ним сделали?', s: 'Выбираем, про кого говорим', e: 'Уровень 1' },
      { id: 'v-lvl2', n: 'Нет, вопрос и автор', s: 'Not, порядок слов и by', e: 'Уровень 2' },
      { id: 'v-lvl3', n: 'Сейчас, уже и можно', s: 'Being, been и can be', e: 'Уровень 3' },
      { id: 'v-duels', n: 'Сравнение форм', s: 'Три пары', e: 'Разбор' },
      { id: 'v-quiz', n: 'Общая проверка', s: '12 предложений', e: 'Тренажёр' },
      { id: 'v-sheet', n: 'Шпаргалка', s: 'Формы одной таблицей', e: 'Итог' }
    ]
  },
  deg: {
    panel: 'tab-deg', toc: 'dToc', items: D, total: 8,
    nav: [
      { id: 'd-algo', n: 'Что спрашивать у себя', s: 'Три вопроса к любому слову', e: 'Старт' },
      { id: 'd-system', n: 'Конструктор степеней', s: 'Слово, примерка на слух, итог', e: 'Уровень 0' },
      { id: 'd-lvl1', n: 'Две степени', s: 'Окончание или more', e: 'Уровень 1' },
      { id: 'd-lvl2', n: 'Особые случаи', s: 'happier, better, than и the', e: 'Уровень 2' },
      { id: 'd-lvl3', n: 'Тонкости', s: 'as … as, less, much', e: 'Уровень 3' },
      { id: 'd-duels', n: 'Сравнение форм', s: 'Пять пар, которые путают', e: 'Разбор' },
      { id: 'd-quiz', n: 'Общая проверка', s: '16 предложений вперемешку', e: 'Тренажёр' },
      { id: 'd-sheet', n: 'Шпаргалка', s: 'Девять слов одной таблицей', e: 'Итог' }
    ]
  }
};

let tab = 'home';
if (window.ResizeObserver) {
  const stack = document.querySelector('.home-stack');
  const topbar = document.querySelector('.topbar');
  const measureStack = new ResizeObserver(entries => {
    for (const { target } of entries) {
      if (target === topbar) {
        document.documentElement.style.setProperty('--header-height', topbar.offsetHeight + 'px');
        stack.style.setProperty('--stack-top', topbar.offsetHeight + 12 + 'px');
      } else target.style.setProperty('--stack-card-height', target.offsetHeight + 'px');
    }
  });
  measureStack.observe(topbar);
  stack.querySelectorAll('.home-stack__card').forEach(card => measureStack.observe(card));
}

/* оглавление в начале вкладки */
Object.keys(TABDEF).forEach(k => {
  const d = TABDEF[k];
  if (!d.toc) return;
  document.getElementById(d.toc).innerHTML = d.nav.map(s =>
    `<a href="#${s.id}"><i>${s.e}</i><b>${s.n}</b><span>${s.s}</span></a>`).join('');
});

/* выпадающее меню разделов */
const menuBtn = document.getElementById('menuBtn');
const menuPop = document.getElementById('menuPop');
function fillMenu() {
  menuPop.innerHTML = TABDEF[tab].nav
    .map(s => `<a href="#${s.id}" role="menuitem"><i>${s.e}</i><span>${s.n}</span></a>`)
    .join('<div class="menu__sep" hidden></div>');
}
menuBtn.addEventListener('click', e => {
  e.stopPropagation();
  closeMoreMenu(false);
  const open = menuPop.hidden;
  menuPop.hidden = !open;
  menuBtn.setAttribute('aria-expanded', String(open));
});
menuPop.addEventListener('click', e => {
  if (e.target.closest('a')) { menuPop.hidden = true; menuBtn.setAttribute('aria-expanded', 'false'); }
});
document.addEventListener('click', () => {
  if (!menuPop.hidden) { menuPop.hidden = true; menuBtn.setAttribute('aria-expanded', 'false'); }
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && !menuPop.hidden) { menuPop.hidden = true; menuBtn.setAttribute('aria-expanded', 'false'); menuBtn.focus(); }
});

/* переключение вкладок */
const tabsEl = document.getElementById('sectionTabs');
const tabBtns = [...document.querySelectorAll('.tab-dock [data-tab]')];
const primaryTabs = [...tabsEl.querySelectorAll('[role="tab"]')];
const moreTabsButton = document.getElementById('moreTabsButton');
const moreTabsMenu = document.getElementById('moreTabsMenu');
const moreTabs = [...moreTabsMenu.querySelectorAll('[role="menuitemradio"]')];
const moreTabsWrap = moreTabsButton.parentElement;
const courseHeader = document.querySelector('.topbar--course');

function closeMoreMenu(restoreFocus) {
  moreTabsMenu.hidden = true;
  moreTabsButton.setAttribute('aria-expanded', 'false');
  courseHeader.classList.remove('topbar--menu-open');
  if (restoreFocus) moreTabsButton.focus({preventScroll:true});
}
function openMoreMenu(focusItem, last = false) {
  menuPop.hidden = true;
  menuBtn.setAttribute('aria-expanded', 'false');
  const navigator = document.getElementById('courseNavigator');
  if (navigator && !navigator.hidden) {
    document.getElementById('courseNavigatorClose').click();
    moreTabsButton.focus({preventScroll:true});
  }
  moreTabsMenu.hidden = false;
  moreTabsButton.setAttribute('aria-expanded', 'true');
  courseHeader.classList.add('topbar--menu-open');
  if (focusItem) {
    const selected = moreTabs.find(button => button.getAttribute('aria-checked') === 'true');
    (last ? moreTabs.at(-1) : selected || moreTabs[0]).focus();
  }
}
function setTab(name, scroll) {
  tab = name;
  tabBtns.forEach(button => {
    const selected = button.dataset.tab === name;
    if (button.getAttribute('role') === 'tab') {
      button.setAttribute('aria-selected', String(selected));
      button.tabIndex = selected ? 0 : -1;
    } else {
      button.setAttribute('aria-checked', String(selected));
    }
  });
  const extra = moreTabs.find(button => button.dataset.tab === name);
  moreTabsButton.dataset.current = String(Boolean(extra));
  moreTabsButton.setAttribute('aria-label', extra ? 'Ещё. Открыт раздел: ' + extra.textContent.trim() : 'Ещё темы');
  if (extra) primaryTabs[0].tabIndex = 0;
  closeMoreMenu(false);
  Object.keys(TABDEF).forEach(k => {
    document.getElementById(TABDEF[k].panel).hidden = (k !== name);
  });
  fillMenu(); paint();
  document.dispatchEvent(new CustomEvent('course:tabchange', {detail:{tab:name}}));
  if (scroll !== false) window.scrollTo({ top: 0, behavior: motionOK() ? 'smooth' : 'auto' });
}
tabBtns.forEach(b => b.addEventListener('click', () => {
  const name = b.dataset.tab;
  const hash = '#' + TABDEF[name].panel;
  if (location.hash !== hash) history.pushState(null, '', hash);
  setTab(name);
  if (moreTabs.includes(b)) moreTabsButton.focus({preventScroll:true});
}));
const headerControls = [...primaryTabs, moreTabsButton];
function headerKeydown(event) {
  const index = headerControls.indexOf(event.target);
  if (index < 0) return;
  const last = headerControls.length - 1;
  const next = {
    ArrowLeft: index === 0 ? last : index - 1,
    ArrowRight: index === last ? 0 : index + 1,
    Home: 0,
    End: last
  }[event.key];
  if (next === undefined) return;
  event.preventDefault();
  const button = headerControls[next];
  button.focus({preventScroll:true});
  if (button !== moreTabsButton) button.click();
}
tabsEl.addEventListener('keydown', headerKeydown);
moreTabsButton.addEventListener('keydown', event => {
  if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
    event.preventDefault();
    openMoreMenu(true, event.key === 'ArrowUp');
  } else headerKeydown(event);
});
moreTabsButton.addEventListener('click', event => {
  if (moreTabsMenu.hidden) openMoreMenu(event.detail === 0);
  else closeMoreMenu(false);
});
moreTabsMenu.addEventListener('keydown', event => {
  const index = moreTabs.indexOf(event.target);
  if (index < 0) return;
  const next = {
    ArrowDown: (index + 1) % moreTabs.length,
    ArrowUp: (index + moreTabs.length - 1) % moreTabs.length,
    Home: 0,
    End: moreTabs.length - 1
  }[event.key];
  if (next === undefined) return;
  event.preventDefault();
  moreTabs[next].focus();
});
document.addEventListener('click', event => {
  if (!moreTabsWrap.contains(event.target)) closeMoreMenu(false);
});
document.addEventListener('focusin', event => {
  if (!moreTabsMenu.hidden && !moreTabsWrap.contains(event.target)) closeMoreMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !moreTabsMenu.hidden) {
    event.preventDefault();
    closeMoreMenu(true);
  }
});

function motionOK() { return !window.matchMedia('(prefers-reduced-motion: reduce)').matches; }

/* прогресс «изучено» — свой для каждой вкладки */
const KEY = 'eng-rules-done-v2';
let done = new Set();
try { done = new Set(JSON.parse(localStorage.getItem(KEY) || '[]')); } catch (e) { done = new Set(); }

function paint() {
  const all = S.concat(T, C, P, D, V, A, M, L, CLOCK_STATIONS, NUMBER_STATIONS, NEGATION_STATIONS, FUTURE_PLAN_STATIONS, USED_TO_STATIONS, ABILITY_STATIONS);
  all.forEach(x => {
    const on = done.has(x.id);
    const st = document.getElementById(x.id);
    if (st) {
      st.classList.toggle('done', on);
      const btn = st.querySelector('.mark-btn');
      if (btn) { btn.textContent = on ? 'изучено' : 'отметить'; btn.setAttribute('aria-pressed', String(on)); }
    }
    const dot = document.querySelector(`[data-dot="${x.id}"]`);
    if (dot) dot.classList.toggle('on', on);
  });
  document.querySelectorAll('.mx-c').forEach(c => c.classList.toggle('done', done.has(c.dataset.id)));

  const d = TABDEF[tab];
  document.getElementById('progN').closest('.prog').hidden = tab === 'home';
  if (tab === 'home') return;
  const n = d.items.filter(x => done.has(x.id)).length;
  document.getElementById('progFill').style.width = (n / d.total * 100) + '%';
  document.getElementById('progN').textContent = `${n}/${d.total}`;
}

document.addEventListener('click', e => {
  const b = e.target.closest('[data-mark]');
  if (!b) return;
  const id = b.dataset.mark;
  done.has(id) ? done.delete(id) : done.add(id);
  try { localStorage.setItem(KEY, JSON.stringify([...done])); } catch (err) {}
  paint();
});

/* кнопка «вернуться в начало» */
const toTop = document.getElementById('totop');
let ticking = false;
function syncToTop() { toTop.classList.toggle('on', window.scrollY > 520); }
window.addEventListener('scroll', () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => { syncToTop(); ticking = false; });
}, { passive: true });
syncToTop();   // страница могла открыться уже прокрученной — по ссылке с якорем
toTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: motionOK() ? 'smooth' : 'auto' });
});

/* тема */
const TKEY = 'eng-rules-theme';
try {
  const saved = localStorage.getItem(TKEY);
  if (saved) document.documentElement.setAttribute('data-theme', saved);
} catch (e) {}
document.getElementById('tgl').addEventListener('click', () => {
  const cur = document.documentElement.getAttribute('data-theme');
  const isDark = cur ? cur === 'dark' : !window.matchMedia('(prefers-color-scheme: light)').matches;
  const next = isDark ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  try { localStorage.setItem(TKEY, next); } catch (err) {}
});

/* ссылка вида #third должна открыть нужную вкладку */
function tabForHash(h) {
  const id = h.replace('#', '');
  if (!id) return null;
  const panel = Object.keys(TABDEF).find(k => TABDEF[k].panel === id);
  if (panel) return panel;
  if (id.startsWith('home-')) return 'home';
  if (S.some(x => x.id === id) || id.indexOf('s-') === 0) return 'sentence';
  if (C.some(c => c.id === id) || id.indexOf('c-') === 0) return 'cond';
  if (P.some(x => x.id === id) || id.indexOf('p-') === 0) return 'pron';
  if (D.some(x => x.id === id) || id.indexOf('d-') === 0) return 'deg';
  if (id.indexOf('v-') === 0) return 'passive';
  if (id.startsWith('a-')) return 'articles';
  if (id.startsWith('m-')) return 'obligation';
  if (id.startsWith('l-')) return 'modals';
  if (id.startsWith('h-')) return 'clock';
  if (id.startsWith('n-')) return 'numbers';
  if (id.startsWith('g-')) return 'negation';
  if (id.startsWith('f-')) return 'futureplans';
  if (id.startsWith('u-')) return 'usedto';
  if (id.startsWith('b-')) return 'ability';
  if (T.some(t => t.id === id || id.startsWith(t.id + '-')) || id.indexOf('t-') === 0) return 'tenses';
  return null;
}
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]');
  if (!a || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
  const want = tabForHash(a.getAttribute('href'));
  if (want && want !== tab) setTab(want, false);
});

function openHashTab() {
  const name = tabForHash(location.hash) || 'home';
  if (name !== tab || document.getElementById(TABDEF[name].panel).hidden) setTab(name, false);
  const target = document.getElementById(location.hash.slice(1));
  if (target) requestAnimationFrame(() => { target.scrollIntoView(); syncToTop(); });
}

setTab(tabForHash(location.hash) || 'home', false);
window.addEventListener('hashchange', openHashTab);
if (location.hash) openHashTab();
