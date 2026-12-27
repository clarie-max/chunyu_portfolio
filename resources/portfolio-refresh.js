(() => {
  const section = document.getElementById('projects');
  const copy = {
    all: ['00','All Projects','Games, installations, products, and services.'],
    game: ['01','Game Design','Unity prototypes and tabletop games.'],
    interactive: ['02','Interactive Design','Gesture-based installations, creative coding, and animation.'],
    hardware: ['03','Product & Hardware','Product concepts, mechanical models, and working prototypes.'],
    service: ['04','Service & UX','Service systems and interface concepts for everyday routines.']
  };
  // Build a light card frame around the existing content and links.
  const cards = [...document.querySelectorAll('.projects-grid .project-card')];
  cards.forEach(card => {
    card.classList.add('level-card');
    const shell = document.createElement('div');
    shell.className = 'project-card-shell';
    shell.append(...card.childNodes);

    const corner = document.createElement('span');
    corner.className = 'card-corner';
    corner.setAttribute('aria-hidden', 'true');
    card.append(shell, corner);
    const link = card.querySelector('.project-open-label');
    if (link) {
      const label = document.createElement('span');
      label.textContent = 'Explore project';
      const arrow = document.createElement('span');
      arrow.className = 'card-link-arrow';
      arrow.textContent = '↗';
      arrow.setAttribute('aria-hidden', 'true');
      link.replaceChildren(label, arrow);
    }
  });
  // Reserve the tallest category's text height at every screen width.
  const introCopy = section?.querySelector('.discipline-intro > div');
  if (introCopy) {
    introCopy.classList.add('discipline-copy');
    const activeCopy = document.createElement('div');
    activeCopy.append(...introCopy.childNodes);
    introCopy.append(activeCopy);
    Object.values(copy).forEach(([, title, description]) => {
      const sizingCopy = activeCopy.cloneNode(true);
      sizingCopy.className = 'discipline-sizing';
      sizingCopy.setAttribute('aria-hidden', 'true');
      sizingCopy.inert = true;
      sizingCopy.querySelectorAll('[id]').forEach(element => element.removeAttribute('id'));
      sizingCopy.querySelector('h3').textContent = title;
      sizingCopy.querySelector('p:last-child').textContent = description;
      introCopy.append(sizingCopy);
    });
  }
  document.querySelectorAll('.filter-btn').forEach(button => {
    button.addEventListener('click', () => {
      const key = button.dataset.filter;
      section.dataset.discipline = key;
      const [index,title,description] = copy[key];
      document.getElementById('disciplineIndex').textContent = index;
      document.getElementById('disciplineTitle').textContent = title;
      document.getElementById('disciplineDescription').textContent = description;
    });
  });
  document.querySelectorAll('[data-jump-filter]').forEach(button => {
    button.addEventListener('click', () => {
      const target = document.querySelector(`.filter-btn[data-filter="${button.dataset.jumpFilter}"]`);
      if (!target) {
        const link = document.createElement('a');
        link.href = `projects.html?category=${encodeURIComponent(button.dataset.jumpFilter)}`;
        document.body.append(link);
        link.click();
        link.remove();
        return;
      }
      target.click();
      section.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
      target.focus({preventScroll:true});
    });
  });
  const role = document.getElementById('changingRole');
  const worldTime = document.getElementById('earthWorldTime');
  if (worldTime) {
    const clockFormat = new Intl.DateTimeFormat('en-US', {timeZone:'America/Los_Angeles',hour:'2-digit',minute:'2-digit',hour12:false,timeZoneName:'short'});
    const updateWorldTime = () => {
      const now = new Date();
      worldTime.dateTime = now.toISOString();
      worldTime.textContent = clockFormat.format(now);
    };
    updateWorldTime();
    setInterval(() => { if (!document.hidden) updateWorldTime(); }, 30000);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) updateWorldTime(); });
  }
  const requestedCategory = new URLSearchParams(location.search).get('category');
  const initialCategory = Object.hasOwn(copy, requestedCategory || '') ? requestedCategory : 'game';
  if (section) {
    document.querySelector(`.filter-btn[data-filter="${initialCategory}"]`)?.click();
  }
  if (!role) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const languageWords = () => document.documentElement.lang === 'zh-CN' ? ['玩心留出空间。','探索留出空间。','联结留出空间。'] : ['play.','discovery.','connection.'];
  let words = languageWords();
  let word = 0, length = words[0].length, deleting = true;
  document.addEventListener('portfolio:languagechange', () => {
    words = languageWords();
    word = 0; length = words[0].length; deleting = true;
    role.textContent = words[0];
  });
  function tick() {
    if (reduced.matches) { role.textContent = words[0]; return; }
    if (document.hidden) { setTimeout(tick,500); return; }
    length += deleting ? -1 : 1;
    role.textContent = words[word].slice(0,length);
    let delay = deleting ? 65 : 110;
    if (length === 0) { deleting=false; word=(word+1)%words.length; delay=300; }
    if (length === words[word].length && !deleting) { deleting=true; delay=2600; }
    setTimeout(tick,delay);
  }
  if (!reduced.matches) setTimeout(tick,2600);
})();
