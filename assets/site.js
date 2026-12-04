/* C9 顶流班 · 站点脚本 */
(function () {
  'use strict';

  /* ---------- 教师数据 ---------- */
  var TEACHERS = {
    xiajiexiang: {
      no: '01', name: '夏杰祥', subject: '语文', role: '原合肥一六八中学 · 语文名师',
      img: 'assets/teachers/xiajiexiang.jpg', glyph: '夏',
      bio: [
        '原合肥一六八中学高级教师，现在带皖智教育集团的语文学科。学校把他放在简章「命题专家引领高考研究团队」的第一个位置。',
        '官网对他的介绍里有一句实在话：学生高考语文最高突破 140 分。'
      ],
      facts: [
        ['头衔', '皖智教育集团语文学科主任、首席教师'],
        ['荣誉', '合肥市首届骨干教师、原 168 中学学科带头人'],
        ['兼任', '安徽省教材教辅评审专家库成员、省市重大考试命题阅卷核心组成员'],
        ['成果', '学生高考语文最高 140 分；核心期刊论文 20 余篇']
      ],
      quote: '为教而学，为学而教，教而可师。',
      cite: '2026 年招生简章 · 学校官网教师页'
    },
    caowenxian: {
      no: '02', name: '曹文宪', subject: '数学', role: '数学',
      img: 'assets/cao/square.jpg', glyph: '曹', simulator: true,
      bio: [
        '2023 年 9 月，芙蓉校区第一次公开课，九大学科同时开讲。数学组那节《高考压轴题——导数的应用》是他上的。',
        '学校的评课记录写得挺具体：导数大汇总、回归教材、课堂导入自然，还专门记了一个词——「六脉神剑」，幽默风趣，起点低，立意高。'
      ],
      facts: [
        ['公开课', '《高考压轴题——导数的应用》（2023.9）'],
        ['评语', '「六脉神剑」，幽默风趣，起点低，立意高'],
        ['发言', '2024 年升旗仪式教师代表，讲一轮复习']
      ],
      quote: '正视成绩，调整心态；调整节奏，规范答题。',
      cite: '学校官网《善教善研促高效，芙蓉课堂展风采》'
    },
    taoshaoping: {
      no: '03', name: '陶绍萍', subject: '英语', role: '英语 · 教研组长',
      img: 'assets/teachers/taoshaoping.png', glyph: '陶',
      bio: [
        '中学英语一级教师，多年高复班经验。学校官网上写她「对高考有深入研究」，多篇德育和高考教研论文拿过市级一、二等奖。',
        '拿过的奖里最硬的一个：马鞍山市高中课堂教学二等奖。'
      ],
      facts: [
        ['职称', '中学英语一级教师'],
        ['获奖', '马鞍山市高中课堂教学二等奖'],
        ['现任', '皖智高复英语教研组长']
      ],
      quote: '',
      cite: '学校官网教师页'
    },
    yinzhibao: {
      no: '04', name: '尹治宝', subject: '物理', role: '原合肥一六八中学 · 物理名师',
      img: 'assets/teachers/yinzhibao.jpg', glyph: '尹', dim: true,
      bio: [
        '合肥一六八中学高三物理组的「旗杆和舵手」——这是 168 自己写的。第五届「师德楷模」，2024 年 3 月退休，之后到皖智带高复。',
        '简章里只给了他八个字的位置：原一六八物理名师。'
      ],
      facts: [
        ['出身', '合肥一六八中学高三物理组资深教师'],
        ['荣誉', '合肥一六八中学第五届「师德楷模」'],
        ['时间', '2024 年 3 月退休，随后任教皖智高复']
      ],
      quote: '静心尽力做好老师，耐心智慧教育学生。',
      cite: '2026 年招生简章 · 合肥一六八中学公众号'
    },
    dengzhenjuan: {
      no: '05', name: '邓真娟', subject: '化学', role: '化学 · 党支部委员',
      img: null, glyph: '邓',
      bio: [
        '学校党支部委员。2024 年 9 月的党员帮扶启动仪式上，她代表教师发言。',
        '官网上她的照片和简历一直没放，能找到的只有新闻报道里的几句话。'
      ],
      facts: [
        ['职务', '合肥皖智高级中学芙蓉校区党支部委员'],
        ['发言', '2024 年「学有名师帮、困有党政扶」启动仪式教师代表']
      ],
      quote: '教师是知识的传授者，也是学生成长道路上的引路人。',
      cite: '学校官网《学有名师帮、困有党政扶》'
    },
    hourenxiang: {
      no: '06', name: '侯仁祥', subject: '生物', role: '生物 · 高级教师',
      img: null, glyph: '侯',
      bio: [
        '中学生物高级教师，原六安市二中高三生物教师，后来到合肥皖智带高三生物。',
        '2024 年 12 月校区那场生物试卷评讲党员示范课，课后点评的就是「生物组侯老师」。'
      ],
      facts: [
        ['职称', '中学生物高级教师'],
        ['来历', '原任教六安市二中高三生物']
      ],
      quote: '',
      cite: '学校官网《聚焦试题讲评，明方向促提升》'
    }
  };
  var ORDER = ['xiajiexiang', 'caowenxian', 'taoshaoping', 'yinzhibao', 'dengzhenjuan', 'hourenxiang'];

  window.C9 = { TEACHERS: TEACHERS, ORDER: ORDER };

  /* ---------- 页面进场 / 转场 ---------- */
  var body = document.body;
  var curtain = document.querySelector('.curtain');

  function ready() {
    if (curtain) curtain.classList.add('up');
  }
  if (document.readyState === 'complete') setTimeout(ready, 60);
  else window.addEventListener('load', function () { setTimeout(ready, 60); });
  setTimeout(ready, 1200);

  document.addEventListener('click', function (e) {
    var a = e.target.closest('a');
    if (!a) return;
    var href = a.getAttribute('href');
    if (!href) return;
    if (a.target === '_blank' || /^(https?:|mailto:|tel:|#)/.test(href)) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    if (curtain) curtain.classList.remove('up');
    document.body.style.pointerEvents = 'none';
    setTimeout(function () { window.location.href = href; }, 430);
  });

  window.addEventListener('pageshow', function (e) {
    if (e.persisted) {
      body.style.pointerEvents = '';
      if (curtain) { curtain.style.transition = 'none'; curtain.classList.add('up'); }
      setTimeout(function () { if (curtain) curtain.style.transition = ''; }, 60);
    }
  });

  /* ---------- 导航 ---------- */
  var nav = document.querySelector('.nav');
  var burger = document.querySelector('.burger');
  var drawer = document.querySelector('.drawer');
  if (burger && drawer) {
    burger.addEventListener('click', function () {
      burger.classList.toggle('on');
      drawer.classList.toggle('on');
      document.body.style.overflow = drawer.classList.contains('on') ? 'hidden' : '';
    });
  }
  function onScroll() {
    if (nav) nav.classList.toggle('solid', window.scrollY > 24);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- 滚动显现 ---------- */
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var items = document.querySelectorAll('.r');
  if (reduce || !('IntersectionObserver' in window)) {
    [].forEach.call(items, function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -5% 0px' });
    [].forEach.call(items, function (el) { io.observe(el); });
  }

  /* ---------- 数字滚动 ---------- */
  function countTo(el) {
    var to = parseFloat(el.dataset.to), dec = (el.dataset.to.split('.')[1] || '').length;
    if (reduce) { el.textContent = el.dataset.to; return; }
    var t0 = null, dur = 1400;
    function step(t) {
      if (!t0) t0 = t;
      var p = Math.min((t - t0) / dur, 1);
      var e = 1 - Math.pow(1 - p, 4);
      var v = to * e;
      el.textContent = dec ? v.toFixed(dec) : Math.round(v).toLocaleString('en-US');
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  var cnts = document.querySelectorAll('.cnt');
  if ('IntersectionObserver' in window) {
    var io2 = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) { countTo(en.target); io2.unobserve(en.target); } });
    }, { threshold: 0.5 });
    [].forEach.call(cnts, function (el) { io2.observe(el); });
  } else {
    [].forEach.call(cnts, countTo);
  }

  /* ---------- 进度条 ---------- */
  var bars = document.querySelectorAll('.bar i');
  function fill(el) { el.style.width = el.dataset.w; }
  if ('IntersectionObserver' in window && bars.length) {
    var io3 = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) { fill(en.target); io3.unobserve(en.target); } });
    }, { threshold: 0.3 });
    [].forEach.call(bars, function (el) { io3.observe(el); });
  } else {
    [].forEach.call(bars, fill);
  }

  /* ---------- 标签页 ---------- */
  var tabs = document.querySelectorAll('.tabs button');
  if (tabs.length) {
    [].forEach.call(tabs, function (b) {
      b.addEventListener('click', function () {
        [].forEach.call(tabs, function (x) { x.classList.remove('on'); });
        b.classList.add('on');
        var ids = [].map.call(tabs, function (x) { return x.dataset.panel; });
        ids.forEach(function (id) {
          var p = document.getElementById(id);
          if (p) p.classList.toggle('on', id === b.dataset.panel);
        });
        // 重新触发条状图
        var panel = document.getElementById(b.dataset.panel);
        if (panel) {
          [].forEach.call(panel.querySelectorAll('.bar i'), function (i) {
            i.style.width = '0';
            requestAnimationFrame(function () { setTimeout(function () { i.style.width = i.dataset.w; }, 60); });
          });
          [].forEach.call(panel.querySelectorAll('.cnt'), function (el) {
            if (!el.dataset.done) { el.dataset.done = '1'; countTo(el); }
          });
        }
      });
    });
  }

  /* ---------- 教师卡光标徽章 ---------- */
  var badge = document.querySelector('.cbadge');
  if (badge && window.matchMedia('(hover:hover)').matches) {
    var cards = document.querySelectorAll('[data-badge]');
    [].forEach.call(cards, function (c) {
      c.addEventListener('mouseenter', function (e) {
        badge.classList.add('on');
        move(e);
      });
      c.addEventListener('mousemove', move);
      c.addEventListener('mouseleave', function () { badge.classList.remove('on'); });
    });
    function move(e) {
      badge.style.left = e.clientX + 'px';
      badge.style.top = e.clientY + 'px';
    }
  }

  /* ---------- 教师详情渲染 ---------- */
  var detail = document.getElementById('tdetail');
  if (detail) {
    var key = new URLSearchParams(window.location.search).get('t');
    var d = TEACHERS[key];
    if (!d) {
      window.location.replace('teachers.html');
      return;
    }
    if (d.simulator) { window.location.replace('cao.html'); return; }
    var idx = ORDER.indexOf(key);
    var prev = ORDER[(idx - 1 + ORDER.length) % ORDER.length];
    var next = ORDER[(idx + 1) % ORDER.length];

    document.title = d.name + ' · ' + d.subject + ' — C9 顶流班';

    var port = d.img
      ? '<img src="' + d.img + '" alt="' + d.name + '"' + (d.dim ? ' class="dim"' : '') + '>'
      : '<div class="pl">' + d.glyph + '</div>';

    detail.innerHTML =
      '<div class="port r">' +
        '<div class="frame">' + port + '</div>' +
        '<div class="cap">' + (d.simulator ? '图源：本人的梗图 · 见下方模拟器' : (d.img ? '图源学校官网 / 招生简章' : '学校未公开照片 · 以姓氏代')) + '</div>' +
      '</div>' +
      '<div class="info r" style="--d:.08s">' +
        '<div class="no">' + d.no + ' / ' + d.subject + '</div>' +
        '<h1>' + d.name + '</h1>' +
        '<div class="role">' + d.role + '</div>' +
        '<div class="bio">' + d.bio.map(function (p) { return '<p>' + p + '</p>'; }).join('') + '</div>' +
        (d.facts && d.facts.length
          ? '<ul class="facts">' + d.facts.map(function (f) {
              return '<li><span class="k">' + f[0] + '</span><span>' + f[1] + '</span></li>';
            }).join('') + '</ul>'
          : '') +
        (d.quote ? '<blockquote>' + d.quote + '<cite>— ' + d.cite + '</cite></blockquote>' : '<p class="note" style="margin-top:26px">出处：' + d.cite + '</p>') +
        (d.simulator
          ? '<a class="simcta" href="cao.html">' +
              '<span class="sk">EXPERIMENT 01 · 互动装置</span>' +
              '<span class="st">滑动变阻器</span>' +
              '<span class="sd">把滑片从 1 推到 30，看曹老师如何从班主任变成宇宙常数。</span>' +
              '<span class="sb">进入模拟器 <i>→</i></span>' +
            '</a>'
          : '') +
        '<div class="tnav">' +
          '<a href="teacher.html?t=' + prev + '"><span class="k">← 上一位</span><b>' + TEACHERS[prev].name + '</b></a>' +
          '<a class="next" href="teacher.html?t=' + next + '"><span class="k">下一位 →</span><b>' + TEACHERS[next].name + '</b></a>' +
        '</div>' +
      '</div>';

    // 重新观察新插入的 .r
    if ('IntersectionObserver' in window) {
      var io4 = new IntersectionObserver(function (es) {
        es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io4.unobserve(en.target); } });
      }, { threshold: 0.1 });
      [].forEach.call(detail.querySelectorAll('.r'), function (el) {
        if (reduce) el.classList.add('in'); else io4.observe(el);
      });
    } else {
      [].forEach.call(detail.querySelectorAll('.r'), function (el) { el.classList.add('in'); });
    }

    document.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') window.location.href = 'teacher.html?t=' + prev;
      if (e.key === 'ArrowRight') window.location.href = 'teacher.html?t=' + next;
    });
  }
})();
