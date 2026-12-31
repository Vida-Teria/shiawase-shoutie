/* 吃饱睡足等幸福 · 药膳手帖 交互逻辑（iOS Safari 兼容） */
(function () {
  'use strict';
  var YS = window.YS;
  var $ = function (s, root) { return (root || document).querySelector(s); };
  var $$ = function (s, root) { return Array.prototype.slice.call((root || document).querySelectorAll(s)); };

  var STORE_FAV = 'ys_fav_v1';
  var STORE_DIARY = 'ys_diary_v1';
  var MOODS = ['松弛', '有点累', '紧绷', '睡得香', '闷闷的', '暖暖的'];

  function readStore(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) { return fallback; }
  }
  function writeStore(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  var state = {
    season: seasonByMonth(new Date().getMonth() + 1),
    favs: readStore(STORE_FAV, {}),
    diaries: readStore(STORE_DIARY, []),
    foodCat: '全部',
    foodQuery: '',
    recipeFilter: '全部',
    globalQuery: '',
    todayIdx: 0,
    mood: '松弛'
  };

  /* 工具 */
  function seasonByMonth(m) {
    if (m >= 2 && m <= 4) return 'spring';
    if (m >= 5 && m <= 6) return 'summer';
    if (m >= 7 && m <= 8) return 'late-summer';
    if (m >= 9 && m <= 10) return 'autumn';
    return 'winter';
  }
  function getSeason(id) {
    for (var i = 0; i < YS.seasons.length; i++) if (YS.seasons[i].id === id) return YS.seasons[i];
    return YS.seasons[0];
  }
  function getRecipe(id) {
    for (var i = 0; i < YS.recipes.length; i++) if (YS.recipes[i].id === id) return YS.recipes[i];
    return null;
  }
  function getCondition(id) {
    for (var i = 0; i < YS.conditions.length; i++) if (YS.conditions[i].id === id) return YS.conditions[i];
    return null;
  }
  function icon(name) { return '<svg><use href="#i-' + (name || 'leaf') + '"/></svg>'; }
  function favKey(type, id) { return type + ':' + id; }
  function isFav(type, id) { return !!state.favs[favKey(type, id)]; }
  function toggleFav(type, id, label) {
    var k = favKey(type, id);
    if (state.favs[k]) { delete state.favs[k]; toast('已从收藏移除'); }
    else { state.favs[k] = { type: type, id: id, label: label, time: Date.now() }; toast('收进手账啦'); }
    writeStore(STORE_FAV, state.favs);
    updateFavButtons();
    renderFavList();
  }
  function heartSvg(on) {
    return '<svg fill="' + (on ? 'currentColor' : 'none') + '"><use href="#i-heart"/></svg>';
  }
  function favBtn(type, id, label, cls) {
    return '<button class="' + (cls || 'fav-mark') + (isFav(type, id) ? ' on' : '') + '" data-fav-type="' + type + '" data-fav-id="' + esc(id) + '" data-fav-label="' + esc(label) + '" aria-label="收藏">' + heartSvg(isFav(type, id)) + '</button>';
  }
  function updateFavButtons() {
    $$('[data-fav-type]').forEach(function (btn) {
      var on = isFav(btn.getAttribute('data-fav-type'), btn.getAttribute('data-fav-id'));
      btn.classList.toggle('on', on);
      var svg = btn.querySelector('svg');
      if (svg) svg.setAttribute('fill', on ? 'currentColor' : 'none');
    });
  }
  var toastTimer;
  function toast(msg) {
    var el = $('#toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('show'); }, 1900);
  }

  /* 导航 */
  function go(page) {
    $$('.page').forEach(function (p) { p.classList.remove('active'); });
    var target = $('#page-' + page);
    if (target) target.classList.add('active');
    $$('.tab').forEach(function (t) { t.classList.toggle('active', t.getAttribute('data-tab') === page); });
    window.scrollTo(0, 0);
    if (page === 'diary') { renderDiary(); renderFavList(); }
    if (page === 'search') renderSearch();
    if (page === 'assistant') { var log = $('#chat-log'); log.scrollTop = log.scrollHeight; }
  }
  function applySeasonTheme(id) {
    var s = getSeason(id);
    var r = document.documentElement.style;
    r.setProperty('--season', s.color);
    r.setProperty('--season-soft', s.soft);
    r.setProperty('--season-accent', s.accent);
  }

  /* 首页 */
  function seasonRecipes() {
    return YS.recipes.filter(function (r) { return r.seasons.indexOf(state.season) >= 0 || r.seasons.indexOf('all') >= 0; });
  }
  function renderDramaStrip() {
    var list = YS.recipes.filter(function (r) { return r.drama; });
    $('#drama-strip').innerHTML = list.map(function (r) {
      return '<div class="list-card" role="button" tabindex="0" style="flex:0 0 215px;min-height:118px" data-open-recipe="' + esc(r.id) + '">' +
        '<div class="li-top"><span class="stamp clay">剧中同款</span>' + favBtn('recipe', r.id, r.name) + '</div>' +
        '<div class="li-title">' + esc(r.name) + '</div>' +
        '<div class="li-sub">' + esc(r.jp || r.seasons.join(' · ')) + '</div>' +
        '<div class="li-desc">' + esc(r.story) + '</div></div>';
    }).join('');
  }
  function renderRhythm() {
    $('#rhythm-preview').innerHTML = YS.rhythm.map(function (x) {
      return '<div class="rhythm-item"><div class="rhythm-time">' + esc(x.time) + ' · ' + esc(x.tag) + '</div>' +
        '<div class="rhythm-title">' + esc(x.title) + '</div><div class="rhythm-text">' + esc(x.text) + '</div></div>';
    }).join('');
  }

  /* 四季 */
  function renderSeasonTabs() {
    $('#season-tabs').innerHTML = YS.seasons.map(function (s) {
      return '<button class="chip dot' + (s.id === state.season ? ' active' : '') + '" data-season="' + s.id + '" style="--c:' + s.color + '">' +
        esc(s.name) + ' · ' + esc(s.label.split('·')[1].trim()) + '</button>';
    }).join('');
  }
  function renderSeasonPanel() {
    var s = getSeason(state.season);
    var rec = getRecipe(s.recipeId);
    var good = s.good.map(function (g) {
      return '<li><b>' + esc(g[0]) + '</b><em>' + esc(g[1]) + '</em></li>';
    }).join('');
    var limit = s.limit.map(function (x) {
      return '<li><b>' + esc(x[0]) + '</b> · ' + esc(x[1]) + '</li>';
    }).join('');
    var terms = s.terms.map(function (t) {
      return '<div class="term"><b>' + esc(t[0]) + '</b><p>' + esc(t[1]) + '</p></div>';
    }).join('');
    $('#season-panel').innerHTML =
      '<div class="season-banner" data-kanji="' + esc(s.name) + '">' +
      '<span class="stamp">当季 · ' + esc(s.period) + '</span>' +
      '<h2 style="margin-top:10px">' + esc(s.label) + '</h2>' +
      '<div class="season-jp">' + esc(s.jp) + ' · ' + esc(s.months) + '</div>' +
      '<p class="season-mood">' + esc(s.mood) + '</p>' +
      '<p class="season-basis">' + esc(s.basis) + '</p></div>' +
      '<div class="pair-grid">' +
      '<div class="pair-box"><h4>' + icon('leaf') + ' 宜常端上桌</h4><ul class="food-list">' + good + '</ul></div>' +
      '<div class="pair-box"><h4 style="color:var(--clay)">' + icon('pot') + ' 少一点更好</h4><ul class="avoid-list">' + limit + '</ul>' +
      '<div class="dashed"></div><div class="hand">当季一盏茶</div>' +
      '<div style="font-size:13px;margin-top:4px"><b style="font-family:var(--serif)">' + esc(s.tea[0]) + '</b><br><span style="color:var(--ink-soft);font-size:12px">' + esc(s.tea[1]) + '</span></div></div>' +
      '</div>' +
      '<div class="drama-quote">「' + esc(s.dramaNote) + '」</div>' +
      (rec ? '<div class="card" style="margin-top:12px;display:flex;justify-content:space-between;align-items:center;gap:10px">' +
        '<div><span class="stamp wood">这一季推荐</span><div class="li-title" style="margin-top:6px">' + esc(rec.name) + '</div>' +
        '<div class="li-sub">' + esc(rec.time) + ' · ' + esc(rec.story.slice(0, 38)) + '…</div></div>' +
        '<button class="link-btn" data-open-recipe="' + esc(rec.id) + '">看做法 ' + icon('arrow') + '</button></div>' : '') +
      '<div class="sec-head" style="margin-top:22px"><div><h3 style="font-size:16px">顺着节气慢慢吃</h3></div></div>' +
      '<div class="terms-grid">' + terms + '</div>';
  }

  /* 调理 */
  function renderConditions() {
    $('#condition-grid').innerHTML = YS.conditions.map(function (c) {
      return '<button class="cond-card" data-open-condition="' + esc(c.id) + '">' +
        '<div class="cond-ico">' + icon(c.icon) + '</div>' +
        '<div style="flex:1;min-width:0"><div class="li-title">' + esc(c.title) + '</div>' +
        '<div class="li-sub">' + esc(c.subtitle) + '</div>' +
        '<div class="li-tags">' + c.tags.slice(0, 3).map(function (t, i) {
          return '<span class="tag' + (i === 0 ? '' : ' alt') + '">' + esc(t) + '</span>';
        }).join('') + '</div></div></button>';
    }).join('');
  }

  /* 图鉴 */
  function renderFoodCats() {
    var cats = ['全部'].concat(YS.categories);
    $('#food-cats').innerHTML = cats.map(function (c) {
      return '<button class="chip' + (state.foodCat === c ? ' active' : '') + '" data-food-cat="' + esc(c) + '">' + esc(c) + '</button>';
    }).join('');
  }
  function renderIngredients() {
    var q = state.foodQuery.trim().toLowerCase();
    var list = YS.ingredients.filter(function (x) {
      if (state.foodCat !== '全部' && x.cat !== state.foodCat) return false;
      if (!q) return true;
      return [x.name, x.cat, x.nature, x.meridian, x.effect, x.nutrition, x.how].join(' ').toLowerCase().indexOf(q) >= 0;
    });
    $('#food-count').textContent = '收录 ' + YS.ingredients.length + ' 味 · 当前显示 ' + list.length + ' 味';
    if (!list.length) { $('#ingredient-grid').innerHTML = '<div class="empty">没有找到这味食材，换个词试试吧</div>'; return; }
    $('#ingredient-grid').innerHTML = list.map(function (x, i) {
      return '<button class="ing-card" data-open-ing="' + esc(x.name) + '">' +
        '<div class="ing-head"><div><span class="ing-name">' + esc(x.name) + '</span> <span class="ing-nature">' + esc(x.nature.split('，')[0]) + '</span></div>' +
        '<span class="ing-cat">' + esc(x.cat) + '</span></div>' +
        '<div class="ing-effect">' + esc(x.effect) + '</div>' +
        '<div class="li-tags">' + '<span class="tag">' + esc(x.nutrition.slice(0, 16)) + '…</span></div></button>';
    }).join('');
  }

  /* 食谱 */
  var RECIPE_FILTERS = [
    { id: '全部', label: '全部' },
    { id: 'drama', label: '剧中同款' },
    { id: 'spring', label: '春' }, { id: 'summer', label: '夏' },
    { id: 'late-summer', label: '长夏' }, { id: 'autumn', label: '秋' },
    { id: 'winter', label: '冬' },
    { id: 'prolactin', label: '激素平衡' },
    { id: 'sleep', label: '安神好眠' },
    { id: 'hair', label: '掉发养护' },
    { id: 'mood', label: '情绪平稳' },
    { id: 'menopause', label: '更年期' },
    { id: 'overtraining', label: '运动恢复' },
    { id: 'daytime-sleepy', label: '醒来有精神' },
    { id: 'sensitivity', label: '舒缓敏感' },
    { id: 'brain-fog', label: '脑雾清醒' }
  ];
  function renderRecipeFilters() {
    $('#recipe-filters').innerHTML = RECIPE_FILTERS.map(function (f) {
      return '<button class="chip' + (state.recipeFilter === f.id ? ' active' : '') + '" data-recipe-filter="' + esc(f.id) + '">' + esc(f.label) + '</button>';
    }).join('');
  }
  function renderRecipes() {
    var f = state.recipeFilter;
    var list = YS.recipes.filter(function (r) {
      if (f === '全部') return true;
      if (f === 'drama') return r.drama;
      return r.seasons.indexOf(f) >= 0 || r.conditions.indexOf(f) >= 0;
    });
    if (!list.length) { $('#recipe-grid').innerHTML = '<div class="empty">这一栏暂时没有方子</div>'; return; }
    $('#recipe-grid').innerHTML = list.map(function (r) {
      return '<div class="recipe-card" role="button" tabindex="0" data-open-recipe="' + esc(r.id) + '">' +
        '<div class="recipe-top"><div><div class="recipe-name">' + esc(r.name) + '</div>' +
        (r.jp ? '<div class="recipe-jp">' + esc(r.jp) + '</div>' : '') + '</div>' +
        '<div style="display:flex;align-items:center;gap:2px">' + (r.drama ? '<span class="stamp clay">剧中</span>' : '') + favBtn('recipe', r.id, r.name) + '</div></div>' +
        '<div class="li-desc">' + esc(r.story) + '</div>' +
        '<div class="recipe-info"><span>' + esc(r.time) + '</span><span>' + esc(r.level) + '</span></div></div>';
    }).join('');
  }

  /* 详情抽屉 */
  var overlay = $('#overlay'), sheet = $('#sheet'), sheetBody = $('#sheet-body');
  function openSheet(kicker, html) {
    $('#sheet-kicker').textContent = kicker;
    sheetBody.innerHTML = html;
    sheetBody.scrollTop = 0;
    overlay.classList.add('show');
    sheet.classList.add('show');
    document.body.style.overflow = 'hidden';
  }
  function closeSheet() {
    overlay.classList.remove('show');
    sheet.classList.remove('show');
    document.body.style.overflow = '';
  }
  function openRecipe(id) {
    var r = getRecipe(id); if (!r) return;
    var seasons = r.seasons.map(function (s) { return s === 'all' ? '四季' : getSeason(s).name; }).join('、');
    var html =
      '<h2 class="sheet-title">' + esc(r.name) + '</h2>' +
      '<div class="sheet-sub">' + (r.jp ? esc(r.jp) + ' · ' : '') + esc(r.time) + ' · ' + esc(r.level) + ' · 适合 ' + esc(seasons) + '</div>' +
      (r.drama ? '<div style="margin-top:10px"><span class="stamp clay">剧中同款灵感</span></div>' : '') +
      '<div class="drama-quote" style="margin-top:14px">' + esc(r.story) + '</div>' +
      '<div class="sheet-section"><h4>材料</h4><ul class="ing-list">' + r.ingredients.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>' +
      '<div class="sheet-section"><h4>做法</h4><ol class="step-list">' + r.steps.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol></div>' +
      '<div class="sheet-section"><h4>温柔小提示</h4><div class="info-row">' + esc(r.tip) + '</div></div>' +
      '<div class="sheet-section"><h4>食用注意</h4><div class="info-row" style="color:var(--clay)">' + esc(r.caution) + '</div></div>' +
      '<div class="sheet-actions"><button class="btn-main" data-fav-toggle="recipe" data-fav-id="' + esc(r.id) + '" data-fav-label="' + esc(r.name) + '">' + heartSvg(isFav('recipe', r.id)) + ' 收进手账</button>' +
      '<button class="btn-sub" data-sheet-close>慢慢来</button></div>';
    openSheet('汤方食谱', html);
  }
  function openIngredient(name) {
    var x = null;
    for (var i = 0; i < YS.ingredients.length; i++) if (YS.ingredients[i].name === name) x = YS.ingredients[i];
    if (!x) return;
    var seasons = (x.seasons.indexOf('all') >= 0 ? ['四季'] : x.seasons.map(function (s) { return getSeason(s).name; })).join('、');
    var conds = x.for.map(function (cid) { var c = getCondition(cid); return c ? c.title.split(' · ')[0] : ''; }).filter(Boolean);
    var html =
      '<h2 class="sheet-title">' + esc(x.name) + '</h2>' +
      '<div class="sheet-sub">' + esc(x.cat) + ' · ' + esc(x.nature) + ' · 归 ' + esc(x.meridian) + '经</div>' +
      '<div class="sheet-section"><h4>传统食养</h4><div class="info-row">' + esc(x.effect) + '</div></div>' +
      '<div class="sheet-section"><h4>现代营养一眼</h4><div class="info-row">' + esc(x.nutrition) + '</div></div>' +
      '<div class="sheet-section"><h4>怎么吃更舒服</h4><div class="info-row">' + esc(x.how) + '</div></div>' +
      '<div class="sheet-section"><h4>适合季节与状态</h4><div class="eat-grid">' +
      '<div class="eat-item"><b>季节</b><span>' + esc(seasons) + '</span></div>' +
      '<div class="eat-item"><b>状态</b><span>' + esc(conds.join('、') || '日常调养') + '</span></div></div></div>' +
      '<div class="sheet-section"><h4>留意这些</h4><div class="info-row" style="color:var(--clay)">' + esc(x.caution) + '</div></div>' +
      '<p class="hand" style="margin-top:16px">性味归经与传统功效来自中医食养文献，作日常参考，不作疾病治疗承诺。</p>' +
      '<div class="sheet-actions"><button class="btn-main" data-fav-toggle="ingredient" data-fav-id="' + esc(x.name) + '" data-fav-label="' + esc(x.name) + '">' + heartSvg(isFav('ingredient', x.name)) + ' 收进手账</button>' +
      '<button class="btn-sub" data-sheet-close>好啦</button></div>';
    openSheet('药食同源图鉴', html);
  }
  function openCondition(id) {
    var c = getCondition(id); if (!c) return;
    var why = c.why.map(function (w) { return '<div class="info-row"><b>' + esc(w[0]) + '</b>' + esc(w[1]) + '</div>'; }).join('');
    var eat = c.eat.map(function (e) { return '<div class="eat-item"><b>' + esc(e[0]) + '</b><span>' + esc(e[1]) + '</span></div>'; }).join('');
    var avoid = c.avoid.map(function (e) { return '<div class="eat-item avoid"><b>' + esc(e[0]) + '</b><span>' + esc(e[1]) + '</span></div>'; }).join('');
    var life = c.lifestyle.map(function (l) { return '<li>' + esc(l) + '</li>'; }).join('');
    var rec = getRecipe(c.recipeId);
    var html =
      '<h2 class="sheet-title">' + esc(c.title) + '</h2>' +
      '<div class="sheet-sub">' + esc(c.subtitle) + '</div>' +
      '<div class="li-tags" style="margin-top:10px">' + c.tags.map(function (t) { return '<span class="tag alt">' + esc(t) + '</span>'; }).join('') + '</div>' +
      '<p class="sheet-p" style="margin-top:14px">' + esc(c.intro) + '</p>' +
      (c.important ? '<div class="alert-box" style="margin-top:14px"><b>先读这一句</b>' + esc(c.important) + '</div>' : '') +
      '<div class="sheet-section"><h4>为什么会这样</h4>' + why + '</div>' +
      '<div class="sheet-section"><h4>可以温和地吃这些</h4><div class="eat-grid">' + eat + '</div></div>' +
      '<div class="sheet-section"><h4>这些先少一点</h4><div class="eat-grid">' + avoid + '</div></div>' +
      (rec ? '<div class="sheet-section"><h4>推荐的一碗</h4><div class="card-flat" style="display:flex;justify-content:space-between;align-items:center;gap:10px">' +
        '<div><div class="li-title">' + esc(rec.name) + '</div><div class="li-sub">' + esc(rec.time) + ' · ' + esc(rec.tip.slice(0, 34)) + '…</div></div>' +
        '<button class="link-btn" data-open-recipe="' + esc(rec.id) + '">看做法 ' + icon('arrow') + '</button></div></div>' : '') +
      '<div class="sheet-section"><h4>生活里的小照顾</h4><ol class="step-list">' + life + '</ol></div>' +
      '<div class="alert-box"><b>什么时候该看医生</b>' + esc(c.doctor) + '</div>' +
      '<div class="sheet-actions"><button class="btn-main" data-fav-toggle="condition" data-fav-id="' + esc(c.id) + '" data-fav-label="' + esc(c.title) + '">' + heartSvg(isFav('condition', c.id)) + ' 收进手账</button>' +
      '<button class="btn-sub" data-sheet-close>我知道了</button></div>';
    openSheet('身心调理', html);
  }

  /* 全局搜索 */
  function renderSearch() {
    var q = state.globalQuery.trim().toLowerCase();
    var box = $('#search-results');
    if (!q) {
      box.innerHTML = '<div class="empty">' + icon('sparkle') + '试试搜「泌乳素」「压力」「银耳」「小米」</div>' +
        '<div class="hscroll" style="justify-content:center;flex-wrap:wrap">' +
        ['山药', '压力', '银耳', '失眠', '鲈鱼', '上海青', '腌笃鲜', '掉发', '更年期', '运动过量'].map(function (k) {
          return '<button class="chip" data-quick-query="' + k + '">' + k + '</button>';
        }).join('') + '</div>';
      return;
    }
    var cs = YS.conditions.filter(function (c) { return [c.title, c.subtitle, c.intro, c.tags.join(' ')].join(' ').toLowerCase().indexOf(q) >= 0; });
    var rs = YS.recipes.filter(function (r) { return [r.name, r.jp, r.story, r.ingredients.join(' ')].join(' ').toLowerCase().indexOf(q) >= 0; });
    var is = YS.ingredients.filter(function (x) { return [x.name, x.cat, x.nature, x.effect, x.nutrition].join(' ').toLowerCase().indexOf(q) >= 0; });
    var html = '';
    if (cs.length) html += '<div class="result-group"><h4>身心状态 · ' + cs.length + '</h4><div class="grid">' + cs.map(function (c) {
      return '<button class="cond-card" data-open-condition="' + esc(c.id) + '"><div class="cond-ico">' + icon(c.icon) + '</div><div><div class="li-title">' + esc(c.title) + '</div><div class="li-sub">' + esc(c.subtitle) + '</div></div></button>';
    }).join('') + '</div></div>';
    if (rs.length) html += '<div class="result-group"><h4>汤方食谱 · ' + rs.length + '</h4><div class="grid">' + rs.map(function (r) {
      return '<div class="recipe-card" role="button" tabindex="0" data-open-recipe="' + esc(r.id) + '"><div class="recipe-name">' + esc(r.name) + '</div><div class="li-desc">' + esc(r.story) + '</div></button>';
    }).join('') + '</div></div>';
    if (is.length) html += '<div class="result-group"><h4>食材图鉴 · ' + is.length + '</h4><div class="grid">' + is.map(function (x) {
      return '<button class="ing-card" data-open-ing="' + esc(x.name) + '"><div class="ing-head"><span class="ing-name">' + esc(x.name) + '</span><span class="ing-cat">' + esc(x.cat) + '</span></div><div class="ing-effect">' + esc(x.effect) + '</div></button>';
    }).join('') + '</div></div>';
    box.innerHTML = html || '<div class="empty">暂时没有找到，换个说法试试？</div>';
  }

  /* 手账 */
  function renderDiary() {
    $('#mood-row').innerHTML = MOODS.map(function (m) {
      return '<button class="chip' + (state.mood === m ? ' active' : '') + '" data-mood="' + esc(m) + '">' + esc(m) + '</button>';
    }).join('');
    if (!state.diaries.length) {
      $('#diary-list').innerHTML = '<div class="empty">' + icon('note') + '还没有记录。今天吃的一碗热粥，也值得被记下来。</div>';
      return;
    }
    $('#diary-list').innerHTML = state.diaries.map(function (d) {
      return '<div class="diary-item"><div class="diary-head"><span class="stamp">' + esc(d.mood) + '</span><span class="diary-date">' + esc(d.date) + '</span>' +
        '<button class="del-btn" data-del-diary="' + esc(d.id) + '" aria-label="删除">' + icon('trash') + '</button></div>' +
        '<div class="diary-text">' + esc(d.text) + '</div></div>';
    }).join('');
  }
  function renderFavList() {
    var favs = Object.keys(state.favs).map(function (k) { return state.favs[k]; }).sort(function (a, b) { return b.time - a.time; });
    $('#fav-count').textContent = '共 ' + favs.length + ' 项';
    if (!favs.length) { $('#fav-list').innerHTML = '<div class="empty">' + icon('heart') + '点一下小爱心，把喜欢的方子和食材收在这里</div>'; return; }
    $('#fav-list').innerHTML = '<div class="grid">' + favs.map(function (f) {
      var openAttr = f.type === 'recipe' ? 'data-open-recipe' : (f.type === 'ingredient' ? 'data-open-ing' : 'data-open-condition');
      var typeLabel = f.type === 'recipe' ? '食谱' : (f.type === 'ingredient' ? '食材' : '状态');
      return '<div class="list-card" role="button" tabindex="0" ' + openAttr + '="' + esc(f.id) + '">' +
        '<div class="li-top"><span class="stamp wood">' + typeLabel + '</span>' + favBtn(f.type, f.id, f.label) + '</div>' +
        '<div class="li-title">' + esc(f.label) + '</div></div>';
    }).join('') + '</div>';
  }

  /* 事件委托 */
  document.addEventListener('click', function (e) {
    var t = e.target;
    var el;
    function closest(sel) { return t.closest ? t.closest(sel) : null; }

    if ((el = closest('[data-goto]'))) { go(el.getAttribute('data-goto')); return; }
    if ((el = closest('.tab'))) { go(el.getAttribute('data-tab')); return; }
    if ((el = closest('[data-season]'))) {
      state.season = el.getAttribute('data-season');
      applySeasonTheme(state.season);
      renderSeasonTabs(); renderSeasonPanel(); renderToday();
      return;
    }
    if ((el = closest('[data-food-cat]'))) {
      state.foodCat = el.getAttribute('data-food-cat');
      renderFoodCats(); renderIngredients(); return;
    }
    if ((el = closest('[data-recipe-filter]'))) {
      state.recipeFilter = el.getAttribute('data-recipe-filter');
      renderRecipeFilters(); renderRecipes(); return;
    }
    if ((el = closest('[data-mood]'))) { state.mood = el.getAttribute('data-mood'); renderDiary(); return; }
    if ((el = closest('[data-quick-query]'))) {
      state.globalQuery = el.getAttribute('data-quick-query');
      $('#global-search').value = state.globalQuery;
      renderSearch(); return;
    }
    if ((el = closest('[data-fav-toggle]'))) {
      toggleFav(el.getAttribute('data-fav-toggle'), el.getAttribute('data-fav-id'), el.getAttribute('data-fav-label'));
      var svg = el.querySelector('svg'); if (svg) svg.setAttribute('fill', isFav(el.getAttribute('data-fav-toggle'), el.getAttribute('data-fav-id')) ? 'currentColor' : 'none');
      return;
    }
    if ((el = closest('[data-fav-type]'))) {
      e.stopPropagation();
      toggleFav(el.getAttribute('data-fav-type'), el.getAttribute('data-fav-id'), el.getAttribute('data-fav-label'));
      return;
    }
    if ((el = closest('[data-open-recipe]'))) { openRecipe(el.getAttribute('data-open-recipe')); return; }
    if ((el = closest('[data-open-ing]'))) { openIngredient(el.getAttribute('data-open-ing')); return; }
    if ((el = closest('[data-open-condition]'))) { openCondition(el.getAttribute('data-open-condition')); return; }
    if ((el = closest('[data-del-diary]'))) {
      var did = el.getAttribute('data-del-diary');
      state.diaries = state.diaries.filter(function (d) { return d.id !== did; });
      writeStore(STORE_DIARY, state.diaries);
      renderDiary(); toast('已删除这条小记'); return;
    }
    if ((el = closest('[data-sheet-close],#sheet-close')) || el === overlay) { closeSheet(); return; }
    if ((el = closest('#btn-shuffle'))) { state.todayIdx++; renderToday(); return; }
    if ((el = closest('#hero-go'))) { document.getElementById('today-section').scrollIntoView({ behavior: 'smooth' }); return; }
    if ((el = closest('#btn-search'))) { go('search'); setTimeout(function () { $('#global-search').focus(); }, 220); return; }
    if ((el = closest('#btn-assistant'))) { go('assistant'); return; }
    if ((el = closest('#btn-diary'))) { go('diary'); return; }
    if ((el = closest('#ask-from-today'))) {
      var tname = $('#today-card .today-name').firstChild ? $('#today-card .today-name').firstChild.textContent.trim() : '';
      go('assistant');
      $('#chat-input').value = tname ? '今天推荐的「' + tname + '」适合我吗？' : '今天推荐的一膳适合我吗？';
      $('#chat-input').focus();
      return;
    }
    if ((el = closest('#assistant-settings'))) { openAssistantSettings(); return; }
    if ((el = closest('#ai-toggle'))) {
      el.classList.toggle('active');
      el.textContent = el.classList.contains('active') ? '已开启' : '未开启（点击开启）';
      return;
    }
    if ((el = closest('[data-save-ai]'))) {
      var enabled = $('#ai-toggle').classList.contains('active');
      var base = $('#ai-baseurl').value.trim();
      var key = $('#ai-key').value.trim();
      var model = $('#ai-model').value.trim() || 'gpt-4o-mini';
      if (enabled && (!/^https?:\/\//.test(base) || !key)) { toast('请填写有效的 API 地址与密钥'); return; }
      stateChat.aiCfg = { enabled: enabled, baseUrl: base, apiKey: key, model: model };
      writeStore(STORE_AI, stateChat.aiCfg);
      renderChat(); closeSheet(); toast('助手设置已保存');
      return;
    }
    if ((el = closest('[data-chat-prompt]'))) { sendChat(el.getAttribute('data-chat-prompt')); return; }
    if ((el = closest('#chat-send'))) { sendChat($('#chat-input').value); return; }
    if ((el = closest('#chat-clear'))) {
      stateChat.logs = []; writeStore(STORE_CHAT, stateChat.logs); renderChat(); toast('对话已清空'); return;
    }
    if ((el = closest('#go-disclaimer'))) { go('about'); return; }
    if ((el = closest('#save-diary'))) {
      var text = $('#diary-text').value.trim();
      if (!text) { toast('写一句今天吃过的东西吧'); return; }
      var now = new Date();
      state.diaries.unshift({
        id: String(now.getTime()),
        date: now.getFullYear() + '.' + (now.getMonth() + 1) + '.' + now.getDate(),
        mood: state.mood,
        text: text
      });
      if (state.diaries.length > 100) state.diaries.length = 100;
      writeStore(STORE_DIARY, state.diaries);
      $('#diary-text').value = '';
      renderDiary(); toast('记下啦，今天也辛苦了'); return;
    }
  });

  $('#food-search').addEventListener('input', function (e) { state.foodQuery = e.target.value; renderIngredients(); });
  $('#global-search').addEventListener('input', function (e) { state.globalQuery = e.target.value; renderSearch(); });
  $('#chat-input').addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendChat($('#chat-input').value); }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { closeSheet(); return; }
    if (e.key === 'Enter' || e.key === ' ') {
      var card = e.target.closest ? e.target.closest('[role="button"][data-open-recipe],[role="button"][data-open-ing],[role="button"][data-open-condition]') : null;
      if (card) {
        e.preventDefault();
        if (card.hasAttribute('data-open-recipe')) openRecipe(card.getAttribute('data-open-recipe'));
        else if (card.hasAttribute('data-open-ing')) openIngredient(card.getAttribute('data-open-ing'));
        else openCondition(card.getAttribute('data-open-condition'));
      }
    }
  });

  /* 下滑关闭抽屉 */
  var touchY = 0;
  sheet.addEventListener('touchstart', function (e) { touchY = e.touches[0].clientY; }, { passive: true });
  sheet.addEventListener('touchend', function (e) {
    var dy = e.changedTouches[0].clientY - touchY;
    if (dy > 85 && sheetBody.scrollTop <= 2) closeSheet();
  }, { passive: true });

  /* ============ 今日一膳 · 每日自动更新 ============ */
  var STORE_CHAT = 'ys_chat_v1';
  var STORE_AI = 'ys_ai_cfg_v1';
  function dateKey(d) {
    return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
  }
  function dayNum(d) { return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000); }
  function solarTerm(d) {
    var m = d.getMonth() + 1, day = d.getDate();
    var table = [
      [1,5,'小寒','温补潜藏，早睡晚起'], [1,20,'大寒','渐渐转清淡，为春天留余地'],
      [2,4,'立春','省酸增甘，尝一口春鲜'], [2,19,'雨水','湿气渐起，山药小米暖脾胃'],
      [3,5,'惊蛰','梨与百合润一润'], [3,20,'春分','寒热平分，饭菜求平衡'],
      [4,4,'清明','荠菜春笋尝鲜，清淡为上'], [4,20,'谷雨','薏米赤小豆，替梅雨铺路'],
      [5,5,'立夏','尝新果喝清茶，养心安神'], [5,21,'小满','苦菜冬瓜，清热不寒凉'],
      [6,5,'芒种','薏米扁豆，忙着祛湿'], [6,21,'夏至','一碗温热面，别贪凉'],
      [7,7,'小暑','莲子百合羹，睡得安稳些'], [7,22,'大暑','绿豆汤温喝，补水补气'],
      [8,7,'立秋','先健脾，再谈贴秋膘'], [8,23,'处暑','早晚转凉，姜枣茶温一温'],
      [9,7,'白露','露重湿凉，少食生冷'], [9,23,'秋分','润燥与健脾并重'],
      [10,8,'寒露','脚踝别受凉，黑芝麻糊暖起来'], [10,23,'霜降','柿子栗子应季，补而不燥'],
      [11,7,'立冬','补冬但不猛补，温软为先'], [11,22,'小雪','山药燕麦粥，暖胃不燥'],
      [12,7,'大雪','羊肉萝卜汤，温中散寒'], [12,21,'冬至','一碗热汤，团圆也养身']
    ];
    var cur = table[0];
    for (var i = 0; i < table.length; i++) {
      if (m > table[i][0] || (m === table[i][0] && day >= table[i][1])) cur = table[i];
    }
    return cur;
  }
  function dailyRecipeFor(d) {
    var list = seasonRecipes();
    if (!list.length) list = YS.recipes;
    return list[((dayNum(d) % list.length) + list.length) % list.length];
  }
  function renderToday() {
    var now = new Date();
    var term = solarTerm(now);
    var list = seasonRecipes();
    var idx = (((dayNum(now) + state.todayIdx) % list.length) + list.length) % list.length;
    var r = list[idx];
    var d = now.getFullYear() + ' 年 ' + (now.getMonth() + 1) + ' 月 ' + now.getDate() + ' 日 · 节气「' + term[2] + '」';
    $('#today-date').textContent = d + ' · ' + term[3];
    var next = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 0);
    $('#today-countdown').textContent = '明日 00:00 自动换新一碗';
    $('#today-card').innerHTML =
      '<div class="today-top"><span class="today-label">今日的一碗 · ' + esc(getSeason(state.season).label) + '</span>' +
      '<div class="today-actions">' +
      '<button class="mini-btn" id="btn-shuffle">' + icon('refresh') + '换一碗</button>' +
      favBtn('recipe', r.id, r.name, 'mini-btn' + (isFav('recipe', r.id) ? ' saved' : '')) +
      '</div></div>' +
      '<div class="today-name">' + esc(r.name) + (r.jp ? '<small>' + esc(r.jp) + '</small>' : '') + '</div>' +
      '<p class="today-story">' + esc(r.story) + '</p>' +
      '<div class="today-meta"><span class="meta-pill">' + esc(r.time) + '</span><span class="meta-pill">' + esc(r.level) + '</span>' +
      '<span class="meta-pill">' + esc(term[2]) + ' · ' + esc(term[3]) + '</span>' +
      (r.drama ? '<span class="meta-pill">剧中同款</span>' : '') + '</div>' +
      '<div class="today-foot"><span class="hand">「好好吃饭，就是好好生活。」</span>' +
      '<button class="link-btn" data-open-recipe="' + esc(r.id) + '">看做法 ' + icon('arrow') + '</button></div>';
  }
  function renderWeekStrip() {
    var now = new Date();
    var wd = ['日','一','二','三','四','五','六'];
    var html = '';
    for (var i = -1; i <= 3; i++) {
      var d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i);
      var r = dailyRecipeFor(d);
      var t = solarTerm(d);
      html += '<div class="week-cell' + (i === 0 ? ' today' : '') + (i < 0 ? ' dim' : '') + '" data-open-recipe="' + esc(r.id) + '" role="button" tabindex="0">' +
        '<div class="week-day">' + (i === 0 ? '今日 · ' : (i === 1 ? '明日 · ' : (i === -1 ? '昨日 · ' : ''))) + (d.getMonth() + 1) + '/' + d.getDate() + ' 周' + wd[d.getDay()] + '</div>' +
        '<div class="week-name">' + esc(r.name) + '</div>' +
        (i === 0 ? '<div class="week-day" style="margin-top:2px">' + esc(t[2]) + '</div>' : '') +
        '</div>';
    }
    $('#week-strip').innerHTML = html;
  }

  /* ============ 药膳小助手 ============ */
  var SYMPTOM_MAP = [
    { id:'prolactin', keys:['泌乳素','催乳素','高泌乳','溢乳','闭经','催乳','PRL','垂体'] },
    { id:'hair', keys:['掉发','脱发','发际线','头发少','发缝','生发','掉头发','发质'] },
    { id:'mood', keys:['情绪不稳','情绪波动','易怒','想哭','暴躁','烦躁','心情差','情绪化','崩溃','委屈'] },
    { id:'menopause', keys:['更年期','围绝经','潮热','盗汗','绝经','雌激素','烘热'] },
    { id:'overtraining', keys:['运动过量','练太多','过度训练','越练越累','健身累','跑多了','练完累','运动恢复'] },
    { id:'daytime-sleepy', keys:['嗜睡','白天困','睡不醒','犯困','总困','打鼾','饭气','没精神'] },
    { id:'listless', keys:['萎靡','提不起劲','提不起兴趣','没劲','蔫','没兴致','低能量','没动力','提不起精神'] },
    { id:'sluggish', keys:['疏懒','懒得动','不想动','发沉','身体沉','头重','沉重','懒散'] },
    { id:'sensitivity', keys:['敏感','易受惊','受惊','过载','高敏感','玻璃心','容易被吵','怕吵'] },
    { id:'brain-fog', keys:['脑雾','记不住','想不清','注意力','走神','脑子不清','健忘','专注'] },
    { id:'stress', keys:['压力','焦虑','紧绷','紧张','心慌','肩颈','放松','减压','绷着'] },
    { id:'sleep', keys:['失眠','睡不着','入睡','多梦','易醒','睡眠差','睡不好','熬夜'] },
    { id:'fatigue', keys:['疲惫','乏力','累','疲劳','气血不足','虚','没力气','体力差'] },
    { id:'spleen', keys:['湿气','腹胀','胃口差','没胃口','消化不良','舌苔','便溏','祛湿'] },
    { id:'cold', keys:['手脚冰凉','怕冷','宫寒','痛经','经期','小腹冷','暖身'] },
    { id:'dry', keys:['眼干','皮肤干','口干','咽干','干燥','润燥','喉咙干'] },
    { id:'gut', keys:['便秘','排便','肠道','不通畅','拉不出'] },
    { id:'immunity', keys:['感冒','咳嗽','咽喉','喉咙痛','免疫力','换季易感','鼻塞'] }
  ];
  var QUICK_PROMPTS = ['我最近压力很大', '上海现在吃什么', '腌笃鲜怎么做', '掉发变多了', '泌乳素偏高吃什么', '白天总是犯困', '睡不着怎么办', '更年期潮热', '运动后越练越累', '现在这个季节吃什么'];
  var stateChat = {
    logs: readStore(STORE_CHAT, []),
    aiCfg: readStore(STORE_AI, { enabled:false, baseUrl:'', apiKey:'', model:'gpt-4o-mini' }),
    topics: []
  };
  function urgentCheck(text) {
    if (/自伤|自杀|不想活|轻生/.test(text)) return '如果此刻有伤害自己的念头，请立刻联系身边可信赖的人，或拨打当地心理危机干预热线 / 120，你不需要一个人扛。';
    if (/突然说话不清|一边手脚|中风|半身无力|剧烈头痛|胸痛|呼吸困难|意识模糊/.test(text)) return '描述里出现了需要紧急排查的信号，请立即就医或拨打 120，不要先用食养等待观察。';
    if (/绝经后出血|阴道大量出血/.test(text)) return '绝经后出血或异常大量出血需要先到妇科排查子宫内膜病变，请勿自行服用调经或激素类保健品。';
    return '';
  }
  function detectTopics(text) {
    var hits = [];
    for (var i = 0; i < SYMPTOM_MAP.length; i++) {
      var m = SYMPTOM_MAP[i], score = 0;
      for (var j = 0; j < m.keys.length; j++) if (text.indexOf(m.keys[j]) >= 0) score++;
      if (score) hits.push({ id: m.id, score: score });
    }
    hits.sort(function (a, b) { return b.score - a.score; });
    return hits.slice(0, 3).map(function (h) { return h.id; });
  }
  function matchIngredient(text) {
    var sorted = YS.ingredients.slice().sort(function (a, b) { return b.name.length - a.name.length; });
    for (var i = 0; i < sorted.length; i++) {
      var n = sorted[i].name.split(' / ')[0];
      if (n.length >= 2 && text.indexOf(n) >= 0) return sorted[i];
    }
    return null;
  }
  function matchRecipe(text) {
    for (var i = 0; i < YS.recipes.length; i++) if (text.indexOf(YS.recipes[i].name) >= 0) return YS.recipes[i];
    return null;
  }
  function actionBtns(items) {
    return '<div class="chat-actions">' + items.join('') + '</div>';
  }
  function btnOpen(type, id, label) {
    var attr = type === 'recipe' ? 'data-open-recipe' : (type === 'ingredient' ? 'data-open-ing' : 'data-open-condition');
    return '<button class="chat-action" ' + attr + '="' + esc(id) + '">' + esc(label) + ' ' + icon('arrow') + '</button>';
  }
  function conditionReply(c, mode) {
    var lines = [];
    lines.push('<div class="chat-line"><b>' + esc(c.title) + '</b>：' + esc(c.intro.slice(0, 78)) + (c.intro.length > 78 ? '…' : '') + '</div>');
    if (c.important && (mode === 'all' || mode === 'doctor')) {
      lines.push('<div class="chat-line" style="color:var(--clay)"><b>先记住这一句</b>：' + esc(c.important) + '</div>');
    }
    if (mode === 'why') {
      c.why.forEach(function (w) { lines.push('<div class="chat-line"><b>' + esc(w[0]) + '</b>：' + esc(w[1]) + '</div>'); });
    } else {
      if (mode === 'all' || mode === 'eat') {
        lines.push('<div class="chat-line"><b>可以温和地吃</b><ul class="mini-list">' +
          c.eat.slice(0, 5).map(function (e) { return '<li><b>' + esc(e[0]) + '</b> · ' + esc(e[1]) + '</li>'; }).join('') + '</ul></div>');
      }
      if (mode === 'all' || mode === 'avoid') {
        lines.push('<div class="chat-line"><b>这些先少一点</b>：' + c.avoid.slice(0, 3).map(function (a) { return esc(a[0]); }).join('、') + '</div>');
      }
      if (mode === 'all') {
        lines.push('<div class="chat-line"><b>生活里的小照顾</b>：' + esc(c.lifestyle[0]) + '</div>');
      }
    }
    if (mode === 'all' || mode === 'doctor') {
      lines.push('<div class="chat-line" style="font-size:12px;color:var(--clay)"><b>何时看医生</b>：' + esc(c.doctor) + '</div>');
    }
    var acts = [];
    var rec = getRecipe(c.recipeId);
    if (rec && (mode === 'all' || mode === 'eat')) acts.push(btnOpen('recipe', rec.id, '推荐一碗：' + rec.name));
    acts.push(btnOpen('condition', c.id, '读完整专题'));
    lines.push(actionBtns(acts));
    return lines.join('');
  }
  function localReply(text) {
    var urgent = urgentCheck(text);
    if (urgent) return '<div class="chat-line"><b>先停一下，这一句很重要</b></div><div class="chat-line">' + esc(urgent) + '</div>' +
      '<div class="disclaimer">站内食养建议仅作日常参考，不能替代急诊或专科诊疗。</div>';
    var lower = text.toLowerCase();
    var mode = 'all';
    if (/为什么|原因|怎么回事|机制/.test(text)) mode = 'why';
    else if (/不能吃|忌口|少吃|避免|不要吃什么/.test(text)) mode = 'avoid';
    else if (/看医生|就医|检查|做什么检查|什么时候去/.test(text)) mode = 'doctor';

    // 食材提问
    var ing = matchIngredient(lower);
    if (ing && (/怎么吃|吃法|功效|作用|好不好|适合|是什么|有什么用|能不能吃|图鉴/.test(text) || detectTopics(text).length === 0)) {
      var related = YS.recipes.filter(function (r) { return r.ingredients.join(' ').indexOf(ing.name.split(' / ')[0]) >= 0; }).slice(0, 2);
      var acts = related.map(function (r) { return btnOpen('recipe', r.id, r.name); });
      acts.push(btnOpen('ingredient', ing.name, '看图鉴详情'));
      return '<div class="chat-line"><b>' + esc(ing.name) + '</b> · ' + esc(ing.nature) + '，归 ' + esc(ing.meridian) + '经</div>' +
        '<div class="chat-line">' + esc(ing.effect) + '；' + esc(ing.nutrition) + '</div>' +
        '<div class="chat-line"><b>怎么吃</b>：' + esc(ing.how) + '</div>' +
        '<div class="chat-line" style="color:var(--clay)"><b>留意</b>：' + esc(ing.caution) + '</div>' +
        actionBtns(acts) + '<div class="disclaimer">药食同源也有禁忌，日常食用请适量，不替代诊疗。</div>';
    }
    // 食谱提问
    var rec = matchRecipe(text);
    if (rec && /怎么做|做法|材料|食谱|的做法/.test(text)) {
      return '<div class="chat-line"><b>' + esc(rec.name) + '</b> 需要 ' + esc(rec.time) + '，' + esc(rec.level) + '</div>' +
        '<div class="chat-line"><b>材料</b>：' + esc(rec.ingredients.slice(0, 5).join('、')) + (rec.ingredients.length > 5 ? ' 等' : '') + '</div>' +
        '<div class="chat-line"><b>小提示</b>：' + esc(rec.tip) + '</div>' +
        actionBtns([btnOpen('recipe', rec.id, '看完整做法')]) +
        '<div class="disclaimer">' + esc(rec.caution) + '</div>';
    }
    // 上海本地 / 本帮菜场提问
    if (/上海|本帮|弄堂|菜场|沪上|腌笃鲜|烤麸|酒酿/.test(text) && !detectTopics(text).length) {
      var s0 = getSeason(state.season);
      var shFeatured = ['上海青 / 青菜','鸡毛菜','塌棵菜 / 塔菜','草头 / 苜蓿','马兰头','香椿','枸杞头','豌豆苗 / 豆苗','黄芽菜 / 大白菜','卷心菜 / 包菜','莴笋','茭白','芦笋','番茄','茄子','扁豆','豇豆','冬笋','香葱 / 小葱','青蒜 / 蒜苗','芋艿 / 芋头','茨菰 / 慈姑','荸荠 / 马蹄','菱角','鲈鱼','草鱼','青鱼','带鱼','小黄鱼','鲳鱼','银鱼','河虾 / 白虾','大闸蟹 / 河蟹','黄鳝','蛤蜊','螺蛳','毛豆','蚕豆','豌豆','玉米','年糕','香干 / 豆干','百叶 / 千张','油豆腐','素鸡','油面筋','烤麸','平菇','金针菇','杏鲍菇','口蘑 / 双孢菇','草莓','枇杷','杨梅','水蜜桃','葡萄','西瓜','橘子 / 蜜橘','柚子','甘蔗','猪肉 / 排骨','牛肉 / 牛腩','鸭肉 / 老鸭'];
      var localEat = YS.ingredients.filter(function (i) {
        return shFeatured.indexOf(i.name) >= 0 && i.seasons.indexOf(s0.id) >= 0;
      }).sort(function (a, b) {
        return (a.seasons.indexOf('all') >= 0 ? 1 : 0) - (b.seasons.indexOf('all') >= 0 ? 1 : 0);
      }).slice(0, 10).map(function (i) { return i.name.split(' / ')[0]; });
      var shIds = ['yanduxian','xuecai-huangyu-soup','congyou-noodle','youdoufu-fensi','sixi-kaofu','jiuniang-yuanzi','shanghai-caifan','qingzheng-luyu','laoya-donggua-soup','guihua-tangou','baiqi-ganzhe','congyou-yunai','jimaocai-fensi'];
      var picks = shIds.map(getRecipe).filter(function (r) {
        return r && (r.seasons.indexOf(s0.id) >= 0 || r.seasons.indexOf('all') >= 0);
      }).slice(0, 2);
      var acts = picks.map(function (r) { return btnOpen('recipe', r.id, '本帮一碗：' + r.name); });
      acts.push(btnOpen('ingredient', '上海青 / 青菜', '看看上海青'));
      return '<div class="chat-line"><b>上海此刻的菜场</b> · ' + esc(s0.label) + '，' + esc(s0.principle) + '</div>' +
        '<div class="chat-line"><b>当季常见好食材</b>：' + esc(localEat.join('、')) + '</div>' +
        '<div class="chat-line"><b>本帮吃法小提醒</b>：浓油赤酱、腌菜与咸肉少一点，多用清蒸、白灼、炖汤；河鲜与绿叶菜轮换，一碗汤里少放盐就很舒服。</div>' +
        actionBtns(acts) + '<div class="disclaimer">腌腊含盐、酒酿与黄酒含酒精，控压、控糖、孕期与服药期间请按医嘱调整。</div>';
    }
    // 季节提问
    if (/季节|当季|现在吃|节气|春天|夏天|秋天|冬天|长夏|换季吃什么/.test(text) && !detectTopics(text).length) {
      var s = getSeason(state.season);
      if (/春天/.test(text)) s = getSeason('spring');
      else if (/夏天/.test(text)) s = getSeason('summer');
      else if (/秋天/.test(text)) s = getSeason('autumn');
      else if (/冬天/.test(text)) s = getSeason('winter');
      else if (/长夏|梅雨/.test(text)) s = getSeason('late-summer');
      var sr = getRecipe(s.recipeId);
      return '<div class="chat-line"><b>' + esc(s.label) + '</b> · ' + esc(s.principle) + '</div>' +
        '<div class="chat-line">' + esc(s.mood) + '</div>' +
        '<div class="chat-line"><b>当季宜吃</b>：' + s.good.slice(0, 6).map(function (g) { return esc(g[0]); }).join('、') + '</div>' +
        '<div class="chat-line"><b>少一点</b>：' + s.limit.map(function (x) { return esc(x[0]); }).join('、') + '</div>' +
        '<div class="chat-line"><b>一盏茶</b>：' + esc(s.tea[0]) + ' — ' + esc(s.tea[1]) + '</div>' +
        actionBtns([btnOpen('recipe', sr.id, '这一季推荐：' + sr.name), btnOpen('condition', 'spleen', '脾虚湿重怎么吃')]);
    }
    // 状态提问（含多轮上下文）
    var topics = detectTopics(text);
    if (!topics.length && stateChat.topics.length && /吃什么|吃啥|推荐|那|它|这个|怎么吃|还有呢|具体/.test(text)) topics = stateChat.topics.slice(0, 1);
    if (topics.length) {
      stateChat.topics = topics;
      var parts = ['<div class="chat-line">听你说起这些，我们先从温和的一餐一汤开始，慢慢来。</div>'];
      topics.slice(0, 2).forEach(function (id) {
        var c = getCondition(id);
        if (c) parts.push(conditionReply(c, mode));
      });
      if (topics.length > 2) parts.push('<div class="chat-line">如果同时有好几种不适，建议先照顾最影响睡眠和胃口的那一项；拿不准时请让医生帮你一起判断。</div>');
      parts.push('<div class="disclaimer">以上为日常食养参考，不替代诊断与药物；症状持续、加重或影响生活请及时就医。</div>');
      return parts.join('');
    }
    stateChat.topics = [];
    return '<div class="chat-line">我听懂了你想找点让身体舒服些的吃法，不过还想再确认一下方向～</div>' +
      '<div class="chat-line">可以告诉我：是<b>睡眠、情绪、压力</b>，还是<b>掉发、经期与激素、消化、冷热、运动恢复</b>？也可以直接问某味食材或当季吃什么。</div>' +
      actionBtns([btnOpen('condition', 'stress', '压力大'), btnOpen('condition', 'sleep', '睡不好'), btnOpen('condition', 'hair', '掉发变多')]) +
      '<div class="disclaimer">如出现明显或持续不适，请优先到医院就诊。</div>';
  }
  function formatLLM(text) {
    var safe = esc(text).replace(/\n/g, '<br>');
    return '<div class="chat-line">' + safe + '</div><div class="disclaimer">由你配置的大模型生成，请结合站内资料与医生建议判断，不替代诊疗。</div>';
  }
  function systemPrompt() {
    var conds = YS.conditions.map(function (c) { return c.title + '（' + c.tags.join('/') + '）'; }).join('；');
    var seasons = YS.seasons.map(function (s) { return s.label + '：' + s.principle; }).join('；');
    var ingNames = YS.ingredients.map(function (i) { return i.name; }).slice(0, 90).join('、');
    return '你是「吃饱睡足等幸福」药膳手帖里的温柔食养伙伴，风格像日剧里安静可靠的厨房朋友：简短、体贴、不贩卖焦虑。' +
      '请基于以下站内知识库回答，不编造不存在的食谱或剂量；图鉴共 ' + YS.ingredients.length + ' 味食材，覆盖上海菜场常见河海鲜、时令蔬菜、豆制品与本帮干货，另有 ' + YS.recipes.length + ' 道食谱。\n【身心状态】' + conds + '\n【四季原则】' + seasons + '\n【常见食材】' + ingNames + '\n' +
      '回答时尽量给出：一句温和共情、宜吃食材与理由、少吃项、可尝试的一碗（优先从站内食谱中选）、日常照顾、以及何时就医。' +
      '重要边界：食养不能替代诊断与药物；泌乳素偏高、胶原病、绝经后出血、明显脱发、持续情绪低落或自伤念头等必须建议就医；' +
      '不推荐何首乌等高风险偏方，不建议自行停换药或大剂量补充剂；孕妇、服药者与慢病患者提醒先咨询医生。每次回答控制在 220 字以内。';
  }
  function callLLM(text) {
    var cfg = stateChat.aiCfg;
    var base = String(cfg.baseUrl || '').replace(/\/+$/, '');
    var url = /\/chat\/completions$/.test(base) ? base : (base + '/chat/completions');
    var history = stateChat.logs.slice(-6).map(function (m) { return { role: m.role, content: m.text || '' }; });
    history.push({ role: 'user', content: text });
    return fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + cfg.apiKey },
      body: JSON.stringify({ model: cfg.model || 'gpt-4o-mini', temperature: 0.6, messages: [{ role: 'system', content: systemPrompt() }].concat(history) })
    }).then(function (res) {
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return res.json();
    }).then(function (json) {
      var content = json && json.choices && json.choices[0] && json.choices[0].message && json.choices[0].message.content;
      if (!content) throw new Error('empty');
      return formatLLM(content);
    });
  }
  function renderChat() {
    var log = $('#chat-log');
    if (!stateChat.logs.length) {
      log.innerHTML = '<div class="msg"><div class="msg-ico">薬</div><div class="msg-bubble">' +
        '<div class="chat-line">你好呀，我是小团地里的药膳伙伴。</div>' +
        '<div class="chat-line">说说最近身体的感觉吧——<b>睡得怎么样、胃口如何、情绪紧不紧、哪个季节最容易不舒服</b>，我陪你一起找一碗合适的。</div>' +
        '<div class="chat-line">比如「最近压力大又睡不好」「上海现在吃什么」或「掉发变多了」。</div>' +
        '<div class="disclaimer">默认基于站内 ' + YS.conditions.length + ' 个状态专题、' + YS.ingredients.length + ' 味食材与 ' + YS.recipes.length + ' 道食谱作答（含上海菜场常见食材与本帮家常）；也可以在「设置」里接入自己的大模型。</div>' +
        '</div></div>';
    } else {
      log.innerHTML = stateChat.logs.map(function (m) {
        return '<div class="msg ' + (m.role === 'user' ? 'user' : '') + '">' +
          '<div class="msg-ico">' + (m.role === 'user' ? '我' : '薬') + '</div>' +
          '<div class="msg-bubble">' + m.html + '</div></div>';
      }).join('');
    }
    log.scrollTop = log.scrollHeight;
    $('#chat-quick').innerHTML = QUICK_PROMPTS.map(function (q) {
      return '<button class="chip" data-chat-prompt="' + esc(q) + '">' + esc(q) + '</button>';
    }).join('');
    $('#assistant-mode-label').textContent = stateChat.aiCfg.enabled && stateChat.aiCfg.baseUrl && stateChat.aiCfg.apiKey
      ? '大模型模式 · ' + (stateChat.aiCfg.model || 'gpt-4o-mini') + '（密钥仅存本机）'
      : '站内知识库模式 · 有据可查、无需联网';
  }
  function sendChat(text) {
    text = String(text || '').trim();
    if (!text) return;
    $('#chat-input').value = '';
    stateChat.logs.push({ role: 'user', text: text, html: esc(text) });
    stateChat.logs.push({ role: 'assistant', text: '', html: '<span class="typing"><i></i><i></i><i></i></span>' });
    if (stateChat.logs.length > 40) stateChat.logs = stateChat.logs.slice(-40);
    writeStore(STORE_CHAT, stateChat.logs);
    renderChat();
    var useLLM = stateChat.aiCfg.enabled && stateChat.aiCfg.baseUrl && stateChat.aiCfg.apiKey;
    if (useLLM) {
      callLLM(text).then(function (html) {
        stateChat.logs[stateChat.logs.length - 1] = { role: 'assistant', text: html.replace(/<[^>]+>/g, ' '), html: html };
      }).catch(function (err) {
        stateChat.logs[stateChat.logs.length - 1] = { role: 'assistant', text: '', html: '<div class="chat-line">大模型暂时没连上（' + esc(err.message || '网络或配置问题') + '），我先用站内知识库陪你吧。</div>' + localReply(text) };
      }).then(function () {
        writeStore(STORE_CHAT, stateChat.logs);
        renderChat();
      });
    } else {
      setTimeout(function () {
        stateChat.logs[stateChat.logs.length - 1] = { role: 'assistant', text: '', html: localReply(text) };
        writeStore(STORE_CHAT, stateChat.logs);
        renderChat();
      }, 380);
    }
  }
  function openAssistantSettings() {
    var cfg = stateChat.aiCfg;
    openSheet('助手设置', '<h2 class="sheet-title">对话模式</h2>' +
      '<p class="sheet-p">默认使用站内知识库作答，无需联网、立即可用，回答均可追溯到本页专题。若想自由提问，可接入你自己的 OpenAI 兼容大模型接口。</p>' +
      '<div class="setting-field"><label>使用大模型模式</label>' +
      '<button class="chip' + (cfg.enabled ? ' active' : '') + '" id="ai-toggle">' + (cfg.enabled ? '已开启' : '未开启（点击开启）') + '</button></div>' +
      '<div class="setting-field"><label>API Base URL（需支持 /chat/completions）</label>' +
      '<input class="field" id="ai-baseurl" type="url" placeholder="https://api.openai.com/v1" value="' + esc(cfg.baseUrl || '') + '"></div>' +
      '<div class="setting-field"><label>API Key</label>' +
      '<input class="field" id="ai-key" type="password" placeholder="sk-..." value="' + esc(cfg.apiKey || '') + '" autocomplete="off"></div>' +
      '<div class="setting-field"><label>模型名</label>' +
      '<input class="field" id="ai-model" type="text" placeholder="gpt-4o-mini" value="' + esc(cfg.model || 'gpt-4o-mini') + '"></div>' +
      '<p class="setting-note">密钥仅保存在你这台设备的浏览器中，不会上传到本站服务器；由你的设备直接向所选接口发起请求，可能产生第三方费用。若接口不允许跨域或密钥失效，助手会自动回退到站内知识库模式。</p>' +
      '<div class="sheet-actions"><button class="btn-main" data-save-ai>保存设置</button><button class="btn-sub" data-sheet-close>返回</button></div>');
  }

  /* 初始化 */
  applySeasonTheme(state.season);
  renderToday();
  renderWeekStrip();
  renderDramaStrip();
  renderRhythm();
  renderSeasonTabs();
  renderSeasonPanel();
  renderConditions();
  renderFoodCats();
  renderIngredients();
  renderRecipeFilters();
  renderRecipes();
  renderDiary();
  renderFavList();
  renderSearch();
  renderChat();

  /* 跨零点自动更新今日一膳与季节主题 */
  var lastDateKey = dateKey(new Date());
  setInterval(function () {
    var now = new Date(), k = dateKey(now);
    if (k !== lastDateKey) {
      lastDateKey = k;
      state.season = seasonByMonth(now.getMonth() + 1);
      state.todayIdx = 0;
      applySeasonTheme(state.season);
      renderSeasonTabs(); renderSeasonPanel(); renderToday(); renderWeekStrip();
      toast('新的一天，今日一膳已自动换好');
    }
  }, 30000);
})();
