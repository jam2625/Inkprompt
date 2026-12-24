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
const slides = [
  ['collect.png', '五角星标记与自动收录范围', '在定义左边画星，浅绿色选区会把定义和不等式一起框住。多收了一行？点击「微调边界」就能改。'],
  ['review.png', '复习本中的来源页码、筛选和回到原页按钮', '重点本保留了第 25 页的定义和公式。点击「回到原页」查看推导，补在选区里的新批注也会出现在复习本里。'],
  ['practice.jpg', '在错题本内遮挡答案并手写重做', '先把解题过程遮住，在旁边独立重做这道积分题。完成后逐步揭开原解，对照自己从哪一步开始算错。'],
  ['assistant.jpg', '左侧讲义与右侧 AI 问答面板', '讲义留在左边，问题写在右边。可以只问一个问题，也可以明确引用某一页，让 AI 结合选区讲解。'],
  ['translate.jpg', '划选卷积定义，在右侧对照中文译文', '划选卷积的英文定义，右侧显示中文译文，原文和公式仍留在眼前。遇到扫描材料，还可以框选图像再翻译。']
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
