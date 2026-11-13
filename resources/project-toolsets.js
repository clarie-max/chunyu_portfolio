/* Project-specific tool evidence and applied skills. Empty tool arrays await confirmation. */
(() => {
  const toolsets = {
    'doorcom': {
      tools:['Unity','C#'],
      skills:['Game concept development','Level design','Portal design','Material programming','Gameplay implementation','Menu design']
    },
    'a-way-to-you': {
      tools:['Unity','C#'],
      skills:['Game design','Level design','Audio-led navigation','Environmental storytelling','Rapid prototyping']
    },
    'shattered-light': {
      tools:['Unity','C#','Figma'],
      skills:['Game design','Narrative systems','Level design','User research','Evaluation design','Data analysis']
    },
    'trick-or-treat': {
      tools:['Figma','Paper prototypes','Printed cards'],
      skills:['Game mechanics','Spatial game design','Rule design','Physical prototyping','Playtesting']
    },
    'battlefield-3036': {
      tools:['Figma','Adobe Photoshop','Paper prototypes','Printed cards'],
      skills:['Game mechanics','Rules editing','Tactical interaction design','Physical prototyping','Playtesting']
    },
    'sleep-pet-manor': {
      tools:['Figma'],
      skills:['Concept development','Game systems design','Information architecture','UI prototyping','Production planning']
    },
    'self': {
      tools:['TouchDesigner','Leap Motion','Figma'],
      skills:['Interaction design','Gesture mapping','Generative visuals','Physical prototyping','Installation design']
    },
    'sharehouse': {
      tools:['Figma'],
      skills:['User research','Service design','Information architecture','UI design','Storyboarding','Interface prototyping']
    },
    'terranova-walker': {
      tools:['Fusion 360','Figma','Arduino'],
      skills:['Structural design','3D modeling','Mechanical assembly','Prototype testing']
    },
    'luckin-paw': {
      tools:['Fusion 360','Figma'],
      skills:['Early-stage research','User research','Experience flow design','UI design','Interaction design','Mobile UX','Reward-loop design','Collaborative design']
    },
    'who-am-i': {
      tools:[],
      skills:['Interaction design','Concept development']
    },
    'huiju-flower-shop': {
      tools:['Figma'],
      skills:['Project planning','Service flow design','System mapping','Concept mapping','Research writing']
    },
    'echo-wood': {
      tools:['Python','Figma','Jianying'],
      skills:['Concept development','Design research','Interface design','Hand-gesture recognition','Scratch-to-reveal interaction','Python prototyping']
    },
    'ergonomic-mouse': {
      tools:['Python','MediaPipe','Fusion 360','Clay models','Measurement grids'],
      skills:['Ergonomic testing','Data collection','Hand-landmark analysis','3D modeling','Form evaluation']
    },
    'smart-garment-steamer': {
      tools:['Arduino','Fusion 360','Figma'],
      skills:['Concept development','Design research','CAD modeling','Physical prototyping','Product design','Spatial configuration']
    },
    'music-painting-machine': {
      tools:['Fusion 360','Arduino','Figma'],
      skills:['Concept development','3D modeling','Physical prototyping','Mechanical assembly','Arduino programming','Motion control']
    },
    'ai-literacy-animation': {
      tools:['Jianying'],
      skills:['Concept development','Scriptwriting','Storyboarding','Animation production','Video editing','Production coordination']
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
  if (data.tools.length) section.append(group('Software & Tools',data.tools));
  section.append(group('Skills',data.skills));
  if (!data.tools.length) section.classList.add('project-toolset-skills-only');
  if (data.note) { const note = document.createElement('p'); note.className = 'project-toolset-note'; note.textContent = data.note; section.append(note); }
  // Dedicated pages are rendered synchronously by their case scripts before this shared component.
  const navigation = main.querySelector('nav');
  if (navigation) navigation.before(section);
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
