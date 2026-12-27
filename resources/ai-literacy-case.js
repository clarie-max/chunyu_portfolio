/* User-confirmed contributions; narrative and stills from the project decks. */
(() => {
  if (new URLSearchParams(location.search).get('project') !== 'ai-literacy-animation') return;
  const main = document.getElementById('caseStudy');
  if (!main) return;
  document.body.classList.add('ai-literacy-case');
  document.querySelector('.topbar .case-id').textContent = 'VISUAL STORYTELLING / AI EDUCATION';
  document.querySelector('meta[name="description"]').content = 'A palace-comedy animation introducing Transformer through magical glasses and a misunderstood request. A five-person course project later used in teaching.';
  const assets = 'resources/projects/ai-literacy-animation';
  main.innerHTML = `
    <header class="ail-intro" id="overview">

      <div class="ail-intro-grid"><div>
        <h1 id="title">AI Literacy<br>Animation</h1>
        <p class="ail-lede">A short palace comedy introducing Transformer through a character who keeps misunderstanding an indirect request. Magical glasses and copies of herself help her interpret the conversation.</p>
      </div><dl class="ail-facts" aria-label="Project facts"><div><dt>Team</dt><dd>Five people</dd></div><div><dt>Duration</dt><dd>About two weeks</dd></div><div><dt>My role</dt><dd>Animation &amp; production</dd></div><div><dt>Audience</dt><dd>AI beginners</dd></div></dl></div>
    </header>
    <nav class="ail-contents" aria-label="On this project page"><a href="#core-idea">01 / Story &amp; analogy</a><a href="#my-contribution">02 / My contribution</a><a href="#teaching-use">03 / Teaching use</a></nav>

    <section class="ail-section" id="core-idea" aria-labelledby="ailIdeaTitle">
      <h2 id="ailIdeaTitle">One request, three scenes.</h2>
      <p class="ail-section-lede">We return to the same palace conversation as the character gains new tools, introducing attention and multiple perspectives through the story.</p>
      <article class="ail-scene" id="visual-story"><figure><a href="${assets}/animation-still-dialogue.png" target="_blank" rel="noopener" aria-label="Open the dialogue animation still"><img src="${assets}/scene-dialogue.webp" alt="Palace characters in conversation: the protagonist misunderstands the consort's indirect request" width="1600" height="903" loading="lazy" decoding="async"></a></figure><div class="ail-scene-copy"><h3>What does she actually want?</h3><p>A request about lychees and home is misunderstood: words need context.</p></div></article>
      <article class="ail-scene"><figure><a href="${assets}/animation-still-magic-glasses.png" target="_blank" rel="noopener" aria-label="Open the magical glasses animation still"><img src="${assets}/scene-glasses.webp" alt="The protagonist receives magical blue glasses to help examine words and their relationships" width="1600" height="902" loading="lazy" decoding="async"></a></figure><div class="ail-scene-copy"><h3>The magical glasses</h3><p>The glasses represent attention, revealing relationships between words.</p></div></article>
      <article class="ail-scene"><figure><a href="${assets}/animation-still-collective-thought.png" target="_blank" rel="noopener" aria-label="Open the multiple-perspectives animation still"><img src="${assets}/scene-perspectives.webp" alt="Multiple versions of the protagonist wearing glasses, with separate thought bubbles for different interpretations" width="1600" height="898" loading="lazy" decoding="async"></a></figure><div class="ail-scene-copy"><h3>Several versions of herself</h3><p>Company, homesickness, or lychees? Separate thought bubbles represent multiple attention heads; their clues combine into a response.</p></div></article>
      <details class="ail-technical-note"><summary>About the analogy</summary><p>The glasses and characters are teaching metaphors for learned computations. <a href="https://arxiv.org/abs/1706.03762" target="_blank" rel="noopener noreferrer">Original Transformer paper ↗</a></p></details>
      <p class="ail-media-note">Selected frames. The full film is not published here because of copyright restrictions.</p>
    </section>

    <section class="ail-section" id="my-contribution" aria-labelledby="ailContributionTitle"><h2 id="ailContributionTitle">My work on the film</h2><ul class="ail-contributions"><li>Developed the core analogy with two teammates and wrote part of the script.</li><li>Worked on storyboarding, animation, and editing in Jianying.</li><li>Coordinated production across our five-person team.</li></ul></section>

    <section class="ail-section" id="teaching-use" aria-labelledby="ailTeachingTitle"><h2 id="ailTeachingTitle">Used in teaching</h2><div class="ail-outcome-grid"><div class="ail-prose"><p>Created for <strong>AI for Beginners</strong> at South China University of Technology. Our instructor praised the analogy, and the completed animation was used in teaching.</p><a href="https://mp.weixin.qq.com/s/epikNeiEwUdZk046X9H8kw" target="_blank" rel="noopener noreferrer">Read the project coverage ↗</a></div><aside class="ail-course" aria-label="Course and instructor"><h3>Course details</h3><p class="ail-instructor"><strong>Yue Li, Associate Professor</strong><br>School of Computer Science and Engineering<br><a href="mailto:liyue@scut.edu.cn">liyue@scut.edu.cn</a></p><div class="ail-course-links"><a href="https://higher.smartedu.cn/h5/course/62354c7e9906eace048c571c" target="_blank" rel="noopener noreferrer">Official course listing ↗</a><a href="https://www2.scut.edu.cn/cs/2017/0129/c22285a327671/page.htm" target="_blank" rel="noopener noreferrer">SCUT faculty profile ↗</a></div></aside></div></section>

    <div class="ail-bottom-nav"><a class="back" href="projects.html?category=interactive">← Back to Interactive Design</a><a class="back" href="#overview">Back to top ↑</a></div>`;
})();
