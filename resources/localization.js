(() => {
  const normalize = value => value.replace(/\s+/g, ' ').trim();
  const dictionary = Object.assign({}, window.portfolioZh, {
    'Apr 2025 - Jun 2025': '2025 年 4–6 月',
    'A public interactive “tree hollow” for waiting spaces. Hand gestures uncover messages by theme, then invite visitors to share, react, and continue the conversation through a QR-linked service.': '面向候车空间的公共交互“树洞”：用手势按主题探索留言、点赞，并通过扫码服务继续交流。',
    'Rules that invite players to explore.': '用规则邀请玩家探索。',
    'Digital worlds and tabletop experiments, exploring player choice, spatial challenges, and the surprises that emerge through playtesting.': '通过数字游戏与桌游实验，探索玩家选择、空间挑战，以及试玩中涌现的惊喜。',
    'An action becomes a connection.': '让行动成为联结。',
    'Gestures, physical inputs, and responsive feedback turn ideas into experiences people can participate in.': '通过手势、实体输入与即时反馈，将想法转化为人们可以参与的体验。',
    'Ideas you can hold in your hands.': '让想法变得触手可及。',
    'Physical prototypes and product systems, shaped around how people move, use, and understand objects.': '围绕人们如何行动、使用与理解物品，设计实体原型与产品系统。',
    'Design around everyday lives.': '围绕日常生活展开设计。',
    'Services and interfaces that connect individual needs with shared experiences.': '以服务和界面连接个人需求与共同体验。',
    'Copied!': '已复制！',
    'Unable to copy. Please select the address manually.': '复制失败，请手动选择邮箱地址。',
    'Switch to light mode': '切换浅色模式',
    'Switch to dark mode': '切换深色模式',
    'Switch theme': '切换主题',
    '← Back to projects': '← 返回项目',
    '← Back to home': '← 返回首页',
    '← Back to about': '← 返回关于我',
    '← Back to Home': '← 返回首页',
    '← Back to About': '← 返回关于我',
    'Browse portfolio pages': '浏览作品集页面',
    'Page navigation': '页面导航',
    'Main navigation': '主导航',
    'CJ — Portfolio': '季纯钰 — 作品集',
    'Projects — CJ': '项目 — 季纯钰',
    'About — CJ': '关于我 — 季纯钰',
    'Project — CJ': '项目 — 季纯钰',
    'Close image': '关闭图片',
    'Close': '关闭',
    'Previous image': '上一张图片',
    'Next image': '下一张图片',
    'Play video': '播放视频',
    'Back to top': '返回顶部',
    'Copy email address': '复制邮箱地址',
    'Project preview': '项目预览',
    'Project image': '项目图片'
  });
  const originals = new WeakMap();
  const attributes = new WeakMap();
  const ignored = 'script,style,svg,time,#changingRole,.language-toggle';
  const isChinese = () => document.documentElement.lang === 'zh-CN';
  const folded = new Map(Object.entries(dictionary).map(([key,value]) => [key.toLowerCase(),value]));
  function translate(value) {
    const key = normalize(value);
    if (!key) return value;
    let translated = dictionary[key] || folded.get(key.toLowerCase());
    if (!translated) {
      const all = key.match(/^Showing all (\d+) projects\.$/);
      const filtered = key.match(/^Showing (\d+) projects in (.+)\.$/);
      const projectLink = key.match(/^Open (.+) project details$/);
      const email = key.match(/^Copy (.+@.+)$/);
      const pageTitle = key.match(/^(.+) — CJ$/);
      if (all) translated = `正在展示全部 ${all[1]} 个项目。`;
      else if (filtered) translated = `正在展示${dictionary[filtered[2]] || filtered[2]}的 ${filtered[1]} 个项目。`;
      else if (projectLink) translated = `查看 ${dictionary[projectLink[1]] || projectLink[1]} 项目详情`;
      else if (email) translated = `复制 ${email[1]}`;
      else if (pageTitle) translated = `${dictionary[pageTitle[1]] || pageTitle[1]} — 季纯钰`;
      else if (/^Enlarge: /i.test(key)) translated = '查看大图：' + translate(key.slice(9));
      else if (/^Open .+/i.test(key)) translated = '查看大图';
      else if (/^Preview /i.test(key)) translated = '预览：' + translate(key.slice(8));
      else if (/^Treat layout (\d+)$/.test(key)) translated = 'Treat 卡布局 ' + key.match(/\d+$/)[0];
      else if (/^Detonate (\d+)$/.test(key)) translated = '引爆 ' + key.match(/\d+$/)[0];
    }
    return translated ? value.replace(/\S[\s\S]*\S|\S/, translated) : value;
  }
  function updateText(node) {
    if (!node.parentElement || node.parentElement.closest(ignored)) return;
    const current = node.nodeValue;
    let record = originals.get(node);
    if (!record || (current !== record.english && current !== record.chinese)) {
      record = {english: current, chinese: translate(current)};
      originals.set(node, record);
    }
    const next = isChinese() ? record.chinese : record.english;
    if (current !== next) node.nodeValue = next;
  }
  function updateAttributes(element) {
    if (element.closest('script,style,.language-toggle')) return;
    let records = attributes.get(element);
    if (!records) { records = {}; attributes.set(element, records); }
    for (const name of ['aria-label', 'title', 'alt', 'placeholder', ...(element.matches('meta[name="description"]') ? ['content'] : [])]) {
      if (!element.hasAttribute(name)) continue;
      const current = element.getAttribute(name);
      let record = records[name];
      if (!record || (current !== record.english && current !== record.chinese)) {
        record = records[name] = {english:current, chinese:translate(current)};
      }
      const next = isChinese() ? record.chinese : record.english;
      if (current !== next) element.setAttribute(name, next);
    }
  }
  function updateTree(root) {
    if (root.nodeType === Node.TEXT_NODE) { updateText(root); return; }
    if (root.nodeType !== Node.ELEMENT_NODE || root.closest(ignored)) return;
    updateAttributes(root);
    root.querySelectorAll('[aria-label],[title],[alt],[placeholder]').forEach(updateAttributes);
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) updateText(node);
  }
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'language-toggle';
  button.id = 'languageToggle';
  const actions = document.querySelector('.nav-actions');
  const theme = document.getElementById('themeToggle');
  if (actions) actions.insertBefore(button, theme);
  else if (theme) {
    const group = document.createElement('div');
    group.className = 'detail-actions';
    theme.before(group);
    group.append(button, theme);
  }
  function renderLanguage() {
    updateTree(document.body);
    updateTree(document.head.querySelector('title'));
    document.querySelectorAll('meta[name="description"]').forEach(updateAttributes);
    button.textContent = isChinese() ? 'EN' : '中文';
    button.lang = isChinese() ? 'en' : 'zh-CN';
    button.title = button.ariaLabel = isChinese() ? 'Switch to English' : '切换为中文';
    document.dispatchEvent(new CustomEvent('portfolio:languagechange', {detail:{language:document.documentElement.lang}}));
  }
  button.addEventListener('click', () => {
    const top = scrollY;
    document.documentElement.lang = isChinese() ? 'en' : 'zh-CN';
    try { localStorage.setItem('portfolio-language', document.documentElement.lang); } catch (_) {}
    // An explicit shared language parameter should reflect later changes too.
    const url = new URL(location.href);
    if (url.searchParams.has('lang')) {
      url.searchParams.set('lang', isChinese() ? 'zh' : 'en');
      history.replaceState(history.state, '', url);
    }
    renderLanguage();
    scrollTo({top, behavior:'instant'});
  });
  renderLanguage();
  addEventListener('pageshow', () => {
    let saved;
    try { saved = localStorage.getItem('portfolio-language'); } catch (_) {}
    if ((saved === 'en' || saved === 'zh-CN') && saved !== document.documentElement.lang) {
      document.documentElement.lang = saved;
      renderLanguage();
    }
  });
  const observer = new MutationObserver(records => {
    for (const record of records) {
      if (record.type === 'characterData') updateText(record.target);
      else if (record.type === 'attributes') updateAttributes(record.target);
      else record.addedNodes.forEach(updateTree);
    }
  });
  observer.observe(document.documentElement, {subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['aria-label','title','alt','placeholder']});
})();
