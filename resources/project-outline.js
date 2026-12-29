/* Shared reading outline. Existing project sections and evidence stay intact. */
(() => {
  const main = document.getElementById('caseStudy');
  const navigation = main?.querySelector(':scope > nav[aria-label="On this project page"]');
  if (!navigation) return;
  const entries = [...navigation.querySelectorAll('a[href^="#"]')].map(link => ({
    link, target:document.getElementById(link.hash.slice(1))
  })).filter(entry => entry.target && main.contains(entry.target));
  if (!entries.length) return;
  const labels = {
    'demoSection':'Video','demo':'Video','doorcom-demo':'Video',
    'doorcom-about':'Concept','doorcom-loop':'Gameplay','doorcom-stages':'Levels','doorcom-endings':'Endings',
    'gameplay':'Gameplay','design-decisions':'Design','components':'Components',
    'chapter-design':'Chapters','research-testing':'Research','level-design':'Level design','ending-design':'Ending',
    'concept':'Concept','interaction':'Interaction','system':'System','audience':'Feedback',
    'research':'Research','service-design':'Service flow','interface':'Interface','prototype-tests':'Testing',
    'product-system':'Product','child-experience':'Child interface','family-app':'Parent app',
    'service-idea':'Concept','service-system':'Service map','digital-journey':'Interface',
    'design-context':'Context','implementation':'Python','core-loop':'Core loop','progression':'Collection',
    'social-design':'Social features','architecture':'App structure','hand-analysis':'Hand analysis',
    'design-outcome':'Final form','context':'Context','structure':'Structure','prototype':'Physical model',
    'details':'Details','experience':'Mechanism','music-system':'Music to motion','physical-design':'Prototype',
    'drawing-results':'Drawings','my-work':'My contribution','my-contribution':'My contribution',
    'core-idea':'Story & analogy','teaching-use':'Teaching use','iteration':'Iterations','iterations':'Iterations'
  };
  entries.sort((a,b) => a.target.compareDocumentPosition(b.target) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1);
  entries.forEach(({link,target}) => {
    link.textContent = labels[target.id] || link.textContent.trim().replace(/^\d+\s*\/\s*/, '').replace(/\s*↗$/, '');
    link.removeAttribute('aria-current');
    target.classList.add('project-outline-target');
    navigation.append(link);
  });
  const reader = document.createElement('div');
  reader.className = 'project-reader';
  const content = document.createElement('div');
  content.className = 'project-body';
  main.insertBefore(reader,navigation);
  while(navigation.nextSibling) content.append(navigation.nextSibling);
  reader.append(navigation,content);
  navigation.classList.add('project-outline');
  document.body.classList.add('project-outline-page');
  let scheduled = false;
  let lastCurrent = -1;
  function update() {
    scheduled = false;
    const headerHeight = document.querySelector('.topbar').getBoundingClientRect().height;
    const style = getComputedStyle(navigation);
    const side = style.flexDirection === 'column';
    const navigationHeight = style.position === 'sticky' && !side ? navigation.getBoundingClientRect().height : 0;
    document.body.style.setProperty('--project-bar-height',`${Math.ceil(headerHeight)}px`);
    document.body.style.setProperty('--project-outline-height',`${Math.ceil(navigationHeight)}px`);
    let current = 0;
    entries.forEach(({target},index) => { if (target.getBoundingClientRect().top <= headerHeight + navigationHeight + 32) current = index; });
    if (scrollY + innerHeight >= document.documentElement.scrollHeight - 2) current = entries.length-1;
    entries.forEach(({link},index) => {
      if(index === current) link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    });
    if (current !== lastCurrent) {
      const active = entries[current].link.getBoundingClientRect();
      const bounds = navigation.getBoundingClientRect();
      if (side) {
        if (active.top < bounds.top) navigation.scrollTop -= bounds.top - active.top;
        else if (active.bottom > bounds.bottom) navigation.scrollTop += active.bottom - bounds.bottom;
      } else {
        if (active.left < bounds.left) navigation.scrollLeft -= bounds.left - active.left + 4;
        else if (active.right > bounds.right) navigation.scrollLeft += active.right - bounds.right + 4;
      }
      lastCurrent = current;
    }
  }
  function schedule() { if(!scheduled) { scheduled=true;requestAnimationFrame(update); } }
  addEventListener('scroll',schedule,{passive:true});
  addEventListener('resize',schedule);
  if('ResizeObserver' in window) {
    const observer = new ResizeObserver(schedule);
    observer.observe(navigation);
    observer.observe(content);
    observer.observe(document.querySelector('.topbar'));
  }
  update();
})();
