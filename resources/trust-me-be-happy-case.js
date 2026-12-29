/* Sources: production plan, design journal, GDD, formal playtest analysis, and public itch.io release.
   Individual design participation confirmed by Chunyu. Do not attribute programming or art to her. */
(() => {
  if (new URLSearchParams(location.search).get('project') !== 'trust-me-be-happy') return;
  const main = document.getElementById('caseStudy');
  if (!main) return;
  document.body.classList.add('trust-case');
  document.querySelector('meta[name="description"]').content = 'Trust Me, Be Happy! — a narrative incremental game. Production, game design, and playtest research by Chunyu Ji in a four-person team.';
  const assets = 'resources/projects/trustmebehappy';
  const play = 'https://abirdnamedboris.itch.io/trust-me-be-happy';
  // Design Journal media: image16 (Nov 4), image25 (Nov 16–22), image12 (Dec 2),
  // image24 (Dec 3), image23 (Dec 4), image6 (Dec 6–7). Keep development dates visible.
  main.innerHTML = `
    <a class="tm-skip" href="#gameplay">Skip to project content</a>
    <header class="tm-intro" id="overview">
      <div><h1 id="title">Trust Me,<br>Be Happy!</h1>
        <p class="tm-lede">A narrative incremental game about spreading happiness—and facing what you helped create.</p>
        <p class="tm-role">Producer · Game Designer · Playtest Researcher</p>
        <div class="tm-start"><a class="tm-play" href="${play}" target="_blank" rel="noopener noreferrer" aria-label="Play Trust Me, Be Happy! on itch.io (opens in a new tab)">Play on itch.io ↗</a><p>20–30 minutes · English / Chinese</p></div>
      </div>
      <figure class="tm-cover"><img src="${assets}/cover.webp" alt="A smiling angel with a halo reaches out above a tiny figure and a yellow Trust Me, Be Happy! speech bubble" width="630" height="500" fetchpriority="high" decoding="async"></figure>
    </header>
    <dl class="tm-facts" aria-label="Project facts">
      <div><dt>Team</dt><dd>Four-person course project</dd></div>
      <div><dt>Timeline</dt><dd>November–December 2026</dd></div>
      <div><dt>Format</dt><dd>Unity browser game</dd></div>
    </dl>

    <nav class="tm-nav" aria-label="On this project page"><a href="#gameplay" aria-current="location">The game</a><a href="#my-work">My contribution</a><a href="#playtesting">Playtesting</a><a href="#iteration">Iterations</a></nav>
    <section class="tm-section" id="gameplay" aria-labelledby="tmGameTitle">
      <h2 id="tmGameTitle">A good deed, multiplied</h2>
      <figure class="tm-figure tm-gameplay"><img src="${assets}/gameplay.webp" alt="Happy Phase gameplay with resource generation rates, a globe showing population, angel cards, and Starry's Yes or No dialogue" width="794" height="496" loading="lazy" decoding="async"><figcaption>Generate resources, recruit angels, and choose how to respond. Conversations share the screen with the growing economy.</figcaption></figure>
      <div class="tm-split tm-game-context"><div><p>As the Happy Angel, you grow a following through resources, recruits, and events. We wanted that satisfying growth to become a reason to question its purpose.</p>
        <details class="tm-reveal"><summary>The second phase — story spoilers</summary><p>The apparent God is a devil. Rescue followers and weaken its ritual using familiar systems, now under time pressure and instability. Your progress determines the ending.</p><figure class="tm-figure tm-phase-prototype"><img src="${assets}/journal-two-phase-prototype.webp" alt="Early digital prototype compares the green Happy Phase with the red Cult Phase using the same layout" width="631" height="769" loading="lazy" decoding="async"><figcaption>Early two-phase prototype · November 16–22. Development interface, before the final artwork.</figcaption></figure></details>
      </div><figure class="tm-figure tm-opening"><img src="${assets}/opening.webp" alt="The opening conversation introduces the white-suited figure calling himself God" width="794" height="500" loading="lazy" decoding="async"><figcaption>The offer that starts the Happy Project.</figcaption></figure></div>
    </section>

    <section class="tm-section" id="my-work" aria-labelledby="tmWorkTitle"><h2 id="tmWorkTitle">My contribution</h2>
      <div class="tm-work-grid">
        <article><h3>Game design &amp; planning</h3><p>I participated in gameplay planning and design discussions, text refinement, and event-content expansion. After playtests, I helped the team decide which problems to address first.</p></article>
        <article><h3>Production</h3><p>I maintained the production plan, assigned responsibilities and deadlines, tracked weekly milestones, and documented meetings and design decisions.</p></article>
        <article><h3>Playtest research</h3><p>I refined the survey, prepared observation checklists and the formal facilitator script, organized additional testing, and synthesized findings into the playtest report and analysis.</p></article>
      </div>
      <p class="tm-team-credit">Created with Christopher Grigorian, KURO7777, and Sparrow. Programming and visual art were led by teammates; my focus connected design, production, and player research.</p>
      <div data-project-toolset-slot></div>
    </section>

    <section class="tm-section" id="playtesting" aria-labelledby="tmResearchTitle"><h2 id="tmResearchTitle">Playtest findings</h2>
      <div class="tm-test-gallery">
        <figure class="tm-figure"><img src="${assets}/journal-paper-playtest.webp" alt="Players testing the early paper prototype using cards, green and pink counters, and a laptop at a round table" width="1000" height="750" loading="lazy" decoding="async"><figcaption>Paper prototype · November 4.</figcaption></figure>
        <figure class="tm-figure"><img src="${assets}/journal-class-playtest.webp" alt="Classroom playtester using a laptop showing the later phase of Trust Me, Be Happy" width="634" height="476" loading="lazy" decoding="async"><figcaption>Digital classroom playtest · December 3.</figcaption></figure>
        <figure class="tm-figure"><img src="${assets}/journal-formal-playtest.webp" alt="Game running on a desktop monitor during the formal playtest session" width="1000" height="750" loading="lazy" decoding="async"><figcaption>Formal playtest · December 4.</figcaption></figure>
      </div>
      <p>The formal test exposed a gap: players stayed engaged, but their choices did not consistently feel meaningful.</p>
      <div class="tm-results" aria-label="Four-player formal playtest survey averages on a five-point scale">
        <div><strong>4.5<span> / 5</span></strong><p>Engagement</p></div><div><strong>2.25<span> / 5</span></strong><p>Meaningful choices</p></div>
      </div>
      <p class="tm-note">Four participants; averages from the formal playtest report. These are findings from a small development test.</p>
      <div class="tm-split tm-observations"><article><h3>The numbers competed with the story</h3><p>Players prioritized costs and rewards; some missed what Yes/No choices changed.</p></article><article><h3>Players reacted differently to the reveal</h3><p>Some reconsidered their actions; others expected the twist or mainly noticed the harder economy.</p></article></div>
    </section>

    <section class="tm-section" id="iteration" aria-labelledby="tmIterationTitle"><h2 id="tmIterationTitle">What changed</h2>
      <div class="tm-ui-comparison">
        <figure class="tm-figure"><img src="${assets}/journal-ui-earlier.webp" alt="December 2 development build with resource counters and progress bars across the top and Angel cards along the bottom" width="1280" height="800" loading="lazy" decoding="async"><figcaption>Earlier build · December 2.</figcaption></figure>
        <figure class="tm-figure"><img src="${assets}/journal-ui-revised.webp" alt="December 6–7 development build showing the globe population indicator, per-minute resource rates, Angel upgrade costs, and an annotated slot indicator" width="1280" height="670" loading="lazy" decoding="async"><figcaption>Revised UI · December 6–7. Globe, generation rates, and slot indicators.</figcaption></figure>
      </div>
      <ol class="tm-iterations">
        <li><h3>Clarify costs and rewards</h3><p>Show generation rates and shop costs, use a globe for population, and separate the ritual timer from instability.</p></li>
        <li><h3>Simplify event panels</h3><p>Events were rewritten for clearer, shorter descriptions. Normal and special events were brought into one deck with visual distinctions.</p></li>
      </ol>
      <aside class="tm-next-test"><h3>Next test</h3><p>Make choice feedback clearer and connect early decisions to later events, then test whether those changes strengthen players’ sense of agency.</p></aside>
    </section>
    <footer class="tm-footer"><a class="tm-play" href="${play}" target="_blank" rel="noopener noreferrer">Play on itch.io ↗</a><div><a class="back" href="projects.html?category=game">← Back to Game Design</a><a class="back" href="#overview">Back to top ↑</a></div></footer>`;
})();
