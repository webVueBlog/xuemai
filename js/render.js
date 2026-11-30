/* ============================================================
 * 学脉 XueMai · 渲染引擎(render)
 * - 学科主题注入(CSS 变量)
 * - 内容块渲染器(10 种块类型,支撑 8 学科差异化展示)
 * - 章节详情整页渲染(10 个栏目)
 * ============================================================ */
(function (global) {
  "use strict";

  /* ---------- 基础工具 ---------- */
  var icon = global.XMIcon || function (n, sz) { return ""; };
  function esc(s) {
    if (s == null) return "";
    return String(s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function escKeepB(s) { /* 允许 <b> 加粗,其余转义 */
    return String(s == null ? "" : s)
      .replace(/&(?![a-zA-Z]+;)/g, "&amp;").replace(/<(?!\/?b>)/g, "&lt;").replace(/>/g, "&gt;");
  }
  /* 只允许安全的 SVG 结构，移除 script / foreignObject / 事件属性 / 外部引用 */
  function sanitizeSvg(raw) {
    if (!raw || typeof raw !== "string" || typeof DOMParser === "undefined") return "";
    var doc;
    try { doc = new DOMParser().parseFromString(raw, "image/svg+xml"); } catch (e) { return ""; }
    var svg = doc && doc.documentElement;
    if (!svg || String(svg.tagName).toLowerCase() !== "svg") return "";
    var okTags = { svg: 1, g: 1, path: 1, rect: 1, circle: 1, ellipse: 1, line: 1, polyline: 1, polygon: 1,
      text: 1, tspan: 1, defs: 1, marker: 1, lineargradient: 1, radialgradient: 1, stop: 1 };
    var okAttrs = { viewbox: 1, xmlns: 1, width: 1, height: 1, fill: 1, stroke: 1, "stroke-width": 1,
      "stroke-dasharray": 1, "stroke-linecap": 1, "stroke-linejoin": 1, "stroke-opacity": 1, "fill-opacity": 1,
      opacity: 1, transform: 1, x: 1, y: 1, dx: 1, dy: 1, "font-size": 1, "font-family": 1, "font-weight": 1,
      "text-anchor": 1, "dominant-baseline": 1, points: 1, cx: 1, cy: 1, r: 1, rx: 1, ry: 1,
      x1: 1, y1: 1, x2: 1, y2: 1, d: 1, "marker-end": 1, "marker-start": 1, "marker-mid": 1,
      id: 1, offset: 1, "stop-color": 1, "stop-opacity": 1, gradientunits: 1 };
    function clean(node) {
      if (node.nodeType === 3) return;
      if (node.nodeType !== 1) { node.remove(); return; }
      var tag = String(node.tagName).toLowerCase();
      if (!okTags[tag]) { node.remove(); return; }
      for (var i = node.attributes.length - 1; i >= 0; i--) {
        var name = node.attributes[i].name.toLowerCase();
        if (name.indexOf("on") === 0 || name === "href" || name === "xlink:href" || name === "style" || name === "class") {
          node.removeAttribute(node.attributes[i].name);
        } else if (!okAttrs[name] && name.indexOf("data-") !== 0) {
          node.removeAttribute(node.attributes[i].name);
        }
      }
      var kids = Array.from(node.childNodes);
      for (var k = 0; k < kids.length; k++) clean(kids[k]);
    }
    clean(svg);
    return svg.outerHTML;
  }

  function syncBadge(status, mini) {
    if (status === "verified") return '<span class="badge badge-verified"><span class="dot"></span>已核对</span>';
    if (status === "stub") return '<span class="badge badge-stub"><span class="dot"></span>建设中</span>';
    return '<span class="badge badge-pending"><span class="dot"></span>待核对' + (mini ? "" : "·以纸质教材为准") + "</span>";
  }
  function stars(n) {
    n = Math.max(1, Math.min(3, Number(n) || 1));
    return { 1: "低", 2: "中", 3: "高" }[n];
  }

  /* ---------- 学科主题注入 ---------- */
  function applySubjectTheme(el, subject, stage) {
    if (!el) return;
    if (subject) {
      el.style.setProperty("--subj", subject.color);
      el.style.setProperty("--subj-weak", subject.weak);
      /* 深色:在主题色基础上加深,用于文字 */
      el.style.setProperty("--subj-deep", shade(subject.color, -0.25));
    }
    if (stage) el.style.setProperty("--st", stage.color);
  }
  function shade(hex, k) {
    var m = /^#?([0-9a-f]{6})$/i.exec(hex || "");
    if (!m) return hex || "#4f46e5";
    var n = parseInt(m[1], 16), r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
    var f = function (c) { return Math.max(0, Math.min(255, Math.round(c + c * k))); };
    return "#" + ((1 << 24) + (f(r) << 16) + (f(g) << 8) + f(b)).toString(16).slice(1);
  }

  /* ============================================================
   * 内容块渲染器(数据结构见 docs/03-数据结构设计.md)
   * 支持块型:para / formula / quote / annotation / steps / dialog
   *          timeline / table / cards / diagram / compare / hintbox
   * ============================================================ */
  var BLOCK_RENDERERS = {
    para: function (b) { return '<p class="blk-para">' + escKeepB(b.text) + "</p>"; },

    formula: function (b) {
      return '<div class="blk-formula">' + escKeepB(b.text) +
        (b.note ? '<span class="fx-note">' + esc(b.note) + "</span>" : "") + "</div>";
    },

    quote: function (b) {
      return '<div class="blk-quote"><div class="q-src">' + icon("book", 13) + esc(b.source || "教材原文") +
        (b.sync === "pending" ? ' <span class="syncflag">待核对</span>' : "") +
        '</div><div class="q-text">' + esc(b.text) + "</div></div>";
    },

    annotation: function (b) {
      return '<div class="blk-annotation"><div class="an-quote">“' + esc(b.quote) +
        '”</div><div class="an-note">' + escKeepB(b.note) + "</div></div>";
    },

    steps: function (b) {
      var lis = (b.items || []).map(function (s) {
        return '<div class="step"><div class="step-body">' +
          '<div class="st-title">' + esc(s.title) + "</div>" +
          '<div class="st-detail">' + escKeepB(s.detail) + "</div>" +
          (s.purpose ? '<span class="st-purpose">目的:' + esc(s.purpose) + "</span>" : "") +
          "</div></div>";
      }).join("");
      return '<div class="blk-steps">' + lis + "</div>";
    },

    dialog: function (b) {
      var lines = (b.lines || []).map(function (l) {
        return '<div class="dlg-line"><div class="who">' + esc(l.who) + "</div>" +
          '<div class="bubble">' + esc(l.text) + (l.cn ? '<span class="cn">' + esc(l.cn) + "</span>" : "") +
          "</div></div>";
      }).join("");
      return '<div class="blk-dialog">' + lines + "</div>";
    },

    timeline: function (b) {
      var items = (b.items || []).map(function (t) {
        return '<div class="tl-item"><div class="tl-when">' + esc(t.when) +
          '</div><div class="tl-text">' + escKeepB(t.text) + "</div></div>";
      }).join("");
      return '<div class="blk-timeline">' + items + "</div>";
    },

    table: function (b) {
      var thead = (b.head || []).map(function (h) { return "<th>" + esc(h) + "</th>"; }).join("");
      var rows = (b.rows || []).map(function (r) {
        return "<tr>" + r.map(function (c) { return "<td>" + esc(c) + "</td>"; }).join("") + "</tr>";
      }).join("");
      return '<div class="blk-table-wrap"><table class="blk-table"><thead><tr>' + thead +
        "</tr></thead><tbody>" + rows + "</tbody></table></div>";
    },

    cards: function (b) {
      var cs = (b.cards || []).map(function (c) {
        return '<div class="blk-card"><div class="c-title">' + esc(c.title) + "</div>" +
          (c.subtitle ? '<div class="c-sub">' + esc(c.subtitle) + "</div>" : "") +
          '<div class="c-body">' + escKeepB(c.body) + "</div></div>";
      }).join("");
      return '<div class="blk-cards">' + cs + "</div>";
    },

    diagram: function (b) {
      var svg = sanitizeSvg(b.svg);
      return '<div class="blk-diagram">' + (svg || '<p class="dim">示意图不可用</p>') +
        (b.title ? '<div class="d-title">' + esc(b.title) + "</div>" : "") + "</div>";
    },

    compare: function (b) {
      var l = b.left || {}, r = b.right || {};
      return '<div class="blk-compare">' +
        '<div class="cmp-side bad"><span class="cmp-tag">' + icon("close", 11) + '常见错误</span>' + escKeepB(l.body) + "</div>" +
        '<div class="cmp-side good"><span class="cmp-tag">' + icon("check", 11) + '正确理解</span>' + escKeepB(r.body) + "</div>" +
        "</div>";
    },

    hintbox: function (b) {
      return '<div class="blk-hintbox">' + icon("hints", 15) + "<span>" + escKeepB(b.text) + "</span></div>";
    }
  };

  function renderBlocks(blocks) {
    if (!Array.isArray(blocks) || !blocks.length) return '<p class="dim">暂无内容。</p>';
    return blocks.map(function (b) {
      var fn = BLOCK_RENDERERS[b && b.type];
      if (!fn) return '<p class="blk-para">' + esc(b && (b.text || JSON.stringify(b))) + "</p>";
      return fn(b);
    }).join("");
  }

  /* ---------- 知识框架树 ---------- */
  function renderFrameworkNode(node) {
    var children = (node.children || []).length
      ? '<div class="kf-children">' + node.children.map(renderFrameworkNode).join("") + "</div>"
      : "";
    return '<div class="kf-node"><span class="kf-label">' + esc(node.label) + "</span>" + children + "</div>";
  }

  /* ---------- 内容完整度 ---------- */
  var FIELDS = ["meta","objectives","knowledgePoints","framework","notes","keyPoints","pitfalls","examples","exerciseAnswers","analogies","hints","practices"];
  function completeness(content) {
    if (!content) return 0;
    var filled = FIELDS.filter(function (f) {
      var v = content[f];
      if (v == null) return false;
      if (Array.isArray(v)) return v.length > 0;
      if (typeof v === "object") return Object.keys(v).length > 0;
      return String(v).length > 0;
    }).length;
    return Math.round((filled / FIELDS.length) * 100);
  }

  /* ============================================================
   * 章节详情(10 栏目)
   * ============================================================ */
  var SECTIONS = [
    { id: "sec-objectives", icon: "objectives", name: "学习目标", en: "OBJECTIVES" },
    { id: "sec-framework",  icon: "framework",  name: "知识点与知识框架", en: "FRAMEWORK" },
    { id: "sec-notes",      icon: "notes",      name: "学霸笔记", en: "TOP NOTES" },
    { id: "sec-keypoints",  icon: "keypoints",  name: "重难点", en: "KEY POINTS" },
    { id: "sec-pitfalls",   icon: "pitfalls",   name: "易错点", en: "PITFALLS" },
    { id: "sec-examples",   icon: "examples",   name: "典型例题讲解", en: "WORKED EXAMPLES" },
    { id: "sec-answers",    icon: "answers",    name: "教材习题答案", en: "ANSWERS" },
    { id: "sec-analogies",  icon: "analogies",  name: "生活化类比", en: "ANALOGIES" },
    { id: "sec-hints",      icon: "hints",      name: "思路提示", en: "HINTS" },
    { id: "sec-practices",  icon: "practices",  name: "举一反三练习", en: "TRANSFER" },
    { id: "sec-game",       icon: "game",       name: "速测小游戏", en: "MINI GAME" }
  ];

  function sectionWrap(sec, inner, lead) {
    return '<section class="sec" id="' + sec.id + '">' +
      '<h2><span class="sec-ico">' + icon(sec.icon, 16) + "</span>" + sec.name +
      '<span class="sec-en">' + sec.en + "</span></h2>" +
      (lead ? '<p class="sec-lead">' + esc(lead) + "</p>" : "") +
      inner + "</section>";
  }

  function renderExampleCard(ex, idx) {
    var pending = ex.questionSync === "pending";
    var steps = (ex.steps && ex.steps.length)
      ? '<div class="ex-sec"><div class="ex-sec-title">' + icon("framework", 14) + "分步骤解析</div>" +
        '<div class="blk-steps">' + ex.steps.map(function (s) {
          return '<div class="step"><div class="step-body">' +
            '<div class="st-title">' + esc(s.title) + "</div>" +
            '<div class="st-detail">' + escKeepB(s.detail) + "</div>" +
            (s.purpose ? '<span class="st-purpose">目的:' + esc(s.purpose) + "</span>" : "") +
            "</div></div>";
        }).join("") + "</div></div>"
      : "";
    var keyIdea = ex.keyIdea
      ? '<div class="ex-sec"><div class="blk-hintbox">' + icon("hints", 15) + "<span><b>关键思路:</b>" + esc(ex.keyIdea) + "</span></div></div>"
      : "";
    var analogy = ex.analogy
      ? '<div class="ex-sec"><div class="analogy-card"><div class="a-title">' + icon("analogies", 14) + "生活化类比</div>" + escKeepB(ex.analogy) + "</div></div>"
      : "";
    var hints = (ex.hints && ex.hints.length)
      ? '<div class="ex-sec"><div class="ex-sec-title">' + icon("hints", 14) + "思路提示(先自己想,再点开)</div>" +
        ex.hints.map(function (h, i) {
          return '<details class="reveal"><summary>提示 ' + (i + 1) + "</summary><div class='rv-body'>" + esc(h) + "</div></details>";
        }).join("") + "</div>"
      : "";
    var transfers = (ex.transfers && ex.transfers.length)
      ? '<div class="ex-sec"><div class="ex-sec-title">' + icon("practices", 14) + "举一反三(点击看答案)</div>" +
        ex.transfers.map(function (t, i) {
          return '<div class="practice-card"><span class="p-variant">变式' + (i + 1) + "</span>" +
            '<span class="p-q">' + esc(t.question) + "</span>" +
            (t.hint ? '<details class="reveal"><summary>思路提示</summary><div class="rv-body">' + esc(t.hint) + "</div></details>" : "") +
            '<details class="reveal"><summary>参考答案</summary><div class="rv-body">' + esc(t.answer) + "</div></details></div>";
        }).join("") + "</div>"
      : "";
    return '<div class="example-card">' +
      '<div class="ex-head"><span class="ex-no">' + esc(ex.sourceNo || "例" + (idx + 1)) + "</span>" +
      (ex.type ? '<span class="ex-type">' + esc(ex.type) + "</span>" : "") +
      (pending ? '<span class="badge badge-pending"><span class="dot"></span>题干原文待核对</span>' : '<span class="badge badge-verified"><span class="dot"></span>平台原创题</span>') +
      "</div>" +
      '<div class="ex-q"><div class="q-label">' + (pending ? "【教材同步题·原文以纸质教材为准】" : "【题目】") +
      '</div><div class="q-text">' + esc(ex.question) + "</div></div>" +
      keyIdea + steps + analogy + hints +
      (ex.answer ? '<div class="ex-sec"><div class="ex-sec-title">' + icon("answers", 14) + '解答</div><div class="ex-answer">' + esc(ex.answer) + "</div></div>" : "") +
      transfers + "</div>";
  }

  function renderChapterBody(ch) {
    var c = ch.content;
    if (!c) {
      return '<div class="sec-building"><div class="big">' + icon("building", 40) + "</div><p>该章节内容建设中,已按教材目录占位。</p>" +
        '<p class="dim">章节名与顺序已按教材目录登记(待核对);学习内容将由内容团队按样板格式补齐。</p></div>';
    }
    var html = "";

    /* 1 学习目标 */
    html += sectionWrap(SECTIONS[0],
      '<ul class="obj-list">' + (c.objectives || []).map(function (o) {
        return '<li><span class="lv">' + esc(o.level || "了解") + "</span><span>" + esc(o.text) + "</span></li>";
      }).join("") + "</ul>",
      "对应课程标准的学习结果要求,标注认知层级(了解 / 理解 / 掌握 / 运用)。");

    /* 2 知识点与框架 */
    var kpRows = (c.knowledgePoints || []).map(function (k, i) {
      return "<tr><td>" + (k.order || i + 1) + "</td><td>" + esc(k.name) + "</td><td><span class='req'>" +
        esc(k.requirement || "了解") + "</span></td></tr>";
    }).join("");
    html += sectionWrap(SECTIONS[1],
      '<table class="kp-table"><thead><tr><th style="width:52px">序</th><th>知识点(与教材同步,顺序不得改动)</th><th style="width:76px">要求</th></tr></thead><tbody>' +
      (kpRows || "<tr><td colspan='3'>暂无</td></tr>") + "</tbody></table>" +
      '<h4 style="margin:16px 0 6px">知识框架</h4>' +
      '<div class="kf-tree">' + renderFrameworkNode(c.framework || { label: "待建设", children: [] }) + "</div>",
      "知识点顺序与教材一致;框架树为平台原创整理,用于建立结构化记忆。");

    /* 3 学霸笔记 */
    html += sectionWrap(SECTIONS[2],
      (c.notes || []).map(function (n) {
        return '<div class="note-card"><div class="note-head"><span class="note-title">' + icon("notes", 15) + esc(n.title) +
          "</span><span class='note-tags'>" + (n.tags || []).map(function (t) {
            return "<span class='tag'>" + esc(t) + "</span>";
          }).join("") + "</span></div><div class='note-body blocks'>" + renderBlocks(n.blocks) + "</div></div>";
      }).join("") || '<p class="dim">暂无笔记。</p>',
      "平台原创学法内容:结构化、口语化、可迁移的「学霸式」整理。");

    /* 4 重难点 */
    html += sectionWrap(SECTIONS[3],
      (c.keyPoints || []).map(function (k) {
        return '<div class="kp-point" data-kind="' + esc(k.type || "重点") + '"><div class="kp-text">' + esc(k.text) +
          "</div>" +
          '<div class="kp-row"><b>为什么重要:</b>' + esc(k.why || "—") + "</div>" +
          '<div class="kp-row"><b>怎么攻克:</b>' + esc(k.strategy || "—") + "</div></div>";
      }).join(""),
      "重点 = 考什么;难点 = 哪里容易卡。每条附攻克策略。");

    /* 5 易错点 */
    html += sectionWrap(SECTIONS[4],
      (c.pitfalls || []).map(function (p) {
        return '<div class="ans-item"><div class="ans-no">' + icon("pitfalls", 14) + "错在哪</div>" +
          '<div class="blk-compare">' +
          '<div class="cmp-side bad"><span class="cmp-tag">' + icon("close", 11) + '错解</span>' + esc(p.wrong) + "</div>" +
          '<div class="cmp-side good"><span class="cmp-tag">' + icon("check", 11) + '正解</span>' + esc(p.right) + "</div>" +
          "</div>" +
          '<div class="blk-hintbox"><span><b>错因分析:</b>' + esc(p.analysis) + "</span></div></div>";
      }).join(""),
      "错解 / 正解 / 错因三栏对照,先见错、再纠偏。");

    /* 6 典型例题 */
    html += sectionWrap(SECTIONS[5],
      (c.examples || []).map(renderExampleCard).join("") || '<p class="dim">暂无例题。</p>',
      "每题配:关键思路 → 分步骤解析 → 生活化类比 → 思路提示(先想后看)→ 举一反三。");

    /* 7 教材习题答案 */
    html += sectionWrap(SECTIONS[6],
      (c.exerciseAnswers || []).map(function (a) {
        var steps = (a.steps && a.steps.length)
          ? '<div class="blk-steps">' + a.steps.map(function (s) {
              return '<div class="step"><div class="step-body"><div class="st-title">' + esc(s.title) + "</div>" +
                '<div class="st-detail">' + escKeepB(s.detail) + "</div></div></div>";
            }).join("") + "</div>"
          : "";
        return '<div class="ans-item"><div class="ans-no">' + esc(a.no) +
          (a.sync === "pending" ? ' <span class="badge badge-pending"><span class="dot"></span>编号/题干待核对</span>' : "") +
          "</div>" +
          '<div class="ans-q">' + esc(a.question) + "</div>" +
          '<div class="ex-answer">答:' + esc(a.answer) + "</div>" +
          (steps ? '<div style="margin-top:8px"><b style="font-size:12.5px;color:var(--xm-primary-hover)">分步骤解析</b></div>' + steps : "") +
          "</div>";
      }).join("") || '<p class="dim">暂无习题答案。</p>',
      "教材同步:题号与题干必须与教材完全一致;未核对条目一律标注「待核对」。");

    /* 8 生活化类比 */
    html += sectionWrap(SECTIONS[7],
      (c.analogies || []).map(function (a) {
        return '<div class="analogy-card"><div class="a-title">' + icon("analogies", 14) + esc(a.target) + " ≈ " + esc(a.source) +
          "</div>" + esc(a.mapping) + "</div>";
      }).join(""),
      "把抽象概念锚定在生活经验上:目标概念 ↔ 熟悉事物 ↔ 映射关系。");

    /* 9 思路提示 */
    html += sectionWrap(SECTIONS[8],
      (c.hints || []).map(function (h) {
        return '<details class="reveal"><summary>【' + esc(h.scene || "通用") + "】什么时候用?</summary>" +
          '<div class="rv-body">' + esc(h.text) + "</div></details>";
      }).join(""),
      "按使用场景组织的「触发式」提示:什么时机、先想什么、再防什么。");

    /* 10 举一反三 */
    html += sectionWrap(SECTIONS[9],
      (c.practices || []).map(function (p, i) {
        return '<div class="practice-card"><span class="p-variant">' + esc(p.variant || "变式" + (i + 1)) +
          "</span><span class='p-q'>" + esc(p.question) + "</span>" +
          (p.hint ? '<details class="reveal"><summary>思路提示</summary><div class="rv-body">' + esc(p.hint) + "</div></details>" : "") +
          '<details class="reveal"><summary>参考答案</summary><div class="rv-body">' + esc(p.answer) + "</div></details></div>";
      }).join(""),
      "变式阶梯:同源不同形,从「会一道」到「会一类」。");

    /* 11 速测小游戏(轻量彩蛋:数据全部来自本章练习,不写库、不排名) */
    var deck = gameDeck(c);
    if (deck.length) {
      html += sectionWrap(SECTIONS[10],
        '<div style="text-align:center;padding:14px 0">' +
        '<div class="big" style="color:var(--xm-primary)">' + icon("game", 40) + "</div>" +
        '<p style="margin:10px 0 4px"><b>翻牌速测</b> · 已用本章 ' + deck.length + ' 道变式题生成卡组</p>' +
        '<p class="dim" style="font-size:13px;margin:0 0 14px">先自己作答,再点击卡片翻面验证;答对点亮一格。</p>' +
        '<button class="btn" data-action="open-game" data-val="' + esc(ch.id) + '">开始挑战</button></div>',
        "纯前端彩蛋:不记录成绩、不影响数据;关闭即离开,不占用核心流程。");
    }

    return html;
  }

  function renderChapterPage(ch, tb, ctx) {
    var subject = ctx.subject, stage = ctx.stage, grade = ctx.grade;
    var c = ch.content;
    var hasContent = !!c;
    var hero = '<div class="ch-hero">' +
      '<div class="ch-kicker">' + esc(stage.name) + " · " + esc(grade.name) + " · " + esc(subject.name) +
      " · " + esc(tb.versionName) + " " + esc(tb.volume) + (ch.unit ? " · " + esc(ch.unit) : "") + "</div>" +
      "<h1>" + esc(ch.order) + " " + esc(ch.title) + "</h1>" +
      '<div class="ch-tags">' +
      (hasContent && c.meta ? "<span>" + icon("clock", 12) + esc(c.meta.duration || "—") + "</span><span>难度 " + stars(c.meta.difficulty) + "</span>" : "") +
      (hasContent
        ? "<span>内容完整度 " + completeness(c) + "%</span>"
        : "<span>" + icon("building", 12) + "内容建设中 · 目录已登记</span>") +
      syncBadge(ch.sync) +
      "</div>" +
      (ch.sync === "pending"
        ? '<div class="ch-check">本章「' + esc(ch.order) + " " + esc(ch.title) +
          '」的章节名、知识点顺序及教材原题均未与纸质教材逐字核对,当前内容仅供格式与流程演示。</div>'
        : "") +
      "</div>";

    /* 建设中章节:侧栏不渲染栏目锚点(无对应 section,点了也是死链) */
    var sideNav = '<aside class="side-nav"><div class="sn-title">本节导航</div>' +
      (hasContent
        ? SECTIONS.map(function (s, i) {
            return '<a href="#' + s.id + '"><span class="no">' + String(i + 1).padStart(2, "0") + "</span>" + s.name + "</a>";
          }).join("")
        : '<div class="dim" style="font-size:12.5px;padding:4px 10px 10px;line-height:1.8">本章内容建设中,栏目导航将在内容补齐后出现。</div>') +
      '<div class="sn-back"><a href="#/browse">← 返回浏览</a>' +
      '<a href="#/admin/chapter/' + esc(ch.id) + '">编辑本章内容</a></div></aside>';

    return '<div class="chapter-page">' + sideNav + '<div class="ch-main">' + hero + renderChapterBody(ch) + "</div></div>";
  }

  /* ---------- 小游戏卡组 ---------- */
  function gameDeck(content) {
    var deck = [];
    if (!content) return deck;
    (content.practices || []).forEach(function (p) {
      if (p.question && p.answer) deck.push({ q: p.question, a: p.answer, src: p.variant || "举一反三" });
    });
    (content.examples || []).forEach(function (ex) {
      (ex.transfers || []).forEach(function (t, i) {
        if (t.question && t.answer) deck.push({ q: t.question, a: t.answer, src: (ex.sourceNo || "例题") + " · 变式" + (i + 1) });
      });
    });
    return deck;
  }

  /* ---------- 导出 ---------- */
  global.XMRender = {
    esc: esc, escKeepB: escKeepB, syncBadge: syncBadge, stars: stars,
    applySubjectTheme: applySubjectTheme,
    renderBlocks: renderBlocks,
    renderFrameworkNode: renderFrameworkNode,
    renderExampleCard: renderExampleCard,
    renderChapterPage: renderChapterPage,
    renderChapterBody: renderChapterBody,
    completeness: completeness,
    gameDeck: gameDeck,
    FIELDS: FIELDS,
    SECTIONS: SECTIONS
  };
})(window);
