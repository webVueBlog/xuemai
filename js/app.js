/* ============================================================
 * 学脉 XueMai · 应用逻辑
 * M1 数据层(Store) / M2 浏览筛选 / M3 章节详情
 * M4 学科展示引擎(render.js) / M5 内容管理 / M6 路由
 * ------------------------------------------------------------
 * 性能预留:Store.loadChapterTextbook 目前同步返回内置数据;
 * 大规模内容库场景下,该函数是「按需分片加载」的接缝点
 * (见 docs/07-架构分析与推荐方案.md)。
 * ============================================================ */
(function () {
  "use strict";
  var LS_KEY = "xuemai.store.v1";
  var LS_NOTICE = "xuemai.notice.dismissed";
  var BS_KEY = "xuemai.browse.state";
  var appEl = document.getElementById("app");

  /* ================= M1 数据层 ================= */
  function deepClone(o) { return JSON.parse(JSON.stringify(o)); }
  function isValidStore(o) {
    if (!o || typeof o !== "object") return false;
    if (![o.stages, o.grades, o.subjects, o.textbooks].every(Array.isArray)) return false;
    if (!o.stages.length || !o.grades.length || !o.subjects.length) return false;
    var every = function (arr, fn) { return arr.every(function (x) { return x && typeof x === "object" && fn(x); }); };
    if (!every(o.stages, function (x) { return typeof x.id === "string" && typeof x.name === "string"; })) return false;
    if (!every(o.grades, function (x) { return typeof x.id === "string" && typeof x.stageId === "string"; })) return false;
    if (!every(o.subjects, function (x) { return typeof x.id === "string" && Array.isArray(x.stages); })) return false;
    if (!every(o.textbooks, function (x) {
      return typeof x.id === "string" && x.stageId && x.gradeId && x.subjectId && Array.isArray(x.chapters) &&
        x.chapters.every(function (c) { return c && typeof c.id === "string" && typeof c.title === "string"; });
    })) return false;
    var stageIds = new Set(o.stages.map(function (x) { return x.id; }));
    var gradeIds = new Set(o.grades.map(function (x) { return x.id; }));
    var subjectIds = new Set(o.subjects.map(function (x) { return x.id; }));
    return o.textbooks.every(function (t) {
      return stageIds.has(t.stageId) && gradeIds.has(t.gradeId) && subjectIds.has(t.subjectId);
    });
  }
  function loadStore() {
    try {
      var s = localStorage.getItem(LS_KEY);
      if (s) { var o = JSON.parse(s); if (isValidStore(o)) return o; }
    } catch (e) { /* 数据损坏则回落种子 */ }
    return deepClone(window.XUEMAI_SEED);
  }
  var store = loadStore();
  function saveStore() {
    try { localStorage.setItem(LS_KEY, JSON.stringify(store)); return true; }
    catch (e) { toast("保存失败:浏览器存储空间不足 " + e.message, "err"); return false; }
  }
  function resetStore() { localStorage.removeItem(LS_KEY); store = deepClone(window.XUEMAI_SEED); saveStore(); }

  function stageById(id) { return store.stages.find(function (s) { return s.id === id; }) || store.stages[0]; }
  function gradeById(id) { return store.grades.find(function (g) { return g.id === id; }) || null; }
  function subjectById(id) { return store.subjects.find(function (s) { return s.id === id; }) || null; }
  function findTextbook(id) { return store.textbooks.find(function (t) { return t.id === id; }) || null; }
  function findChapter(id) {
    for (var i = 0; i < store.textbooks.length; i++) {
      var t = store.textbooks[i], j = -1;
      var ch = (t.chapters || []).find(function (c, k) { if (c.id === id) { j = k; return true; } return false; });
      if (ch) return { tb: t, ch: ch, index: j };
    }
    return null;
  }
  function textbooksFor(stageId, gradeId, subjectId) {
    return store.textbooks.filter(function (t) {
      return t.stageId === stageId && t.gradeId === gradeId && t.subjectId === subjectId;
    });
  }
  /* 按需加载接缝:当前同步;未来可替换为 fetch 分片 */
  function loadChapterTextbook() { return store; }

  /* ================= 工具 ================= */
  var R = window.XMRender;
  var icon = window.XMIcon || function () { return ""; };
  var STAGE_ICON = { primary: "stagePrimary", junior: "stageJunior", senior: "stageSenior", university: "stageUniversity" };
  var SUBJECT_ICON = { chinese: "chinese", math: "math", english: "english", physics: "physics", chemistry: "chemistry",
    biology: "biology", history: "history", geography: "geography", politics: "politics", amath: "amath",
    lalgebra: "lalgebra", prob: "prob", cphysics: "cphysics", cenglish: "cenglish", marx: "marx" };
  function fillNavIcons() {
    document.querySelectorAll(".xm-nav-ico[data-ico]").forEach(function (el) {
      el.innerHTML = icon(el.getAttribute("data-ico"), 16);
    });
  }
  function toast(msg, type) {
    var el = document.createElement("div");
    el.className = "toast " + (type || "");
    el.setAttribute("role", "status");
    el.setAttribute("aria-live", "polite");
    el.textContent = msg;
    document.body.appendChild(el);
    requestAnimationFrame(function () { el.classList.add("show"); });
    setTimeout(function () { el.classList.remove("show"); setTimeout(function () { el.remove(); }, 300); }, 2200);
  }
  function confirmDialog(msg) { return window.confirm(msg); } /* MVP 用原生确认;生产替换为模态 */
  function setNav(id) {
    document.querySelectorAll(".xm-nav a[data-nav-id]").forEach(function (a) {
      a.classList.toggle("active", a.getAttribute("data-nav-id") === id);
    });
  }
  function scrollTop() { window.scrollTo({ top: 0, behavior: "auto" }); }

  /* ================= 浏览状态 ================= */
  var DEFAULT_BROWSE = { stageId: "junior", gradeId: "j8", subjectId: "physics", tbId: null, q: "" };
  function browseState() {
    try {
      var s = JSON.parse(sessionStorage.getItem(BS_KEY));
      if (s && s.stageId) return Object.assign({}, DEFAULT_BROWSE, s);
    } catch (e) {}
    return Object.assign({}, DEFAULT_BROWSE);
  }
  function setBrowse(patch) {
    var s = Object.assign(browseState(), patch);
    if (patch.stageId) { /* 切学段:年级/科目回落到该学段第一项 */
      var gs = store.grades.filter(function (g) { return g.stageId === s.stageId; });
      if (!gs.some(function (g) { return g.id === s.gradeId; })) s.gradeId = gs[0].id;
      var subs = subjectsOfStage(s.stageId, s.gradeId);
      if (!subs.some(function (x) { return x.id === s.subjectId; })) s.subjectId = subs[0].id;
      s.tbId = null;
    }
    if (patch.gradeId) {
      var subs2 = subjectsOfStage(s.stageId, s.gradeId);
      if (!subs2.some(function (x) { return x.id === s.subjectId; })) s.subjectId = subs2[0].id;
      s.tbId = null;
    }
    if (patch.subjectId) s.tbId = null;
    var tbs = textbooksFor(s.stageId, s.gradeId, s.subjectId);
    if (!tbs.some(function (t) { return t.id === s.tbId; })) s.tbId = tbs.length ? tbs[0].id : null;
    sessionStorage.setItem(BS_KEY, JSON.stringify(s));
    return s;
  }
  function subjectsOfStage(stageId, gradeId) {
    /* 科目按当前学段+年级下已有教材的科目展示;无教材科目也列出(灰色) */
    var subs = store.subjects.filter(function (s) { return s.stages.indexOf(stageId) >= 0; });
    return subs.map(function (s) {
      s = Object.assign({}, s);
      s.tbCount = textbooksFor(stageId, gradeId, s.id).length;
      return s;
    });
  }

  /* ============================================================
   * M2 浏览筛选视图
   * ============================================================ */
  function renderBrowse() {
    var s = setBrowse({}); /* 首次进入:规范化年级/科目/教材默认选中 */
    var stage = stageById(s.stageId), grade = gradeById(s.gradeId), subject = subjectById(s.subjectId);
    var grades = store.grades.filter(function (g) { return g.stageId === s.stageId; });
    var subjects = subjectsOfStage(s.stageId, s.gradeId);
    var tbs = textbooksFor(s.stageId, s.gradeId, s.subjectId);

    var stageTabs = '<div class="stage-tabs" role="group" aria-label="学段选择">' + store.stages.map(function (st) {
      var on = st.id === s.stageId;
      return '<button class="stage-tab' + (on ? " on" : "") + '" aria-pressed="' + (on ? "true" : "false") + '" data-action="pick-stage" data-val="' + R.esc(st.id) + '">' +
        icon(STAGE_ICON[st.id] || "book", 15) + "<span class='st-name'>" + R.esc(st.name) + "</span><span class='st-range'>" + R.esc(st.desc) + "</span></button>";
    }).join("") + "</div>";

    var gradeChips = '<div class="chips" role="group" aria-label="年级选择">' + grades.map(function (g) {
      var on = g.id === s.gradeId;
      return '<button class="chip' + (on ? " on" : "") + '" aria-pressed="' + (on ? "true" : "false") + '" data-action="pick-grade" data-val="' + R.esc(g.id) + '">' + R.esc(g.name) + "</button>";
    }).join("") + "</div>";

    var subjectChips = '<div class="chips" role="group" aria-label="科目选择">' + subjects.map(function (sub) {
      var dis = sub.tbCount === 0;
      var on = sub.id === s.subjectId;
      return '<button class="chip' + (on ? " on" : "") + '" aria-pressed="' + (on ? "true" : "false") + '" data-action="pick-subject" data-val="' + R.esc(sub.id) + '" ' + (dis ? 'title="该年级此科目教材整理中"' : "") + ">" +
        icon(SUBJECT_ICON[sub.id] || "book", 14) + R.esc(sub.name) + '<span class="cnt">' + (sub.tbCount ? sub.tbCount + " 版" : "整理中") + "</span></button>";
    }).join("") + "</div>";

    var tbDeck = tbs.length
      ? '<div class="deck">' + tbs.map(function (t) {
          var full = (t.chapters || []).filter(function (c) { return c.content; }).length;
          var sub = subjectById(t.subjectId);
          return '<div class="tb-card' + (t.id === s.tbId ? " on" : "") + '" tabindex="0" role="button" aria-pressed="' + (t.id === s.tbId ? "true" : "false") + '" data-action="pick-tb" data-val="' + R.esc(t.id) + '">' +
            '<div class="tb-name">' + (sub ? icon(SUBJECT_ICON[sub.id] || "book", 15) : "") + R.esc(t.versionName) + " · " + R.esc(t.volume) + "</div>" +
            '<div class="tb-pub">' + R.esc(t.publisher) + " · " + R.esc(t.editionNote || "") + "</div>" +
            '<div class="tb-meta"><span class="tag">' + (t.chapters || []).length + " 章</span>" +
            '<span class="tag ok">' + full + " 章有内容</span>" +
            (t.sync === "pending" ? '<span class="tag warn">目录待核对</span>' : '<span class="tag ok">目录已核对</span>') + "</div></div>";
        }).join("") + "</div>"
      : '<div class="empty-state"><div class="big">' + icon("book", 36) + "</div><p>该年级此科目暂无教材,内容团队整理中。</p></div>";

    appEl.innerHTML =
      '<div class="page-head"><h1>浏览学习内容</h1><span class="sub">学段 → 年级 → 科目 → 教材版本 → 章节 · 五级定位</span></div>' +
      '<div class="filter-card anim-in">' +
      '<div class="filter-row"><div class="filter-label"><span class="step-no">1</span>学段</div>' + stageTabs + "</div>" +
      '<div class="filter-row"><div class="filter-label"><span class="step-no">2</span>年级</div>' + gradeChips +
      '<div class="search-box"><input type="search" id="searchInput" aria-label="搜索章节或知识点" placeholder="搜索章节 / 知识点…" value="' + R.esc(s.q) + '"></div></div>' +
      '<div class="filter-row"><div class="filter-label"><span class="step-no">3</span>科目</div>' + subjectChips + "</div>" +
      '<div class="filter-row"><div class="filter-label"><span class="step-no">4</span>教材版本</div>' + tbDeck + "</div>" +
      "</div>" +
      '<div id="chapterListWrap">' + renderChapterList() + "</div>";

    R.applySubjectTheme(appEl, subject, stage);
    setNav("browse");
    initSearch();
  }

  function renderChapterList() {
    var s = browseState();
    var tb = findTextbook(s.tbId);
    if (!tb) return "";
    var subject = subjectById(tb.subjectId), stage = stageById(tb.stageId);
    var q = (s.q || "").trim().toLowerCase();
    var chapters = (tb.chapters || []).filter(function (c) {
      if (!q) return true;
      var hay = [c.order, c.title, c.unit || ""].join(" ");
      if (c.content && c.content.knowledgePoints) {
        hay += " " + c.content.knowledgePoints.map(function (k) { return k.name; }).join(" ");
      }
      return hay.toLowerCase().indexOf(q) >= 0;
    });

    var rows = "", lastUnit = null;
    if (!chapters.length) {
      rows = '<div class="empty-state"><div class="big">' + icon("search", 36) + '</div><p>没有匹配「' + R.esc(s.q) + '」的章节</p>' +
        '<button class="btn ghost sm" style="margin-top:10px" data-action="clear-search">' + icon("close", 12) + "清空搜索词</button></div>";
    } else {
      chapters.forEach(function (c, i) {
        if (c.unit && c.unit !== lastUnit) {
          rows += '<div class="unit-group">▣ ' + R.esc(c.unit) + "</div>";
          lastUnit = c.unit;
        }
        var pct = R.completeness(c.content);
        rows += '<div class="ch-row anim-in" style="animation-delay:' + Math.min(i * 40, 360) + 'ms" tabindex="0" role="button" data-action="open-ch" data-val="' + R.esc(c.id) + '">' +
          '<span class="ch-order">' + R.esc(c.order || String(i + 1)) + "</span>" +
          '<span><div class="ch-title">' + R.esc(c.title) + "</div>" +
          '<div class="ch-sub">' + (c.content ? pct + "% 内容 · " + (c.content.meta ? R.esc(c.content.meta.duration) : "") : "目录已登记 · 内容建设中") + "</div></span>" +
          '<span class="ch-right"><span class="progress"><i style="width:' + pct + '%"></i></span><span class="progress-label">' +
          (c.content ? pct + "%" : "待建") + "</span>" + R.syncBadge(c.content ? c.sync : "stub", true) + "</span></div>";
      });
    }

    return '<div class="chapter-list"><h3>' + icon(SUBJECT_ICON[subject.id] || "book", 16) + R.esc(subject.name) + " · " +
      R.esc(tb.versionName) + " " + R.esc(tb.volume) +
      '<span class="tag" style="margin-left:8px">' + R.esc(stage.name) + " · " + R.esc(gradeById(tb.gradeId).name) + "</span>" +
      '<span class="tag warn" style="margin-left:4px">' + R.esc(tb.editionNote || "") + "</span>" +
      '<a class="btn ghost sm" style="margin-left:auto" href="#/admin/tb/' + R.esc(tb.id) + '">管理本教材</a></h3>' + rows + "</div>";
  }

  function initSearch() {
    var input = document.getElementById("searchInput");
    if (!input) return;
    var timer = null;
    input.addEventListener("input", function () {
      clearTimeout(timer);
      timer = setTimeout(function () {
        var st = browseState();
        st.q = input.value; /* 直接改会丢:browseState() 每次返回新对象,须整体写回 */
        sessionStorage.setItem(BS_KEY, JSON.stringify(st));
        var wrap = document.getElementById("chapterListWrap");
        if (wrap) wrap.innerHTML = renderChapterList();
      }, 180); /* 防抖 */
    });
  }

  /* ============================================================
   * M3 章节详情视图
   * ============================================================ */
  var scrollSpy = null, scrollBottomHandler = null;
  function destroyScrollSpy() {
    if (scrollSpy) { scrollSpy.disconnect(); scrollSpy = null; }
    if (scrollBottomHandler) {
      window.removeEventListener("scroll", scrollBottomHandler);
      scrollBottomHandler = null;
    }
  }
  function renderChapter(chId) {
    var hit = findChapter(chId);
    if (!hit) { appEl.innerHTML = '<div class="empty-state"><div class="big">' + icon("close", 36) + "</div><p>章节不存在或已被删除。<a href='#/browse'>返回浏览</a></p></div>"; return; }
    var ctx = {
      subject: subjectById(hit.tb.subjectId),
      stage: stageById(hit.tb.stageId),
      grade: gradeById(hit.tb.gradeId)
    };
    var crumbs = [
      ctx.stage.name, ctx.grade.name, ctx.subject.name,
      hit.tb.versionName + " · " + hit.tb.volume,
      hit.ch.order + " " + hit.ch.title
    ].map(function (c, i) {
      return (i ? '<span class="sep">›</span>' : "") + '<span class="crumb' + (i === 4 ? " hit" : "") + '">' + R.esc(c) + "</span>";
    }).join("");

    appEl.innerHTML = '<div class="crumbs anim-in">' + crumbs + "</div>" + R.renderChapterPage(hit.ch, hit.tb, ctx);
    lastSubject = ctx.subject;
    R.applySubjectTheme(appEl, ctx.subject, ctx.stage);
    setNav("");
    initScrollSpy();
  }

  function initScrollSpy() {
    destroyScrollSpy();
    var links = document.querySelectorAll(".side-nav a[href^='#sec-']");
    if (!links.length) return;
    var map = {};
    links.forEach(function (a) { map[a.getAttribute("href").slice(1)] = a; });
    function setActive(id) {
      links.forEach(function (a) { a.classList.remove("active"); });
      var a = map[id];
      if (a) a.classList.add("active");
    }
    /* 触底兜底:最后一节常不进入观察带;且触底时需压制 IO 回调,避免高亮被上一个可见栏目覆盖 */
    function isAtBottom() {
      return window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 60;
    }
    function activateLast() {
      for (var i = links.length - 1; i >= 0; i--) {
        var id = links[i].getAttribute("href").slice(1);
        if (document.getElementById(id)) { setActive(id); return; }
      }
    }
    scrollSpy = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (isAtBottom()) { activateLast(); return; } /* 触底优先:含元素离开观察带时的回调 */
        if (!e.isIntersecting) return;
        setActive(e.target.id);
      });
    }, { rootMargin: "-30% 0px -60% 0px" });
    document.querySelectorAll("section.sec").forEach(function (sec) { scrollSpy.observe(sec); });
    scrollBottomHandler = function () {
      /* 某些 webview 的 scroll 事件早于最终布局:rAF 延迟一帧再判定,保证读到最终 scrollHeight */
      requestAnimationFrame(function () { if (isAtBottom()) activateLast(); });
    };
    window.addEventListener("scroll", scrollBottomHandler, { passive: true });
  }

  /* ============================================================
   * M5 内容管理
   * ============================================================ */
  function renderAdminHome() {
    var tbs = store.textbooks;
    var totalCh = 0, fullCh = 0, pendingCh = 0, pctSum = 0, pctN = 0;
    tbs.forEach(function (t) {
      (t.chapters || []).forEach(function (c) {
        totalCh++;
        if (c.content) { fullCh++; pctSum += R.completeness(c.content); pctN++; }
        if (c.sync === "pending") pendingCh++;
      });
    });
    var rows = tbs.map(function (t) {
      var stage = stageById(t.stageId), sub = subjectById(t.subjectId);
      var full = (t.chapters || []).filter(function (c) { return c.content; }).length;
      return "<tr><td>" + R.esc(stage.name) + " · " + R.esc(gradeById(t.gradeId).name) + "</td>" +
        "<td>" + icon(SUBJECT_ICON[sub.id] || "book", 14) + R.esc(sub.name) + "</td>" +
        "<td><b>" + R.esc(t.versionName) + "</b> " + R.esc(t.volume) + "<div class='dim' style='font-size:12px'>" + R.esc(t.publisher) + "</div></td>" +
        "<td>" + (t.chapters || []).length + " / 有内容 " + full + "</td>" +
        "<td>" + (t.sync === "pending" ? '<span class="badge badge-pending">待核对</span>' : '<span class="badge badge-verified">已核对</span>') + "</td>" +
        '<td class="ops"><a class="btn ghost sm" href="#/admin/tb/' + R.esc(t.id) + '">目录与章节</a> ' +
        '<button class="btn danger sm" data-action="tb-del" data-val="' + R.esc(t.id) + '">删除</button></td></tr>';
    }).join("");

    appEl.innerHTML =
      '<div class="page-head"><h1>内容管理</h1><span class="sub">教材 / 章节 / 笔记 / 例题 / 答案 / 练习 的录入、编辑与整理</span></div>' +
      '<div class="toolbar">' +
      '<button class="btn" data-action="tb-add">' + icon("plus", 14) + "新增教材</button>" +
      '<button class="btn ghost" data-action="export">' + icon("download", 14) + "导出全部JSON</button>" +
      '<button class="btn ghost" data-action="import">' + icon("upload", 14) + "导入JSON</button>" +
      '<input type="file" id="importFile" accept=".json,application/json" hidden>' +
      '<button class="btn danger" data-action="reset-seed">' + icon("reset", 14) + "恢复种子数据</button>" +
      '<span class="dim" style="font-size:12.5px">编辑结果保存在本机浏览器(localStorage),刷新不丢失;正式协作请用「导出/导入」交接。</span></div>' +
      '<div class="admin-grid" style="margin-bottom:16px">' +
      '<div class="stat-card"><div class="n">' + tbs.length + "</div><div class='t'>教材(版本+册次)</div></div>" +
      '<div class="stat-card"><div class="n">' + totalCh + "</div><div class='t'>章节总数(含建设中)</div></div>" +
      '<div class="stat-card"><div class="n">' + fullCh + "</div><div class='t'>已含完整内容的章节</div></div>" +
      '<div class="stat-card"><div class="n"' + (pendingCh ? ' style="color:var(--warn)"' : "") + ">" + pendingCh + "</div><div class='t'>待核对章节</div></div></div>" +
      '<div class="table-wrap"><table class="admin-table"><thead><tr><th>学段·年级</th><th>科目</th><th>教材</th><th>章节</th><th>目录核对</th><th style="width:190px">操作</th></tr></thead><tbody>' +
      (rows || "<tr><td colspan='6' class='dim'>暂无教材</td></tr>") + "</tbody></table></div>";
    setNav("admin");
  }

  /* 动态表单的 label/for 关联；控件无 id 时自动生成 */
  var autoFieldSeq = 0;
  function associateFieldLabels(root) {
    (root || document).querySelectorAll(".field").forEach(function (field) {
      var label = field.querySelector("label");
      var control = field.querySelector("input,select,textarea");
      if (!label || !control) return;
      if (!control.id) control.id = "xm-field-" + (++autoFieldSeq);
      if (label.htmlFor !== control.id) label.setAttribute("for", control.id);
    });
  }

  /* ---------- 教材编辑(元信息 + 章节目录) ---------- */
  function renderTbEditor(tbId) {
    var t = findTextbook(tbId);
    if (!t) { renderAdminHome(); return; }
    var opt = function (list, val, labeller) {
      return list.map(function (o) {
        return "<option value='" + R.esc(o.id) + "'" + (o.id === val ? " selected" : "") + ">" + R.esc(labeller ? labeller(o) : o.name) + "</option>";
      }).join("");
    };
    var chRows = (t.chapters || []).map(function (c, i) {
      return "<tr><td>" + R.esc(c.order) + "</td><td><b>" + R.esc(c.title) + "</b><div class='dim' style='font-size:12px'>" + R.esc(c.unit || "—") + "</div></td>" +
        "<td>" + R.syncBadge(c.sync, true) + "</td>" +
        "<td>" + (c.content ? '<span class="progress"><i style="width:' + R.completeness(c.content) + '%"></i></span> <span class="progress-label">' + R.completeness(c.content) + "%</span>" : '<span class="dim">建设中</span>') + "</td>" +
        '<td class="ops"><a class="btn ghost sm" href="#/chapter/' + R.esc(c.id) + '">预览</a> ' +
        '<a class="btn ghost sm" href="#/admin/chapter/' + R.esc(c.id) + '">编辑内容</a> ' +
        '<button class="btn danger sm" data-action="ch-del" data-val="' + R.esc(c.id) + '">删</button></td></tr>';
    }).join("");

    appEl.innerHTML =
      '<div class="crumbs"><a class="crumb" href="#/admin">内容管理</a><span class="sep">›</span><span class="crumb hit">教材编辑</span></div>' +
      '<div class="editor-form">' +
      '<h3 style="margin-top:0">' + icon("edit", 15) + "章节元信息</h3>" +
      '<div class="admin-grid">' +
      '<div class="field"><label for="tb-stage">学段</label><select id="tb-stage">' + opt(store.stages, t.stageId) + "</select></div>" +
      '<div class="field"><label for="tb-grade">年级</label><select id="tb-grade">' + store.grades.filter(function (g) { return g.stageId === t.stageId; }).map(function (g) { return "<option value='" + R.esc(g.id) + "'" + (g.id === t.gradeId ? " selected" : "") + ">" + R.esc(g.name) + "</option>"; }).join("") + "</select></div>" +
      '<div class="field"><label for="tb-subject">科目</label><select id="tb-subject">' + store.subjects.filter(function (s) { return s.stages.indexOf(t.stageId) >= 0; }).map(function (s) { return "<option value='" + R.esc(s.id) + "'" + (s.id === t.subjectId ? " selected" : "") + ">" + R.esc(s.icon || "") + " " + R.esc(s.name) + "</option>"; }).join("") + "</select></div>" +
      '<div class="field"><label for="tb-publisher">出版社</label><input type="text" id="tb-publisher" value="' + R.esc(t.publisher) + '"></div>' +
      '<div class="field"><label for="tb-version">版本名称</label><input type="text" id="tb-version" value="' + R.esc(t.versionName) + '"></div>' +
      '<div class="field"><label for="tb-volume">册次</label><input type="text" id="tb-volume" value="' + R.esc(t.volume) + '"></div>' +
      '<div class="field"><label for="tb-edition">版次说明 <span class="hint">无法确认的版次务必注明「待核对」</span></label><input type="text" id="tb-edition" value="' + R.esc(t.editionNote || "") + '"></div>' +
      '<div class="field"><label for="tb-sync">目录核对状态</label><select id="tb-sync"><option value="pending"' + (t.sync === "pending" ? " selected" : "") + '>待核对</option><option value="verified"' + (t.sync === "verified" ? " selected" : "") + ">已核对(与纸质目录逐字一致)</option></select></div>" +
      "</div>" +
      '<div class="toolbar"><button class="btn" data-action="tb-save" data-val="' + R.esc(t.id) + '">保存教材信息</button><button class="btn ghost" data-action="tb-reset" data-val="' + R.esc(t.id) + '">撤销改动</button></div>' +
      "</div>" +
      '<div class="editor-form" style="margin-top:16px"><h3 style="margin-top:0">' + icon("list", 15) + "章节目录" + '<span class="dim" style="font-size:12.5px;font-weight:400">(章节名、顺序必须与纸质教材一致;不确定则标「待核对」)</span></h3>' +
      '<div class="table-wrap"><table class="admin-table"><thead><tr><th>序号</th><th>章节名(所属单元)</th><th>核对状态</th><th>内容完整度</th><th style="width:230px">操作</th></tr></thead><tbody>' +
      (chRows || "<tr><td colspan='5' class='dim'>暂无章节</td></tr>") + "</tbody></table></div>" +
      '<div class="toolbar"><input type="text" id="newChOrder" aria-label="新章节序号" placeholder="序号,如:第一单元 / Unit 1 / 第3节" style="width:190px">' +
      '<input type="text" id="newChTitle" aria-label="新章节名" placeholder="章节名(照录教材,如:运动的快慢)" style="width:260px">' +
      '<input type="text" id="newChUnit" aria-label="新章节所属单元" placeholder="所属单元(可空)" style="width:200px">' +
      '<button class="btn" data-action="ch-add" data-val="' + R.esc(t.id) + '">'+ icon("plus", 14) + "新增章节</button></div>" +
      "</div>";
    setNav("admin");
    associateFieldLabels(appEl);
  }

  /* ---------- 章节内容编辑 ---------- */
  var SEP = "|";
  function parseLines(text, n, label, errors) {
    return String(text || "").split(/\n+/).map(function (line) { return line.trim(); }).filter(Boolean).map(function (line) {
      var parts = line.split(SEP).map(function (p) { return p.trim(); });
      if (parts.length < 2 && n >= 2) errors.push(label + " 格式应为 " + n + " 段以「|」分隔:" + line.slice(0, 24) + "…");
      while (parts.length < n) parts.push("");
      return parts.slice(0, n);
    });
  }
  function contentToForm(c) {
    c = c || {};
    return {
      duration: (c.meta && c.meta.duration) || "",
      difficulty: (c.meta && c.meta.difficulty) || 2,
      extras: (c.meta && c.meta.extras || []).join("\n"),
      objectives: (c.objectives || []).map(function (o) { return o.level + SEP + o.text; }).join("\n"),
      kps: (c.knowledgePoints || []).map(function (k) { return k.name + SEP + (k.requirement || ""); }).join("\n"),
      framework: c.framework ? JSON.stringify(c.framework, null, 1) : '{\n "label": "章节名",\n "children": []\n}',
      notes: c.notes ? JSON.stringify(c.notes, null, 1) : "[]",
      keypoints: (c.keyPoints || []).map(function (k) { return [k.type || "重点", k.text, k.why || "", k.strategy || ""].join(SEP); }).join("\n"),
      pitfalls: (c.pitfalls || []).map(function (p) { return [p.wrong, p.right, p.analysis].join(SEP); }).join("\n"),
      analogies: (c.analogies || []).map(function (a) { return [a.target, a.source, a.mapping].join(SEP); }).join("\n"),
      hints: (c.hints || []).map(function (h) { return [(h.scene || ""), h.text].join(SEP); }).join("\n"),
      practices: (c.practices || []).map(function (p) { return [p.variant || "", p.question, p.hint || "", p.answer].join(SEP); }).join("\n")
    };
  }

  function exampleFormHtml(ex, i) {
    ex = ex || {};
    var steps = (ex.steps || []).map(function (s) { return [s.title, s.detail, s.purpose || ""].join(SEP); }).join("\n");
    var hints = (ex.hints || []).join("\n");
    var transfers = (ex.transfers || []).map(function (t) { return [t.question, t.hint || "", t.answer].join(SEP); }).join("\n");
    return '<div class="example-card" data-ex="' + i + '" style="margin-bottom:12px">' +
      '<div class="ex-head"><span class="ex-no">例题 ' + (i + 1) + "</span>" +
      '<button class="btn danger sm" style="margin-left:auto" data-action="ex-del">删除本例</button></div>' +
      '<div class="admin-grid">' +
      '<div class="field"><label>编号/出处 <span class="hint">如「例1(教材P2,待核对)」</span></label><input type="text" class="ex-sourceNo" value="' + R.esc(ex.sourceNo || "") + '"></div>' +
      '<div class="field"><label>题型标签</label><input type="text" class="ex-type" value="' + R.esc(ex.type || "") + '"></div>' +
      '<div class="field" style="grid-column:1/-1"><label>题目原文 <span class="hint">教材同步题必须照录;无法确认的编号/表述标注「待核对」</span></label><textarea class="ex-question">' + R.esc(ex.question || "") + "</textarea></div>" +
      '<div class="field"><label>题干核对状态</label><select class="ex-questionSync"><option value="pending">待核对</option><option value="verified"' + (ex.questionSync === "verified" ? " selected" : "") + ">已核对/平台原创</option></select></div>" +
      '<div class="field"><label>关键思路</label><input type="text" class="ex-keyIdea" value="' + R.esc(ex.keyIdea || "") + '"></div>' +
      '<div class="field" style="grid-column:1/-1"><label>分步骤解析 <span class="hint">每行一步:标题|详解|这一步的目的</span></label><textarea class="ex-steps" rows="5">' + R.esc(steps) + "</textarea></div>" +
      '<div class="field" style="grid-column:1/-1"><label>生活化类比</label><textarea class="ex-analogy">' + R.esc(ex.analogy || "") + "</textarea></div>" +
      '<div class="field" style="grid-column:1/-1"><label>思路提示 <span class="hint">每行一条,展示时默认折叠</span></label><textarea class="ex-hints">' + R.esc(hints) + "</textarea></div>" +
      '<div class="field" style="grid-column:1/-1"><label>解答</label><textarea class="ex-answer">' + R.esc(ex.answer || "") + "</textarea></div>" +
      '<div class="field" style="grid-column:1/-1"><label>举一反三 <span class="hint">每行一题:题目|提示|参考答案</span></label><textarea class="ex-transfers" rows="4">' + R.esc(transfers) + "</textarea></div>" +
      "</div></div>";
  }

  function answerFormHtml(a, i) {
    a = a || {};
    var steps = (a.steps || []).map(function (s) { return [s.title, s.detail].join(SEP); }).join("\n");
    return '<div class="ans-item" data-ans="' + i + '">' +
      '<div class="ans-no">答案条目 ' + (i + 1) + '<button class="btn danger sm" style="margin-left:auto" data-action="ans-del">删除</button></div>' +
      '<div class="admin-grid" style="margin-top:8px">' +
      '<div class="field"><label>习题编号 <span class="hint">如「练习一·第1题(待核对)」</span></label><input type="text" class="ans-noInput" value="' + R.esc(a.no || "") + '"></div>' +
      '<div class="field"><label>核对状态</label><select class="ans-sync"><option value="pending">待核对</option><option value="verified"' + (a.sync === "verified" ? " selected" : "") + ">已核对</option></select></div>" +
      '<div class="field" style="grid-column:1/-1"><label>题目原文</label><textarea class="ans-question">' + R.esc(a.question || "") + "</textarea></div>" +
      '<div class="field" style="grid-column:1/-1"><label>答案</label><textarea class="ans-answer">' + R.esc(a.answer || "") + "</textarea></div>" +
      '<div class="field" style="grid-column:1/-1"><label>分步骤解析 <span class="hint">每行:标题|详解</span></label><textarea class="ans-steps">' + R.esc(steps) + "</textarea></div>" +
      "</div></div>";
  }

  function renderChEditor(chId) {
    var hit = findChapter(chId);
    if (!hit) { renderAdminHome(); return; }
    var ch = hit.ch, c = ch.content || {}, f = contentToForm(ch.content);
    /* 分组锚点导航:长表单(≈8屏)快速定位;scrollIntoView 不改写 hash */
    var anchor_html = '<div class="anchor-tabs" id="edAnchors">' +
      [["fm-meta","元信息"],["fm-objectives","目标"],["fm-kps","知识点"],["fm-notes","笔记"],
       ["fm-keypoints","重难点"],["fm-pitfalls","易错"],["fm-examples","例题"],["fm-answers","答案"],
       ["fm-analogies","类比"],["fm-hints","提示"],["fm-practices","练习"]].map(function (g) {
        return '<button class="chip" data-anchor="' + g[0] + '">' + g[1] + "</button>";
      }).join("") + "</div>";

    appEl.innerHTML =
      '<div class="crumbs"><a class="crumb" href="#/admin">内容管理</a><span class="sep">›</span>' +
      '<a class="crumb" href="#/admin/tb/' + R.esc(hit.tb.id) + '">' + R.esc(hit.tb.versionName) + " " + R.esc(hit.tb.volume) + "</a>" +
      '<span class="sep">›</span><span class="crumb hit">' + R.esc(ch.order) + " " + R.esc(ch.title) + "</span></div>" +
      anchor_html +
      '<div class="editor-form" id="fm-meta">' +
      "<h3 style='margin-top:0'>" + icon("notes", 15) + "教材元信息</h3>" +
      '<div class="admin-grid">' +
      '<div class="field"><label for="ch-order">章节序号</label><input type="text" id="ch-order" value="' + R.esc(ch.order) + '"></div>' +
      '<div class="field"><label for="ch-title">章节名(照录教材)</label><input type="text" id="ch-title" value="' + R.esc(ch.title) + '"></div>' +
      '<div class="field"><label for="ch-unit">所属单元</label><input type="text" id="ch-unit" value="' + R.esc(ch.unit || "") + '"></div>' +
      '<div class="field"><label for="ch-sync">核对状态</label><select id="ch-sync"><option value="pending">待核对</option><option value="verified"' + (ch.sync === "verified" ? " selected" : "") + ">已核对(章节名/顺序/原文已逐字核对)</option></select></div>" +
      '<div class="field"><label for="c-duration">建议学习时长</label><input type="text" id="c-duration" value="' + R.esc(f.duration) + '" placeholder="如:约2课时 / 45分钟"></div>' +
      '<div class="field"><label for="c-difficulty">难度(1-3)</label><select id="c-difficulty">' + [1, 2, 3].map(function (n) { return "<option value='" + n + "'" + (Number(f.difficulty) === n ? " selected" : "") + ">" + ({ 1: "1 · 低", 2: "2 · 中", 3: "3 · 高" })[n] + "</option>"; }).join("") + "</select></div>" +
      '<div class="field" style="grid-column:1/-1"><label for="c-extras">补充说明(每行一条)</label><textarea id="c-extras">' + R.esc(f.extras) + "</textarea></div>" +
      "</div></div>" +

      '<div class="editor-form" id="fm-objectives" style="margin-top:16px"><h3 style="margin-top:0">' + icon("objectives", 15) + "学习目标" + '<span class="dim" style="font-size:12px">每行:认知层级|目标描述</span></h3>' +
      '<div class="field"><textarea id="c-objectives" aria-label="学习目标（每行：认知层级|目标描述）" rows="4" placeholder="理解|小数乘整数的算理&#10;运用|能解决购物计价问题">' + R.esc(f.objectives) + "</textarea></div></div>" +

      '<div class="editor-form" id="fm-kps" style="margin-top:16px"><h3 style="margin-top:0">' + icon("framework", 15) + "知识点" + '<span class="dim" style="font-size:12px">每行:知识点名|要求(了解/理解/掌握/运用);顺序=行序,须与教材一致</span></h3>' +
      '<div class="field"><textarea id="c-kps" aria-label="知识点（每行：知识点名|要求）" rows="5">' + R.esc(f.kps) + "</textarea></div>" +
      '<div class="field"><label>知识框架树(JSON)</label><textarea id="c-framework" class="mono" rows="6">' + R.esc(f.framework) + "</textarea><div class='err' id='err-framework'></div></div></div>" +

      '<div class="editor-form" id="fm-notes" style="margin-top:16px"><h3 style="margin-top:0">' + icon("notes", 15) + "学霸笔记(JSON 块结构)" + '<span class="dim" style="font-size:12px">块型:para/formula/quote/annotation/steps/dialog/timeline/table/cards/diagram/compare/hintbox</span></h3>' +
      '<div class="field"><textarea id="c-notes" aria-label="学霸笔记 JSON 块结构" class="mono" rows="8">' + R.esc(f.notes) + "</textarea><div class='err' id='err-notes'></div></div></div>" +

      '<div class="editor-form" id="fm-keypoints" style="margin-top:16px"><h3 style="margin-top:0">' + icon("keypoints", 15) + "重难点" + '<span class="dim" style="font-size:12px">每行:重点或难点|内容|为什么重要|攻克策略</span></h3>' +
      '<div class="field"><textarea id="c-keypoints" aria-label="重难点（每行：类型|内容|为什么重要|攻克策略）" rows="3">' + R.esc(f.keypoints) + "</textarea></div></div>" +

      '<div class="editor-form" id="fm-pitfalls" style="margin-top:16px"><h3 style="margin-top:0">' + icon("pitfalls", 15) + "易错点" + '<span class="dim" style="font-size:12px">每行:错解|正解|错因分析</span></h3>' +
      '<div class="field"><textarea id="c-pitfalls" aria-label="易错点（每行：错解|正解|错因分析）" rows="3">' + R.esc(f.pitfalls) + "</textarea></div></div>" +

      '<div class="editor-form" id="fm-examples" style="margin-top:16px"><h3 style="margin-top:0">' + icon("examples", 15) + "典型例题</h3>" + '<div id="ex-list">' +
      ((c.examples || []).map(function (ex, i) { return exampleFormHtml(ex, i); }).join("") || '<p class="dim">暂无例题</p>') +
      '</div><div class="toolbar"><button class="btn" data-action="ex-add">' + icon("plus", 14) + "新增例题</button></div></div>" +

      '<div class="editor-form" id="fm-answers" style="margin-top:16px"><h3 style="margin-top:0">' + icon("answers", 15) + "教材习题答案</h3>" + '<div id="ans-list">' +
      ((c.exerciseAnswers || []).map(function (a, i) { return answerFormHtml(a, i); }).join("") || '<p class="dim">暂无答案条目</p>') +
      '</div><div class="toolbar"><button class="btn" data-action="ans-add">' + icon("plus", 14) + "新增答案条目</button></div></div>" +

      '<div class="editor-form" id="fm-analogies" style="margin-top:16px"><h3 style="margin-top:0">' + icon("analogies", 15) + "生活化类比" + '<span class="dim" style="font-size:12px">每行:目标概念|类比来源|映射关系</span></h3>' +
      '<div class="field"><textarea id="c-analogies" aria-label="生活化类比（每行：目标概念|类比来源|映射关系）" rows="3">' + R.esc(f.analogies) + "</textarea></div></div>" +

      '<div class="editor-form" id="fm-hints" style="margin-top:16px"><h3 style="margin-top:0">' + icon("hints", 15) + "思路提示" + '<span class="dim" style="font-size:12px">每行:使用场景|提示内容</span></h3>' +
      '<div class="field"><textarea id="c-hints" aria-label="思路提示（每行：使用场景|提示内容）" rows="3">' + R.esc(f.hints) + "</textarea></div></div>" +

      '<div class="editor-form" id="fm-practices" style="margin-top:16px"><h3 style="margin-top:0">' + icon("practices", 15) + "举一反三练习" + '<span class="dim" style="font-size:12px">每行:变式标签|题目|提示|参考答案</span></h3>' +
      '<div class="field"><textarea id="c-practices" aria-label="举一反三（每行：变式标签|题目|提示|参考答案）" rows="4">' + R.esc(f.practices) + "</textarea></div></div>" +

      '<div class="sticky-save">' +
      '<span class="dim" id="save-msg"></span>' +
      '<a class="btn ghost" href="#/chapter/' + R.esc(ch.id) + '">' + icon("eye", 14) + "预览章节页</a>" +
      '<button class="btn" data-action="ch-save" data-val="' + R.esc(ch.id) + '">' + icon("save", 14) + "保存全部内容</button></div>" +
      '<div class="sticky-spacer"></div>';
    setNav("admin");
    associateFieldLabels(appEl);
  }

  function collectChapterForm(chId) {
    var hit = findChapter(chId);
    if (!hit) return null;
    var errors = [];
    var val = function (id) { return (document.getElementById(id) || {}).value || ""; };
    var content = {
      meta: {
        duration: val("c-duration"),
        difficulty: Number(val("c-difficulty")) || 2,
        extras: val("c-extras").split(/\n+/).map(function (s) { return s.trim(); }).filter(Boolean)
      },
      objectives: parseLines(val("c-objectives"), 2, "学习目标", errors).map(function (p) { return { level: p[0], text: p[1] }; }),
      knowledgePoints: parseLines(val("c-kps"), 2, "知识点", errors).map(function (p, i) { return { order: i + 1, name: p[0], requirement: p[1] }; }),
      keyPoints: parseLines(val("c-keypoints"), 4, "重难点", errors).map(function (p) { return { type: p[0], text: p[1], why: p[2], strategy: p[3] }; }),
      pitfalls: parseLines(val("c-pitfalls"), 3, "易错点", errors).map(function (p) { return { wrong: p[0], right: p[1], analysis: p[2] }; }),
      analogies: parseLines(val("c-analogies"), 3, "生活化类比", errors).map(function (p) { return { target: p[0], source: p[1], mapping: p[2] }; }),
      hints: parseLines(val("c-hints"), 2, "思路提示", errors).map(function (p) { return { scene: p[0], text: p[1] }; }),
      practices: parseLines(val("c-practices"), 4, "举一反三", errors).map(function (p) { return { variant: p[0], question: p[1], hint: p[2], answer: p[3] }; }),
      examples: [], exerciseAnswers: []
    };
    /* JSON 字段 */
    try {
      var fw = JSON.parse(val("c-framework"));
      if (!fw || !fw.label) throw new Error("framework 需要至少 {label, children}");
      content.framework = fw;
      document.getElementById("err-framework").textContent = "";
    } catch (e) { errors.push("知识框架 JSON:" + e.message); document.getElementById("err-framework").textContent = e.message; }
    try {
      var notes = JSON.parse(val("c-notes"));
      content.notes = Array.isArray(notes) ? notes : [notes];
      document.getElementById("err-notes").textContent = "";
    } catch (e) { errors.push("学霸笔记 JSON:" + e.message); document.getElementById("err-notes").textContent = e.message; }

    /* 例题 */
    document.querySelectorAll("#ex-list [data-ex]").forEach(function (card) {
      var q = function (sel) { var el = card.querySelector(sel); return el ? el.value : ""; };
      content.examples.push({
        sourceNo: q(".ex-sourceNo"), type: q(".ex-type"), question: q(".ex-question"),
        questionSync: q(".ex-questionSync") || "pending", keyIdea: q(".ex-keyIdea"),
        steps: parseLines(q(".ex-steps"), 3, "例题「" + q(".ex-sourceNo") + "」步骤", errors).map(function (p) { return { title: p[0], detail: p[1], purpose: p[2] }; }),
        analogy: q(".ex-analogy"),
        hints: q(".ex-hints").split(/\n+/).map(function (s) { return s.trim(); }).filter(Boolean),
        answer: q(".ex-answer"),
        transfers: parseLines(q(".ex-transfers"), 3, "例题举一反三", errors).map(function (p) { return { question: p[0], hint: p[1], answer: p[2] }; })
      });
    });
    /* 习题答案 */
    document.querySelectorAll("#ans-list [data-ans]").forEach(function (item) {
      var q = function (sel) { var el = item.querySelector(sel); return el ? el.value : ""; };
      content.exerciseAnswers.push({
        no: q(".ans-noInput"), sync: q(".ans-sync") || "pending", question: q(".ans-question"), answer: q(".ans-answer"),
        steps: parseLines(q(".ans-steps"), 2, "答案步骤", errors).map(function (p) { return { title: p[0], detail: p[1] }; })
      });
    });
    return { errors: errors, content: content, meta: { order: val("ch-order"), title: val("ch-title"), unit: val("ch-unit"), sync: val("ch-sync") } };
  }

  /* ---------- 导入 / 导出 ---------- */
  function exportJson() {
    var blob = new Blob([JSON.stringify(store, null, 2)], { type: "application/json" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "xuemai-content-" + new Date().toISOString().slice(0, 10) + ".json";
    document.body.appendChild(a); a.click(); a.remove();
    toast("已导出全部内容 JSON", "ok");
  }
  function importJson(file) {
    var reader = new FileReader();
    reader.onload = function () {
      try {
        var o = JSON.parse(reader.result);
        if (!isValidStore(o)) throw new Error("文件结构不完整或字段不合法：需要 stages / grades / subjects / textbooks，且教材引用有效");
        if (!confirmDialog("导入会覆盖本机当前内容，是否继续？")) return;
        store = o;
        if (!saveStore()) return;
        toast("导入成功:" + o.textbooks.length + " 本教材", "ok");
        location.hash = "#/admin"; route();
      } catch (e) { toast("导入失败:" + e.message, "err"); }
    };
    reader.readAsText(file);
  }

  /* ============================================================
   * 轻量小游戏:章节速测翻牌(纯前端,不写库、不排名、可随时退出)
   * ============================================================ */
  var game = null, lastSubject = null, gameTrigger = null;
  function shuffle(a) {
    var arr = a.slice();
    for (var i = arr.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = arr[i]; arr[i] = arr[j]; arr[j] = t;
    }
    return arr;
  }
  function openGame(chId) {
    var hit = findChapter(chId);
    if (!hit || !hit.ch.content) return;
    var deck = R.gameDeck(hit.ch.content);
    if (!deck.length) { toast("本章暂无变式题,无法生成卡组", "err"); return; }
    gameTrigger = document.activeElement;
    var shell = document.querySelector(".xm-shell");
    if (shell) shell.inert = true;
    game = { chId: chId, deck: shuffle(deck).slice(0, 6), i: 0, score: 0, flipped: false, marks: [] };
    renderGame();
    var close = document.querySelector("#gameOverlay .game-x");
    if (close) close.focus({ preventScroll: true });
  }
  function closeGame() {
    game = null;
    var ov = document.getElementById("gameOverlay");
    if (ov) ov.remove();
    var shell = document.querySelector(".xm-shell");
    if (shell) shell.inert = false;
    if (gameTrigger && typeof gameTrigger.focus === "function") gameTrigger.focus({ preventScroll: true });
    gameTrigger = null;
  }
  function renderGame() {
    if (!game) return;
    var ov = document.getElementById("gameOverlay");
    if (!ov) {
      ov = document.createElement("div");
      ov.id = "gameOverlay";
      ov.className = "game-overlay";
      ov.setAttribute("role", "dialog");
      ov.setAttribute("aria-modal", "true");
      ov.setAttribute("aria-labelledby", "gameTitle");
      document.body.appendChild(ov);
    }
    R.applySubjectTheme(ov, lastSubject, null);
    var done = game.i >= game.deck.length;
    var card = done ? null : game.deck[game.i];
    var progress = game.deck.map(function (_, k) {
      var cls = k < game.marks.length ? (game.marks[k] ? "done" : "miss") : "";
      return "<i class='" + cls + "'></i>";
    }).join("");

    var body;
    if (done) {
      var n = game.deck.length;
      var praise = game.score === n ? "满分!这一章已经「会一类」了" :
        game.score >= n * 0.6 ? "不错!错题回到「举一反三」再过一遍" : "别灰心,把错题的思路提示再读一遍";
      body = '<div class="game-end"><div class="score">' + game.score + " / " + n + "</div><p>" + praise +
        '</p><div class="game-btns"><button class="btn" data-action="game-restart">再来一局</button>' +
        '<button class="btn ghost" data-action="game-close">结束挑战</button></div></div>';
    } else {
      body =
        '<div class="game-progress">' + progress + "</div>" +
        '<div class="game-count">第 ' + (game.i + 1) + " / " + game.deck.length + " 张 · 来自「" + R.esc(card.src) + "」</div>" +
        '<div class="flip-wrap"><div class="flip-card' + (game.flipped ? " flipped" : "") + '" data-action="game-flip" role="button" tabindex="0" aria-label="翻开卡片查看参考答案">' +
        '<div class="flip-face flip-front"><span class="flip-tip">先自己作答,点击卡片翻面</span><p class="flip-q">' + R.esc(card.q) + "</p></div>" +
        '<div class="flip-face flip-back"><span class="flip-tip">参考答案</span><p class="flip-q">' + R.esc(card.a) + "</p></div>" +
        "</div></div>" +
        '<div class="game-btns">' +
        (game.flipped
          ? '<button class="btn" data-action="game-right">' + icon("check", 13) + '我答对了</button>' +
            '<button class="btn ghost" data-action="game-wrong">' + icon("close", 13) + '没答出</button>'
          : '<span class="dim" style="font-size:13px">翻面后再自评</span>') +
        '<button class="btn ghost" data-action="game-close">退出</button></div>';
    }

    ov.innerHTML = '<div class="game-panel">' +
      '<div class="game-head"><span id="gameTitle">' + icon("game", 16) + "章节速测 · " + R.esc((findChapter(game.chId) || { ch: { title: "" } }).ch.title) + "</span>" +
      '<button class="game-x" data-action="game-close" aria-label="关闭">' + icon("close", 13) + "</button></div>" + body + "</div>";
    requestAnimationFrame(function () {
      var card = ov.querySelector('[data-action="game-flip"]');
      if (card) card.focus();
      else { var close = ov.querySelector('[data-action="game-close"]'); if (close) close.focus(); }
    });
  }
  function gameNext(right) {
    if (!game) return;
    game.marks.push(!!right);
    if (right) game.score++;
    game.i++;
    game.flipped = false;
    renderGame();
  }

  /* ============================================================
   * M6 路由与全局事件
   * ============================================================ */
  var booted = false; /* 是否已渲染过任一路由视图(区分「页内锚点」与「冷启动落到非路由hash」) */
  function route() {
    var h = location.hash || "#/browse";
    if (h.indexOf("#/") !== 0) {
      /* 页内锚点不重渲染;但冷启动(F5/深链)直接落在非路由 hash 时,兜底回浏览页,避免卡在加载态 */
      if (!booted) location.replace("#/browse");
      return;
    }
    scrollTop();
    destroyScrollSpy();
    var parts = h.slice(2).split("/");
    booted = true;
    if (parts[0] === "chapter" && parts[1]) { renderChapter(parts[1]); }
    else if (parts[0] === "admin" && parts[1] === "chapter" && parts[2]) { renderChEditor(parts[2]); }
    else if (parts[0] === "admin" && parts[1] === "tb" && parts[2]) { renderTbEditor(parts[2]); }
    else if (parts[0] === "admin") { renderAdminHome(); }
    else { renderBrowse(); }
  }

  /* 全局点击委托 */
  document.addEventListener("click", function (e) {
    /* 章内锚点:阻止污染路由 hash */
    var anchor = e.target.closest && e.target.closest('a[href^="#sec-"]');
    if (anchor) {
      e.preventDefault();
      var el = document.getElementById(anchor.getAttribute("href").slice(1));
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    var btn = e.target.closest && e.target.closest("[data-action]");
    if (!btn) return;
    var act = btn.getAttribute("data-action"), v = btn.getAttribute("data-val");
    var st;

    switch (act) {
      case "pick-stage": setBrowse({ stageId: v }); renderBrowse(); break;
      case "pick-grade": setBrowse({ gradeId: v }); renderBrowse(); break;
      case "pick-subject": setBrowse({ subjectId: v }); renderBrowse(); break;
      case "pick-tb": setBrowse({ tbId: v }); renderBrowse(); break;
      case "open-ch": location.hash = "#/chapter/" + v; break;
      case "clear-search": {
        var stc = browseState(); stc.q = "";
        sessionStorage.setItem(BS_KEY, JSON.stringify(stc));
        var inp = document.getElementById("searchInput"); if (inp) inp.value = "";
        var wrapC = document.getElementById("chapterListWrap");
        if (wrapC) wrapC.innerHTML = renderChapterList();
        break;
      }

      /* --- 管理动作 --- */
      case "tb-add": {
        var id = "tb-" + Date.now().toString(36);
        store.textbooks.push({ id: id, stageId: browseState().stageId, gradeId: browseState().gradeId, subjectId: browseState().subjectId,
          publisher: "(待填写出版社)", versionName: "新教材", volume: "(册次)", editionNote: "待核对", sync: "pending", chapters: [] });
        saveStore(); location.hash = "#/admin/tb/" + id; route(); break;
      }
      case "tb-reset": {
        renderTbEditor(v);
        toast("已撤销未保存的修改");
        break;
      }
      case "tb-save": {
        var t = findTextbook(v);
        if (t) {
          t.stageId = document.getElementById("tb-stage").value;
          t.gradeId = document.getElementById("tb-grade").value;
          t.subjectId = document.getElementById("tb-subject").value;
          t.publisher = document.getElementById("tb-publisher").value.trim();
          t.versionName = document.getElementById("tb-version").value.trim();
          t.volume = document.getElementById("tb-volume").value.trim();
          t.editionNote = document.getElementById("tb-edition").value.trim();
          t.sync = document.getElementById("tb-sync").value;
          saveStore(); toast("教材信息已保存", "ok"); renderTbEditor(v);
        }
        break;
      }
      case "tb-del": {
        if (!confirmDialog("确定删除整本教材及其全部章节?此操作不可撤销(可先导出备份)。")) return;
        store.textbooks = store.textbooks.filter(function (t) { return t.id !== v; });
        saveStore(); toast("教材已删除"); location.hash = "#/admin"; route(); break;
      }
      case "ch-add": {
        var t2 = findTextbook(v);
        var order = document.getElementById("newChOrder").value.trim() || "新章节";
        var title = document.getElementById("newChTitle").value.trim() || "(未命名,待核对)";
        var unit = document.getElementById("newChUnit").value.trim();
        t2.chapters.push({ id: "ch-" + Date.now().toString(36), order: order, title: title, unit: unit || null, sync: "pending", content: null });
        saveStore(); toast("章节已加入目录(待核对)", "ok"); renderTbEditor(v); break;
      }
      case "ch-del": {
        if (!confirmDialog("确定删除该章节及其全部内容?")) return;
        var hit = findChapter(v);
        if (hit) { hit.tb.chapters.splice(hit.index, 1); saveStore(); toast("章节已删除"); renderTbEditor(hit.tb.id); }
        break;
      }
      case "ch-save": {
        var packed = collectChapterForm(v);
        if (!packed) return;
        if (packed.errors.length) { toast("保存失败,共 " + packed.errors.length + " 处格式问题(见表单红字)", "err"); break; }
        var hit2 = findChapter(v);
        hit2.ch.order = packed.meta.order; hit2.ch.title = packed.meta.title;
        hit2.ch.unit = packed.meta.unit || null; hit2.ch.sync = packed.meta.sync;
        hit2.ch.content = packed.content;
        saveStore();
        var msg = document.getElementById("save-msg");
        if (msg) msg.textContent = "已保存,完整度 " + R.completeness(packed.content) + "%";
        toast("章节内容已保存", "ok"); break;
      }
      case "ex-add": {
        var list = document.getElementById("ex-list");
        var idx = list.querySelectorAll("[data-ex]").length;
        list.insertAdjacentHTML("beforeend", exampleFormHtml({}, idx));
        associateFieldLabels(list);
        list.querySelector("[data-ex='" + idx + "']").scrollIntoView({ behavior: "smooth", block: "center" });
        break;
      }
      case "ex-del": {
        var card = btn.closest("[data-ex]");
        if (confirmDialog("删除这道例题?")) {
          card.remove();
          document.querySelectorAll("#ex-list [data-ex]").forEach(function (el, i) {
            el.setAttribute("data-ex", i);
            el.querySelector(".ex-no").textContent = "例题 " + (i + 1);
          });
        }
        break;
      }
      case "ans-add": {
        var alist = document.getElementById("ans-list");
        var ai = alist.querySelectorAll("[data-ans]").length;
        alist.insertAdjacentHTML("beforeend", answerFormHtml({}, ai));
        associateFieldLabels(alist);
        alist.querySelector("[data-ans='" + ai + "']").scrollIntoView({ behavior: "smooth", block: "center" });
        break;
      }
      case "ans-del": {
        var item = btn.closest("[data-ans]");
        if (confirmDialog("删除这条答案?")) item.remove();
        break;
      }
      /* --- 小游戏 --- */
      case "open-game": openGame(v); break;
      case "game-flip":
        if (game) {
          game.flipped = true;
          /* 就地旋转,避免整层重渲染打断 3D 翻面动画 */
          var fc = document.querySelector("#gameOverlay .flip-card");
          if (fc) fc.classList.add("flipped");
          var gbtns = document.querySelector("#gameOverlay .game-btns");
          if (gbtns) gbtns.innerHTML =
            '<button class="btn" data-action="game-right">' + icon("check", 13) + '我答对了</button>' +
            '<button class="btn ghost" data-action="game-wrong">' + icon("close", 13) + '没答出</button>';
        }
        break;
      case "game-right": gameNext(true); break;
      case "game-wrong": gameNext(false); break;
      case "game-close": closeGame(); break;
      case "game-restart": { var id = game && game.chId; closeGame(); openGame(id); break; }

      case "export": exportJson(); break;
      case "import": document.getElementById("importFile").click(); break;
      case "reset-seed": {
        if (confirmDialog("恢复为初始种子数据?当前所有修改将被清除。")) {
          resetStore(); toast("已恢复种子数据", "ok"); route();
        }
        break;
      }
    }
  });

  document.addEventListener("change", function (e) {
    if (e.target && e.target.id === "importFile" && e.target.files[0]) importJson(e.target.files[0]);
    /* 教材编辑里切换学段时联动年级/科目选项(MVP 简化:提示重新选择) */
    if (e.target && e.target.id === "tb-stage") {
      var gSel = document.getElementById("tb-grade");
      var sSel = document.getElementById("tb-subject");
      var stageId = e.target.value;
      gSel.innerHTML = store.grades.filter(function (g) { return g.stageId === stageId; })
        .map(function (g) { return "<option value='" + g.id + "'>" + R.esc(g.name) + "</option>"; }).join("");
      sSel.innerHTML = store.subjects.filter(function (s) { return s.stages.indexOf(stageId) >= 0; })
        .map(function (s) { return "<option value='" + s.id + "'>" + s.icon + " " + R.esc(s.name) + "</option>"; }).join("");
    }
  });

  /* 顶部提示条 */
  var notice = document.getElementById("globalNotice");
  if (notice && localStorage.getItem(LS_NOTICE) !== "1") notice.hidden = false;
  var noticeBtn = document.getElementById("noticeClose");
  if (noticeBtn) noticeBtn.addEventListener("click", function () {
    notice.hidden = true; localStorage.setItem(LS_NOTICE, "1");
  });

  /* 编辑页锚点跳转(不改写 hash,避免污染路由) */
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("[data-anchor]");
    if (!a) return;
    e.preventDefault();
    var el = document.getElementById(a.getAttribute("data-anchor"));
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  });
  /* 键盘可达性:可聚焦的 data-action 元素支持 Enter/Space 触发 */
  document.addEventListener("keydown", function (e) {
    if ((e.key === "Enter" || e.key === " ") && e.target && e.target.matches &&
        e.target.matches('[data-action][tabindex]:not(select):not(input):not(textarea)')) {
      e.preventDefault();
      e.target.click();
    }
  });

  /* Esc 关闭小游戏;点遮罩空白处关闭 */
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && game) { closeGame(); return; }
    if (e.key !== "Tab" || !game) return;
    var ov = document.getElementById("gameOverlay");
    if (!ov) return;
    var focusables = Array.prototype.slice.call(
      ov.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')
    ).filter(function (el) { return !el.disabled && el.offsetParent !== null; });
    if (!focusables.length) return;
    var first = focusables[0], last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
  document.addEventListener("click", function (e) {
    if (e.target && e.target.id === "gameOverlay") closeGame();
  }, true);

  window.addEventListener("hashchange", function () { if (game) closeGame(); });
  window.addEventListener("hashchange", route);
  fillNavIcons();
  route();
})();
