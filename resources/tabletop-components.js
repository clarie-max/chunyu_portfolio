/* User-supplied component artwork. Numeric IDs follow the sorted original filenames. */
(() => {
  const slug = new URLSearchParams(location.search).get('project');
  if (!['trick-or-treat','battlefield-3036'].includes(slug)) return;
  const main = document.getElementById('caseStudy');
  if (!main || main.querySelector('#components')) return;
  const treat = slug === 'trick-or-treat';
  const base = `resources/projects/${slug}/component-previews`;
  const card = (id, title, shape = 'portrait') => {
    const name = String(id).padStart(2,'0');
    const [width,height] = shape === 'wide' ? [1000,334] : shape === 'square' ? [1000,1000] : shape === 'health' ? [1000,667] : [667,1000];
    const sizes = '(max-width:360px) 80px, 120px';
    return `<figure class="tc-item"><div class="tc-media"><img src="${base}/${name}-420.webp" srcset="${base}/${name}-420.webp 420w, ${base}/${name}-1000.webp 1000w" sizes="${sizes}" alt="${treat ? 'Trick or Treat' : 'Battlefield 3036'} component artwork: ${title}" width="${width}" height="${height}" loading="lazy" decoding="async"></div><figcaption>${title}</figcaption></figure>`;
  };
  const gallery = (items, extra = '') => `<div class="tc-gallery ${extra}">${items.map(item => card(...item)).join('')}</div>`;
  const fan = (label, items, square = false) => `<div class="tc-fan-group${items.length > 3 ? ' tc-fan-many' : ''}${square === 'wide' ? ' tc-fan-wide' : ''}"><div class="tc-fan" role="group" aria-label="${label} card samples">${items.map(([id,title], i) => `<button class="tc-fan-card" type="button" aria-label="Preview ${title}" aria-pressed="false" style="--position:${i - (items.length - 1)/2};--order:${i + 1}"><img src="${base}/${String(id).padStart(2,'0')}-420.webp" alt="${title}" width="${square ? 420 : 280}" height="${square === 'wide' ? 140 : 420}" loading="lazy" decoding="async"></button>`).join('')}</div><h3>${label}</h3></div>`;
  const still = (id, alt, wide = false) => `<img src="${base}/${String(id).padStart(2,'0')}-420.webp" alt="${alt}" width="420" height="${wide ? 140 : 420}" loading="lazy" decoding="async">`;
  const section = document.createElement('section');
  section.id = 'components';
  section.className = 'tt-section tc-section';
  section.setAttribute('aria-labelledby','tcTitle');
  section.innerHTML = treat ? `
    <h2 id="tcTitle">Components</h2>
    <div class="tc-component-layout"><div class="tc-fans">${fan('Top-Select',[[2,'Chocolate'],[4,'Hard Candy'],[6,'Marshmallow']])}${fan('Treat',Array.from({length:9},(_,i)=>[10+i,`Treat layout ${String(i+1).padStart(2,'0')}`]),true)}${fan('Trick',[[1,'Change'],[7,'Reset'],[9,'Steal']])}</div>
    <figure class="tc-basket"><img src="${base}/00-420.webp" srcset="${base}/00-420.webp 420w, ${base}/00-1000.webp 1000w" sizes="(max-width:600px) 45vw, (max-width:999px) 220px, 340px" alt="Pumpkin basket board with a 6 by 6 grid" width="1000" height="1000" loading="lazy" decoding="async"><figcaption>Basket</figcaption></figure></div>` : `
    <h2 id="tcTitle">Components</h2>
    <div class="tc-component-layout"><div class="tc-fans">${fan('Action Cards',[[8,'Detonate 1'],[9,'Detonate 2'],[10,'Detonate 3'],[11,'Shield'],[18,'Grappling Hook'],[21,'Stealth']])}<div class="tc-fan-group"><div class="bf-component-terrain">${still(15,'Regular terrain',true)}${still(1,'Ambush terrain',true)}${still(12,'Airstrike terrain',true)}${still(13,'Barbed-wire terrain',true)}${still(14,'Maintenance terrain',true)}</div><h3>Terrain</h3></div><div class="tc-fan-group"><div class="bf-component-mines">${still(0,'Blank mine tile')}${still(2,'Tile with a mine')}</div><h3>Mines</h3></div><div class="tc-fan-group"><div class="bf-component-health"><img src="${base}/23-420.webp" alt="Three-heart health marker" width="420" height="280" loading="lazy" decoding="async"></div><h3>Health</h3></div></div></div>`;
  main.querySelector('#design-decisions')?.before(section);
  if (section.querySelector('.tc-fan-card')) {
    section.addEventListener('click', event => {
      const button = event.target.closest('.tc-fan-card');
      if (!button) return;
      const selected = button.getAttribute('aria-pressed') !== 'true';
      section.querySelectorAll('.tc-fan-card').forEach(card => card.setAttribute('aria-pressed','false'));
      button.setAttribute('aria-pressed',String(selected));
    });
    section.addEventListener('keydown', event => {
      if (event.key === 'Escape') section.querySelectorAll('.tc-fan-card').forEach(card => card.setAttribute('aria-pressed','false'));
    });
    document.addEventListener('pointerdown', event => {
      if (!section.contains(event.target)) section.querySelectorAll('.tc-fan-card').forEach(card => card.setAttribute('aria-pressed','false'));
    });
  }
  const nav = main.querySelector('.tt-contents');
  if (nav) {
    const link = document.createElement('a');
    link.href = '#components';
    link.textContent = 'Components';
    nav.querySelector('a[href="#gameplay"]')?.after(link);
  }
})();
