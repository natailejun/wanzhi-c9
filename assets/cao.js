/* 滑动变阻器 · 曹文宪强度校准仪
   数据（LEVELS）与逻辑（Calibrator）分离，30 档全部在配置数组里改。 */

const LEVELS = [
  { n: 1,  name: '普通班主任',   desc: '粉笔头是他的主要武器。',             eval: '战斗力有限。主要威胁来自后门玻璃上的那张脸。' },
  { n: 2,  name: '早读巡逻者',   desc: '六点十分，准时出现在后门玻璃上。',   eval: '未打卡者已被记录。他不需要进门，看一眼就够了。' },
  { n: 3,  name: '错题猎手',     desc: '一眼看出你哪道题是抄的。',           eval: '同一道题错两次，他会记得比你自己还清楚。' },
  { n: 4,  name: '自习室幽灵',   desc: '无声无息，能在你身后站三分钟。',     eval: '监控显示：该时间段内无人进出，但他确实站在那儿。' },
  { n: 5,  name: '眼神压制者',   desc: '不说话，你自己就坐直了。',           eval: '语言功能退化，威慑效果反而上升 300%。' },
  { n: 6,  name: '讲台常驻体',   desc: '黑板擦在他手里像法器。',             eval: '讲台半径两米内，手机自动静音。' },
  { n: 7,  name: '压轴题解构师', desc: '导数在他手里像小学算术。',           eval: '他写步骤的速度，快过你抄答案的速度。' },
  { n: 8,  name: '大智者',       desc: '知识储备极其恐怖。',                 eval: '知识储备极其恐怖。问什么都会，包括不考的。' },
  { n: 9,  name: '命题预感者',   desc: '他说「这题要考」，真的要考。',       eval: '考完之后，全班的沉默是最高级的致敬。' },
  { n: 10, name: '时间切片师',   desc: '你的四十分钟被他切成六块。',         eval: '一节课被拆成六个环节，每一块都刚好卡在你快走神的时候。' },
  { n: 11, name: '声波掌控者',   desc: '一声「安静」，整条走廊听得见。',     eval: '声压级测试：走廊尽头仍有 78 分贝。' },
  { n: 12, name: '家长会终结者', desc: '三句话让家长主动加作业。',           eval: '家长离开时面带微笑，手里多了一本练习册。' },
  { n: 13, name: '心理侧写师',   desc: '你还没开口，他知道你昨晚没睡好。',   eval: '「昨晚几点睡的？」——他问的是结论，不是问题。' },
  { n: 14, name: '战术教官',     desc: '全班按他的节奏推进，像部队。',       eval: '六科作业在他手里被编成一张作战图，没有一步是多余的。' },
  { n: 15, name: '大将军',       desc: '一声令下，全班肃静。',               eval: '一声令下，全班肃静。这不是比喻。' },
  { n: 16, name: '铁血统帅',     desc: '早读的声浪能把楼震醒。',             eval: '隔壁班已就此事提出过一次交涉，无果。' },
  { n: 17, name: '战地调度官',   desc: '六科作业变成一张作战图。',           eval: '他排的复习计划里，连你上厕所的时间都预留了。' },
  { n: 18, name: '不倒翁',       desc: '连站四节课，声音不变。',             eval: '体测数据缺失。疑似不需要休息。' },
  { n: 19, name: '鹰眼哨兵',     desc: '后排换根笔芯他都知道。',             eval: '后排第三列，第四排，刚刚换了根黑笔芯。' },
  { n: 20, name: '苦修者',       desc: '每天六点到，雷打不动。',             eval: '门卫说：他比学校开门的时间还早。' },
  { n: 21, name: '得道高僧',     desc: '讲题如同开坛讲道。',                 eval: '讲题如同开坛讲道。听不懂的人，也会点头。' },
  { n: 22, name: '顿悟传导者',   desc: '一道题讲完，全班「哦——」。',         eval: '顿悟在同一秒发生，疑似存在某种传导介质。' },
  { n: 23, name: '心流施法者',   desc: '四十五分钟像五分钟。',               eval: '下课铃响时，全班的第一反应是「啊？下课了？」' },
  { n: 24, name: '时间之外',     desc: '下课铃响了他还在讲，没人敢动。',     eval: '铃声响过 4 分 12 秒，无人起身。时间在此处弯折。' },
  { n: 25, name: '半神',         desc: '传说他从不生病。',                   eval: '校医室记录：三年内零次就诊。样本不足以推翻传说。' },
  { n: 26, name: '钢铁之躯',     desc: '粉笔在他手里断成两截。',             eval: '粉笔断裂率 100%。教具采购已就此单独立档。' },
  { n: 27, name: '宙级战神',     desc: '肉身突破物理极限。',                 eval: '肉身突破物理极限。建议全场保持安静，不要鼓掌。' },
  { n: 28, name: '星系级',       desc: '他的作息表能影响潮汐。',             eval: '潮汐观测站确认：早读时段海平面异常抬升 3 厘米。' },
  { n: 29, name: '维度突破者',   desc: '教室已经装不下他。',                 eval: '教室面积未变，但所有学生都感觉离他更近了。' },
  { n: 30, name: '宇宙之主',     desc: '宇宙运行也要听从安排。',             eval: '宇宙运行也要听从安排。本条由校准仪自动生成，无法复核。' }
];

const ANCHORS = [1, 8, 15, 21, 27, 30];

/* 曲线用的固定数据（30 点），带一点不规则，看起来像真的测出来的 */
const CURVE = LEVELS.map((l, i) => {
  const base = 14 + i * 4.4;
  const wob = Math.sin(i * 0.92) * 7 + Math.cos(i * 0.41) * 5;
  const spike = (l.n === 8 || l.n === 15 || l.n === 21 || l.n === 27 || l.n === 30) ? 12 : 0;
  return Math.max(6, Math.min(150, base + wob + spike));
});

const $ = (s) => document.querySelector(s);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

function fmtBig(v) {
  if (v >= 1e8) return (v / 1e8).toFixed(1) + ' 亿';
  if (v >= 1e4) return (v / 1e4).toFixed(1) + ' 万';
  return Math.round(v).toString();
}
function fmtDist(m) {
  if (m >= 1000) return (m / 1000).toFixed(1) + ' km';
  return Math.round(m) + ' m';
}
const pad2 = (n) => String(n).padStart(2, '0');

function anchorFor(n) {
  let a = ANCHORS[0], b = ANCHORS[1];
  for (let i = 0; i < ANCHORS.length; i++) {
    if (n >= ANCHORS[i]) { a = ANCHORS[i]; b = ANCHORS[i + 1] || ANCHORS[i]; }
  }
  return { a, b };
}

const Calibrator = {
  level: 1,
  imgs: null,

  init() {
    this.imgs = [...document.querySelectorAll('#pimgs img')];
    this.range = $('#range');
    this.fill = $('#fill');
    this.buildTicks();
    this.buildGaugeTicks();
    this.buildCurve();
    this.bind();
    this.set(1, true);
  },

  buildTicks() {
    const wrap = $('#ticks');
    let html = '';
    for (let n = 1; n <= 30; n++) {
      const major = ANCHORS.includes(n);
      const left = ((n - 1) / 29) * 100;
      html += `<button class="${major ? 'major' : ''}" data-n="${n}" style="left:${left}%"
        aria-label="第 ${n} 级"><i></i><span>${major || n === 1 || n === 30 ? pad2(n) : ''}</span></button>`;
    }
    wrap.innerHTML = html;
  },

  buildGaugeTicks() {
    let html = '';
    for (let i = 0; i <= 10; i++) html += '<i></i>';
    $('#gticks').innerHTML = html;
  },

  buildCurve() {
    const W = 620, H = 170, PAD = 8;
    const sx = (i) => PAD + (i / 29) * (W - PAD * 2);
    const sy = (v) => H - PAD - (v / 155) * (H - PAD * 2);
    let d = '';
    CURVE.forEach((v, i) => { d += (i ? 'L' : 'M') + sx(i).toFixed(1) + ' ' + sy(v).toFixed(1) + ' '; });
    $('#lineFull').setAttribute('d', d);
    $('#lineOn').setAttribute('d', d);
    $('#area').setAttribute('d', d + `L${sx(29)} ${H} L${sx(0)} ${H} Z`);
    let g = '';
    for (let i = 0; i <= 4; i++) {
      const y = PAD + (i / 4) * (H - PAD * 2);
      g += `<line x1="0" y1="${y}" x2="${W}" y2="${y}"/>`;
    }
    $('#grid').innerHTML = g;
    this.sx = sx; this.sy = sy; this.W = W; this.H = H;
  },

  bind() {
    this.range.addEventListener('input', () => this.set(+this.range.value));
    document.querySelectorAll('#ticks button').forEach(b =>
      b.addEventListener('click', () => this.set(+b.dataset.n)));
    document.querySelectorAll('[data-jump]').forEach(b =>
      b.addEventListener('click', () => this.set(+b.dataset.jump)));
    document.addEventListener('keydown', (e) => {
      if (e.target.matches('input,textarea')) return;
      if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { e.preventDefault(); this.set(this.level + 1); }
      if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { e.preventDefault(); this.set(this.level - 1); }
    });
  },

  set(n, force) {
    n = clamp(Math.round(n), 1, 30);
    if (n === this.level && !force) return;
    const prev = this.level;
    this.level = n;
    const L = LEVELS[n - 1];

    /* 滑片位置 */
    this.range.value = n;
    const pct = ((n - 1) / 29) * 100;
    this.fill.style.width = `calc(${pct}% + 4px)`;

    /* 图片：找当前档位对应的锚点，越靠近下一档，画面越推近 */
    const { a, b } = anchorFor(n);
    const t = b === a ? 0 : (n - a) / (b - a);
    this.imgs.forEach(img => {
      const on = +img.dataset.a === a;
      img.classList.toggle('on', on);
      if (on) {
        const zoom = 1.01 + t * 0.07 + (n >= 27 ? 0.02 : 0);
        img.style.transform = `scale(${zoom.toFixed(3)})`;
        img.style.filter = `saturate(${(1 + t * 0.35 + n / 60).toFixed(2)}) contrast(${(1 + t * 0.08).toFixed(2)})`;
      }
    });
    $('#pglow').style.opacity = n >= 15 ? ((n - 14) / 16 * 0.85).toFixed(2) : 0;

    /* 文字 */
    $('#lv').textContent = n;
    $('#capIdx').textContent = pad2(n);
    $('#capName').textContent = L.name;
    $('#capDesc').textContent = L.desc;
    $('#evaltext').textContent = L.eval;
    $('#evalNo').textContent = 'NO.' + pad2(n);
    $('#stageTag').textContent = 'PHASE ' + ['Ⅰ','Ⅱ','Ⅲ','Ⅳ','Ⅴ'][Math.min(4, Math.floor((n - 1) / 6))];
    $('#status').textContent = n >= 27 ? 'OVERLOAD · 超载' : n >= 15 ? 'SIGNAL HIGH' : 'SIGNAL STABLE';

    /* 数据 */
    const power = 100 * Math.pow(1.62, n - 1);
    const radius = 3 * Math.pow(1.26, n - 1);
    const chalk = 1 + Math.floor(n / 3);
    $('#gaugeNum').textContent = n;
    $('#gfill').style.width = pct + '%';
    $('#burst').textContent = (12 + n * 3.7).toFixed(1) + '%';
    $('#pressure').textContent = (1.2 + n * 0.26).toFixed(1) + ' kPa';
    $('#chalk').textContent = chalk + ' 支';
    $('#facts').innerHTML = `
      <li><span>战力指数</span><b>${fmtBig(power)}</b></li>
      <li><span>课堂半径</span><b>${fmtDist(radius)}</b></li>
      <li><span>粉笔消耗</span><b>${chalk} 支 / 天</b></li>
      <li><span>静默时长</span><b>${(0.6 + n * 0.18).toFixed(1)} s</b></li>`;

    /* 曲线 */
    const i = n - 1;
    const x = this.sx(i), y = this.sy(CURVE[i]);
    $('#clipRect').setAttribute('width', x.toFixed(1));
    $('#marker').setAttribute('x1', x); $('#marker').setAttribute('x2', x);
    $('#dot').setAttribute('cx', x); $('#dot').setAttribute('cy', y);
    $('#curveVal').textContent = CURVE[i].toFixed(1);

    /* 刻度状态 */
    document.querySelectorAll('#ticks button').forEach(bt =>
      bt.classList.toggle('on', +bt.dataset.n === n));

    /* 高能状态 */
    document.body.classList.toggle('caos-27', n >= 27 && n < 30);
    document.body.classList.toggle('caos-30', n >= 30);

    window.dispatchEvent(new CustomEvent('level', { detail: { n, prev } }));
  }
};

document.addEventListener('DOMContentLoaded', () => Calibrator.init());
