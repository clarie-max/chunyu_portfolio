/* Solo installation; images and interaction descriptions from supplied project boards. */
(() => {
  if (new URLSearchParams(location.search).get('project') !== 'self') return;
  const main = document.getElementById('caseStudy');
  if (!main) return;
  document.body.classList.add('self-case');
  document.querySelector('.topbar .case-id').textContent = 'INTERACTIVE ART / EMBODIED EXPERIENCE';
  document.querySelector('meta[name="description"]').content = 'SELF — a solo interactive installation by Chunyu Ji. Hand gestures and a changing soundscape shape a projected visual metaphor for private and social identity.';
  const assets = 'resources/projects/self';
  const figure = (name, alt, width, height, caption) => `<figure class="sf-figure"><a href="${assets}/${name}.webp" target="_blank" rel="noopener" aria-label="Open ${alt.toLowerCase()} at full size"><img src="${assets}/${name}.webp" alt="${alt}" width="${width}" height="${height}" loading="lazy" decoding="async"></a><figcaption>${caption}</figcaption></figure>`;
  main.innerHTML = `
    <header class="sf-intro" id="overview"><div><h1 id="title">SELF</h1></div><div><p class="sf-tagline">Who do we become<br>around others?</p><p class="sf-lede">Move your hands to join, separate, and scatter projected forms as the soundscape shifts from calm to social noise.</p></div></header>
    <dl class="sf-facts" aria-label="Project facts"><div><dt>My role</dt><dd>Solo Designer &amp; Maker</dd></div><div><dt>Medium</dt><dd>Gesture · Sound · Projection</dd></div><div><dt>Tools</dt><dd>Leap Motion · TouchDesigner<br>Figma</dd></div><div><dt>Physical interface</dt><dd>Transparent acrylic frame<br>Tracked hand space</dd></div></dl>
    <nav class="sf-contents" aria-label="On this project page"><a href="#concept">Concept</a><a href="#interaction">Interaction</a><a href="#system">Making the installation</a><a href="#audience">Audience &amp; reflection</a></nav>
    <figure class="sf-hero"><img src="${assets}/experience-wide.webp" alt="Hands inside the installation's acrylic frame, illuminated by the projected colored particle field" width="1600" height="1011" decoding="async" fetchpriority="high"><figcaption>Installation photograph · The hands become part of the projected image.</figcaption></figure>

    <section class="sf-section sf-concept" id="concept" aria-labelledby="sfConceptTitle"><div><h2 id="sfConceptTitle">A digital mirror,<br>without a fixed portrait.</h2></div><div class="sf-prose"><p>I used the relationship between Id, Ego, and Superego as an artistic framework for thinking about solitude and social pressure. The projected self is a changing form, rather than a literal face.</p><p>Early observations asked people to express their responses through gestures while listening to relaxed music and social noise. These observations informed the interaction vocabulary.</p><p>The gestures are an expressive vocabulary for the installation, not a way to measure personality or emotion.</p></div></section>

    <section class="sf-section" id="interaction" aria-labelledby="sfInteractionTitle"><h2 id="sfInteractionTitle">Join. Separate.<br>Become unsettled. Return.</h2><p class="sf-section-lede">Participants reach into the acrylic frame to begin. Calm music gives way to rising social noise before returning to quiet.</p>
      <ol class="sf-gesture-grid">
        <li>${figure('gesture-joined','Hands clasped together beneath a joined projected form',497,289,'01 / JOIN')}<h3>Bring the hands together</h3><p>Hands together: one form. Hands apart: two.</p></li>
        <li>${figure('gesture-tension','Two hands beneath separate projected forms',497,290,'02 / SEPARATE')}<h3>Enter the social soundscape</h3><p>Social noise invites a change in gesture.</p></li>
        <li>${figure('gesture-particles','Hand gestures beneath a projected form releasing particles',497,294,'03 / SCATTER')}<h3>Make the tension visible</h3><p>Movement releases restless particles.</p></li>
        <li>${figure('gesture-return','Open hands beneath the returning projected form',497,278,'04 / RETURN')}<h3>Return to quiet</h3><p>Quiet returns; the forms move toward unity.</p></li>
      </ol>
      <details class="sf-reference"><summary>View the original interaction storyboard <span aria-hidden="true">＋</span></summary>${figure('interaction-journey','Eight-step gesture and sound storyboard',995,558,'Original storyboard · The planned arc from calm through social noise and back.')}</details>
    </section>

    <section class="sf-section" id="system" aria-labelledby="sfSystemTitle"><h2 id="sfSystemTitle">The installation system</h2>
      <div class="sf-system-layout">${figure('interaction-setup','Diagram of the hands sensor computer and projection setup',1200,924,'Installation diagram · Gestures, Leap Motion, computer processing, and projected output.')}
      <div class="sf-prose"><h3>Acrylic interaction frame</h3><p>The acrylic frame marks the tracked hand space.</p><h3>Hand input and particle effects</h3><p>Smoothed hand position, gesture, speed, and proximity control the forms and particles.</p><h3>Debugging the network</h3><p>I grouped processes into Base COMPs in TouchDesigner and used split views to inspect signals and locate errors.</p></div></div>
      <ol class="sf-pipeline" aria-label="Documented interaction pipeline"><li>Hand input</li><li>Smooth &amp; map</li><li>Gesture / proximity logic</li><li>Forms &amp; particles</li><li>Projection</li></ol>
      <div class="visual-evidence-wide">${figure('touchdesigner-network','TouchDesigner network screenshot from development',1075,638,'TouchDesigner development · Grouped visual processes.')}</div>
    </section>

    <section class="sf-section" id="audience" aria-labelledby="sfAudienceTitle"><h2 id="sfAudienceTitle">Audience responses</h2><div class="sf-audience-layout">${figure('audience-session','Participant interacting with the installation and projected prompt',715,452,'Audience interaction · Physical setup and projected invitation.')}
      <div class="sf-prose"><ul><li><strong>Curiosity:</strong> feedback described attention shifting from simply waving to following the responsive light.</li><li><strong>Reflection:</strong> participants connected the changing forms and restless particles to their own interpretation of the experience.</li><li><strong>Room to explore:</strong> a participant wanted a richer gesture vocabulary and more distinct visual possibilities.</li></ul></div></div>
    </section>

    <div class="sf-bottom-nav"><a class="back" href="projects.html?category=interactive">← Back to Interactive Design</a><a class="back" href="#overview">Back to top ↑</a></div>`;
})();
