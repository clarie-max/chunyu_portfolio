/* Current prototype and clearly separated thesis-era evaluation. */
(() => {
  const project = new URLSearchParams(location.search).get('project') || 'shattered-light';
  if (project !== 'shattered-light') return;
  const main = document.getElementById('caseStudy');
  if (!main) return;

  const assets = 'resources/projects/shattered-light';
  document.body.classList.add('shattered-case');
  document.querySelector('.topbar .case-id').textContent = 'GAME DESIGN / RESEARCH';
  document.querySelector('meta[name="description"]').content = 'Shattered Light — an evolving narrative prototype by Chunyu Ji. Explore the reworked presentation-anxiety chapter, its choices and progression, and research from the earlier thesis build.';

  main.innerHTML = `
    <header class="sl-intro" id="overview">
      <div>
        
        <h1 id="title">Shattered Light</h1>
        <p class="sl-tagline">Small actions. A different way forward.</p>
      </div>
      <p class="sl-lede">A first-person narrative prototype about taking small actions under academic stress. The latest school chapter follows a student preparing to join a group presentation—still nervous, with a friend close by.</p>
    </header>
    <dl class="sl-facts" aria-label="Project facts">
      <div><dt>My role</dt><dd>Solo project</dd></div>
      <div><dt>Origin</dt><dd>Undergraduate thesis<br>South China University of Technology</dd></div>
      <div><dt>Format</dt><dd>Single-player narrative prototype<br>Three connected chapters</dd></div>
      <div><dt>Tools</dt><dd>Unity · C# · Figma</dd></div>
    </dl>
    <p class="sl-contribution"><strong>My contribution.</strong> I conducted the research, designed and built the Unity prototype, and evaluated the thesis version with users.</p>
    <p class="sl-version-note"><strong>Current iteration.</strong> The school chapter has been reworked around presentation anxiety. The bedroom and park retain their earlier structure; their revisions are still ahead.</p>
    <nav class="sl-contents" aria-label="On this project page">
      <a href="#chapter-design">Current gameplay</a><a href="#research-testing">Earlier research</a><a href="#reflection">Next iteration</a>
    </nav>
    <figure class="sl-hero">
      <img src="${assets}/card-preview-1280.webp" alt="Concept illustration of a figure in a fractured classroom, with light falling through the windows" width="1280" height="640" fetchpriority="high" decoding="async">
      <figcaption><span>Concept illustration · Not a gameplay capture</span><span>Shattered Light</span></figcaption>
    </figure>

    <section class="sl-section" id="chapter-design" aria-labelledby="chaptersTitle">

      <h2 id="chaptersTitle">Take a step before feeling ready.</h2>
      <p class="sl-section-lede">Three chapters explore action, reframing, and problem-solving, informed by cognitive behavioral therapy (CBT). The school flow below is the current revision.</p>
      <ol class="sl-route" aria-label="Chapter progression">
        <li><a href="#classroom"><span>School · Reworked</span><strong>Begin</strong></a></li>
        <li><a href="#bedroom"><span>Bedroom</span><strong>Reframe</strong></a></li>
        <li><a href="#park"><span>Park</span><strong>Resolve</strong></a></li>
      </ol>

      <article class="sl-chapter sl-school" id="classroom" aria-labelledby="classroomTitle">
        <figure class="sl-flow" aria-labelledby="flowTitle">
          <h3 id="flowTitle">Prepare in your own way</h3>
          
          <ul class="sl-flow-options">
            <li><strong>Message Lin</strong><span>Say you are on your way, share your nerves, or put the phone away.</span></li>
            <li><strong>Try the opening</strong><span>Rehearse, then shorten it, mark a handover, or keep the original notes.</span></li>
          </ul>
          <div class="sl-flow-door"><span class="sl-flow-arrow" aria-hidden="true">↓</span><strong>At the door</strong><p>Listen to a vignette about another speaker restarting. Step back, go with Lin, or enter first with Lin nearby.</p></div>
          <p class="sl-flow-outcome">The ending recalls your choices. Ming is still nervous.</p>
          <figcaption>Current school flow. Phone and notes are optional; reaching the ending does not require completing every activity.</figcaption>
        </figure>
        <div class="sl-prose">
          
          <h3 id="classroomTitle">School: “Just beyond the door.”</h3>
          <p>Ming’s group is presenting next door. Explore, reply to Lin, and try a first sentence.</p>
          <p><strong>Choices leave a trace.</strong> Admitting nervousness changes Lin’s reply; marking a handover changes the exchange at the door. Both entry choices lead forward, with different closing text.</p>
          <p><strong>Design intent.</strong> Progress comes from taking a manageable step. There is no mood score, countdown, or requirement to choose a positive answer.</p>
          <p class="sl-scope-note">This revision uses text for the rehearsal, friend, and next-room vignette. A fully staged presentation scene and new voice performances are not part of the current prototype.</p>
        </div>
      </article>

      <article class="sl-chapter" id="bedroom" aria-labelledby="bedroomTitle">
        <figure>
          <a class="sl-image-link" href="${assets}/gameplay/level-02-dialogue-thesis.jpg" target="_blank" rel="noopener" aria-label="Open the bedroom dialogue screenshot at full size">
            <img src="${assets}/gameplay/level-02-dialogue-thesis.jpg" alt="Dialogue choices after missing a hike range from self-blame to deciding to catch up with friends" width="1068" height="599" loading="lazy" decoding="async">
          </a>
          <figcaption>Bedroom · Thesis version. <a href="${assets}/gameplay/level-02-dialogue-thesis.jpg" target="_blank" rel="noopener">View full size ↗</a></figcaption>
        </figure>
        <div class="sl-prose">
          
          <h3 id="bedroomTitle">Bedroom: change the interpretation, then act.</h3>
          <p><strong>Player action.</strong> Respond to missing a hike, recharge the phone, and take a call from friends before preparing to leave.</p>
          <p>The existing dialogue contrasts self-blame with taking action, but still directs players toward a preferred answer.</p>
        </div>
      </article>

      <article class="sl-chapter" id="park" aria-labelledby="parkTitle">
        <figure>
          <a class="sl-image-link" href="${assets}/gameplay/level-03-objective-thesis.jpg" target="_blank" rel="noopener" aria-label="Open the park objective screenshot at full size">
            <img src="${assets}/gameplay/level-03-objective-thesis.jpg" alt="A forest scene with an inventory and a mission to help a friend find a key and collect nearby objects" width="1251" height="704" loading="lazy" decoding="async">
          </a>
          <figcaption>Park · Thesis version. <a href="${assets}/gameplay/level-03-objective-thesis.jpg" target="_blank" rel="noopener">View full size ↗</a></figcaption>
        </figure>
        <div class="sl-prose">
          
          <h3 id="parkTitle">Park: finding the key</h3>
          <p><strong>Player action.</strong> Receive a call about a key trapped in a rock crevice. Find a branch, return to the rock, and retrieve the key into the inventory.</p>

        </div>
      </article>
      <aside class="sl-feedback"><strong>From explanation to experience.</strong> The thesis classroom introduced strategies through a handbook and energy rewards. The reworked chapter uses a specific situation, optional preparation, and remembered choices to make the first step part of the story.</aside>
    </section>

    <section class="sl-section" id="research-testing" aria-labelledby="researchTitle">
      
      <h2 id="researchTitle">Research and thesis evaluation</h2>
      <div class="sl-research-grid">
        <div class="sl-prose">
          <h3>Before development</h3>
          <p>A survey with <strong>115 students</strong> and <strong>14 interviews</strong> informed the direction. Participants wanted approachable, narrative experiences and found existing tools burdensome or overly formal.</p>
          
        </div>
        <div class="sl-prose">
          <h3>Earlier prototype evaluation</h3>
          <p><strong>13 students</strong> evaluated the thesis build through gameplay, questionnaires, a CBT knowledge test before and after play, and interviews.</p>
          
        </div>
      </div>
      <dl class="sl-results" aria-label="Results from the earlier thesis build, not the current revision">
        <div><dt>Mean System Usability Scale score</dt><dd>80.8<span> / 100</span></dd></div>
        <div><dt>Mean CBT knowledge accuracy · Before → After</dt><dd>48.5% <span aria-label="to">→</span> 88.7%</dd></div>
      </dl>
      <p class="sl-study-note">Earlier thesis build · Single-session evaluation with 13 students. These results concern usability and immediate learning; they do not evaluate the revised chapter or lasting emotional outcomes.</p>
    </section>

    <section class="sl-section" id="reflection" aria-labelledby="reflectionTitle">

      <h2 id="reflectionTitle">Revising the remaining chapters</h2>
      <p class="sl-section-lede">The bedroom dialogue still steers players toward a preferred answer. It needs the same flexibility as the revised school chapter, where admitting nervousness or choosing a different preparation can change the exchange without blocking progress.</p>
    </section>

    <div class="bottom-nav"><a class="back" href="projects.html">← Back to Game Design</a><a class="back" href="#overview">Back to top ↑</a></div>
  `;
})();
