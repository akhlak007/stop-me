// Professor Fizzbolt: the slightly crazy professor who built the robots for the science fair... and lost control of them.
// He briefs each day on the menu, reacts during battles and comments on your result.

// ---------------------------------------------------------------- the character (an original cartoon, drawn as SVG)
export const PROF_SVG = `<svg class="prof-svg" viewBox="0 0 200 250" aria-hidden="true">
  <defs>
    <linearGradient id="pf-coat" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#d9e2ec"/></linearGradient>
    <linearGradient id="pf-skin" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#d9a06a"/><stop offset="1" stop-color="#c48650"/></linearGradient>
    <radialGradient id="pf-lens" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#e9f6ff" stop-opacity=".55"/><stop offset=".6" stop-color="#bfe3ff" stop-opacity=".18"/><stop offset="1" stop-color="#8fc8ff" stop-opacity=".1"/></radialGradient>
  </defs>
  <g class="pf-body">
    <path d="M38 250 L48 182 Q100 160 152 182 L162 250 Z" fill="url(#pf-coat)" stroke="#9aa9ba" stroke-width="2"/>
    <path d="M82 172 L100 214 L118 172 Q100 166 82 172 Z" fill="#6a3fb5"/>
    <path d="M78 174 L100 222 L70 250 L52 250 L60 186 Z" fill="#eef3f8" stroke="#9aa9ba" stroke-width="2"/>
    <path d="M122 174 L100 222 L130 250 L148 250 L140 186 Z" fill="#eef3f8" stroke="#9aa9ba" stroke-width="2"/>
    <path d="M88 176 L100 184 L112 176 L112 192 L100 184 L88 192 Z" fill="#e0412f" stroke="#a52a1d" stroke-width="1.5"/>
    <rect x="124" y="198" width="14" height="18" rx="2" fill="#7fd0ff" stroke="#3d6e8f" stroke-width="1.5"/>
    <path d="M128 198 L128 192 M134 198 L134 194" stroke="#e8a33a" stroke-width="3" stroke-linecap="round"/>
    <circle cx="70" cy="232" r="3" fill="#b8c4d2"/>
  </g>
  <g class="pf-head">
    <path d="M58 92 Q40 70 52 50 Q46 36 62 32 Q60 18 78 20 Q84 8 100 14 Q116 6 124 20 Q142 16 140 32 Q156 36 148 52 Q162 72 142 92 Z" fill="#f2f4f7" stroke="#c3cad3" stroke-width="2"/>
    <path d="M48 96 Q30 88 34 74 Q26 62 40 58 M152 96 Q170 88 166 74 Q174 62 160 58" fill="none" stroke="#f2f4f7" stroke-width="12" stroke-linecap="round"/>
    <ellipse cx="54" cy="112" rx="9" ry="13" fill="#c48650"/><ellipse cx="146" cy="112" rx="9" ry="13" fill="#c48650"/>
    <ellipse cx="100" cy="112" rx="46" ry="56" fill="url(#pf-skin)"/>
    <path d="M70 66 Q100 50 130 66 Q118 58 100 58 Q82 58 70 66 Z" fill="#e8b47e" opacity=".7"/>
    <ellipse cx="88" cy="70" rx="12" ry="5" fill="#fff" opacity=".25"/>
    <g class="pf-brows">
      <path class="pf-brow-l" d="M62 88 Q76 78 92 86" fill="none" stroke="#f4f6f8" stroke-width="7" stroke-linecap="round"/>
      <path class="pf-brow-r" d="M108 86 Q124 78 138 88" fill="none" stroke="#f4f6f8" stroke-width="7" stroke-linecap="round"/>
    </g>
    <g class="pf-eyes">
      <ellipse class="pf-eye" cx="80" cy="104" rx="6.5" ry="7.5" fill="#1b2230"/>
      <ellipse class="pf-eye" cx="120" cy="104" rx="6.5" ry="7.5" fill="#1b2230"/>
      <circle cx="82" cy="101" r="2.2" fill="#fff"/><circle cx="122" cy="101" r="2.2" fill="#fff"/>
    </g>
    <g class="pf-glasses">
      <circle cx="80" cy="104" r="17" fill="url(#pf-lens)" stroke="#2b3240" stroke-width="5"/>
      <circle cx="120" cy="104" r="17" fill="url(#pf-lens)" stroke="#2b3240" stroke-width="5"/>
      <path d="M97 103 Q100 99 103 103" fill="none" stroke="#2b3240" stroke-width="4"/>
      <path d="M63 101 L52 98 M137 101 L148 98" stroke="#2b3240" stroke-width="4" stroke-linecap="round"/>
      <path d="M70 94 Q76 90 82 92" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity=".8"/>
      <path d="M110 94 Q116 90 122 92" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity=".8"/>
    </g>
    <path d="M96 112 Q100 124 106 122" fill="none" stroke="#a96b39" stroke-width="3" stroke-linecap="round"/>
    <g class="pf-mouth">
      <path class="pf-m pf-m-happy" d="M84 140 Q100 156 116 140 Q100 148 84 140 Z" fill="#5a1f1a"/>
      <path class="pf-m pf-m-worried" d="M86 148 Q100 138 114 148" fill="none" stroke="#5a1f1a" stroke-width="4" stroke-linecap="round"/>
      <ellipse class="pf-m pf-m-shock" cx="100" cy="145" rx="8" ry="10" fill="#5a1f1a"/>
      <path class="pf-m pf-m-smug" d="M86 142 Q104 152 118 136" fill="none" stroke="#5a1f1a" stroke-width="4" stroke-linecap="round"/>
    </g>
    <path class="pf-stache" d="M68 132 Q78 122 92 126 Q100 120 108 126 Q122 122 132 132 Q124 140 112 134 Q104 138 100 134 Q96 138 88 134 Q76 140 68 132 Z" fill="#f4f6f8" stroke="#cfd5dc" stroke-width="1.5"/>
  </g>
  <g class="pf-spark"><path d="M168 40 l5 10 l10 5 l-10 5 l-5 10 l-5 -10 l-10 -5 l10 -5 Z" fill="#ffd54a"/></g>
</svg>`;

export const PROF_NAME = 'Professor Fizzbolt';

// ---------------------------------------------------------------- what he says
const pick = (list, seed = Math.random()) => list[Math.floor(seed * list.length) % list.length];

const ARENA_LINES = {
  gate: ['Clear skies at the Main Gate. My robots have no excuses today. Neither do you!', 'The Main Gate on a lovely day. Perfect weather for a robot invasion. I mean, defense!'],
  night: ['Night Raid! The campus lights are out, so grab those glowing orbs. They’re worth 35 tonight.', 'It’s dark out there. I gave my robots night vision. Sorry about that.'],
  storm: ['Monsoon Storm! Lightning zaps the lead robot every 8 seconds. Grab orbs fast, the rain washes them away!', 'Rain, thunder AND robots. I built them waterproof. Of course I did.'],
  heat: ['Heatwave! My robots overheat and slowly melt, but your cards recharge slower. Pace yourself!', 'It’s so hot my robots are melting. Slowly. Far too slowly.'],
  fog: ['Winter Fog! You can’t see the far half of the road. If you spot red eyes… that’s them.', 'Thick fog today. I gave them glowing red eyes to look scary. That was a mistake.'],
};
const TWIST_LINES = [
  'And they’re in a hurry: Rush Hour! Faster robots, so deploy early.',
  'Energy Storm! Orbs rain down much faster. Grab, grab, grab!',
  'I gave them armour plating. 30% tougher. I regret nothing… okay, a little.',
  'Supercharged! Your powers charge 50% faster. Use them a lot!',
  'Combo Frenzy! Chain your KOs for up to ×8 points.',
  'Supply Drop! You start with 100 extra energy. Spend it wisely. Or wildly.',
  'Glass Cannon: your defenders hit twice as hard but break easily. Like my coffee mugs.',
  'Swarm! My little Skiff Drones got loose. All of them.',
  'Golden Robots! Every 5th one is gold: triple points and 3 orbs. Shiny!',
  'I may have overfed them. Giant Robots, with 60% more health!',
  'I shrank them! Tiny, fast, half the health… and SO many of them.',
  'Lucky Orbs! The gold ones give triple energy. Today’s your lucky day. Probably.',
  'Overclock: your team fires way faster, but every card costs 25 more.',
  'Meteor Shower! Watch for the red circle, then BOOM. Not my fault, for once.',
];

/** Spoken when a round starts: today's arena, then the twist(s). */
export function roundBriefing({ arena, twists, firstVisit = false, weekend = false, seed = Math.random() }) {
  const lines = [];
  if (firstVisit) lines.push(['Hello! I’m Professor Fizzbolt. I built these robots for the science fair… and they escaped. Help me stop them!', 'worried']);
  lines.push([pick(ARENA_LINES[arena] || ARENA_LINES.gate, seed), arena === 'fog' || arena === 'night' ? 'worried' : 'smug']);
  if (weekend) lines.push(['It’s the weekend, so I switched on TWO twists. You’re welcome!', 'shock']);
  for (const id of twists) lines.push([TWIST_LINES[id], [2, 7, 9, 10].includes(id) ? 'worried' : 'happy']);
  return lines;
}

/** Lines for things that happen in a battle. Return null to stay quiet. */
const EVENT_LINES = {
  start: [['Here they come! Grab the purple orbs and deploy!', 'shock'], ['Places, everyone! Tap the orbs, pick a card, pick a lane!', 'happy']],
  firstDeploy: [['Good spot! Well… probably.', 'smug'], ['Excellent! Now they can’t just walk in.', 'happy']],
  warn: [['Big wave incoming! I may have sent them all at once.', 'shock'], ['Here comes a huge wave! Brace yourselves!', 'shock']],
  reactor: [['Breaker’s reactor is charging! Fly with Aj or Raks, or hide behind Mushi!', 'shock']],
  boss: [['That’s Breaker, my masterpiece! Please don’t hurt him. Actually, do.', 'shock']],
  lightning: [['ZAP! Nature is on our side today.', 'happy'], ['Ha! The storm hates my robots too.', 'smug']],
  meteor: [['Meteor! Right on target. I’m pretending I planned that.', 'smug'], ['BOOM! Space is helping!', 'happy']],
  gold: [['Gold robot down! Ka-ching!', 'happy'], ['That one was gold-plated. Expensive. Oh well!', 'smug']],
  combo: [['×5 combo! Show-off.', 'smug'], ['Look at that combo! Are you sure you’re not a robot?', 'happy']],
  drone: [['Phew! A rescue drone saved that lane. Only one per lane, remember!', 'worried']],
  heroLost: [['Ouch, we lost a defender! Put someone there, quick!', 'worried'], ['They got one! Plug that gap!', 'shock']],
  power: [['Use those powers! A glowing defender is a ready defender.', 'happy']],
  last10: [['10 seconds left! Hold the line!', 'shock']],
  win: [['YOU STOPPED THEM! My poor robots… I mean, hooray!', 'happy']],
  lose: [['They broke through! Don’t worry, I’ll rebuild… them. Try again!', 'worried']],
};
const VILLAIN_LINES = { // the final level, after the twist
  boss: [['Rise, Breaker! Crush their little defenders!', 'evil']],
  reactor: [['Charge the reactor, Breaker! Let them run!', 'evil']],
  drone: [['Ha! One drone left in that lane. Tick, tock.', 'evil']],
};
export const eventLine = (kind, villain = false) => (villain && VILLAIN_LINES[kind]) ? pick(VILLAIN_LINES[kind]) : EVENT_LINES[kind] ? pick(EVENT_LINES[kind]) : null;
/** The ending of the campaign. */
export const finaleLine = won => won
  ? ['NO! My masterpiece! …Fine. You win. The campus is yours, defender. I’ll go back to building toasters.', 'shock']
  : ['Ha! Breaker wins! Come back when you’re ready to lose again!', 'evil'];

/** What he says on the result screen. */
export function resultLine({ won, stars, drill, streak = 0, tip = '' }) {
  let line, mood;
  if (won && stars >= 3) [line, mood] = [pick(['Three stars! Are you sure you’re not a robot?', 'Flawless! I need to build better robots.']), 'shock'];
  else if (won) [line, mood] = [pick(['Nicely done! Come back tomorrow, I’m already building upgrades.', drill ? 'Drill complete! Not bad at all. Now try for three stars.' : 'You stopped them! The campus is safe… for today.']), 'happy'];
  else [line, mood] = [pick(['Campus breached! Happens to the best of us. Mostly to me.', 'So close! Here’s a tip from your favourite professor:']) + (tip ? ' ' + tip : ''), 'worried'];
  if (streak >= 2) line += ` And that’s a ${streak}-day streak!`;
  return [line, mood];
}

// ---------------------------------------------------------------- speech bubble with a typewriter and a babbling voice
export function speaker(root, { voice = () => {} } = {}) {
  const svg = root.querySelector('.prof-svg'), text = root.querySelector('.prof-text');
  let timer = null, hideTimer = null, queue = [], busy = false, onDone = null, typing = false, full = '';
  const setMood = mood => svg?.setAttribute('data-mood', mood || 'happy');
  function type(line, mood, hold) {
    clearTimeout(timer); clearTimeout(hideTimer);
    busy = true; root.hidden = false; root.classList.add('speaking'); root.classList.remove('leaving');
    setMood(mood); svg?.classList.add('talk');
    let i = 0; text.textContent = ''; typing = true; full = line;
    const step = () => {
      i += 1; text.textContent = line.slice(0, i);
      const ch = line[i - 1];
      if (i % 2 === 0 && /[a-z0-9]/i.test(ch)) voice(ch);
      if (i < line.length) timer = setTimeout(step, /[.!?…]/.test(ch) ? 160 : /[,:]/.test(ch) ? 90 : 26);
      else {
        typing = false;
        svg?.classList.remove('talk'); root.classList.remove('speaking');
        timer = setTimeout(() => { busy = false; next(); }, hold);
      }
    };
    step();
  }
  function next() {
    if (busy) return;
    const item = queue.shift();
    if (item) { type(item[0], item[1], item[2] ?? 2600); return; }
    if (onDone) { const done = onDone; onDone = null; done(); }
  }
  return {
    say(line, mood, hold) { queue = [[line, mood, hold]]; busy = false; next(); },
    sequence(lines, hold = 3200, done = null) { queue = lines.map(([l, m]) => [l, m, hold]); onDone = done; busy = false; next(); },
    skip() { if (busy) { clearTimeout(timer); svg?.classList.remove('talk'); root.classList.remove('speaking'); busy = false; } next(); },
    hide(after = 0) { hideTimer = setTimeout(() => { root.classList.add('leaving'); setTimeout(() => { root.hidden = true; root.classList.remove('leaving'); }, 300); }, after); },
    busy: () => busy,
    typing: () => typing,
    /** show the whole line at once (for impatient readers) */
    complete() { if (!typing) return; clearTimeout(timer); typing = false; text.textContent = full; svg?.classList.remove('talk'); root.classList.remove('speaking'); },
    stop() { clearTimeout(timer); clearTimeout(hideTimer); queue = []; busy = false; typing = false; svg?.classList.remove('talk'); },
  };
}
