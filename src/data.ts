// Everything you'll want to edit lives here. `todo: true` draws a dashed box until you fill it in.

export const roles = [
  { name: 'Frontend', value: 95 },
  { name: 'Design systems', value: 85 },
  { name: 'Mobile (RN)', value: 60 },
  { name: 'Backend (Node)', value: 50 },
];

export const abilities = [
  { key: 'Q', kind: 'Passive', name: 'Design Systems', text: 'Components a whole org can build on without asking me first.' },
  { key: 'W', kind: 'Active', name: 'Data Dashboards', text: 'Turning messy numbers into screens people actually check.' },
  { key: 'E', kind: 'Active', name: 'Patient Portals', text: 'Healthcare UI where a confusing button is not an option.' },
  { key: 'R', kind: 'Ultimate', name: 'Full Rebrand', text: 'Re-skinning a live ads platform without breaking it mid-match.' },
];

// result: 'LIVE' | 'WIN' | 'FIRST BLOOD'. Newest first.
export const matches = [
  { result: 'LIVE', title: 'Ads platform rebrand', detail: 'Company name · your role', stack: 'React · TS', field: 'Big tech client', dates: '2025 – now', todo: true },
  { result: 'WIN', title: 'Patient portals', detail: 'Company · one-line result', stack: 'React', field: 'Healthcare', dates: '20XX – 20XX', todo: true },
  { result: 'WIN', title: 'Data dashboards', detail: 'Company · one-line result', stack: 'React · GraphQL', field: 'Analytics', dates: '20XX – 20XX', todo: true },
  { result: 'WIN', title: 'Design system', detail: 'Company · one-line result', stack: 'React · Figma', field: 'Platform', dates: '20XX – 20XX', todo: true },
  { result: 'FIRST BLOOD', title: 'First job', detail: 'Where it all started', stack: 'JS · Node', field: '', dates: '2017', todo: true },
];

export const buildSteps = [
  { time: '0:00 · Laning', title: 'The problem', text: 'Why you built it. What was missing out there.', todo: true },
  { time: '15:00 · Mid game', title: 'The hard part', text: "Plain SVG, no deps, one API for web and native. What was tricky.", todo: true },
  { time: '35:00 · GG', title: 'The result', text: "Published on npm. Who uses it, what you'd do next.", todo: true },
];

export const inventory = [
  { name: 'React', note: '8y' }, { name: 'TypeScript', note: 'core' }, { name: 'Next.js' },
  { name: 'Node · Nest' }, { name: 'GraphQL' }, { name: 'Tailwind' },
];
export const backpack = ['Angular', 'Postgres', 'Jest', 'Docker', 'Figma', 'Astro'];

export const quests = [
  { genre: 'MOBA', name: 'Dota 2', text: 'Reading the team under pressure and knowing when not to fight.' },
  { genre: 'Tactical FPS', name: 'Counter-Strike', text: 'Staying calm in a 1v3. Same energy as a prod incident.' },
  { genre: 'Survival', name: "Don't Starve Together", text: 'Planning resources before winter. Also known as sprint planning.' },
  { genre: 'Souls', name: 'Elden Ring', text: "Die forty times, learn the pattern, win once. That's debugging." },
  { genre: 'Open world', name: 'Breath of the Wild', text: 'No tutorial, just a problem and a world to figure out.' },
  { genre: 'Randomizer', name: 'Archipelago', text: "If you've built an .apworld, this card links to it.", todo: true },
];

// note: your own one-line take, shown on hover.
export const books = [
  { title: 'Game of Thrones', color: '#4a1e1a', height: 260, note: '' },
  { title: 'The Name of the Wind', color: '#24384a', height: 240, note: '' },
  { title: 'Dune', color: '#7a5a2a', height: 280, note: '' },
  { title: 'El Padrino', color: '#1f1f1f', height: 220, note: '' },
  { title: 'El Psicoanalista', color: '#3c2a42', height: 250, note: '' },
];
