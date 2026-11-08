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
    <header class="sf-intro" id="overview"><div><p class="sf-eyebrow">SOLO INTERACTIVE INSTALLATION · SEPT–NOV 2025</p><h1 id="title">SELF</h1></div><div><p class="sf-tagline">Who do we become<br>around others?</p><p class="sf-lede">A hand-tracked installation about the shifting relationship between private identity and social presentation. A changing soundscape frames the encounter; moving hands shape projected forms that join, separate, and scatter.</p></div></header>
    <dl class="sf-facts" aria-label="Project facts"><div><dt>My role</dt><dd>Solo Designer &amp; Maker</dd></div><div><dt>Medium</dt><dd>Gesture · Sound · Projection</dd></div><div><dt>Tools</dt><dd>Leap Motion · TouchDesigner<br>Figma</dd></div><div><dt>Physical interface</dt><dd>Transparent acrylic frame<br>Tracked hand space</dd></div></dl>
    <p class="sf-contribution"><strong>My contribution.</strong> I developed the concept, gesture-based interaction, visual system, and installation prototype as a solo project.</p>
    <nav class="sf-contents" aria-label="On this project page"><a href="#concept">Concept</a><a href="#interaction">Interaction</a><a href="#system">Making the installation</a><a href="#audience">Audience &amp; reflection</a></nav>
    <figure class="sf-hero"><img src="${assets}/experience-wide.webp" alt="Hands inside the installation's acrylic frame, illuminated by the projected colored particle field" width="1600" height="1011" decoding="async" fetchpriority="high"><figcaption>Installation photograph · The hands become part of the projected image.</figcaption></figure>

    <section class="sf-section sf-concept" id="concept" aria-labelledby="sfConceptTitle"><div><p class="sf-eyebrow">01 / CONCEPT</p><h2 id="sfConceptTitle">A digital mirror,<br>without a fixed portrait.</h2></div><div class="sf-prose"><p>I used the relationship between Id, Ego, and Superego as an artistic framework for thinking about solitude and social pressure. The projected self is a changing form, rather than a literal face.</p><p>Early observations asked people to express their responses through gestures while listening to relaxed music and social noise. These observations informed the interaction vocabulary.</p><p>The work invites interpretation and self-reflection. Its gesture mappings are expressive choices, rather than measurements of personality or emotion.</p></div></section>

    <section class="sf-section" id="interaction" aria-labelledby="sfInteractionTitle"><p class="sf-eyebrow">02 / INTERACTION</p><h2 id="sfInteractionTitle">Join. Separate.<br>Become unsettled. Return.</h2><p class="sf-section-lede">Participants reach into the acrylic frame to begin. The report structures the experience around calm music, rising social noise, and a return to quiet.</p>
      <ol class="sf-gesture-grid">
        <li>${figure('gesture-joined','Hands clasped together beneath a joined projected form',497,289,'01 / JOIN')}<h3>Bring the hands together</h3><p>A joined form introduces the self. Moving the hands apart separates it into two forms.</p></li>
        <li>${figure('gesture-tension','Two hands beneath separate projected forms',497,290,'02 / SEPARATE')}<h3>Enter the social soundscape</h3><p>As the soundscape becomes noisier, the experience invites changes in gesture and the relationship between the forms.</p></li>
        <li>${figure('gesture-particles','Hand gestures beneath a projected form releasing particles',497,294,'03 / SCATTER')}<h3>Make the tension visible</h3><p>Particles and changing shapes give movement a visible consequence during the more intense part of the encounter.</p></li>
        <li>${figure('gesture-return','Open hands beneath the returning projected form',497,278,'04 / RETURN')}<h3>Return to quiet</h3><p>As the sound subsides, the visual self returns toward unity, leaving the participant to interpret what changed.</p></li>
      </ol>
      <details class="sf-reference"><summary>View the original interaction storyboard <span aria-hidden="true">＋</span></summary>${figure('interaction-journey','Eight-step gesture and sound storyboard',995,558,'Original storyboard · The planned arc from calm through social noise and back.')}</details>
    </section>

    <section class="sf-section" id="system" aria-labelledby="sfSystemTitle"><p class="sf-eyebrow">03 / MAKING THE INSTALLATION</p><h2 id="sfSystemTitle">A boundary for the body.<br>A response in light.</h2>
      <div class="sf-system-layout">${figure('interaction-setup','Diagram of the hands sensor computer and projection setup',1200,924,'Installation diagram · Gestures, Leap Motion, computer processing, and projected output.')}
      <div class="sf-prose"><h3>The frame makes entry tangible</h3><p>A transparent acrylic rectangle marks the interaction area. Reaching into it connects a physical action to the screen response.</p><h3>Movement becomes a visual signal</h3><p>The documented pipeline takes hand position, gesture events, finger count, speed, and hand proximity through smoothing and mapping into particle behavior and image effects.</p><h3>Keep the system understandable</h3><p>I grouped processes into Base COMPs in TouchDesigner and used split views to inspect signals and locate errors.</p></div></div>
      <ol class="sf-pipeline" aria-label="Documented interaction pipeline"><li>Hand input</li><li>Smooth &amp; map</li><li>Gesture / proximity logic</li><li>Forms &amp; particles</li><li>Projection</li></ol>
      <details class="sf-reference"><summary>View the TouchDesigner process <span aria-hidden="true">＋</span></summary>${figure('touchdesigner-network','TouchDesigner network screenshot from development',1075,638,'Development screenshot from the project report · Grouped visual processes.')}</details>
    </section>

    <section class="sf-section" id="audience" aria-labelledby="sfAudienceTitle"><p class="sf-eyebrow">04 / AUDIENCE &amp; REFLECTION</p><h2 id="sfAudienceTitle">From moving a hand<br>to noticing a response.</h2><div class="sf-audience-layout">${figure('audience-session','Participant interacting with the installation and projected prompt',715,452,'Audience session documented in the report · The physical setup and projected invitation.')}
      <div class="sf-prose"><ul><li><strong>Curiosity:</strong> feedback described attention shifting from simply waving to following the responsive light.</li><li><strong>Reflection:</strong> participants connected the changing forms and restless particles to their own interpretation of the experience.</li><li><strong>Room to explore:</strong> a participant wanted a richer gesture vocabulary and more distinct visual possibilities.</li></ul></div></div>
      <p class="sf-note">These are qualitative responses documented in the project report. They do not establish psychological or therapeutic outcomes.</p>
      <div class="sf-next"><h3>Next iteration</h3><p>I would test whether first-time participants understand how to enter, discover the gesture relationships, and follow the audio arc. The next version could broaden the expressive vocabulary while keeping the first interaction easy to discover.</p></div>
    </section>
    <p class="sf-credits">Photography, gesture studies, diagrams, and development images are reproduced from the supplied SELF project report. No simulated installation footage has been added.</p>
    <div class="sf-bottom-nav"><a class="back" href="projects.html?category=interactive">← Back to Interactive Design</a><a class="back" href="#overview">Back to top ↑</a></div>`;
})();
