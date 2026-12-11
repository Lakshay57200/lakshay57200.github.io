// Everything you'll want to edit lives here. `todo: true` draws a dashed box until you fill it in.

export const abilities = [
  { key: 'Q', kind: 'Passive', name: 'Design Systems', text: 'Components a whole org can build on without asking me first.' },
  { key: 'W', kind: 'Active', name: 'Data Dashboards', text: 'Turning messy numbers into screens people actually check.' },
  { key: 'E', kind: 'Active', name: 'Patient Portals', text: 'Healthcare UI where a confusing button is not an option.' },
  { key: 'R', kind: 'Ultimate', name: 'Full Rebrand', text: 'Re-skinning a live ads platform without breaking it mid-match.' },
];

// result: 'LIVE' | 'WIN' | 'FIRST BLOOD'. Newest first.
export const matches = [
  { result: 'LIVE', title: 'Grid Dynamics', detail: 'Senior Software Engineer. Rebuilding the ads platform of a big tech client (NDA): campaign creation, ad groups and the creative library. Also built the docs app their whole engineering org uses.', stack: 'React · TS · Docusaurus', field: 'Ad-tech', dates: 'Jul 2025 – now' },
  { result: 'WIN', title: 'SUBSCRIBE', detail: 'Software Engineer. Kept the custom component library running for a fintech platform used by 50,000+ financial advisors, and rebuilt its main data table.', stack: 'React · TS', field: 'Fintech', dates: '2024 – 2025' },
  { result: 'WIN', title: 'Keylimetie', detail: 'Contract Frontend Developer. Came back to build the Jebbee CRM platform.', stack: 'React', field: 'CRM', dates: '2024' },
  { result: 'WIN', title: 'White Prompt', detail: 'Software Engineer. About 6 projects for 3 clients: 4 pharmacy apps with patient and prescription data, and security dashboards on a NestJS and GraphQL backend.', stack: 'React · NestJS · GraphQL', field: 'Healthcare · Security', dates: '2020 – 2024' },
  { result: 'WIN', title: 'Keylimetie', detail: 'Lead Frontend Developer. US sites from scratch in React, including a Mastercard golf site and a real estate listings platform.', stack: 'React · Google Maps', field: 'E-commerce · Real estate', dates: '2018 – 2020' },
  { result: 'FIRST BLOOD', title: 'Servicios Tecnifiser', detail: 'Frontend lead on a 9-person team in Caracas. Moved Venepress, a news site with about 500,000 visits a month, to React.', stack: 'React · JS', field: 'Media', dates: '2017 – 2018' },
];

export const buildSteps = [
  { time: '0:00 · Laning', title: 'The problem', text: 'My workout app needed to show which muscles an exercise works, and I wanted one component for both web and mobile.' },
  { time: '15:00 · Mid game', title: 'The hard part', text: '28 regions, front and back, each with a left and right side, drawn as plain SVG that works in React and React Native with the same API. Tooltips had to work on hover, keyboard focus and tap.' },
  { time: '35:00 · GG', title: 'The result', text: 'Published on npm with live examples. About 13 kB, no dependencies, typed with TypeScript.' },
];

// D&D magic-item rarity: common · uncommon · rare · very rare · legendary.
export type Rarity = 'common' | 'uncommon' | 'rare' | 'very rare' | 'legendary';
export const inventory: { name: string; rarity: Rarity; note?: string }[] = [
  { name: 'React', rarity: 'legendary', note: '8 years' }, { name: 'TypeScript', rarity: 'legendary', note: 'every day' },
  { name: 'Next.js', rarity: 'very rare' }, { name: 'Node · Nest', rarity: 'rare' },
  { name: 'GraphQL', rarity: 'rare' }, { name: 'Tailwind', rarity: 'uncommon' },
];
export const backpack: { name: string; rarity: Rarity }[] = [
  { name: 'React Native', rarity: 'rare' }, { name: 'Angular', rarity: 'uncommon' }, { name: 'Postgres', rarity: 'uncommon' },
  { name: 'Jest', rarity: 'uncommon' }, { name: 'Figma', rarity: 'uncommon' }, { name: 'Docker', rarity: 'common' },
];

export const quests = [
  { genre: 'MOBA', name: 'Dota 2', text: 'Reading the team under pressure and knowing when not to fight.' },
  { genre: 'Tactical FPS', name: 'Counter-Strike', text: 'Staying calm in a 1v3. Same energy as a prod incident.' },
  { genre: 'Survival', name: "Don't Starve Together", text: 'Planning resources before winter. Also known as sprint planning.' },
  { genre: 'Souls', name: 'Elden Ring', text: "Die forty times, learn the pattern, win once. That's debugging." },
  { genre: 'Open world', name: 'Breath of the Wild', text: 'No tutorial, just a problem and a world to figure out.' },
  { genre: 'Randomizer', name: 'Archipelago', text: 'Several games shuffled into one run, with friends unlocking each other. Chaos, the good kind.' },
];

// Grouped by saga. hue sets the spine color; note shows when a book is picked.
export const shelf = [
  { saga: 'A Song of Ice and Fire', author: 'George R. R. Martin', hue: 8, books: [
    { title: 'A Game of Thrones', note: 'Where it starts. The book tells you early that nobody is safe.' },
    { title: 'A Clash of Kings', note: 'Five kings, one throne, and the map keeps getting bigger.' },
    { title: 'A Storm of Swords', note: 'The one everyone warns you about. They are right.' },
    { title: 'A Feast for Crows', note: 'Slower and half the cast is missing, but the world-building pays off.' },
    { title: 'A Dance with Dragons', note: 'Still waiting for The Winds of Winter, like everyone else.' },
  ] },
  { saga: 'The Kingkiller Chronicle', author: 'Patrick Rothfuss', hue: 210, books: [
    { title: 'The Name of the Wind', note: 'A legend tells his own story, and it beats the legend.' },
    { title: "The Wise Man's Fear", note: 'Longer and stranger, and the magic still makes sense.' },
    { title: 'The Slow Regard of Silent Things', note: 'One character, no dialogue, a whole book. Somehow it works.' },
    { title: 'The Narrow Road Between Desires', note: 'A short one about Bast while Day Three keeps us waiting.' },
  ] },
  { saga: 'The Godfather', author: 'Mario Puzo', hue: 40, books: [
    { title: 'The Godfather', note: 'Family, loyalty and business. Not always in that order.' },
  ] },
  { saga: 'The Analyst', author: 'John Katzenbach', hue: 275, books: [
    { title: 'The Analyst', note: 'A psychoanalyst has 15 days to find out who wants him dead. Hard to put down.' },
  ] },
];
