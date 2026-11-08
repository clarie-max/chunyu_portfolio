/* Research and imagery from the supplied report; contribution confirmed by Chunyu. */
(() => {
  if (new URLSearchParams(location.search).get('project') !== 'ergonomic-mouse') return;
  const main = document.getElementById('caseStudy');
  if (!main) return;
  document.body.classList.add('mouse-case');
  document.querySelector('.topbar .case-id').textContent = 'PRODUCT DESIGN / ERGONOMICS';
  document.querySelector('meta[name="description"]').content = 'Ergonomic Mouse — a two-person product design study for young women. Chunyu Ji contributed testing, data collection, and 3D modeling.';
  const assets = 'resources/projects/ergonomic-mouse';
  const image = (file, alt, width, height, caption) => `<figure class="em-figure"><a href="${assets}/${file}.webp" target="_blank" rel="noopener" aria-label="Open ${alt.toLowerCase()} at full size"><img src="${assets}/${file}.webp" alt="${alt}" width="${width}" height="${height}" loading="lazy" decoding="async"></a><figcaption>${caption}</figcaption></figure>`;
  main.innerHTML = `
    <header class="em-intro" id="overview"><div><p class="em-eyebrow">PRODUCT DESIGN · TWO-PERSON PROJECT · OCT–NOV 2024</p><h1 id="title">Ergonomic<br>Mouse</h1><p class="em-tagline">Start with the hand.</p><p class="em-lede">A mouse form study for women aged 18–25, exploring how a familiar everyday tool could better fit the resting hand. Research and physical models guided changes to palm support, finger placement, and scroll-wheel reach.</p></div><figure class="em-intro-model"><img src="${assets}/final-axon.webp" alt="Pink mouse concept with an asymmetric curved body, two buttons, and a tilted scroll wheel" width="279" height="262" decoding="async" fetchpriority="high"><figcaption>Final digital form · Render from the project report</figcaption></figure></header>
    <dl class="em-facts" aria-label="Project facts"><div><dt>My role</dt><dd>Testing · Data Collection<br>3D Modeling</dd></div><div><dt>Team</dt><dd>Two-person collaboration</dd></div><div><dt>Methods</dt><dd>Survey · Hand measurement<br>Clay form evaluation</dd></div><div><dt>Project tools</dt><dd>Python · MediaPipe<br>Clay studies · 3D modeling</dd></div></dl>
    <p class="em-contribution"><strong>My contribution.</strong> I was responsible for testing, collecting data, and 3D modeling. The research and design process below describe the team's project.</p>
    <nav class="em-contents" aria-label="On this project page"><a href="#research">Research</a><a href="#hand-analysis">Hand analysis</a><a href="#form-studies">Form studies</a><a href="#design-outcome">Design outcome</a><a href="#reflection">Reflection</a></nav>

    <section class="em-section" id="research" aria-labelledby="emResearchTitle"><p class="em-eyebrow">01 / RESEARCH</p><h2 id="emResearchTitle">Find where the fit breaks down.</h2><p class="em-section-lede">Observation and interviews informed a survey about mouse use, discomfort, and preferences. The design focused on young women; the survey itself included respondents of more than one gender.</p>
      <dl class="em-research-facts"><div><dt>42</dt><dd>Valid survey responses<br>76% women; ages 18–25</dd></div><div><dt>16</dt><dd>Women in the hand-data sample</dd></div><div><dt>5</dt><dd>Clay forms compared</dd></div></dl>
      <ul class="em-points"><li><h3>Support the contact areas</h3><p>Reported discomfort centered on the wrist, index finger, palm, and thumb. Participants wanted a closer fit and better palm support.</p></li><li><h3>Consider extended use</h3><p>The survey associated longer mouse use with more frequent discomfort, especially beyond five hours. These were self-reported observations.</p></li><li><h3>Keep familiar operation</h3><p>The team explored reshaping a conventional mouse rather than moving to a fully vertical grip.</p></li></ul>
    </section>

    <section class="em-section" id="hand-analysis" aria-labelledby="emHandTitle"><p class="em-eyebrow">02 / HAND ANALYSIS</p><h2 id="emHandTitle">Turn resting posture<br>into a form reference.</h2><p class="em-section-lede">Hand photographs on a 1 cm coordinate grid provided a scale reference. Python and MediaPipe extracted 21 landmarks; averaged positions complemented direct hand measurements.</p>
      ${image('resting-hand-study','Resting-hand photographs from the study',1127,347,'Sample of the recorded top and side views · Original report imagery.')}
      <div class="em-analysis-grid">${image('hand-landmarks','MediaPipe landmarks over a hand on coordinate paper',450,463,'Landmark extraction · Wrist, joints, and fingertips.')}${image('averaged-hand-map','Averaged hand landmarks and connections',731,617,'Averaged top-view map · A reference for footprint and finger positions.')}</div>
      <p class="em-note"><strong>From data to geometry.</strong> Finger widths informed button proportions. Palm thickness and resting posture guided support while leaving clearance instead of fitting the shell tightly to every contour.</p>
    </section>

    <section class="em-section" id="form-studies" aria-labelledby="emFormsTitle"><p class="em-eyebrow">03 / FORM STUDIES</p><h2 id="emFormsTitle">Compare five forms.<br>Develop the second.</h2>
      ${image('clay-form-studies','Five scanned clay mouse forms labeled one through five',1083,256,'Five clay studies · Scanned forms reproduced from the report.')}
      <ol class="em-process"><li><h3>Make</h3><p>Build five clay models from the research and dimensional references, then scan their shapes.</p></li><li><h3>Evaluate</h3><p>Ask participants to simulate mouse use and describe comfort on a five-level scale.</p></li><li><h3>Refine</h3><p>Feedback favored forms 1–3. Follow-up discussion led the team to develop form 2 into the digital design.</p></li></ol>
    </section>

    <section class="em-section" id="design-outcome" aria-labelledby="emOutcomeTitle"><p class="em-eyebrow">04 / DESIGN OUTCOME</p><h2 id="emOutcomeTitle">Support the hand.<br>Keep controls within reach.</h2><div class="em-outcome-layout"><div class="em-model-views">${image('final-top','Top view of the pink mouse concept',201,267,'Top view · Asymmetric shell and button layout.')}${image('final-front','Front view of the pink mouse concept',343,207,'Front view · Curved profile and scroll-wheel tilt.')}</div><ul class="em-outcome-points"><li><h3>Curved palm support</h3><p>A continuous surface follows the resting palm and fingers, aiming to spread contact across the hand.</p></li><li><h3>A place for the thumb</h3><p>A shaped thumb area provides a positioning reference and support.</p></li><li><h3>A tilted scroll wheel</h3><p>The wheel leans slightly left, intended to shorten index-finger travel between controls.</p></li></ul></div>
      <p class="em-note"><strong>Evaluation.</strong> Follow-up feedback described a relaxed grip, support, and comfortable finger placement. This was a subjective form evaluation, rather than evidence of reduced long-term fatigue.</p>
    </section>

    <section class="em-section em-reflection" id="reflection" aria-labelledby="emReflectionTitle"><div><p class="em-eyebrow">05 / REFLECTION</p><h2 id="emReflectionTitle">A promising fit.<br>More to validate.</h2></div><div class="em-prose"><p>The hand-data sample was limited to 16 women. Averaging those measurements gave a design reference, but could hide differences between individual hands.</p><p>The final design was not objectively compared with an ordinary mouse. Next, the team proposed longer comparative use tests covering comfort, fatigue, and task performance, alongside biomechanical measurements.</p></div></section>
    <p class="em-credits">Images: original research figures, clay studies, and digital-model views extracted from the supplied project report. Render resolution is limited by the source document.</p>
    <div class="em-bottom-nav"><a class="back" href="projects.html?category=hardware">← Back to Product &amp; Hardware</a><a class="back" href="#overview">Back to top ↑</a></div>`;
})();
