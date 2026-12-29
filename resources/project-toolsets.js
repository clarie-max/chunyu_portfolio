/* Project-specific tool evidence and applied skills. Empty tool arrays await confirmation. */
(() => {
  const toolsets = {
    'trust-me-be-happy': {
      tools:[],
      skills:['Game design','Game planning','Production management','Playtest design','Research synthesis']
    },
    'doorcom': {
      tools:['Unity','C#'],
      skills:['Level design','Portal design','Material programming','Gameplay implementation']
    },
    'a-way-to-you': {
      tools:['Unity','C#'],
      skills:['Level design','Audio-led navigation','Environmental storytelling']
    },
    'shattered-light': {
      tools:['Unity','C#','Figma'],
      skills:['Narrative systems','Level design','User research','Evaluation design']
    },
    'trick-or-treat': {
      tools:['Figma','Paper prototypes','Printed cards'],
      skills:['Spatial game design','Rule design','Playtesting']
    },
    'battlefield-3036': {
      tools:['Figma','Adobe Photoshop','Paper prototypes','Printed cards'],
      skills:['Rules editing','Tactical interaction design','Playtesting']
    },
    'sleep-pet-manor': {
      tools:['Figma'],
      skills:['Game systems design','Information architecture','UI prototyping','Production planning']
    },
    'self': {
      tools:['TouchDesigner','Leap Motion','Figma'],
      skills:['Gesture mapping','Generative visuals','Installation design']
    },
    'sharehouse': {
      tools:['Figma'],
      skills:['User research','Service design','Information architecture','UI prototyping']
    },
    'terranova-walker': {
      tools:['Fusion 360','Figma','Arduino'],
      skills:['Structural design','3D modeling','Mechanical assembly','Prototype testing']
    },
    'luckin-paw': {
      tools:['Fusion 360','Figma'],
      skills:['User research','Experience flow design','UI design']
    },
    'who-am-i': {
      tools:[],
      skills:['Interaction design','Concept development']
    },
    'huiju-flower-shop': {
      tools:['Figma'],
      skills:['Project planning','Service flow design','Concept mapping','Research writing']
    },
    'echo-wood': {
      tools:['Python','Figma','Jianying'],
      skills:['Interface design','Hand-gesture recognition','Python prototyping']
    },
    'ergonomic-mouse': {
      tools:['Python','MediaPipe','Fusion 360','Clay models','Measurement grids'],
      skills:['Data collection','Hand-landmark analysis','3D modeling','Form evaluation']
    },
    'smart-garment-steamer': {
      tools:['Arduino','Fusion 360','Figma'],
      skills:['Design research','CAD modeling','Physical prototyping']
    },
    'music-painting-machine': {
      tools:['Fusion 360','Arduino','Figma'],
      skills:['3D modeling','Mechanical assembly','Arduino programming','Motion control']
    },
    'ai-literacy-animation': {
      tools:['Jianying'],
      skills:['Scriptwriting','Storyboarding','Animation & editing','Production coordination']
    }
  };
  const slug = new URLSearchParams(location.search).get('project') || 'shattered-light';
  const data = toolsets[slug];
  const main = document.getElementById('caseStudy');
  if (!main || !data || main.querySelector('.project-toolset')) return;
  const section = document.createElement('section');
  section.className = 'project-toolset';
  section.setAttribute('aria-label','Project software, tools, and skills');
  const group = (title, items) => {
    const div = document.createElement('div');
    const heading = document.createElement('h2');
    heading.textContent = title;
    const list = document.createElement('ul');
    items.forEach(item => { const li = document.createElement('li'); li.textContent = item; list.append(li); });
    div.append(heading,list);
    return div;
  };
  if (data.tools.length) section.append(group('Tools',data.tools));
  section.append(group('Skills',data.skills));
  if (!data.tools.length) section.classList.add('project-toolset-skills-only');
  if (data.note) { const note = document.createElement('p'); note.className = 'project-toolset-note'; note.textContent = data.note; section.append(note); }
  // Dedicated pages are rendered synchronously by their case scripts before this shared component.
  const navigation = main.querySelector('nav');
  const slot = main.querySelector('[data-project-toolset-slot]');
  if (slot) slot.replaceWith(section);
  else if (navigation) navigation.before(section);
  else document.getElementById('date')?.after(section);
  // Existing fact rows may mix tools with methods or list a team member's implementation tools.
  // The shared block is the authoritative tool list; leave role, format, and design-focus rows intact.
  const factGroup = main.querySelector('dl[aria-label="Project facts"]');
  if (factGroup) {
    [...factGroup.children].forEach(item => {
      if (/^(tools|engine|project tools)$/i.test(item.querySelector('dt')?.textContent.trim() || '')) item.remove();
    });
    factGroup.classList.add('project-facts-normalized');
    factGroup.style.setProperty('--fact-columns',Math.min(factGroup.children.length,4));
  }
  main.querySelectorAll('#facts .fact').forEach(item => {
    if (item.querySelector('.fact-label')?.textContent === 'Tools') item.remove();
  });
})();
