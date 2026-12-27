/* Concept-level service map and UI flow; publication verified on Springer. */
(() => {
  if (new URLSearchParams(location.search).get('project') !== 'huiju-flower-shop') return;
  const main = document.getElementById('caseStudy');
  if (!main) return;
  document.body.classList.add('huiju-case');
  document.querySelector('.topbar .case-id').textContent = 'SERVICE DESIGN / UI & UX';
  document.querySelector('meta[name="description"]').content = 'Huiju — a floral service concept connecting community activities and a mobile service. Related HCII 2026 research co-authored by Zhen Liu and Chunyu Ji.';
  const assets = 'resources/projects/huiju-flower-shop';
  main.innerHTML = `
    <header class="hj-intro" id="overview"><h1 id="title">Huiju<br><span>Flower Shop</span></h1><p class="hj-tagline">Flowers as a reason to connect.</p><p class="hj-lede">A community service concept for middle-aged and older flower enthusiasts, combining floral workshops, activity booking, and plant-care records.</p></header>
    <dl class="hj-facts" aria-label="Project facts"><div><dt>My role</dt><dd>Project Lead<br>Planning &amp; Service Flow Design</dd></div><div><dt>Team</dt><dd>Five-person collaboration</dd></div><div><dt>Touchpoints</dt><dd>Activity space · Staff<br>App · Plant-care records</dd></div></dl>
    <p class="hj-contribution"><strong>My contribution.</strong> I planned the project, designed the service flow, and created the final concept map. The interfaces were developed with the team.</p>
    <p class="hj-publication">I wrote the related paper under the supervision of Zhen Liu. <a href="https://doi.org/10.1007/978-3-032-30080-5_7" target="_blank" rel="noopener noreferrer">Read the HCII 2026 paper ↗</a></p>
    <nav class="hj-contents" aria-label="On this project page"><a href="#service-idea">Service idea</a><a href="#service-system">Service system</a><a href="#digital-journey">Digital journey</a></nav>

    <section class="hj-section" id="service-idea" aria-labelledby="hjIdeaTitle"><h2 id="hjIdeaTitle">A workshop with follow-up care</h2><p class="hj-section-lede">Choose a workshop, attend with others, and continue plant care afterward.</p>
    </section>

    <section class="hj-section" id="service-system" aria-labelledby="hjSystemTitle"><h2 id="hjSystemTitle">The service ecosystem</h2><p class="hj-section-lede">The proposed ecosystem connects visitors, suppliers, activity staff, institutional partners, media, and government support.</p>
      <figure class="hj-map"><a href="${assets}/service-system-map.webp" target="_blank" rel="noopener" aria-label="Open the Huiju service system map at full size"><img src="${assets}/service-system-map.webp" alt="Huiju service concept map connecting flower suppliers, government, institutions, media, participants, their families, and staff through three types of flow" width="1328" height="1054" loading="lazy" decoding="async"></a><figcaption>Service system map</figcaption></figure>
      <div class="hj-map-key" aria-label="Service flow legend"><p><span class="hj-flow hj-flow-service" aria-hidden="true"></span><strong>Materials &amp; services</strong><br>Flowers, activity delivery, and support.</p><p><span class="hj-flow hj-flow-info" aria-hidden="true"></span><strong>Information</strong><br>Promotion, communication, and feedback.</p><p><span class="hj-flow hj-flow-payment" aria-hidden="true"></span><strong>Payments</strong><br>Purchases, service fees, and proposed support.</p></div>
      
    </section>

    <section class="hj-section" id="digital-journey" aria-labelledby="hjJourneyTitle"><h2 id="hjJourneyTitle">Booking and plant care</h2>
      <div class="hj-interface-layout"><figure class="hj-interface"><a href="${assets}/app-interface-flow.webp" target="_blank" rel="noopener" aria-label="Open the Huiju app interface flow at full size"><img src="${assets}/app-interface-flow.webp" alt="Huiju mobile interface concept showing activity listings, details and registration, booking status, plant-care records, and themed food ordering" width="800" height="843" loading="lazy" decoding="async"></a><figcaption>App interface concept · Activity discovery, booking, and plant care.</figcaption></figure>
      <div class="hj-prose"><h3>Support the visit</h3><ul><li><strong>Activities:</strong> discovery, details, session selection, and registration.</li><li><strong>Visit services:</strong> proposed space reservations and floral-themed refreshments.</li><li><strong>My activities:</strong> booking lists and attendance status.</li></ul><h3>Keep a connection afterward</h3><p>Plant profiles keep growth notes and photographs after the workshop.</p></div></div>
    </section>


    <div class="hj-bottom-nav"><a class="back" href="projects.html?category=service">← Back to Service &amp; UX</a><a class="back" href="#overview">Back to top ↑</a></div>`;
})();
