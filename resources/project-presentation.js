/* Reading hierarchy shared across cases; evidence and authorship stay in their original nodes. */
(() => {
  const slug = new URLSearchParams(location.search).get('project');
  const main = document.getElementById('caseStudy');
  const cases = {
    'doorcom': ['#doorcom-stages', '.dc-contribution', null],
    'a-way-to-you': ['#level-design', '.away-contribution', '.away-evidence-grid > figure:first-child'],
    'trick-or-treat': ['#design-decisions', '.tt-contribution', null],
    'battlefield-3036': ['#design-decisions', '.tt-contribution', null],
    'shattered-light': ['#research-testing', '.sl-contribution', '.sl-hero'],
    'self': ['#system', null, '.sf-hero'],
    'sharehouse': ['#interface', null, '.sh-opening > figure'],
    'terranova-walker': ['#design-process', null, null],
    'luckin-paw': ['#research', '.lp-contribution', '.lp-opening > figure'],
    'huiju-flower-shop': ['#service-system', '.hj-contribution', null],
    'echo-wood': ['#implementation', '.ew-contribution', '#design-context > figure'],
    'sleep-pet-manor': ['#architecture', '.sp-contribution', ':scope > figure.sp-figure'],
    'ergonomic-mouse': ['#hand-analysis', null, '.em-intro-model'],
    'smart-garment-steamer': ['#prototype', null, '.gs-opening > figure'],
    'music-painting-machine': ['#physical-design', '.mp-contribution', '.mp-opening > figure'],
    'ai-literacy-animation': ['#my-contribution', null, null]
  };
  const config = cases[slug];
  if (!main || !config) return;
  const header = main.querySelector(':scope > header');
  if (!header) return;
  main.classList.add('project-refined');
  const [workTarget, contributionSelector, mediaSelector] = config;
  let media = mediaSelector && main.querySelector(mediaSelector);
  const covers = {
    'doorcom': ['doorcom/cover-art-1280.webp',1280,720,'Doors of different sizes surround the entrance to Doorcom',null],
    'trick-or-treat': ['trick-or-treat/card-preview-1159.webp',1159,714,'Trick or Treat candy-colored game identity',null],
    'terranova-walker': ['terranova-walker/cover-product-1280.webp',1280,800,'The assembled red wheel-leg robot prototype','Physical prototype'],
    'huiju-flower-shop': ['huiju-flower-shop/card-preview-1280.webp',1280,1016,'Huiju mobile service interface concept','Interface concept · Team design']
  };
  if (!media && covers[slug]) {
    const [file,width,height,alt,caption] = covers[slug];
    media = document.createElement('figure');
    const img = document.createElement('img');
    img.src = 'resources/projects/' + file; img.width = width; img.height = height; img.alt = alt;
    media.append(img);
    if (caption) {
      const label = document.createElement('figcaption'); label.textContent = caption;
      media.append(label);
    }
  }
  if (media) {
    const formerParent = media.parentElement;
    media.remove();
    if (formerParent && formerParent !== header && formerParent.matches('.sh-opening,.lp-opening,.gs-opening,.mp-opening')) formerParent.classList.add('project-text-opening');
  }
  let copy;
  if (slug === 'ai-literacy-animation') copy = header.querySelector('.ail-intro-grid > div');
  else {
    copy = document.createElement('div');
    copy.className = 'project-intro-copy';
    copy.append(...header.childNodes);
    header.append(copy);
  }
  const facts = main.querySelector('dl[aria-label="Project facts"]');
  const role = facts && [...facts.children].find(row => /^(my role|my focus)$/i.test(row.querySelector('dt')?.textContent.trim() || ''));
  if (role) {
    const value = role.querySelector('dd').cloneNode(true);
    value.querySelectorAll('br').forEach(br => br.replaceWith(' · '));
    const line = document.createElement('p');
    line.className = 'project-role-line';
    line.setAttribute('aria-label', 'My role');
    line.textContent = value.textContent.trim();
    copy.append(line);
    role.remove();
    facts.style.setProperty('--fact-columns', Math.min(facts.children.length, 4));
  }
  const actions = document.createElement('div');
  actions.className = 'project-intro-actions';
  const existing = copy.querySelector('.dc-play a');
  if (existing) {
    const container = existing.parentElement;
    actions.append(existing);
    container.remove();
  }
  if (actions.children.length) copy.append(actions);
  if (media) {
    header.classList.add('project-intro-layout');
    media.classList.add('project-featured');
    const image = media.querySelector('img');
    if (image) { image.loading = 'eager'; image.fetchPriority = 'high'; }
    header.append(media);
  }
  const work = main.querySelector(workTarget);
  if (work) {
    const notes = document.createElement('div');
    notes.className = 'project-work-notes';
    const contribution = contributionSelector && main.querySelector(contributionSelector);
    const tools = main.querySelector('.project-toolset');
    if (contribution) notes.append(contribution);
    if (tools) notes.append(tools);
    if (notes.children.length) work.append(notes);
  }
  if (!document.querySelector('.tm-skip,.project-skip')) {
    const first = main.querySelector('nav[aria-label="On this project page"] a[href^="#"]');
    if (first) {
      const skip = document.createElement('a');
      skip.className = 'project-skip'; skip.href = first.hash; skip.textContent = 'Skip to project content';
      document.body.prepend(skip);
    }
  }
})();
