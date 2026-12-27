/* Rules and credits checked against supplied sheets; changes from the team deck. */
(() => {
  if (new URLSearchParams(location.search).get('project') !== 'battlefield-3036') return;
  const main = document.getElementById('caseStudy');
  if (!main) return;
  document.body.classList.add('battlefield-case');
  document.querySelector('.topbar .case-id').textContent = 'TABLETOP / GAME DESIGN';
  document.querySelector('meta[name="description"]').content = 'Battlefield 3036 — a tabletop escape race co-designed and rules-edited by Chunyu Ji. Explore hidden mines, simultaneous action choices, and prototype iteration.';
  const assets = 'resources/projects/battlefield-3036';
  main.innerHTML = `
    <header class="tt-intro" id="overview"><h1 id="title">Battlefield 3036</h1><p class="tt-tagline">Race to escape. Decide who to trust.</p><p class="tt-lede">Cross a hidden minefield while attacking or protecting against rival tanks. Escape first—or be the last tank standing.</p></header>
    <figure class="tt-photo bf-cover">
      <a href="${assets}/封面16比9.png" target="_blank" rel="noopener" aria-label="Open the complete Battlefield 3036 cover at full resolution">
        <picture>
          <source media="(max-width:600px)" srcset="${assets}/cover-compact-800.webp 800w, ${assets}/cover-compact-1600.webp 1600w" sizes="calc(100vw - 48px)" width="1600" height="1188">
          <img src="${assets}/cover-wide-1280.webp" srcset="${assets}/cover-wide-1280.webp 1280w, ${assets}/cover-wide-2400.webp 2400w" sizes="(min-width:1400px) 1240px, 90vw" alt="Battlefield 3036 illustrated cover: desert tanks, game overview, escape or survival victory conditions, and team credits" width="2400" height="1351" fetchpriority="high" decoding="async">
        </picture>
      </a>
      <figcaption><a href="${assets}/封面16比9.png" target="_blank" rel="noopener">View full-size cover ↗</a></figcaption>
    </figure>
    <dl class="tt-facts" aria-label="Project facts"><div><dt>My role</dt><dd>Game Designer<br>Rules Editor</dd></div><div><dt>Team</dt><dd>Chunyu Ji · Xinrui Wang<br>Emily Cai</dd></div><div><dt>Format</dt><dd>3–4 players<br>Physical tabletop prototype</dd></div><div><dt>Focus</dt><dd>Risk &amp; player interaction<br>Hidden information</dd></div></dl>
    <p class="tt-contribution"><strong>My contribution.</strong> I co-designed the game with Xinrui Wang and Emily Cai, and co-edited the rules with Xinrui Wang.</p>
    <nav class="tt-contents" aria-label="On this project page"><a href="#gameplay">Gameplay</a><a href="#design-decisions">Design decisions</a><a href="#playtesting">Playtesting</a><a href="#rules">Rules</a></nav>

    <section class="tt-section" id="gameplay" aria-labelledby="bfGameplayTitle"><h2 id="bfGameplayTitle">A round in the minefield</h2>
      <ol class="tt-loop"><li><h3>Move</h3><p>Roll a four-sided die, advance, and resolve special terrain.</p></li><li><h3>Choose</h3><p>Discuss and negotiate, then secretly select an action card.</p></li><li><h3>Reveal</h3><p>Reveal together; resolve attacks, defense, movement, and damage.</p></li></ol>
      <p class="tt-section-lede">Mines remain hidden until revealed. Each round, recycle the bottom tile and its mine to extend the route.</p>
      <figure class="tt-photo bf-layout"><a href="${assets}/board-layout.webp" target="_blank" rel="noopener" aria-label="Open the illustrated board setup"><img src="${assets}/board-layout.webp" alt="Illustrated linear route with regular and special terrain, player markers, and a parallel row of face-down mine cards" width="1280" height="513" loading="lazy" decoding="async"></a><figcaption>Board setup · Route and face-down mine cards.</figcaption></figure>
    </section>

    <section class="tt-section" id="design-decisions" aria-labelledby="bfDesignTitle"><h2 id="bfDesignTitle">Attack, defend,<br>or change position?</h2>
      <div class="tt-evidence-layout bf-card-feature">
        <figure class="tt-photo"><a href="${assets}/action-card-fan.webp" target="_blank" rel="noopener" aria-label="Open the action-card presentation"><img src="${assets}/action-card-fan.webp" alt="Fan of blue action-card designs, including Detonate, Grappling Hook, and a smoke-grenade Stealth card" width="769" height="631" loading="lazy" decoding="async"></a><figcaption>Action-card artwork.</figcaption></figure>
        <div class="tt-prose"><h3>Three action choices</h3><p>Secret choices can overturn the agreements players made before the reveal.</p><ul><li><strong>Detonate:</strong> target a rival and reveal the mine at their location.</li><li><strong>Stealth:</strong> advance if opponents leave you untargeted.</li><li><strong>Grappling Hook:</strong> pull another tank onto your tile.</li></ul></div>
      </div>
    </section>

    <section class="tt-section" id="playtesting" aria-labelledby="bfPlaytestTitle"><h2 id="bfPlaytestTitle">Playtest changes</h2>
      <figure class="tt-photo bf-layout"><a href="${assets}/early-prototype.webp" target="_blank" rel="noopener" aria-label="Open the early paper prototype photo"><img src="${assets}/early-prototype.webp" alt="Early paper prototype laid on a wooden floor, with handmade terrain strips, mine cards, and colored tank pieces" width="1280" height="592" loading="lazy" decoding="async"></a><figcaption>Early paper prototype · Route, mine cards, and tank pieces.</figcaption></figure>
      <div class="tt-evidence-layout"><ol class="tt-iterations"><li><h3>The game ended too quickly</h3><p><strong>Change:</strong> Increase the number of regular tiles and add more special terrain.</p></li><li><h3>Strategy felt too simple</h3><p><strong>Change:</strong> Add Stealth and Grappling Hook, giving players alternatives beyond attacking or shielding.</p></li><li><h3>Interaction needed explicit support</h3><p><strong>Learning:</strong> Encourage discussion and negotiation, reduce excessive randomness, and consider the experience of players in different game states.</p></li></ol>
        <figure class="tt-photo bf-playtest-photo"><a href="${assets}/playtest-session.webp" target="_blank" rel="noopener" aria-label="Open the paper-prototype playtest photo"><img src="${assets}/playtest-session.webp" alt="Players gathered around a table using handmade paper terrain and colored tank pieces" width="720" height="960" loading="lazy" decoding="async"></a><figcaption>Paper-prototype playtest.</figcaption></figure>
      </div>
    </section>

    <section class="tt-section" id="rules" aria-labelledby="bfRulesTitle"><h2 id="bfRulesTitle">Rules reference</h2>
      <details class="tt-rule-details"><summary>View the two-page rules reference <span aria-hidden="true">＋</span></summary><div class="tt-rules-grid"><figure><a href="${assets}/rules-reference-01.webp" target="_blank" rel="noopener" aria-label="Open rule reference page one"><img src="${assets}/rules-reference-01.webp" alt="Battlefield 3036 rule reference: overview, credits, components, and setup diagram" width="1800" height="1165" loading="lazy" decoding="async"></a><figcaption>01 · Overview, components &amp; setup</figcaption></figure><figure><a href="${assets}/rules-reference-02.webp" target="_blank" rel="noopener" aria-label="Open rule reference page two"><img src="${assets}/rules-reference-02.webp" alt="Battlefield 3036 rule reference: round procedure, action cards, and special terrain effects" width="1800" height="1165" loading="lazy" decoding="async"></a><figcaption>02 · Procedure, cards &amp; terrain</figcaption></figure></div></details>
    </section>

<p class="tt-credits">Game design: Chunyu Ji, Xinrui Wang, and Emily Cai. Rules editing: Chunyu Ji and Xinrui Wang. Graphic design: Emily Cai. Illustration: ChatGPT.</p>
    <div class="tt-bottom-nav"><a class="back" href="projects.html">← Back to Game Design</a><a class="back" href="#overview">Back to top ↑</a></div>`;
})();
