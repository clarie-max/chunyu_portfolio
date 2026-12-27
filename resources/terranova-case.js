/* Poster and portfolio boards; user-confirmed two-person team and mechanical responsibilities. */
(() => {
  if (new URLSearchParams(location.search).get('project') !== 'terranova-walker') return;
  const main = document.getElementById('caseStudy');
  if (!main) return;
  document.body.classList.add('terranova-case');
  document.querySelector('.topbar .case-id').textContent = 'ROBOTICS / MECHANICAL PROTOTYPING';
  document.querySelector('meta[name="description"]').content = 'TerraNova Walker — a reconfigurable wheel-leg robot prototype exploring folding, adjustable height, and different gait sequences.';
  const assets = 'resources/projects/terranova-walker';
  // Show only the evidence area of poster excerpts; Chinese headings stay outside the viewport.
  // Native SVG viewports preserve every photograph, diagram and measurement without raster editing.
  const evidenceTop = {'leg-extension':155,'gait-reference':145,'passage-tests':100,'wall-recovery':140};
  const figure = (file, alt, caption, width, height) => {
    const top = evidenceTop[file];
    const content = top === undefined
      ? `<a href="${assets}/${file}.webp" target="_blank" rel="noopener" aria-label="Enlarge: ${alt}"><img src="${assets}/${file}.webp" alt="${alt}" width="${width}" height="${height}" loading="lazy" decoding="async"></a>`
      : `<svg class="tn-evidence-viewport" xmlns="http://www.w3.org/2000/svg" viewBox="0 ${top} ${width} ${height-top}" width="${width}" height="${height-top}" role="img" aria-label="${alt}"><image href="${assets}/${file}.webp" width="${width}" height="${height}"/></svg>`;
    return `<figure class="tn-figure" data-asset="${file}">${content}<figcaption>${caption}${top === undefined ? '' : '.'}</figcaption></figure>`;
  };
  const transformation = `<figure class="tn-portfolio-transformation"><img src="${assets}/portfolio-transformation-strip.webp" alt="Eight numbered prototype transformation stages in the original portfolio arrangement: paired small images alternate with larger views of stages 3 and 6" width="1363" height="265" loading="lazy" decoding="async"></figure>`;
  main.innerHTML = `
    <header class="tn-intro" id="overview"><h1 id="title">TerraNova<br>Walker</h1><p class="tn-tagline">Change the body.<br>Change the way it moves.</p><p class="tn-lede">A reconfigurable wheel-leg robot that explores how folding joints, extendable legs, and different stepping patterns can change a machine's shape and movement.</p></header>
    <dl class="tn-facts" aria-label="Project facts"><div><dt>My role</dt><dd>Structural Design · Modeling<br>Assembly · Testing</dd></div><div><dt>Team</dt><dd>Two-person collaboration</dd></div><div><dt>Timeline</dt><dd>January–April 2025</dd></div><div><dt>Format</dt><dd>Physical robot prototype</dd></div></dl>
    <nav class="tn-nav" aria-label="On this project page"><a href="#design-process">Design process</a><a href="#mechanism">Mechanism</a><a href="#movement">Movement</a><a href="#prototype-tests">Prototype tests</a><a href="#next-steps">Next steps</a></nav>

    <section class="tn-section" id="design-process" aria-labelledby="tnProcessTitle"><h2 id="tnProcessTitle">Design for spaces<br>a fixed body cannot fit.</h2><p class="tn-section-lede">Narrow gaps and uneven ground in earthquake-rescue scenarios prompted us to explore a body that could change shape. We studied mammal-, reptile-, and spider-inspired postures to develop the mechanism.</p>
      <div class="tn-feature"><div><h3>Structural sketches</h3><p>Leg layout, joint extension, and wheel placement explored through sketches.</p></div>${figure('design-sketches', 'Exploratory drawings of robot bodies, leg mechanisms, wheels, and extension structures', 'Structural exploration · Drawings from the application-portfolio boards',1400,1179)}</div>
      <h3 class="tn-subheading">Choose an extension mechanism.</h3><div class="visual-evidence-grid visual-evidence-three"><figure class="visual-evidence-panel"><svg viewBox="0 165 1000 300" width="1000" height="300" role="img" aria-label="Lead screw mechanism study"><image href="${assets}/mechanism-options.webp" width="1000" height="1483"/></svg><figcaption><strong>Lead screw</strong><span>Compact, but limited extension.</span></figcaption></figure><figure class="visual-evidence-panel"><svg viewBox="0 650 1000 290" width="1000" height="290" role="img" aria-label="Rack and pinion mechanism study"><image href="${assets}/mechanism-options.webp" width="1000" height="1483"/></svg><figcaption><strong>Rack and pinion</strong><span>Larger and harder to assemble.</span></figcaption></figure><figure class="visual-evidence-panel"><svg viewBox="0 1120 1000 330" width="1000" height="330" role="img" aria-label="Four-bar linkage mechanism study"><image href="${assets}/mechanism-options.webp" width="1000" height="1483"/></svg><figcaption><strong>Four-bar linkage</strong><span>Selected for extension and support.</span></figcaption></figure></div>
      <details class="tn-details"><summary>View the mechanism comparison and animal-inspired studies</summary><div class="tn-concepts">${figure('mechanism-options', 'Portfolio comparison of screw, rack-and-pinion, and four-bar extension structures', 'Mechanism options · Original design board excerpt',1000,1483)}${figure('bionic-studies', 'Animal references and sketches comparing narrow upright and broad low robot postures', 'Animal-inspired structure studies · Concept exploration',1400,1111)}</div></details>
      <div class="tn-feature"><div><h3>Modeling and assembly</h3><p>The exploded drawing maps the body's structural components, joints, legs, wheels, and actuators. Assembly photographs document the move from the model to the wired physical robot.</p>${figure('prototype-assembly', 'Photographs of hands assembling the robot and a student working on its red chassis', 'Physical assembly · Project development photographs',1400,781)}</div>${figure('exploded-assembly', 'Exploded CAD drawing of the robot with labeled parts and an assembly list', 'Exploded assembly · Structural relationships and components',1000,1266)}</div>
    </section>

    <section class="tn-section" id="mechanism" aria-labelledby="tnMechanismTitle"><h2 id="tnMechanismTitle">The folding sequence</h2><p class="tn-section-lede">From upright to a broad, spider-like stance.</p>
      ${transformation}
      <div class="tn-feature"><div><h3>Adjust the body's height.</h3><p>The leg linkage adjusts the robot’s body height from 254 mm to 375 mm.</p></div>${figure('leg-extension', 'Two prototype postures with height annotations of 254 millimeters and 375 millimeters', 'Height adjustment · Dimensions as labeled on the source poster',1600,792)}</div>
    </section>

    <section class="tn-section" id="movement" aria-labelledby="tnMovementTitle"><h2 id="tnMovementTitle">Three gait sequences</h2><p class="tn-section-lede">The gait diagrams compare Trot, Walk, and Creep: when each leg steps, settles, or supports forward movement.</p><div class="visual-evidence-wide"><div class="tn-gait-image">${figure('gait-reference', 'Trot, Walk, and Creep diagrams using four labeled leg positions and successive motion stages', 'Trot, Walk, and Creep · Original sequence diagrams.',1600,1450)}</div></div></section>

    <section class="tn-section" id="prototype-tests" aria-labelledby="tnTestsTitle"><h2 id="tnTestsTitle">Physical tests</h2><p class="tn-section-lede">We tried the physical prototype in narrow indoor passages, obstacle setups, and side-support positions.</p>
      <article class="tn-test"><h3>Passage and obstacle setups</h3>${figure('passage-tests', 'Three prototype photographs showing a narrow cabinet passage, a wider stance, and a raised obstacle setup', 'Indoor prototype setups · Narrow passage, wider passage, and raised obstacle',1600,337)}</article>
      <article class="tn-test"><h3>Sideways support and recovery</h3><p>Lift one side while the other supports the body, then return upright.</p>${figure('wall-recovery', 'Four photographs of the physical robot beside a cabinet, showing tilted support and recovery postures', 'Side support and recovery',1600,406)}</article>
      <details class="tn-details"><summary>View the conceptual terrain visuals</summary><div class="tn-concepts">${figure('terrain-view-side', 'Side-view robot render composited onto a rocky environment', 'Terrain concept · Render/composite',404,352)}${figure('terrain-view-top', 'Top-view robot render composited onto a rocky environment', 'Terrain concept · Render/composite',388,349)}</div></details>
    </section>

    <section class="tn-section tn-reflection" id="next-steps" aria-labelledby="tnNextTitle"><div><h2 id="tnNextTitle">Slow transitions and loose joints</h2></div><div><p>Reconfiguration was slow and the joints loosened during use. Obstacle clearance was limited, the mechanism needed a relatively flat support surface, and exposed parts were vulnerable to wear.</p></div></section>
    <details class="tn-details"><summary>View the original prototype test record</summary>${figure('prototype-test-record', 'Portfolio test record showing obstacle crossing, numbered transformation stages, gait diagrams, and reported limitations', 'Prototype test record',1800,933)}</details>
    <p class="tn-source"><a href="${assets}/project-poster.png" target="_blank" rel="noopener">View the full original poster ↗</a></p><div class="tn-bottom-nav"><a class="back" href="projects.html?category=hardware">← Back to Product &amp; Hardware</a><a class="back" href="#overview">Back to top ↑</a></div>`;
})();
