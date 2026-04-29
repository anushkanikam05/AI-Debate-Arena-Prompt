/* ═══════════════════════════════════════════════════
   AI DEBATE ARENA — script.js
   Fully offline, no APIs, simulated AI responses
═══════════════════════════════════════════════════ */

'use strict';

/* ─── PERSONAS ───────────────────────────────────── */
const PERSONAS = [
  {
    id: 'phil',
    name: 'The Philosopher',
    tag: 'Deep Thinker 🧠',
    emoji: '🧠',
    avatarClass: 'avatar-phil',
    glowClass: 'glow-phil',
    style: 'philosophical',
  },
  {
    id: 'sci',
    name: 'The Scientist',
    tag: 'Evidence First 🔬',
    emoji: '🔬',
    avatarClass: 'avatar-sci',
    glowClass: 'glow-sci',
    style: 'scientific',
  },
  {
    id: 'com',
    name: 'The Comedian',
    tag: 'Truth Through Jokes 😂',
    emoji: '😂',
    avatarClass: 'avatar-com',
    glowClass: 'glow-com',
    style: 'comedic',
  },
  {
    id: 'real',
    name: 'The Realist',
    tag: 'Pragmatic ⚖️',
    emoji: '⚖️',
    avatarClass: 'avatar-real',
    glowClass: 'glow-real',
    style: 'realist',
  },
  {
    id: 'fut',
    name: 'The Futurist',
    tag: 'Tomorrow Minded 🚀',
    emoji: '🚀',
    avatarClass: 'avatar-fut',
    glowClass: 'glow-fut',
    style: 'futurist',
  },
];

const USER_PERSONA = {
  id: 'user',
  name: 'You',
  tag: 'Live Debater 💬',
  emoji: '💬',
  avatarClass: 'avatar-user',
  glowClass: 'glow-user',
  style: 'user',
};

/* ─── ARGUMENT TEMPLATES ──────────────────────────── */
/* Templates use {topic} placeholder. Responses also use {prev} for reacting to previous argument. */
const ARGUMENTS = {
  philosophical: [
    "Consider this: when we debate {topic}, we first must ask — what do we even mean by the question itself? Language shapes thought, and thought shapes reality.",
    "The very act of debating {topic} reveals our collective anxiety about meaning. Are we seeking truth, or merely validation?",
    "Socrates would ask us to examine our assumptions here. We say we understand {topic}, but perhaps our certainty is the greatest obstacle to wisdom.",
    "There is a tension between what we desire and what we know when discussing {topic}. Plato called this the allegory of the cave — are we seeing shadows or sunlight?",
    "Perhaps the question of {topic} is not one to be answered, but one to be lived with. Some truths resist resolution.",
    "Kant would remind us: before asking whether {topic} is good or bad, we must ask whether our judgment itself is universal or merely personal.",
    "Every debate about {topic} is, at its core, a debate about values. And values cannot be proven — only chosen.",
    "The paradox of {topic} is that the more we analyze it, the further we drift from the intuitive understanding that children possess naturally.",
  ],
  scientific: [
    "The data on {topic} is unambiguous when peer-reviewed literature is considered. Anecdote is not evidence; patterns across populations are.",
    "We need to apply falsifiability here. What would it take to disprove our assumptions about {topic}? That question matters more than the belief itself.",
    "Studies with statistically significant sample sizes on {topic} consistently point in a direction that popular intuition often ignores.",
    "The scientific method demands we separate correlation from causation when discussing {topic}. Many debates collapse once we do.",
    "Neuroscience and cognitive psychology reveal that our emotional responses to {topic} often precede our rational justifications by milliseconds.",
    "The consensus on {topic} among domain experts is not unanimous, but the weight of evidence strongly favors a nuanced position over an absolute one.",
    "We should examine the incentive structures around {topic}. Who funds the research? Who benefits from which conclusions? Science requires transparency.",
    "Empirically, the history of {topic} shows that first-principles reasoning outperforms ideological intuition every single time.",
  ],
  comedic: [
    "Oh sure, {topic} — because clearly what the world needed was one more thing to argue about at Thanksgiving dinner! Pass the existential crisis, please.",
    "I love how we debate {topic} like it's new. Humans have been worried about this since someone invented fire and the other cave person said 'I don't know… seems dangerous.'",
    "Look, I've thought deeply about {topic}. For about four seconds. Then I got distracted. But in those four seconds? Pure enlightenment.",
    "The funniest thing about {topic} is that everyone thinks their take is original. Spoiler: it's not. But hey — neither is breathing oxygen, and we all do that pretty confidently.",
    "My hot take on {topic}? If it can be argued about this passionately, it probably doesn't have a clean answer. Which is great news for philosophers and terrible news for everyone else.",
    "The real question about {topic} is: if we solve it, what will we argue about next? I'm worried about our post-resolution entertainment options.",
    "You know what {topic} reminds me of? My 3 AM thoughts. Profound at the time. Absolutely ridiculous by breakfast. And yet — what if they weren't?",
    "They say truth is stranger than fiction, which is why {topic} keeps surprising everyone. The punchline was always there — we just kept missing it.",
  ],
  realist: [
    "Look, strip away the theory, and {topic} comes down to incentives, resources, and who holds power. Everything else is commentary.",
    "I appreciate the idealism, but {topic} needs to be evaluated against actual human behavior — not the behavior we wish humans would have.",
    "The practical implications of {topic} affect real people with real constraints. Abstract idealism doesn't pay rent or reduce suffering.",
    "History doesn't care about beautiful arguments. What matters with {topic} is what actually happened when similar ideas were implemented.",
    "We should measure solutions to {topic} by outcomes, not intentions. Good intentions combined with bad execution has caused enormous harm throughout history.",
    "The uncomfortable truth about {topic} is that most people won't change their behavior based on logic alone. Any solution that ignores this is doomed.",
    "Before we romanticize any position on {topic}, let's ask: who bears the costs? Because it's rarely the people making the arguments.",
    "Pragmatically speaking, {topic} has exactly two kinds of solutions: those that work, and those that sound good. Rarely the same thing.",
  ],
  futurist: [
    "We're debating {topic} using 20th century mental models. By 2040, this conversation will look as quaint as debating whether electricity is safe.",
    "The exponential trajectory of technology changes everything about {topic}. The rate of change matters more than the current snapshot.",
    "Think about {topic} not from today's vantage point, but from the perspective of someone living in 2060 looking back. What do they see us missing?",
    "The convergence of AI, biotech, and quantum computing means that {topic} will be resolved by forces we can barely conceptualize today.",
    "What excites me about {topic} is not the current debate but the paradigm shifts coming that will make today's concerns obsolete — or catastrophically urgent.",
    "We systematically underestimate long-term change and overestimate short-term change. {topic} is a perfect example of this cognitive bias in action.",
    "By the time we reach consensus on {topic}, the landscape will have shifted entirely. The future doesn't wait for committee approval.",
    "The most important thing about {topic} isn't the answer — it's building adaptive systems that can respond as the answer keeps changing.",
  ],
};

/* Responses to USER input — each persona reacts to what the user said */
const USER_REACTIONS = {
  philosophical: [
    "Your argument raises a profound counterpoint. But I'd ask: are you certain that what you describe as '{prev}' isn't itself shaped by assumptions you haven't examined?",
    "Interesting. You say '{prev}.' Yet consider — even your certainty here is a philosophical position. What if the opposite were equally defensible?",
    "The human in the room speaks. And wisely. But Nietzsche would warn us: every strong conviction has a shadow, and yours on '{prev}' is no exception.",
  ],
  scientific: [
    "Fascinating assertion. But where's the evidence? Intuitive claims like '{prev}' tend to crumble under peer review. What data supports this?",
    "I appreciate your point about '{prev}', but let's operationalize it. How would we measure that? What's the falsifiable hypothesis here?",
    "Your lived experience informs your view, but cognitive biases are powerful. When you say '{prev}', which of the documented 180+ biases might be influencing that?",
  ],
  comedic: [
    "Wait, WAIT — '{prev}'?! That's the take? Okay. I'm putting that on a bumper sticker. Right after 'Have You Tried Turning the Universe Off and On Again?'",
    "Honestly? '{prev}' is the most human thing said today. Brilliant. Ridiculous. Both. Exactly like us.",
    "The human enters and drops '{prev}'. Classic. Look, nobody tell them the AI has been having an existential crisis the whole time.",
  ],
  realist: [
    "Fair point — '{prev}' is actually grounded. But let's be honest: what are the second-order effects? Good intentions have paved many roads to bad outcomes.",
    "You raise '{prev}'. Practically speaking, implementation is where this either lives or dies. Who's executing it, and with what resources?",
    "'{prev}' — I can work with that. It's pragmatic. Now let's talk about what could go wrong, because in my experience, something always does.",
  ],
  futurist: [
    "'{prev}' — yes, but think exponentially. In ten years that argument may be irrelevant. The real question is what adaptive capacity it builds.",
    "Your point on '{prev}' is valid for 2026. The 2040 version of this debate will look completely different. Are we building for then or for now?",
    "I love that you said '{prev}'. You're engaging with the present. I'm obsessed with the inflection point — and we're right at one regarding {topic}.",
  ],
};

/* ─── SPEED CONFIG ───────────────────────────────── */
const SPEED = {
  slow:   { interval: 5500, typing: 55 },
  normal: { interval: 3500, typing: 30 },
  fast:   { interval: 1800, typing: 12 },
};

/* ─── STATE ──────────────────────────────────────── */
let topic        = '';
let reels        = [];       // array of reel data objects
let currentIndex = 0;
let isPaused     = false;
let speedKey     = 'normal';
let autoTimer    = null;
let roundNum     = 1;
let personaIdx   = 0;
let isMusicOn    = false;
let isLight      = false;

/* ─── DOM REFS ───────────────────────────────────── */
const screenTopic  = document.getElementById('screen-topic');
const screenArena  = document.getElementById('screen-arena');
const topicInput   = document.getElementById('topic-input');
const startBtn     = document.getElementById('start-btn');
const backBtn      = document.getElementById('back-btn');
const topicLabel   = document.getElementById('current-topic-label');
const roundCounter = document.getElementById('round-counter');
const reelStage    = document.getElementById('reel-stage');
const reelDots     = document.getElementById('reel-dots');
const prevBtn      = document.getElementById('prev-btn');
const nextBtn      = document.getElementById('next-btn');
const pauseBtn     = document.getElementById('pause-btn');
const musicBtn     = document.getElementById('music-btn');
const themeBtn     = document.getElementById('theme-btn');
const userInput    = document.getElementById('user-arg-input');
const joinBtn      = document.getElementById('join-btn');
const bgAudio      = document.getElementById('bg-audio');
const heatedBanner = document.getElementById('heated-banner');

/* ─── HELPERS ────────────────────────────────────── */
function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

function fillTemplate(str, vars) {
  return str
    .replace(/\{topic\}/g, vars.topic || topic)
    .replace(/\{prev\}/g, vars.prev || '...');
}

function generateArgument(persona, prevText = '') {
  if (prevText && Math.random() > 0.55) {
    // React to previous argument
    const reactions = USER_REACTIONS[persona.style] || ARGUMENTS[persona.style];
    const raw = pick(reactions);
    const shortened = prevText.split(' ').slice(0, 7).join(' ');
    return fillTemplate(raw, { topic, prev: shortened });
  }
  const pool = ARGUMENTS[persona.style] || ARGUMENTS.philosophical;
  return fillTemplate(pick(pool), { topic });
}

function isHeated(idx) {
  // Mark every 5th argument as heated for drama
  return idx > 0 && idx % 5 === 0;
}

/* ─── REEL MANAGEMENT ────────────────────────────── */
function buildReelData(text, persona, isUser = false) {
  const idx   = reels.length;
  const round = roundNum;
  const heated = isHeated(idx);
  return { id: idx, text, persona, isUser, round, heated };
}

function renderReelCard(data) {
  const card = document.createElement('div');
  card.className = 'reel-card';
  card.dataset.id = data.id;

  const heated = data.heated ? `<span class="heated-tag">🔥 Heated</span>` : '';

  card.innerHTML = `
    <div class="reel-bubble ${data.persona.glowClass}" id="bubble-${data.id}">
      <div class="reel-header">
        <div class="persona-avatar ${data.persona.avatarClass}">${data.persona.emoji}</div>
        <div class="persona-meta">
          <span class="persona-name">${data.persona.name}</span>
          <span class="persona-tag">${data.persona.tag}</span>
        </div>
        <span class="round-label">Round ${data.round}</span>
      </div>
      <p class="argument-text" id="arg-text-${data.id}"></p>
      <div class="reel-footer">
        <div class="reactions">
          <button class="react-btn" data-id="${data.id}" data-r="👍">👍</button>
          <button class="react-btn" data-id="${data.id}" data-r="👎">👎</button>
          <button class="react-btn" data-id="${data.id}" data-r="🔥">🔥</button>
        </div>
        ${heated}
      </div>
    </div>
  `;

  reelStage.appendChild(card);

  // Reaction buttons
  card.querySelectorAll('.react-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      card.querySelectorAll('.react-btn').forEach(b => b.classList.remove('reacted'));
      btn.classList.add('reacted');
    });
  });

  return card;
}

function typeText(elementId, text, speed) {
  return new Promise(resolve => {
    const el = document.getElementById(elementId);
    if (!el) { resolve(); return; }
    el.innerHTML = '<span class="cursor-blink"></span>';
    let i = 0;
    const interval = setInterval(() => {
      if (i < text.length) {
        el.innerHTML = text.slice(0, ++i) + '<span class="cursor-blink"></span>';
      } else {
        el.innerHTML = text; // remove cursor when done
        clearInterval(interval);
        resolve();
      }
    }, speed);
  });
}

function showReel(index, direction = 'down') {
  // Clamp
  if (index < 0) index = 0;
  if (index >= reels.length) index = reels.length - 1;

  // Hide old
  const cards = reelStage.querySelectorAll('.reel-card');
  cards.forEach(card => {
    if (card.classList.contains('active')) {
      card.classList.remove('active');
      card.classList.add(direction === 'down' ? 'exit-up' : 'exit-down');
      setTimeout(() => card.classList.remove('exit-up', 'exit-down'), 500);
    }
  });

  currentIndex = index;

  // Show new card
  const target = reelStage.querySelector(`.reel-card[data-id="${index}"]`);
  if (target) {
    setTimeout(() => {
      target.classList.add('active');
      // Type text if not yet typed
      const argEl = document.getElementById(`arg-text-${index}`);
      if (argEl && argEl.textContent.trim() === '') {
        typeText(`arg-text-${index}`, reels[index].text, SPEED[speedKey].typing);
      }
      // Heated
      if (reels[index].heated) flashHeated();
    }, direction === 'down' ? 50 : 50);
  }

  // Update dots and nav
  updateDots();
  updateNav();
  updateRound();
}

function updateDots() {
  reelDots.innerHTML = '';
  reels.forEach((_, i) => {
    const dot = document.createElement('div');
    dot.className = 'reel-dot' + (i === currentIndex ? ' active' : '');
    dot.addEventListener('click', () => goToReel(i, i > currentIndex ? 'down' : 'up'));
    reelDots.appendChild(dot);
  });
}

function updateNav() {
  prevBtn.disabled = currentIndex === 0;
  nextBtn.disabled = currentIndex >= reels.length - 1;
}

function updateRound() {
  if (reels[currentIndex]) {
    roundCounter.textContent = `Round ${reels[currentIndex].round}`;
  }
}

function goToReel(idx, direction) {
  showReel(idx, direction);
}

/* ─── DEBATE ENGINE ──────────────────────────────── */
function addReelAndShow(text, persona, isUser = false) {
  // Remove empty stage
  const emptyStage = document.getElementById('empty-stage');
  if (emptyStage) emptyStage.remove();

  const data = buildReelData(text, persona, isUser);
  reels.push(data);
  renderReelCard(data);
  updateDots();
  showReel(reels.length - 1, 'down');
}

function nextPersonaArgument() {
  if (isPaused) return;
  const prevText = reels.length > 0 ? reels[reels.length - 1].text : '';
  const persona  = PERSONAS[personaIdx % PERSONAS.length];
  const text     = generateArgument(persona, prevText);

  personaIdx++;
  if (personaIdx % PERSONAS.length === 0) roundNum++;

  addReelAndShow(text, persona);
  scheduleNext();
}

function scheduleNext() {
  clearTimeout(autoTimer);
  if (!isPaused) {
    autoTimer = setTimeout(nextPersonaArgument, SPEED[speedKey].interval);
  }
}

/* ─── DEBATE START ───────────────────────────────── */
function startDebate(chosenTopic) {
  topic = chosenTopic.trim();
  if (!topic) return;

  // Reset state
  reels        = [];
  currentIndex = 0;
  roundNum     = 1;
  personaIdx   = 0;
  isPaused     = false;
  pauseBtn.textContent = '⏸ Pause';

  // Clear stage
  reelStage.innerHTML = `<div id="empty-stage" class="empty-stage"><div class="spinner"></div><p>Assembling the minds…</p></div>`;
  reelDots.innerHTML  = '';

  topicLabel.textContent = topic;

  // Switch screens
  screenTopic.classList.remove('active');
  screenArena.classList.add('active');

  // Kick off debate with slight delay for drama
  clearTimeout(autoTimer);
  autoTimer = setTimeout(() => {
    nextPersonaArgument();
    scheduleNext();
  }, 900);
}

/* ─── CONTROLS ───────────────────────────────────── */
pauseBtn.addEventListener('click', () => {
  isPaused = !isPaused;
  pauseBtn.textContent = isPaused ? '▶ Resume' : '⏸ Pause';
  if (!isPaused) scheduleNext();
  else clearTimeout(autoTimer);
});

document.querySelectorAll('.speed-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.speed-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    speedKey = btn.dataset.speed;
    // Reschedule
    if (!isPaused) scheduleNext();
  });
});

prevBtn.addEventListener('click', () => {
  if (currentIndex > 0) goToReel(currentIndex - 1, 'up');
});

nextBtn.addEventListener('click', () => {
  if (currentIndex < reels.length - 1) goToReel(currentIndex + 1, 'down');
});

/* Mouse-wheel navigation */
let wheelLocked = false;
reelStage.addEventListener('wheel', e => {
  e.preventDefault();
  if (wheelLocked) return;
  wheelLocked = true;
  setTimeout(() => { wheelLocked = false; }, 600);
  if (e.deltaY > 0) {
    if (currentIndex < reels.length - 1) goToReel(currentIndex + 1, 'down');
  } else {
    if (currentIndex > 0) goToReel(currentIndex - 1, 'up');
  }
}, { passive: false });

/* Touch swipe */
let touchStartY = 0;
reelStage.addEventListener('touchstart', e => { touchStartY = e.touches[0].clientY; }, { passive: true });
reelStage.addEventListener('touchend', e => {
  const delta = touchStartY - e.changedTouches[0].clientY;
  if (Math.abs(delta) < 40) return;
  if (delta > 0 && currentIndex < reels.length - 1) goToReel(currentIndex + 1, 'down');
  if (delta < 0 && currentIndex > 0) goToReel(currentIndex - 1, 'up');
});

/* ─── MUSIC ──────────────────────────────────────── */
musicBtn.addEventListener('click', () => {
  isMusicOn = !isMusicOn;
  if (isMusicOn) {
    bgAudio.play().catch(() => { isMusicOn = false; musicBtn.textContent = '🔇'; });
    musicBtn.textContent = '🔊';
  } else {
    bgAudio.pause();
    musicBtn.textContent = '🔇';
  }
});

/* ─── THEME ──────────────────────────────────────── */
themeBtn.addEventListener('click', () => {
  isLight = !isLight;
  document.body.classList.toggle('light', isLight);
  themeBtn.textContent = isLight ? '🌙' : '☀️';
});

/* ─── HEATED BANNER ──────────────────────────────── */
function flashHeated() {
  heatedBanner.classList.remove('hidden');
  clearTimeout(window._heatedTimer);
  window._heatedTimer = setTimeout(() => heatedBanner.classList.add('hidden'), 2800);
}

/* ─── USER JOINS DEBATE ──────────────────────────── */
joinBtn.addEventListener('click', submitUserArg);
userInput.addEventListener('keydown', e => { if (e.key === 'Enter') submitUserArg(); });

function submitUserArg() {
  const val = userInput.value.trim();
  if (!val) return;
  userInput.value = '';

  // Pause AI briefly
  const wasPaused = isPaused;
  isPaused = true;
  clearTimeout(autoTimer);

  // Add user reel
  addReelAndShow(val, USER_PERSONA, true);

  // Schedule AI response to user after a brief delay
  setTimeout(() => {
    const respPersona = PERSONAS[personaIdx % PERSONAS.length];
    const truncated   = val.split(' ').slice(0, 6).join(' ');
    const pool        = USER_REACTIONS[respPersona.style] || ARGUMENTS[respPersona.style];
    const raw         = pick(pool);
    const text        = fillTemplate(raw, { topic, prev: truncated });

    personaIdx++;
    addReelAndShow(text, respPersona);

    isPaused = wasPaused;
    if (!isPaused) scheduleNext();
  }, 1200);
}

/* ─── TOPIC SCREEN ───────────────────────────────── */
startBtn.addEventListener('click', () => {
  const val = topicInput.value.trim();
  if (val.length < 3) { topicInput.focus(); return; }
  startDebate(val);
});

topicInput.addEventListener('keydown', e => {
  if (e.key === 'Enter') startBtn.click();
});

document.querySelectorAll('.chip').forEach(chip => {
  chip.addEventListener('click', () => {
    topicInput.value = chip.dataset.topic;
    startDebate(chip.dataset.topic);
  });
});

backBtn.addEventListener('click', () => {
  clearTimeout(autoTimer);
  screenArena.classList.remove('active');
  screenTopic.classList.add('active');
  topicInput.value = '';
  topicInput.focus();
});

/* ─── KEYBOARD SHORTCUTS ─────────────────────────── */
document.addEventListener('keydown', e => {
  if (!screenArena.classList.contains('active')) return;
  if (e.target === userInput) return;
  if (e.key === 'ArrowDown' || e.key === 'j') {
    if (currentIndex < reels.length - 1) goToReel(currentIndex + 1, 'down');
  } else if (e.key === 'ArrowUp' || e.key === 'k') {
    if (currentIndex > 0) goToReel(currentIndex - 1, 'up');
  } else if (e.key === ' ') {
    e.preventDefault();
    pauseBtn.click();
  }
});

/* ─── INIT ───────────────────────────────────────── */
topicInput.focus();
