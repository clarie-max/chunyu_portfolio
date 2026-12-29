/* Personal application-portfolio project; source: supplied six-page report. */
(() => {
  if (new URLSearchParams(location.search).get('project') !== 'sharehouse') return;
  const main = document.getElementById('caseStudy');
  if (!main) return;
  document.body.classList.add('sharehouse-case');
  document.querySelector('.topbar .case-id').textContent = 'SERVICE DESIGN / MOBILE UX';
  document.querySelector('meta[name="description"]').content = 'ShareHouse — a personal service and mobile UX concept making household contributions visible through shared planning, proposed NFC check-ins, and reflection.';
  const assets = 'resources/projects/sharehouse';
  const figure = (file, alt, caption, width, height) => {
    const img = `<img src="${assets}/${file}.webp" alt="${alt}" width="${width}" height="${height}" loading="lazy" decoding="async">`;
    const content = ['task-flow','feedback-flow'].includes(file) ? `<picture><source media="(max-width:600px)" srcset="${assets}/${file}-mobile.webp" width="600" height="1818">${img}</picture>` : img;
    return `<figure class="sh-figure"><a href="${assets}/${file}.webp" target="_blank" rel="noopener" aria-label="Enlarge: ${alt}">${content}</a><figcaption>${caption}</figcaption></figure>`;
  };
  main.innerHTML = `
    <header class="sh-intro" id="overview"><h1 id="title">ShareHouse</h1><p class="sh-tagline">Make the work visible.<br>Share the responsibility.</p><p class="sh-lede">A household-app concept for sharing tasks, recording contributions, and discussing the work that goes unnoticed.</p></header>
    <dl class="sh-facts" aria-label="Project facts"><div><dt>Project</dt><dd>Individual design project</dd></div><div><dt>My role</dt><dd>Research · Service Design<br>Information Architecture · UI</dd></div><div><dt>Timeline</dt><dd>July–October 2025</dd></div><div><dt>Deliverable</dt><dd>Service concept &amp; UI prototype<br>No physical implementation</dd></div></dl>
    
    <nav class="sh-nav" aria-label="On this project page"><a href="#research">Research</a><a href="#service-design">Service journey</a><a href="#interface">Interface design</a><a href="#reflection">Reflection</a></nav>
    <div class="sh-opening"><div><h2>What happens when<br>housework goes unseen?</h2><p>Finishing a chore is only part of the work. Remembering what needs doing, negotiating expectations, and feeling responsible can remain invisible to other family members.</p></div>${figure('interface-overview', 'ShareHouse mobile interface overview', 'Interface concept · Shared tasks, records, and recognition',947,626)}</div>

    <section class="sh-section" id="research" aria-labelledby="shResearchTitle"><h2 id="shResearchTitle">What interviews revealed</h2><p class="sh-section-lede">Background research, a questionnaire, interviews, and competitor review informed three design priorities.</p>
      <div class="sh-insights"><article><h3>Work happens before anyone notices.</h3><p>A caregiver describes finishing laundry and putting blankets away, only to be asked why the floor has not yet been swept.</p><p class="sh-response"><strong>Design response:</strong> Create a shared history of completed tasks, linked to a person and household area.</p></article><article><h3>“Finished” means different things.</h3><p>One interview describes disagreement over whether a space is clean enough, alongside a wish for a clearer division of labor.</p><p class="sh-response"><strong>Design response:</strong> Define the task, frequency, responsibility, and expected standard together.</p></article><article><h3>Share the responsibility.</h3><p>The material connects recognition of caregivers' work with a wish for children to participate and see housework as everyone's responsibility.</p><p class="sh-response"><strong>Design response:</strong> Pair task records with acknowledgment, badges, and family feedback.</p></article></div>
      <details class="sh-details"><summary>Interview notes</summary><div class="sh-interview">${figure('research-interviews', 'Three interview summaries about household responsibilities and recognition', 'Interview notes',1000,1328)}</div></details>
    </section>

    <section class="sh-section" id="service-design" aria-labelledby="shServiceTitle"><h2 id="shServiceTitle">Sharing household tasks</h2>
      ${figure('service-journey', 'Journey map linking household negotiation, task division, records, and emotional communication', 'Current-state journey and proposed opportunities',1600,658)}
      <div class="visual-evidence-grid visual-evidence-three"><figure class="visual-evidence-panel"><svg viewBox="0 145 500 305" width="500" height="305" role="img" aria-label="ShareHouse storyboard: set up the household"><image href="${assets}/storyboard.webp" width="1000" height="1365"/></svg><figcaption>Set up the household</figcaption></figure><figure class="visual-evidence-panel"><svg viewBox="500 145 500 305" width="500" height="305" role="img" aria-label="ShareHouse storyboard: choose a task"><image href="${assets}/storyboard.webp" width="1000" height="1365"/></svg><figcaption>Choose a task</figcaption></figure><figure class="visual-evidence-panel"><svg viewBox="0 545 500 305" width="500" height="305" role="img" aria-label="ShareHouse storyboard: proposed nfc check-in"><image href="${assets}/storyboard.webp" width="1000" height="1365"/></svg><figcaption>Proposed NFC check-in</figcaption></figure><figure class="visual-evidence-panel"><svg viewBox="500 545 500 305" width="500" height="305" role="img" aria-label="ShareHouse storyboard: review the record"><image href="${assets}/storyboard.webp" width="1000" height="1365"/></svg><figcaption>Review the record</figcaption></figure><figure class="visual-evidence-panel"><svg viewBox="0 945 500 305" width="500" height="305" role="img" aria-label="ShareHouse storyboard: discuss the work"><image href="${assets}/storyboard.webp" width="1000" height="1365"/></svg><figcaption>Discuss the work</figcaption></figure><figure class="visual-evidence-panel"><svg viewBox="500 945 500 305" width="500" height="305" role="img" aria-label="ShareHouse storyboard: recognize contributions"><image href="${assets}/storyboard.webp" width="1000" height="1365"/></svg><figcaption>Recognize contributions</figcaption></figure></div>
      
    </section>

    <section class="sh-section" id="interface" aria-labelledby="shInterfaceTitle"><h2 id="shInterfaceTitle">Interface structure</h2>
      <div class="sh-two-col"><div><h3>Tasks and records</h3><p>Tasks can be browsed by household member or area. Completion records and personal check-ins feed into the history and recognition views.</p></div>${figure('information-architecture', 'ShareHouse information architecture with onboarding, tasks, data, rewards, and profile branches', 'Information architecture',1100,983)}</div>
      <article class="sh-flow"><h3>01 · Set up and complete a task</h3>${figure('task-flow', 'Six interface screens showing household setup, NFC pairing, area settings, task browsing, schedule, and check-in', 'High-fidelity UI · Setup to task check-in',1800,606)}</article>
      <article class="sh-flow"><h3>02 · Review and recognize contributions</h3>${figure('feedback-flow', 'Six interface screens showing a post-task rating, personal data, comparison, rankings, badges, and account switching', 'High-fidelity UI · Feedback and contribution history; displayed values are mockup data',1800,606)}</article>
      <details class="sh-details"><summary>Storyboard and wireframes</summary><div class="sh-supporting">${figure('storyboard', 'Six storyboard panels from household registration to task completion, discussion, and rewards', 'Storyboard · Proposed use scenario',1000,1365)}${figure('wireframe-flow', 'Low-fidelity screens connected into setup, task, data, profile, and reward flows', 'Wireframes · Interface flow planning',1600,1127)}</div></details>
    </section>

    <section class="sh-section sh-reflection" id="reflection" aria-labelledby="shReflectionTitle"><div><h2 id="shReflectionTitle">What counts as a contribution?</h2></div><div><p>A task count leaves out planning, reminders, and differences in effort. The interface pairs records with personal feedback, but rankings could still create pressure. That trade-off remains unresolved in the concept.</p></div></section>
    <p class="sh-source"><a href="${assets}/project-report.pdf" target="_blank" rel="noopener">Portfolio PDF</a></p>
    <div class="sh-bottom-nav"><a class="back" href="projects.html?category=service">← Back to Service &amp; UX</a><a class="back" href="#overview">Back to top ↑</a></div>`;
})();
