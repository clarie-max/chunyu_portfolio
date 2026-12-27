(() => {
  let language = 'en';
  try {
    const requested = new URLSearchParams(location.search).get('lang');
    const saved = localStorage.getItem('portfolio-language');
    language = requested === 'zh' || requested === 'zh-CN' ? 'zh-CN' : requested === 'en' ? 'en' : saved === 'zh-CN' ? 'zh-CN' : 'en';
    if (requested) localStorage.setItem('portfolio-language', language);
  } catch (_) {}
  document.documentElement.lang = language;
})();
