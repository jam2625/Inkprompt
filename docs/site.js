'use strict';
const $ = s => document.querySelector(s);
const all = s => [...document.querySelectorAll(s)];
const rows = all('[data-item]');
const picks = all('[data-pick]');
const names = ['重点本', '公式本', '错题本'];
const subjects = ['定义', '公式', '例题'];
let active = -1;
const page = $('#page'),
  book = $('#book'),
  feedback = $('#feedback'),
  next = $('#next');

function focusPaper() {
  const desk = $('.desk'),
    pos = desk.getBoundingClientRect();
  if (pos.top < 0 || pos.bottom > innerHeight) desk.scrollIntoView({
    block: 'center'
  });
}

function showPage() {
  page.hidden = false;
  book.hidden = true;
}

function select(i) {
  showPage();
  active = i;
  rows.forEach((row, j) => {
    row.classList.remove('locate');
    row.classList.toggle('picked', i === j);
    if (i === j) row.classList.add('done');
    picks[j].setAttribute('aria-pressed', String(i === j));
  });
  feedback.textContent = `已收入${names[i]}。打开看看，再试着回到原页。`;
  next.querySelector('span').textContent = `打开${names[i]}`;
}

function back() {
  showPage();
  rows[active].classList.add('locate');
  feedback.textContent = `已回到第 12 页，绿色选区就是刚才收录的${subjects[active]}。`;
  next.querySelector('span').textContent = `打开${names[active]}`;
  focusPaper();
}
picks.forEach((b, i) => b.onclick = () => {
  select(i);
  focusPaper()
});
next.onclick = () => {
  if (active < 0) {
    select(0);
    focusPaper();
    return;
  }
  if (!book.hidden) {
    back();
    return;
  }
  $('#book-name').textContent = names[active];
  $('#excerpt').textContent = rows[active].querySelector('.note').textContent;
  $('#excerpt').classList.toggle('math', active === 1);
  page.hidden = true;
  book.hidden = false;
  feedback.textContent = '每条收录都保留来源。点击「回到原页」核对上下文。';
  next.querySelector('span').textContent = '回到原页';
  focusPaper();
};
$('#jump').onclick = back;
$('#reset').onclick = () => {
  active = -1;
  showPage();
  rows.forEach((r, i) => {
    r.classList.remove('done', 'picked', 'locate');
    picks[i].setAttribute('aria-pressed', 'false')
  });
  feedback.textContent = '沿虚线书写，或点击任一种标记。';
  next.querySelector('span').textContent = '演示画星';
};
// The demo uses three predefined target areas, not the Android recognizer.
rows.forEach((row, i) => {
  const pad = row.querySelector('.draw');
  let stroke = null,
    id = null,
    points = [];

  function point(e) {
    const r = pad.getBoundingClientRect();
    return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]
  }

  function cancel() {
    stroke?.remove();
    stroke = null;
    id = null;
    points = []
  }
  pad.onpointerdown = e => {
    if (!e.isPrimary || e.button !== 0) return;
    cancel();
    id = e.pointerId;
    pad.setPointerCapture(id);
    points = [point(e)];
    stroke = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    stroke.classList.add('live');
    stroke.setAttribute('viewBox', '0 0 100 100');
    stroke.setAttribute('preserveAspectRatio', 'none');
    stroke.append(document.createElementNS(stroke.namespaceURI, 'path'));
    pad.append(stroke);
  };
  pad.onpointermove = e => {
    if (e.pointerId !== id) return;
    points.push(point(e));
    stroke.firstChild.setAttribute('d', 'M' + points.map(([x, y]) => `${x*100} ${y*100}`).join('L'));
  };
  pad.onpointercancel = cancel;
  pad.onpointerup = e => {
    if (e.pointerId !== id) return;
    points.push(point(e));
    const span = a => Math.max(...a) - Math.min(...a);
    const w = span(points.map(p => p[0])),
      h = span(points.map(p => p[1]));
    const tap = w < .16 && h < .19;
    const traced = [w > .32 && h > .32 && points.length > 5, w > .38 && h < .9, h > .30 && w < .7][i];
    cancel();
    if (tap || traced) select(i);
    else feedback.textContent = '再沿虚线试一次，或轻点虚线直接查看效果。';
  };
  pad.onclick = e => {
    if (e.detail === 0) select(i)
  };
});
// Fixed lesson content only. No model calls, remote storage, or user file access.
const passages = all('[data-passage]');
const lesson = [
  {
    term: 'slope · 斜率　/　tangent · 切线',
    translation: '函数在某点的导数，就是曲线在该点的切线斜率。',
    chat: [
      ['为什么导数是切线的斜率？', '把曲线上一点固定，让另一点沿曲线靠近它。两点连成的割线逐渐靠近切线。对于可导函数，割线斜率的极限就是这一点的导数。'],
      ['能用数字举个例子吗？', '看 y = x²。在 x = 1 处固定一点，另一点的横坐标依次取 1.1、1.01、1.001，割线斜率就是 2.1、2.01、2.001，越来越接近 2。']
    ]
  },
  {
    term: 'secant · 割线　/　distinct · 不同的',
    translation: '割线经过曲线上两个不同的点。',
    chat: [
      ['为什么要选两个不同的点？', '先用两点间的高度差除以水平距离，算出割线斜率。如果两个点一开始就重合，分子和分母都是 0，无法直接相除。'],
      ['那切线是怎么得到的？', '让第二个点靠近第一个点，但计算斜率时始终保持两点不同。若斜率趋向同一个有限值，这个值就是切线的斜率。']
    ]
  },
  {
    term: 'tangent at x = 1 · 在 x = 1 处的切线',
    translation: '对于函数 f(x) = x²，曲线在 x = 1 处的切线斜率为 2。',
    chat: [
      ['这里的 2 是怎么算出来的？', '对 f(x) = x² 求导，得到 f ′(x) = 2x。将 x = 1 代入，得到 f ′(1) = 2。这给出的是切线斜率，不是函数值。'],
      ['这条切线的方程是什么？', '切点是 (1, 1)，斜率是 2。用点斜式写成 y − 1 = 2(x − 1)，整理得 y = 2x − 1。']
    ]
  }
];
const saved = new Set();
let chosen = 0, mode = 'ask', turn = 0;
const notesPanel = $('#notebook-panel');
function refreshLesson() {
  const data = lesson[chosen];
  passages.forEach((item, i) => {
    item.setAttribute('aria-pressed', String(chosen === i));
    item.classList.toggle('kept', saved.has(i));
  });
  all('[data-mode]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.mode === mode)));
  $('#scope').textContent = `选区 0${chosen + 1} · 预设示例`;
  $('#explanation').hidden = mode !== 'ask';
  $('#translation').hidden = mode !== 'translate';
  $('#term').textContent = data.term;
  $('#chinese').textContent = data.translation;
  $('#question').textContent = data.chat[turn][0];
  $('#reply').textContent = data.chat[turn][1];
  $('#follow').textContent = turn ? '← 查看上一个问题' : '追问：' + data.chat[1][0];
  $('#add-note span').textContent = saved.has(chosen) ? '已收录 · 查看' : '收入重点本';
  $('#open-notes').textContent = `重点本（${saved.size}）`;
  $('#save-status').textContent = saved.has(chosen) ? '这条重点保留了第 12 页的原文位置。' : '';
}
function selectPassage(i) {
  turn = 0;
  chosen = i;
  refreshLesson();
}
function pickMode(value) {
  mode = value;
  refreshLesson();
}
function showNotes() {
  const list = $('#saved-list');
  list.replaceChildren();
  if (!saved.size) list.textContent = '还没有收录内容。先选一句讲义，再点「收入重点本」。';
  for (const i of saved) {
    const item = document.createElement('article');
    const content = document.createElement('div');
    const source = document.createElement('small');
    source.textContent = `高等数学 · 第 12 页 · 选区 0${i + 1}`;
    const text = document.createElement('p');
    text.lang = 'en';
    text.textContent = passages[i].textContent;
    content.append(source, text);
    const go = document.createElement('button');
    go.textContent = '回到原页 ↗';
    go.onclick = () => {
      notesPanel.hidden = true;
      selectPassage(i);
      passages[i].focus({preventScroll: true});
      passages[i].scrollIntoView({block: 'center'});
      $('#save-status').textContent = `已回到第 12 页 · 选区 0${i + 1}。`;
    };
    item.append(content, go);
    list.append(item);
  }
  notesPanel.hidden = false;
  notesPanel.querySelector('h3').focus({preventScroll: true});
  notesPanel.scrollIntoView({block:'nearest'});
}
function keepPassage() {
  saved.add(chosen);
  refreshLesson();
  showNotes();
}
$('#add-note').onclick = keepPassage;
$('#open-notes').onclick = showNotes;
$('#close-notes').onclick = () => {
  notesPanel.hidden = true;
  $('#open-notes').focus({preventScroll:true});
};
$('#clear-lab').onclick = () => {
  saved.clear();
  notesPanel.hidden = true;
  mode = 'ask';
  selectPassage(0);
};
$('#follow').onclick = () => {
  turn = 1 - turn;
  refreshLesson();
};
all('[data-mode]').forEach(button => button.onclick = () => pickMode(button.dataset.mode));
all('[data-shortcut]').forEach(link => link.onclick = () => {
  notesPanel.hidden = true;
  if (link.dataset.shortcut !== 'save') pickMode(link.dataset.shortcut);
  else {
    saved.add(chosen);
    refreshLesson();
    $('#save-status').textContent = `选区 0${chosen+1} 已收入重点本。点「已收录 · 查看」回查原文。`;
  }
});
// Snap a freehand loop to the sentence nearest the center of its bounds.
const area = $('.passages'), trace = $('#lasso-trace path');
let drawing = null;
passages.forEach((button, i) => button.onclick = e => {
  if (e.detail === 0) selectPassage(i);
});
function sample(e) {
  const bounds = area.getBoundingClientRect();
  const x = e.clientX - bounds.left, y = e.clientY - bounds.top;
  drawing.min = Math.min(y, drawing.min);
  drawing.max = Math.max(y, drawing.max);
  drawing.path += `${drawing.path ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)} `;
  trace.setAttribute('d', drawing.path);
}
area.onpointerdown = e => {
  if (e.button !== 0 || !e.isPrimary) return;
  drawing = {id: e.pointerId, min: Infinity, max: -Infinity, path: ''};
  area.setPointerCapture(e.pointerId);
  sample(e);
};
area.onpointermove = e => {if (drawing?.id === e.pointerId) sample(e)};
function stopLasso() {
  drawing = null;
  trace.removeAttribute('d');
}
area.onpointercancel = stopLasso;
area.onlostpointercapture = stopLasso;
area.onpointerup = e => {
  if (drawing?.id !== e.pointerId) return;
  sample(e);
  const center = (drawing.min + drawing.max) / 2 + area.getBoundingClientRect().top;
  const distances = passages.map(button => {
    const r = button.getBoundingClientRect();
    return Math.abs(center - (r.top + r.bottom) / 2);
  });
  selectPassage(distances.indexOf(Math.min(...distances)));
  stopLasso();
};
refreshLesson();

const slides = [
  ['explain.png', '左侧保留讲义，右侧解释 Lipschitz 连续性', '“这个公式是什么意思？”左边保留讲义里的不等式，右边用文字解释每个量的含义。可以拖动分隔条，也可以接着追问。'],
  ['region.jpg', '框选图中的四组英文标注，在右侧读译文', '四张图里的英文标注没法逐个复制？用「框选翻译」框住图片，右侧会列出对应的中文术语。图像翻译需要支持视觉输入的模型。'],
  ['translate.jpg', '划选卷积定义，在右侧对照中文译文', '阅读英文 PDF 时，划选卷积的定义，右边就能看到中文译文。下方的公式和原文都留在眼前，可以对照阅读。'],
  ['collect.png', '标记定义并查看重点本收录范围', '用套索圈住定义和公式，选择「收入重点本」。也可以像图中这样在定义旁画星，自动选取相邻段落，再微调边界。'],
  ['review.png', '重点本里的来源页码与回查按钮', '复习时点击「回到原页」，就能看到第 25 页的完整推导。补写在收录区域内的批注也会出现在重点本里。'],
  ['practice.jpg', '在错题本内遮挡答案并手写重做', '遮住原解，在旁边独立重做这道积分题。完成后逐步揭开原解，对照自己从哪一步开始算错。']
];
const tabs = all('[data-slide]'),
  photo = $('#photo'),
  viewer = $('#viewer'),
  large = viewer.querySelector('img');
let index = 0;

function show(n) {
  index = (n + slides.length) % slides.length;
  const [src, label, desc] = slides[index];
  photo.src = 'assets/' + src;
  photo.alt = '平板应用截图：' + label;
  $('#caption').textContent = desc;
  tabs.forEach((btn, i) => btn.setAttribute('aria-pressed', String(i === index)));
  if (viewer.open) {
    large.src = photo.src;
    large.alt = photo.alt;
    $('#original').href = photo.src;
  }
}
tabs.forEach((btn, i) => btn.onclick = () => show(i));
$('#prev').onclick = () => show(index - 1);
$('#forward').onclick = () => show(index + 1);
$('#zoom').onclick = () => {
  large.src = photo.src;
  large.alt = photo.alt;
  $('#original').href = photo.src;
  viewer.showModal()
};
viewer.onclick = e => {
  if (e.target === viewer) viewer.close()
};
for (const el of [$('.gallery'), viewer]) el.onkeydown = e => {
  if (e.key === 'ArrowRight') show(index + 1);
  if (e.key === 'ArrowLeft') show(index - 1);
};
