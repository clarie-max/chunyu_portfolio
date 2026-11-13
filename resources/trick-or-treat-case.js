/* Current rules: supplied v4 sheets. Iteration evidence: team presentation. */
(() => {
  if (new URLSearchParams(location.search).get('project') !== 'trick-or-treat') return;
  const main = document.getElementById('caseStudy');
  if (!main) return;
  document.body.classList.add('treat-case');
  document.querySelector('.topbar .case-id').textContent = 'TABLETOP / GAME DESIGN';
  document.querySelector('meta[name="description"]').content = 'Trick or Treat — a four-player tabletop game co-designed by Chunyu Ji, Lejie Lin, and Peggy Zhu. Explore spatial planning, player interaction, and playtest-driven changes.';
  const assets = 'resources/projects/trick-or-treat';
  main.innerHTML = `
    <header class="tt-intro" id="overview">
      <p class="tt-eyebrow">USC · TEAM TABLETOP PROJECT · 2026</p>
      <h1 id="title">Trick or Treat</h1>
      <p class="tt-tagline">Fill your basket. Disrupt their plans.</p>
      <p class="tt-lede">A four-player competitive tabletop game about collecting candy in a limited basket. Build matching groups to score, or use Trick Cards to change what your opponents can keep.</p>
    </header>
    <dl class="tt-facts" aria-label="Project facts">
      <div><dt>My role</dt><dd>Game Designer</dd></div>
      <div><dt>Team</dt><dd>Chunyu Ji · Lejie Lin<br>Peggy Zhu</dd></div>
      <div><dt>Format</dt><dd>4 players<br>Physical card &amp; grid game</dd></div>
      <div><dt>Focus</dt><dd>Spatial planning<br>Player interaction · Iteration</dd></div>
    </dl>
    <p class="tt-contribution"><strong>My contribution.</strong> I worked as a designer on the three-person team. The mechanics and playtest changes below describe our team's design process.</p>
    <nav class="tt-contents" aria-label="On this project page"><a href="#gameplay">Gameplay</a><a href="#design-decisions">Design decisions</a><a href="#playtesting">Playtesting</a><a href="#rules">Rules</a><a href="#reflection">Reflection</a></nav>

    <section class="tt-section" id="gameplay" aria-labelledby="ttGameplayTitle">
      <p class="tt-eyebrow">CORE GAMEPLAY</p><h2 id="ttGameplayTitle">A small basket.<br>A shared problem.</h2>
      <ol class="tt-loop"><li><h3>Draw</h3><p>Choose one Treat Card or one Trick Card.</p></li><li><h3>Place</h3><p>Fit up to one Treat Card into your 6×6 basket.</p></li><li><h3>Interfere</h3><p>Use Trick Cards to rearrange, remove, steal, or give away treats.</p></li></ol>
      <p class="tt-section-lede">Connect matching candies horizontally or vertically to score. Public Top-Select cards award bonus points for matching groups. Highest final score wins.</p>
      <div class="tt-evidence-layout">
        <figure class="tt-photo"><a href="${assets}/prototype-components.png" target="_blank" rel="noopener" aria-label="Open the physical prototype photo at full size"><img src="${assets}/prototype-components.webp" alt="Physical prototype with pumpkin basket grids, Treat and Trick card decks, and printed rules on a table" width="388" height="294" loading="lazy" decoding="async"></a><figcaption>Physical prototype · Basket grids, card decks, and printed rules.</figcaption></figure>
        <div class="tt-prose"><h3>Every card uses space.</h3><ul><li><strong>Rotate and layer.</strong> Cards can go above or below one another, provided their placement does not cover existing candies.</li><li><strong>Plan for the end.</strong> Each unplaced Treat Card costs two points, so drawing more candy also creates risk.</li><li><strong>Watch other baskets.</strong> Trick Cards can change the layout or ownership of treats, making opponents' plans relevant to your own.</li></ul></div>
      </div>
    </section>

    <section class="tt-section" id="design-decisions" aria-labelledby="ttDesignTitle">
      <p class="tt-eyebrow">DESIGN DECISIONS</p><h2 id="ttDesignTitle">From collecting together<br>to competing for space.</h2>
      <ul class="tt-decisions"><li><h3>Give each player a basket</h3><p>The initial cooperative candy-collection idea became individual competition, with a visible spatial puzzle on each player's board.</p></li><li><h3>Make placement flexible</h3><p>Early players enjoyed strategic placement. Layering gave them more ways to fit cards and preserve useful connections.</p></li><li><h3>Make tricks part of the game</h3><p>Expanded Trick Card effects connected the individual baskets through disruption and recovery.</p></li></ul>
    </section>

    <section class="tt-section" id="playtesting" aria-labelledby="ttPlaytestTitle">
      <p class="tt-eyebrow">PLAYTESTING &amp; ITERATION</p><h2 id="ttPlaytestTitle">Clear rules were only the start.</h2>
      <p class="tt-section-lede">The first week's feedback described understandable rules but monotonous play. The team grouped the problems into interaction and pacing, then revised the rules.</p>
      <div class="tt-evidence-layout">
        <figure class="tt-photo"><a href="${assets}/playtest-session.png" target="_blank" rel="noopener" aria-label="Open the four-player playtest photo at full size"><img src="${assets}/playtest-session.webp" alt="Four-player playtest with individual pumpkin basket grids and shared Treat and Trick card decks" width="553" height="413" loading="lazy" decoding="async"></a><figcaption>Playtest session · Separate baskets around shared card decks.</figcaption></figure>
        <ol class="tt-iterations"><li><h3>Players avoided Trick Cards</h3><p><strong>Change:</strong> Give everyone one Trick Card at setup, making interaction available from the beginning.</p></li><li><h3>Players focused on their own boards</h3><p><strong>Change:</strong> Revise Trick Card effects to give players more reasons to engage with opponents.</p></li><li><h3>Pacing and card balance needed work</h3><p><strong>Change:</strong> Reduce Treat Cards from 48 to 39 and limit Trick Cards in hand to three.</p></li></ol>
      </div>
      <p class="tt-observation"><strong>What we observed.</strong> The team presentation describes the second week's play as more challenging and social. This is qualitative feedback from the documented sessions.</p>
    </section>

    <section class="tt-section" id="rules" aria-labelledby="ttRulesTitle">
      <p class="tt-eyebrow">RULE REFERENCE</p><h2 id="ttRulesTitle">The rules behind the decisions.</h2>
      <p class="tt-section-lede">The supplied v4 sheets cover setup, card effects, turn structure, and scoring. Open the reference below, then click either page to read it at full size.</p>
      <details class="tt-rule-details"><summary>View the two-page rules reference <span aria-hidden="true">＋</span></summary><div class="tt-rules-grid">
        <figure><a href="${assets}/rules-reference-01.webp" target="_blank" rel="noopener" aria-label="Open rule reference page one"><img src="${assets}/rules-reference-01.webp" alt="Rule reference page one: overview, winning condition, components, Trick Card effects, and setup" width="1600" height="2264" loading="lazy" decoding="async"></a><figcaption>01 · Components, Trick Cards &amp; setup</figcaption></figure>
        <figure><a href="${assets}/rules-reference-02.webp" target="_blank" rel="noopener" aria-label="Open rule reference page two"><img src="${assets}/rules-reference-02.webp" alt="Rule reference page two: drawing, placement, scoring examples, and end conditions" width="1600" height="2264" loading="lazy" decoding="async"></a><figcaption>02 · Turns, scoring &amp; game end</figcaption></figure>
      </div></details>
    </section>

    <section class="tt-section tt-reflection" id="reflection" aria-labelledby="ttReflectionTitle"><div><p class="tt-eyebrow">REFLECTION</p><h2 id="ttReflectionTitle">Design for the choices<br>players actually make.</h2></div><div class="tt-prose"><p>Players could understand the rules and still avoid the interaction we wanted. Changing starting resources and card effects helped make that interaction part of ordinary play.</p><p>Next, we would test the balance between planning and sabotage, and observe how often players choose each deck and how long turns take.</p><h3>Future direction: a browser game.</h3><p>I would like to explore a digital adaptation, with a browser-based version as my preferred direction. The current project remains a physical tabletop prototype.</p></div></section>
    <p class="tt-credits">Game design: Chunyu Ji, Lejie Lin, and Peggy Zhu. The team presentation documents AI-assisted artwork with manual Photoshop corrections for print. Photos and rules shown are from the supplied project materials.</p>
    <div class="tt-bottom-nav"><a class="back" href="projects.html">← Back to Game Design</a><a class="back" href="#overview">Back to top ↑</a></div>`;
})();
