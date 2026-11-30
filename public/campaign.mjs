// "Campus Siege": the campaign. 5 zones × 3 levels, each zone with its own map, rule, exclusive villain and a defender to unlock.
// Enemy types: 0 Skiff, 1 Skiff Drone, 2 Prism, 4 Furnace, 5 Maul, 6 Breaker, 7 Shade, 8 Jet Drone, 9 Diver, 10 Shield Bearer.
// A spawn entry is [enemy type, first spawn (s), gap at start (s), gap at the end (s)], like the daily cadence.

const tiles = list => list.map(([lane, col]) => lane * 9 + col);

export const ZONES = [
  { id: 'gate', name: 'MIST Plaza', icon: '🏫', arena: 0, art: 'zone1', villain: null,
    text: 'The heart of campus, below the Twin Towers. Learn to hold the line.', unlock: 'Fahim, Tether, Zub and Mushi' },
  { id: 'library', name: 'Osmany Hall at Night', icon: '🌙', arena: 1, art: 'zone2', villain: 'Shade',
    text: 'Lights out at the hall. Shades are invisible until a defender stands close.', unlock: 'Portal' },
  { id: 'roof', name: 'Twin Towers Rooftop', icon: '🏢', arena: 5, art: 'zone3', villain: 'Jet Drone',
    text: 'High above campus. Skylights block some tiles; Jet Drones swoop between the towers.', unlock: 'Aj and Raks' },
  { id: 'field', name: 'Monpura Lake', icon: '🌊', arena: 2, art: 'zone4', villain: 'Diver',
    text: 'The lake has flooded the lanes: build only on rafts. Divers duck underwater.', unlock: 'Swag' },
  { id: 'reactor', name: 'The Secret Lab', icon: '☢️', arena: 6, art: 'zone5', villain: 'Shield Bearer',
    text: 'Deep under campus, conveyor belts slide your defenders. Someone waits at the core…', unlock: 'the final battle' },
];

export const LEVELS = [
  // ---------------- Zone 1: Main Gate
  { id: '1-1', zone: 0, name: 'First Contact', roster: [0, 1], energy: 175, duration: 70, speed: 1.1,
    spawns: [[0, 4, 7, 4]], waves: [{ at: 46, size: 5, types: [0] }],
    goal: 'Survive 70 seconds and clear the road.',
    intro: [['Robots in MIST Plaza! My science-fair Skiffs escaped and they’re heading for the Twin Towers!', 'worried'],
      ['Tap the purple orbs for energy, pick Fahim or Tether, then tap a lane. Easy. I hope.', 'happy']] },
  { id: '1-2', zone: 0, name: 'Prism Trouble', roster: [0, 1, 2], energy: 150, duration: 80, speed: 1.15,
    spawns: [[0, 3, 6, 3.2], [2, 14, 9, 5]], waves: [{ at: 56, size: 7 }],
    goal: 'Prisms teleport past your first defender. Keep a second line.',
    intro: [['Uh-oh, the Prisms. They teleport past your first defender, so build a second line behind it!', 'worried'],
      ['Zub joins the team today. His lightning hits three lanes!', 'happy']] },
  { id: '1-3', zone: 0, name: 'Last Stand', roster: [0, 1, 2, 3], energy: 650, duration: 75, speed: 1.15, special: 'laststand',
    spawns: [[0, 3, 5, 2.6], [2, 10, 8, 4], [4, 24, 10, 6]], waves: [{ at: 50, size: 8 }],
    goal: 'No orbs at all. Plan your defense with 650 energy.',
    intro: [['Special mission: the orb machine is broken. You get 650 energy and not one orb more.', 'shock'],
      ['Mushi the tank is ready. Spend wisely, then hold the line!', 'smug']] },
  // ---------------- Zone 2: Library at Night
  { id: '2-1', zone: 1, name: 'Lights Out', roster: [0, 1, 2, 3, 4], energy: 150, duration: 85, speed: 1.2,
    spawns: [[0, 3, 6, 3.2], [7, 12, 8, 4.5], [2, 22, 10, 6]], waves: [{ at: 60, size: 7 }],
    goal: 'Shades are invisible until a defender is close. Cover every lane.',
    intro: [['Osmany Hall, after lights out. I built the Shades to be sneaky… far too sneaky.', 'worried'],
      ['They stay invisible until one of your defenders is close by. Portal joins you: he sends robots back down the road!', 'happy']] },
  { id: '2-2', zone: 1, name: 'Whispers in the Corridors', roster: [0, 1, 2, 3, 4], energy: 150, duration: 90, speed: 1.25,
    spawns: [[7, 4, 5, 2.6], [0, 8, 7, 4], [4, 25, 10, 6]], waves: [{ at: 45, size: 6 }, { at: 72, size: 8, maul: true }],
    goal: 'Mostly Shades. Spread your defenders across all five lanes.',
    intro: [['More Shades in the corridors tonight. Spread out: a dark lane is an open lane.', 'worried']] },
  { id: '2-3', zone: 1, name: 'Power Outage', roster: [0, 1, 2, 3, 4], energy: 275, duration: 80, speed: 1.2, special: 'outage',
    spawns: [[7, 3, 5, 2.6], [0, 5, 6, 3.2], [2, 15, 9, 5]], waves: [{ at: 55, size: 7 }],
    goal: 'No orbs fall. Every robot your defenders destroy gives 25 energy.',
    intro: [['Power outage! No orbs will fall tonight.', 'shock'],
      ['But every robot your defenders destroy gives you 25 energy. Fight to earn your power!', 'smug']] },
  // ---------------- Zone 3: Rooftop Lab
  { id: '3-1', zone: 2, name: 'Rooftop Run', roster: [0, 1, 2, 3, 4, 6, 7], energy: 175, duration: 85, speed: 1.2,
    blocked: tiles([[0, 3], [1, 6], [2, 2], [3, 5], [4, 3]]),
    spawns: [[0, 3, 6, 3.2], [8, 9, 7, 4], [2, 20, 9, 5]], waves: [{ at: 60, size: 7, types: [0, 8, 2] }],
    goal: 'Skylights block some tiles. Jet Drones fly over ground defenders.',
    intro: [['Up on the Twin Towers rooftop! Mind the skylights: you can’t build on them.', 'happy'],
      ['My Jet Drones fly right over your front line. Ground shots only do half damage to them.', 'worried'],
      ['Aj and Raks can fly! Tap the wing above them to take off and shoot from the sky.', 'smug']] },
  { id: '3-2', zone: 2, name: 'Skylight Maze', roster: [0, 1, 2, 3, 4, 6, 7], energy: 175, duration: 90, speed: 1.25,
    blocked: tiles([[0, 1], [0, 5], [1, 3], [2, 1], [2, 6], [3, 3], [4, 0], [4, 5]]),
    spawns: [[8, 4, 5, 2.6], [0, 6, 7, 4], [4, 16, 10, 6], [2, 26, 10, 6]], waves: [{ at: 50, size: 7, types: [8, 0] }, { at: 76, size: 9 }],
    goal: 'Even more skylights. Find the gaps.',
    intro: [['I may have added a few more skylights. For science.', 'smug']] },
  { id: '3-3', zone: 2, name: 'Air Raid', roster: [0, 1, 2, 3, 4, 6, 7], energy: 225, duration: 70, speed: 1.15, special: 'airraid',
    blocked: tiles([[1, 4], [3, 4]]),
    spawns: [[8, 2, 3.4, 1.6], [1, 10, 5, 3]], waves: [{ at: 34, size: 8, types: [8] }, { at: 56, size: 10, types: [8, 8, 0] }],
    goal: 'An all-out drone attack. Flyers and lightning are your best friends.',
    intro: [['Air raid! Every Jet Drone I ever built is circling the towers.', 'shock'],
      ['Strange… someone keeps upgrading them. It certainly isn’t me. Ahem.', 'smug'],
      ['Aj and Raks in the air, and Zub’s lightning, are your best bets!', 'happy']] },
  // ---------------- Zone 4: Flooded Field
  { id: '4-1', zone: 3, name: 'High Water', roster: [0, 1, 2, 3, 4, 5, 6, 7], energy: 175, duration: 85, speed: 1.2,
    water: [1, 3], rafts: tiles([[1, 1], [1, 4], [3, 2], [3, 5]]),
    spawns: [[0, 3, 6, 3.2], [9, 8, 7, 4], [2, 20, 10, 6]], waves: [{ at: 60, size: 7 }],
    goal: 'In water lanes you can only build on rafts. Divers duck underwater.',
    intro: [['Monpura Lake has flooded the lanes! In the water you can only build on the rafts.', 'worried'],
      ['My Divers duck underwater to dodge shots. Swag joins you: her hex keeps them from diving!', 'happy']] },
  { id: '4-2', zone: 3, name: 'Riptide', roster: [0, 1, 2, 3, 4, 5, 6, 7], energy: 175, duration: 90, speed: 1.3,
    water: [0, 2, 4], rafts: tiles([[0, 2], [0, 5], [2, 1], [2, 4], [4, 2], [4, 5]]),
    spawns: [[9, 3, 5, 2.6], [0, 6, 7, 4], [4, 20, 10, 6]], waves: [{ at: 50, size: 7, types: [9, 0] }, { at: 76, size: 8 }],
    goal: 'Three water lanes. Rafts are precious.',
    intro: [['Three lanes underwater now. Guard your rafts!', 'shock'],
      ['Funny, the Divers seem to know exactly where you’ll build. Pure coincidence.', 'smug']] },
  { id: '4-3', zone: 3, name: 'Monsoon Surge', roster: [0, 1, 2, 3, 4, 5, 6, 7], energy: 200, duration: 80, speed: 1.25, special: 'surge',
    water: [1, 2, 3], rafts: tiles([[1, 2], [1, 5], [2, 1], [2, 4], [3, 2], [3, 5]]),
    spawns: [[9, 2, 4, 2], [0, 4, 5, 2.6], [5, 30, 12, 8]], waves: [{ at: 45, size: 8, types: [9, 9, 0] }, { at: 66, size: 10, maul: true }],
    goal: 'The storm is on our side: lightning strikes the lead robot every 8 s.',
    intro: [['A monsoon surge! The good news: lightning keeps striking my robots.', 'happy'],
      ['The bad news: everything else.', 'worried']] },
  // ---------------- Zone 5: Reactor Core
  { id: '5-1', zone: 4, name: 'Core Breach', roster: [0, 1, 2, 3, 4, 5, 6, 7], energy: 175, duration: 85, speed: 1.2,
    conveyor: [0, 4],
    spawns: [[0, 3, 6, 3.2], [10, 10, 9, 5], [2, 16, 9, 5]], waves: [{ at: 60, size: 7, types: [0, 10, 2] }],
    goal: 'Conveyor lanes slide defenders toward the robots every 9 s.',
    intro: [['A secret lab under the campus? I’ve… never seen this place before. Conveyor belts slide your defenders forward.', 'worried'],
      ['Shield Bearers block shots from the front. Powers and lightning go around the shield!', 'smug']] },
  { id: '5-2', zone: 4, name: 'Meltdown', roster: [0, 1, 2, 3, 4, 5, 6, 7], energy: 200, duration: 95, speed: 1.2,
    conveyor: [1, 2, 3],
    spawns: [[10, 4, 7, 4], [4, 12, 9, 5], [8, 20, 8, 5], [5, 32, 12, 8]], waves: [{ at: 50, size: 8, types: [10, 0, 2] }, { at: 80, size: 10, maul: true }],
    goal: 'Three conveyor lanes and everything I have left.',
    intro: [['Meltdown! The robots are throwing everything they have left at you.', 'shock'],
      ['Keep going. The core is just ahead… I’ll meet you there.', 'smug']] },
  { id: '5-3', zone: 4, name: 'Breaker', roster: [0, 1, 2, 3, 4, 5, 6, 7], energy: 400, duration: Infinity, speed: 1.05, boss: 35,
    conveyor: [0],
    spawns: [[0, 3, 8, 5], [2, 12, 12, 8]], waves: [{ at: 20, size: 5 }],
    goal: 'Defeat Breaker. Only Aj or Raks can land the final blow.',
    intro: [['You made it to the core. Well done. Truly.', 'happy'],
      ['Now, a confession. The robots didn’t escape. I SENT them. This lab is mine.', 'evil'],
      ['Meet Breaker, my masterpiece. With him, MIST will finally be MY campus!', 'evil'],
      ['Oh, and only Aj or Raks can hurt him at the end. Not that it will help you. Ha!', 'evil']] },
];

export const levelIndex = id => LEVELS.findIndex(l => l.id === id);

// ---------------------------------------------------------------- progress, saved on this device
const KEY = 'cyst-campaign-v1';
export function loadProgress() {
  try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch { return {}; }
}
export function saveStars(id, stars) {
  const p = loadProgress();
  if (!(p[id] >= stars)) { p[id] = stars; try { localStorage.setItem(KEY, JSON.stringify(p)); } catch {} }
  return p;
}
export const isUnlocked = (i, p = loadProgress()) => i === 0 || (p[LEVELS[i - 1].id] ?? 0) > 0;
export const totalStars = (p = loadProgress()) => Object.values(p).reduce((a, b) => a + b, 0);
