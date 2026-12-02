(() => {
  const registry = window.portfolioPanelFactories = window.portfolioPanelFactories || {};

  // How each project was actually built.
  //   'vibe' — written mostly by prompting a model, reviewed and steered by me
  //   'hand' — written by hand, line by line
  // Edit the `mode` field to re-file a project; the panel groups itself.
  const PROJECTS = [
    {
      mode: 'vibe',
      name: 'Poker Snake',
      href: 'https://poker-snake.com/',
      blurb:
        'Build poker hands by drawing connected paths through a 6x6 card board in a twelve-round roguelike campaign.',
    },
    {
      mode: 'vibe',
      name: 'This site',
      href: 'https://github.com/brusberg/brendenbrusberg.com',
      blurb:
        'The ant colony, the fractals and the starfield behind this page — an agent and I traded branches until the simulation felt right.',
    },
    {
      mode: 'vibe',
      name: 'Dungeons and Kittens',
      href: 'https://dungeons-kitten-table.vercel.app/',
      blurb: 'Online tabletop.',
    },
    {
      mode: 'hand',
      name: 'Rust Steaming Coffee',
      href: 'https://github.com/brusberg/coffee',
      blurb: 'Written by hand to learn.',
    },
    {
      mode: 'hand',
      name: 'Emotion Archive',
      href: 'https://www.mckinsey.com/capabilities/mckinsey-design/how-we-help-clients/design-blog/the-emotion-archive-finding-global-empathy-in-a-challenging-time',
      blurb: 'Finding global empathy in a challenging time.',
    },
  ];

  // Hand-written first. The order is the point: what you typed yourself leads,
  // and what a model helped with follows.
  const GROUPS = [
    {
      mode: 'hand',
      label: 'Written by hand',
      note: 'Typed line by line, usually to learn the thing rather than to ship it fast.',
    },
    {
      mode: 'vibe',
      label: 'Vibe coded',
      note: 'Built by prompting, reviewing and steering a model. I decided what it should be and what was good enough.',
    },
  ];

  const projectBlock = (p) => `
          <a class="project-block" href="${p.href}">
            <strong>${p.name}</strong>
            <span>${p.blurb}</span>
          </a>`;

  const projectGroupsHtml = GROUPS.map((g) => {
    const items = PROJECTS.filter((p) => p.mode === g.mode);
    if (!items.length) return '';
    return `
      <div class="project-group">
        <div class="project-group-heading">
          <span class="project-group-label" data-mode="${g.mode}">${g.label}</span>
          <span class="project-group-count">${items.length}</span>
        </div>
        <p class="project-group-note">${g.note}</p>
        <div class="project-grid">${items.map(projectBlock).join('')}
        </div>
      </div>`;
  }).join('');

  registry.art = ({ poemButtonHtml }) => ({
    coord: { x: 0, y: 1 },
    eyebrow: '',
    title: 'Projects & Writing',
    summary:
      'Art, writing, projects, friends, mentors, and the people whose work keeps me learning.',
    storyHtml: `
      <section class="story-section">
        <h3 class="story-subhead">Art</h3>
        <p>I mostly paint to make postcards as gifts. The artwork lives in the top scene now. Click or tap a framed piece in the canvas to open it larger.</p>
      </section>
      <section class="story-section">
        <h3 class="story-subhead">Projects</h3>
        <p class="project-intro">Split by how they were made, because the two are different crafts and I want to be straight about which is which.</p>
        ${projectGroupsHtml}
      </section>
      <section class="story-section">
        <h3 class="story-subhead">Writing</h3>
        <p>Writing is coming soon, likely through Substack. For now, one older poem lives here as a popout instead of taking over the whole page.</p>
        ${poemButtonHtml}
      </section>
      <section class="story-section">
        <h3 class="story-subhead">Friends whose work I love</h3>
        <p><a href="https://www.patreon.com/Dreamsicle122">Chudi</a> makes imaginative tabletop and story worlds; <a href="https://jeewoonlee.com">Jeewoon Lee</a> works with careful visual systems and design; <a href="https://thevineandfigtree.org/poetry/">Peter White</a> writes poetry and reflection I return to; <a href="https://mldangelo.com/">Michael D Angelo</a> builds thoughtful software and writing; and <a href="https://nburgdorfer.github.io/">Nate Burgdorfer</a> shares technical work with real curiosity.</p>
      </section>
      <section class="story-section">
        <h3 class="story-subhead">Mentors and coworkers who taught me something</h3>
        <p><a href="https://keithmcnulty.org/">Keith McNulty</a> taught me about statistical rigor, and that leading an organization at a firm is about offering people opportunities and safe space to experiment. <a href="https://www.linkedin.com/in/james-hanson-1533441/">James Hanson</a> mentored me and showed me more about life and work's relationship to the world, people, and myself. <a href="https://www.linkedin.com/in/tbueschel/">Tobias Bueschel</a> showed me that even though it is a toxic term, 10x engineers do exist, and brought me back into the world of software engineering. <a href="https://www.linkedin.com/in/pavithra-k-566b2232/">Pavithra Kareti</a> showed me that learning is a daily practice, but being a caring teammate is a conscious choice with effort.</p>
        <p><a href="https://www.linkedin.com/in/dale-jacques/">Dale Jacques</a> taught me about the purpose of work, and so much more: he introduced me to coffee, how to negotiate rent, where to buy a suit, your time is the most valuable resource and to seek out experiences. <a href="https://www.linkedin.com/in/andrejmarsic/">Andrej Maršič</a> mentors me now on what matters now, but in a European way. <a href="https://www.linkedin.com/in/petra-kummerova-07612659/">Petra Kummerova</a> is my new leader and showed me work is about having fun, even when it is really challenging and difficult.</p>
        <p><a href="https://www.linkedin.com/in/cheungjw/">Julia Cheung</a> showed me work is full of art, and if you treat it that way your life will be full of art. <a href="https://www.linkedin.com/in/rodrigo-olivares-lopez/">Rodrigo Olivares Lopez</a> taught me life hits you all at once, so be prepared to let it hit you. <a href="https://www.linkedin.com/in/omer-keinan-2392026/">Omer Keinan</a> taught me you always come first; do not burn yourself out or nothing else matters after that. Have vision and be excited about what you make. <a href="https://jasonforrestftw.com/">Jason Forrest</a> showed me that at the end of the day, design is everything about communicating.</p>
        <p><a href="https://www.linkedin.com/in/elizabethpears/">Elizabeth Pears</a> taught me to be friendly at work; it will always pay off. <a href="https://www.linkedin.com/in/sarahtobey/">Sarah Tobey</a> taught me to know the answer to any question, and if not, be really good at finding the answer. <a href="https://www.linkedin.com/in/aitong-li/">Aitong Li</a> and <a href="https://www.linkedin.com/in/mikayla-munnery-70614682/">Mikayla Munnery</a> showed me teams at work are not your family, but sometimes the friends you meet at work do become your family outside of work. <a href="https://www.linkedin.com/in/stevenrspangler/">Steve Spangler</a> taught me that a well-timed joke at a meeting is sometimes more important than the entire meeting. <a href="https://www.linkedin.com/in/alice-damonte/">Alice Damonte</a> reminded me: do not forget who you are.</p>
      </section>
      <section class="story-section">
        <h3 class="story-subhead">People that inspire me</h3>
        <p><a href="https://www.3blue1brown.com/">3Blue1Brown</a>: anyone can learn math, and it is beautiful. <a href="https://xkcd.com/">xkcd</a>: learning is fun. <a href="https://www.tomscott.com/">Tom Scott</a>: learning is everywhere. <a href="https://www.youtube.com/@twoswap">TwoSwap</a> showed me learning can be visualized. <a href="https://www.youtube.com/@Acerola_t">Acerola</a> showed me how to learn shaders. <a href="https://www.youtube.com/@AltonBrown">Alton Brown</a> taught me how to cook. <a href="https://www.youtube.com/@BennJordan">Benn Jordan</a> showed me learning is hands on. <a href="https://www.youtube.com/@CorridorCrew">Corridor Crew</a> showed me the best job is to be continuously learning. <a href="https://www.youtube.com/@DamiLeeArch">Dami Lee</a> teaches me about architecture. <a href="https://www.youtube.com/@ExplosionsAndFire">Explosions&amp;Fire</a> showed me research is trying to replicate it yourself. <a href="https://www.youtube.com/@MinutePhysics">MinutePhysics</a> showed me you do not need to be artistic to teach others. <a href="https://www.youtube.com/@Nerdwriter1">Nerdwriter</a> showed me you can learn by trying to articulate what you like and do not like. <a href="https://www.youtube.com/@WelchLabs">Welch Labs</a> shows where the real meets applied machine learning. <a href="https://www.youtube.com/@ArtemKirsanov">Artem Kirsanov</a> teaches me about learning in machine learning.</p>
      </section>
    `,
    sectionLabel: 'Friends',
    chips: ['Image collage', 'Sketches', 'Trips', 'Future writing', 'Physics frames'],
    linksLabel: 'Links',
    links: [
      ['Emotion Archive', 'https://www.mckinsey.com/capabilities/mckinsey-design/how-we-help-clients/design-blog/the-emotion-archive-finding-global-empathy-in-a-challenging-time'],
      ['Chudi', 'https://www.patreon.com/Dreamsicle122'],
      ['Jeewoon Lee', 'https://jeewoonlee.com'],
      ['Peter White', 'https://thevineandfigtree.org/poetry/'],
      ['Michael D Angelo', 'https://mldangelo.com/'],
      ['Nate Burgdorfer', 'https://nburgdorfer.github.io/'],
      ['Keith McNulty', 'https://keithmcnulty.org/'],
      ['Dale Jacques', 'https://www.linkedin.com/in/dale-jacques/'],
      ['Andrej Maršič', 'https://www.linkedin.com/in/andrejmarsic/'],
      ['Petra Kummerova', 'https://www.linkedin.com/in/petra-kummerova-07612659/'],
      ['3Blue1Brown', 'https://www.3blue1brown.com/'],
      ['xkcd', 'https://xkcd.com/'],
      ['Tom Scott', 'https://www.tomscott.com/'],
      ['TwoSwap', 'https://www.youtube.com/@twoswap'],
      ['Acerola', 'https://www.youtube.com/@Acerola_t'],
      ['Alton Brown', 'https://www.youtube.com/@AltonBrown'],
      ['Benn Jordan', 'https://www.youtube.com/@BennJordan'],
      ['Corridor Crew', 'https://www.youtube.com/@CorridorCrew'],
      ['Dami Lee', 'https://www.youtube.com/@DamiLeeArch'],
      ['Explosions&Fire', 'https://www.youtube.com/@ExplosionsAndFire'],
      ['MinutePhysics', 'https://www.youtube.com/@MinutePhysics'],
      ['Nerdwriter', 'https://www.youtube.com/@Nerdwriter1'],
      ['Welch Labs', 'https://www.youtube.com/@WelchLabs'],
      ['Artem Kirsanov', 'https://www.youtube.com/@ArtemKirsanov']
    ],
    actions: []
  });
})();
