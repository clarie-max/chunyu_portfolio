/* Portfolio copy grounded in the current project and user-confirmed responsibilities. */
(() => {
  if (new URLSearchParams(location.search).get('project') !== 'doorcom') return;
  const main = document.getElementById('caseStudy');
  if (!main) return;
  document.body.classList.add('doorcom-case');
  const imageHeights = { 'current-menu':718, 'current-hub':719, 'current-animals':721, 'current-recipe':721, 'current-captcha':725, 'current-fall':720 };
  const screenshot = (file, alt, title, caption) => `<figure class="dc-evidence"><a href="resources/projects/doorcom/${file}.webp" target="_blank" rel="noopener" aria-label="Open ${title.toLowerCase()} screenshot at full size"><img src="resources/projects/doorcom/${file}.webp" alt="${alt}" width="1280" height="${imageHeights[file] || 720}" loading="lazy" decoding="async"></a><figcaption><strong>${title}</strong><span>${caption}</span></figcaption></figure>`;
  document.querySelector('meta[name="description"]').content = 'Just one more door. Doorcom is a surreal first-person puzzle game inspired by the pull of an endless feed, where small discoveries turn curiosity into momentum.';
  main.innerHTML = `
    <header class="dc-intro" id="overview">

      <h1 id="title">Doorcom</h1>
      <p class="dc-tagline">Just one more door.</p>
      <p class="dc-lede">A surreal first-person puzzle game inspired by the pull of an endless feed.</p>
      <p class="dc-status"><span aria-hidden="true">●</span> In development</p>
      <p class="dc-play"><a class="back" href="https://clarieji.itch.io/doorcom" target="_blank" rel="noopener noreferrer">Play on itch.io ↗</a></p>
    </header>
    <dl class="dc-facts" aria-label="Project facts">
      <div><dt>My role</dt><dd>Game Concept &amp; Level Designer<br>Unity Developer</dd></div>
      <div><dt>Team</dt><dd>Two-person collaboration</dd></div>
      <div><dt>Tools</dt><dd>Unity · C#</dd></div>
      <div><dt>Current scope</dt><dd>Five stages · Two endings</dd></div>
    </dl>
    <div class="dc-contribution" aria-label="My contribution">
      <strong>My contribution</strong>
      <ul><li>Overall game concept and level design.</li><li>Portal design and material programming.</li><li>Code for two stages and the game menu.</li></ul>
    </div>
    <nav class="dc-nav" aria-label="On this project page"><a href="#doorcom-about">About the game</a><a href="#doorcom-loop">Gameplay</a><a href="#doorcom-stages">Level design</a><a href="#doorcom-endings">Ending</a><a href="#doorcom-demo">Watch gameplay ↗</a></nav>
    <figure class="dc-demo" id="doorcom-demo">
      <iframe src="https://www.youtube-nocookie.com/embed/_B7o-G5e18o" title="Doorcom — gameplay demo" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>
      <figcaption>Doorcom · Gameplay demo · <a href="https://youtu.be/_B7o-G5e18o" target="_blank" rel="noopener noreferrer">Watch on YouTube ↗</a></figcaption>
    </figure>
    <section class="dc-section" id="doorcom-about" aria-labelledby="dcAboutTitle">

      <div class="dc-split"><h2 id="dcAboutTitle">An endless feed of rooms</h2><div class="dc-prose">
        <p>Follow cats and dogs, piece together a recipe, catch a rhythm, and rebuild a heart. Each puzzle brings you back to a familiar room, but more doors appear as you progress.</p>
        <p>We turned everyday online distractions into spaces to explore. Small discoveries keep inviting another interaction, until the player must choose whether to stay or disconnect.</p>
      </div></div>
    </section>
    <section class="dc-section" id="doorcom-loop" aria-labelledby="dcLoopTitle">

      <h2 id="dcLoopTitle">Explore. Respond. Return.</h2>
      
      <p class="dc-section-lede">Enter a room, find its clues, and return to solve a hub puzzle. Each return adds doors and data rain.</p>
      <div class="dc-evidence-grid">
        ${screenshot('current-menu', 'Doorcom main menu with Start Game, Chapters, Settings, and Quit Game beside a room full of floating doors', 'Before the first door', 'Main menu.')}
        ${screenshot('current-hub', 'Doors of different sizes float against yellow walls covered in falling data', 'Return to a changing space', 'The hub after new doors appear.')}
      </div>
    </section>
    <section class="dc-section" id="doorcom-stages" aria-labelledby="dcStagesTitle">
      <h2 id="dcStagesTitle">Five stages</h2>


      <div class="dc-evidence-grid">
        ${screenshot('current-animals', 'A white dog with red wheels stands among cats and floating animal figures', 'PawsAndWhiskers · Observe', 'Animal-room clues for the keypad.')}
        ${screenshot('current-recipe', 'An oversized broccoli, onion, potato, and banana float beside illustrated recipe cards in a blue room', 'KitchenChronicles · Read', 'Recipe cards among the ingredients.')}
      </div>
      <ol class="dc-stages">
        <li><span>01</span><div><h3>#PawsAndWhiskers</h3><p>Animal clues → keypad code.</p></div></li>
        <li><span>02</span><div><h3>#KitchenChronicles</h3><p>Recipe clues → combine ingredients.</p></div></li>
        <li><span>03</span><div><h3>#SoundOn</h3><p>Listen → reproduce the rhythm.</p></div></li>
        <li><span>04</span><div><h3>#LikeMe</h3><p>Repeated clicks → rebuild a heart.</p></div></li>
        <li><span>05</span><div><h3>#InOrOut</h3><p>Door or ladder → two endings.</p></div></li>
      </ol>
    </section>
    <section class="dc-section" id="doorcom-endings" aria-labelledby="dcEndingsTitle">
      <h2 id="dcEndingsTitle">Stay in the loop.<br>Or put the phone down.</h2>
      
      <div class="dc-endings">
        <article><h3>Through the door</h3><ol class="dc-ending-steps"><li>Click the robot-verification prompt; it moves elsewhere.</li><li>Repeated attempts trigger the door to slam shut.</li><li>Further clicks multiply the prompts until they overwhelm the view.</li></ol><p class="dc-ending-line">Clicking to dismiss becomes a trap: “You are lost in the digital world.”</p></article>
        <article><h3>Up the ladder</h3><ol class="dc-ending-steps"><li>Climb out into a seemingly endless fall.</li><li>The view brightens, then cuts to black with a phone screen-off sound.</li><li>Two seconds after the sound finishes, the application closes.</li></ol></article>
      </div>
      <div class="dc-evidence-grid">
        ${screenshot('current-captcha', 'An I am not a robot verification prompt appears inside the dark final room', 'Stay in the loop', 'Robot-verification prompt.')}
        ${screenshot('current-fall', 'Repeated outlines of the falling space recede toward a bright white opening', 'Leave the feed', 'The fall before the screen turns off.')}
      </div>
    </section>
<footer class="dc-footer"><div class="dc-footer-links"><a class="back" href="projects.html">← Back to Game Design</a><a class="back" href="#overview">Back to top ↑</a></div></footer>`;
})();
