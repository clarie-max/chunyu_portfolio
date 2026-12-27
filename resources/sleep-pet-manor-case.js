/* Concept and interface evidence from supplied competition boards. */
(() => {
  if (new URLSearchParams(location.search).get('project') !== 'sleep-pet-manor') return;
  const main = document.getElementById('caseStudy');
  if (!main) return;
  document.body.classList.add('sleep-case');
  document.querySelector('.topbar .case-id').textContent = 'GAME SYSTEMS / UI & UX';
  document.querySelector('meta[name="description"]').content = 'Sleep Pet Manor — a three-person mobile UI/UX concept connecting sleep goals with pet collection. Chunyu Ji originated the idea and led architecture and prototyping as producer.';
  const assets = 'resources/projects/sleep-pet-manor';
  const figure = (file, alt, width, height, caption) => `<figure class="sp-figure"><a href="${assets}/${file}.webp" target="_blank" rel="noopener" aria-label="Open ${alt.toLowerCase()} at full size"><img src="${assets}/${file}.webp" alt="${alt}" width="${width}" height="${height}" loading="lazy" decoding="async"></a><figcaption>${caption}</figcaption></figure>`;
  main.innerHTML = `
    <header class="sp-intro" id="overview"><h1 id="title">Sleep Pet Manor</h1><p class="sp-tagline">Build a routine.<br>Grow a little world.</p><p class="sp-lede">A mobile app concept that rewards sleep goals with animals for a shared manor.</p></header>
    <dl class="sp-facts" aria-label="Project facts"><div><dt>My role</dt><dd>Concept Originator · Producer<br>Architecture &amp; Prototyping</dd></div><div><dt>Team</dt><dd>Three-person collaboration</dd></div><div><dt>Format</dt><dd>Mobile UI/UX concept<br>Low- and high-fidelity designs</dd></div><div><dt>Competition</dt><dd>Lanqiao Cup entry</dd></div></dl>
    <p class="sp-contribution"><strong>My contribution.</strong> I proposed the idea and led architecture and prototyping as producer. The interface designs were a team effort.</p>
    <nav class="sp-contents" aria-label="On this project page"><a href="#core-loop">Core loop</a><a href="#progression">Progression</a><a href="#social-design">Social design</a><a href="#architecture">Architecture &amp; prototype</a><a href="#reflection">Reflection</a></nav>
    ${figure('interface-overview','Sleep Pet Manor interface mockup montage',1400,1057,'Mobile interface concept.')}

    <section class="sp-section" id="core-loop" aria-labelledby="spLoopTitle"><h2 id="spLoopTitle">Bedtime to animal adoption</h2><p class="sp-section-lede">The next morning’s adoption gives users something to look forward to at bedtime.</p>
      <ol class="sp-loop"><li><h3>Set</h3><p>Choose a bedtime and wake-up goal.</p></li><li><h3>Begin</h3><p>Enter the nighttime sleep session.</p></li><li><h3>Collect</h3><p>Meet a sleep goal to adopt an animal.</p></li><li><h3>Return</h3><p>Visit the manor and review the log.</p></li></ol>
      ${figure('sleep-cycle','Bedtime and animal-adoption interface sequence',1279,637,'Bedtime, wake-up, and adoption screens.')}
    </section>

    <section class="sp-section" id="progression" aria-labelledby="spProgressTitle"><h2 id="spProgressTitle">A routine becomes a collection.</h2>
      <div class="sp-feature"><div class="sp-prose"><h3>Animal collection</h3><ul><li><strong>Manor:</strong> adopted animals appear in a shared home view.</li><li><strong>Collection:</strong> unlocked animals and silhouettes show what has been found and what remains.</li><li><strong>Animal details:</strong> profiles add information and context to each collection entry.</li></ul></div>${figure('pet-collection','Animal collection and profile mockups',1280,630,'Animal collection and profiles.')}</div>
      <div class="sp-feature"><div class="sp-prose"><h3>Sleep journal</h3><p>Daily, weekly, and monthly views connect sleep records with adopted animals.</p><p>Sleep ratings are illustrative; the measurement method remains to be defined.</p></div>${figure('sleep-log','Daily weekly and monthly sleep-log mockups',1000,595,'Daily, weekly, and monthly journal views.')}</div>
    </section>

    <section class="sp-section" id="social-design" aria-labelledby="spSocialTitle"><h2 id="spSocialTitle">Friends and team goals</h2><p class="sp-section-lede">Visit friends, send encouragement, and work toward rare-animal rewards together.</p>
      ${figure('team-goals','Team creation and shared animal-goal mockups',1279,623,'Team flow · Find or create a group, set a goal, and view collective progress.')}
      <details class="sp-reference"><summary>View friend and manor-visit screens <span aria-hidden="true">＋</span></summary>${figure('friends','Friend list and manor-visit mockups',1000,588,'Friends · Profile cards, manor visits, and adding a friend.')}</details>
    </section>

    <section class="sp-section" id="architecture" aria-labelledby="spArchitectureTitle"><h2 id="spArchitectureTitle">Architecture and wireframes</h2><p class="sp-section-lede">I organized the app around the sleep session, with five supporting areas: journal, collection, friends, teams, and settings.</p>
      ${figure('wireframes','Low-fidelity mobile wireframes',1400,571,'Low-fidelity screens from the design boards · Lists, cards, dialogs, and session states.')}
      
    </section>

    <section class="sp-section sp-reflection" id="reflection" aria-labelledby="spReflectionTitle"><div><h2 id="spReflectionTitle">The missed-goal penalty</h2></div><div class="sp-prose"><p>The original concept removes a random animal after three consecutive missed goals. This could turn an encouraging collection into a source of guilt. A more forgiving recovery rule is worth exploring.</p></div></section>

    <div class="sp-bottom-nav"><a class="back" href="projects.html">← Back to Game Design</a><a class="back" href="#overview">Back to top ↑</a></div>`;
})();
