const hacks = [
  {
    id: "light-anchor",
    title: "Morning Light Anchor",
    category: "Sleep",
    evidence: "Strong",
    risk: "Low",
    minutes: 8,
    summary: "Get outside light early to reinforce your body clock, then dim bright light late at night.",
    why: "Light is one of the main timing cues for circadian rhythm. Morning exposure can support alertness and later sleep timing, while bright night light can delay sleep.",
    steps: [
      "Within 60 minutes of waking, go outside for 5–15 minutes.",
      "Do not stare at the sun. Just face the outdoor environment.",
      "At night, reduce overhead light and keep screens dimmer during the final hour.",
      "Track sleep onset time for 7 days."
    ],
    caution: "Use normal eye safety. People with light-sensitive eye conditions should ask an eye clinician.",
    sourceIds: ["circadian", "cdcSleep"]
  },
  {
    id: "caffeine-curfew",
    title: "Caffeine Curfew",
    category: "Sleep",
    evidence: "Moderate",
    risk: "Low",
    minutes: 1,
    summary: "Set a caffeine cutoff 6–8 hours before bed instead of guessing why your sleep is bad.",
    why: "Controlled research has found caffeine even 6 hours before bedtime can disrupt sleep in some adults. The practical hack is to move caffeine earlier before changing anything else.",
    steps: [
      "Pick your normal bedtime.",
      "Subtract 8 hours. Make that your hard caffeine cutoff for 1 week.",
      "If you are very sensitive, test 10 hours.",
      "Replace late caffeine with water, decaf, herbal tea, or a walk."
    ],
    caution: "People tapering high caffeine intake may get headaches. Reduce gradually if needed.",
    sourceIds: ["caffeine", "cdcSleep"]
  },
  {
    id: "exercise-snacks",
    title: "Exercise Snacks",
    category: "Energy",
    evidence: "Moderate",
    risk: "Low-Medium",
    minutes: 5,
    summary: "Use 1–5 minute movement bursts during the day instead of waiting for a perfect workout window.",
    why: "Short structured bouts can reduce sedentary time and may improve fitness markers, especially for inactive people. They do not replace a complete training program, but they lower the starting barrier.",
    steps: [
      "Choose one movement: stairs, brisk walk, squats, pushups, or loaded carry.",
      "Do 60–120 seconds at a pace that raises breathing but stays controlled.",
      "Repeat 2–4 times per day.",
      "Stop before form breaks. Add formal training later."
    ],
    caution: "Avoid high intensity if you have chest pain, faintness, acute injury, or have been advised to avoid vigorous exertion.",
    sourceIds: ["exerciseSnacks", "ahaActivity"]
  },
  {
    id: "slow-exhale",
    title: "Slow-Exhale Reset",
    category: "Stress",
    evidence: "Moderate",
    risk: "Low",
    minutes: 2,
    summary: "Use a longer exhale to downshift stress before a meeting, study block, or hard conversation.",
    why: "Breathing practices may reduce stress and anxiety by influencing autonomic nervous system activity. The simplest version is slow, comfortable breathing with a relaxed exhale.",
    steps: [
      "Sit or stand comfortably.",
      "Inhale through the nose for about 3–4 seconds.",
      "Exhale slowly for about 5–7 seconds.",
      "Repeat for 60–120 seconds."
    ],
    caution: "Stop if you feel dizzy, panicky, numb, or short of breath. Do not combine breathwork with swimming or driving distraction.",
    sourceIds: ["breathwork"]
  },
  {
    id: "nature-dose",
    title: "Nature Micro-Dose",
    category: "Mood",
    evidence: "Emerging",
    risk: "Low",
    minutes: 10,
    summary: "Take a 10-minute low-phone walk near trees, water, or open sky to reduce mental clutter.",
    why: "Research links nature exposure with cognitive and mental health benefits, although many studies are observational or vary in quality. As a low-risk intervention, it is worth testing.",
    steps: [
      "Walk outside for 10 minutes without scrolling.",
      "Look for three details: texture, movement, and sound.",
      "Keep pace easy enough to breathe through the nose.",
      "Before and after, rate mood from 1–10."
    ],
    caution: "Use normal outdoor safety. Avoid unsafe areas, extreme heat, poor air quality, or severe weather.",
    sourceIds: ["nature"]
  },
  {
    id: "implementation-intention",
    title: "If-Then Autopilot",
    category: "Habits",
    evidence: "Strong",
    risk: "Low",
    minutes: 3,
    summary: "Turn goals into trigger-action scripts so your brain does not negotiate every time.",
    why: "Implementation intentions are if-then plans designed to make goal-directed behavior more automatic when a specific cue appears.",
    steps: [
      "Pick one repeated friction point.",
      "Write: If [specific trigger], then I will [specific action].",
      "Make the action tiny enough to do on a bad day.",
      "Place the plan where the trigger happens."
    ],
    caution: "Do not write vague plans like “be disciplined.” The cue and action must be concrete.",
    sourceIds: ["implementation"]
  },
  {
    id: "retrieval-ladder",
    title: "Retrieval Ladder",
    category: "Learning",
    evidence: "Strong",
    risk: "Low",
    minutes: 10,
    summary: "Stop rereading. Recall from memory, then space reviews across time.",
    why: "Spacing and retrieval practice are durable learning strategies: effortful recall followed by delayed review is usually more useful than passive rereading.",
    steps: [
      "Study one topic for 10–20 minutes.",
      "Close the material and write what you remember.",
      "Check gaps, then schedule reviews: later today, tomorrow, 3 days, 7 days.",
      "Each review begins with recall before looking."
    ],
    caution: "This feels harder than rereading. Difficulty is expected; confusion means you found what to repair.",
    sourceIds: ["spacing"]
  },
  {
    id: "gratitude-specificity",
    title: "Specific Gratitude Rep",
    category: "Mood",
    evidence: "Moderate",
    risk: "Low",
    minutes: 4,
    summary: "Write one concrete gratitude note that includes why it mattered and what it changed.",
    why: "Gratitude interventions show small-to-moderate well-being benefits in reviews, but generic lists can become stale. Specificity makes it less automatic.",
    steps: [
      "Write one person, event, or detail you appreciated.",
      "Add: why it mattered.",
      "Add: what you did differently because of it.",
      "Repeat 2–4 times per week instead of forcing it daily."
    ],
    caution: "Not a treatment for depression or trauma. Avoid using gratitude to deny real problems.",
    sourceIds: ["gratitude"]
  },
  {
    id: "cold-face",
    title: "Cold Face Splash, Not Hero Plunge",
    category: "Stress",
    evidence: "Emerging",
    risk: "Medium",
    minutes: 1,
    summary: "Use brief cool water on the face as a conservative alternative to risky cold plunges.",
    why: "Cold-water immersion research is mixed and constrained by limited trials; cold shock can affect breathing, heart rate, and blood pressure. A face splash is a lower-exposure experiment.",
    steps: [
      "Use cool, not painfully cold, water.",
      "Splash face or use a cool towel for 15–30 seconds.",
      "Breathe normally. Do not hold your breath.",
      "Stop immediately if you feel unwell."
    ],
    caution: "Avoid full cold plunges alone. People with heart, blood pressure, fainting, seizure, pregnancy, or cold sensitivity issues should get medical guidance first.",
    sourceIds: ["cold", "coldSafety"]
  },
  {
    id: "shutdown-ritual",
    title: "Shutdown Ritual",
    category: "Focus",
    evidence: "Behavioral science",
    risk: "Low",
    minutes: 6,
    summary: "Close loops at the end of work so your brain stops rehearsing unfinished tasks at night.",
    why: "This combines implementation intentions, external memory, and sleep hygiene. It reduces the need to mentally track unresolved tasks after work.",
    steps: [
      "Write every open task still occupying attention.",
      "Mark the next visible action for each important item.",
      "Choose the first task for tomorrow.",
      "Say or write: shutdown complete."
    ],
    caution: "Keep it short. If the ritual becomes another productivity trap, cap it at 6 minutes.",
    sourceIds: ["implementation", "cdcSleep"]
  }
];

const sources = {
  circadian: {
    title: "Effects of light on human circadian rhythms, sleep and mood",
    type: "Review",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6751071/",
    note: "Light timing can influence circadian rhythm, sleep, and mood."
  },
  cdcSleep: {
    title: "CDC — About Sleep",
    type: "Public health guidance",
    url: "https://www.cdc.gov/sleep/about/index.html",
    note: "Sleep diaries and lifestyle factors such as caffeine, exercise, and bedtime routines."
  },
  caffeine: {
    title: "Caffeine Effects on Sleep Taken 0, 3, or 6 Hours before Going to Bed",
    type: "Controlled study",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3805807/",
    note: "Moderate caffeine disrupted sleep even when taken 6 hours before bedtime."
  },
  exerciseSnacks: {
    title: "Exercise snacks and physical fitness in sedentary populations",
    type: "Review",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11624330/",
    note: "Short movement bouts may help sedentary people improve fitness markers."
  },
  ahaActivity: {
    title: "American Heart Association physical activity recommendations for adults",
    type: "Guideline",
    url: "https://www.heart.org/en/healthy-living/exercise-and-physical-activity/fitness-basics/aha-recs-for-physical-activity-in-adults",
    note: "Adults should reduce sitting and aim for aerobic plus strength activity."
  },
  breathwork: {
    title: "Effect of breathwork on stress and mental health",
    type: "Meta-analysis",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9828383/",
    note: "Breathwork may improve stress and mental health outcomes, but results require nuance."
  },
  nature: {
    title: "Associations between Nature Exposure and Health",
    type: "Review",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8125471/",
    note: "Nature exposure is associated with mental health, cognitive, and physiological benefits."
  },
  implementation: {
    title: "NCI — Implementation Intentions",
    type: "Behavior-change construct",
    url: "https://cancercontrol.cancer.gov/brp/research/constructs/implementation-intentions",
    note: "If-then plans can support goal-directed action."
  },
  spacing: {
    title: "Evidence of the Spacing Effect and Influences on Perceptions of Learning and Science Curricula",
    type: "Review",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8759977/",
    note: "Distributed practice can strengthen memory compared with massed study."
  },
  gratitude: {
    title: "The effects of gratitude interventions: a systematic review and meta-analysis",
    type: "Meta-analysis",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10393216/",
    note: "Gratitude interventions can improve gratitude and mental-health-related outcomes."
  },
  cold: {
    title: "Effects of cold-water immersion on health and wellbeing",
    type: "Systematic review/meta-analysis",
    url: "https://pubmed.ncbi.nlm.nih.gov/39879231/",
    note: "Potential effects exist, but evidence is limited by few RCTs and small samples."
  },
  coldSafety: {
    title: "National Weather Service — Cold Water Hazards and Safety",
    type: "Safety guidance",
    url: "https://www.weather.gov/safety/coldwater",
    note: "Cold shock can affect breathing, heart rate, and blood pressure."
  }
};

const quizzes = [
  {
    q: "Which is the safest first experiment for improving sleep timing?",
    answers: ["Stay awake all night to reset", "Get morning outdoor light and dim late-night light", "Take random sleep supplements", "Do a cold plunge before bed"],
    correct: 1,
    why: "Light timing is low-risk for most people and directly tied to circadian cues."
  },
  {
    q: "What makes an if-then plan stronger?",
    answers: ["A vague goal", "A specific trigger and specific action", "A huge punishment", "A motivational quote"],
    correct: 1,
    why: "Implementation intentions work best when the cue and response are concrete."
  },
  {
    q: "What is the safer stance on cold exposure?",
    answers: ["Long solo ice baths are always better", "Ignore shivering", "Start conservative and avoid risky immersion", "Hold your breath underwater"],
    correct: 2,
    why: "Cold shock can affect breathing, heart rate, and blood pressure. Conservative exposure is safer."
  },
  {
    q: "Which study method is usually stronger for retention?",
    answers: ["Passive rereading only", "Highlighting everything", "Recall first, then spaced review", "Cram once for hours"],
    correct: 2,
    why: "Retrieval plus spacing strengthens long-term memory better than passive review."
  },
  {
    q: "What is an exercise snack?",
    answers: ["Eating sugar before workouts", "A short structured burst of movement", "Skipping full workouts forever", "Only marathon training"],
    correct: 1,
    why: "Exercise snacks are brief movement bouts used to interrupt sedentary time."
  }
];

const categories = ["All", ...new Set(hacks.map(h => h.category))];
let activeCategory = "All";
let currentQuestion = 0;
let score = 0;
let answered = false;
let quizFinished = false;
let breathInterval = null;
let breathCountdown = null;
let saved = JSON.parse(localStorage.getItem("biohackSaved") || "[]");

const $ = selector => document.querySelector(selector);
const $$ = selector => Array.from(document.querySelectorAll(selector));

function init() {
  renderFilters();
  renderCards();
  renderSaved();
  renderSources();
  bindEvents();
  generateRoutine();
  renderQuiz();
  updateSavedStat();
  updateDashboard();
}

function bindEvents() {
  $("#navToggle").addEventListener("click", () => {
    const nav = $("#navLinks");
    nav.classList.toggle("open");
    $("#navToggle").setAttribute("aria-expanded", nav.classList.contains("open"));
  });

  $("#searchInput").addEventListener("input", renderCards);
  $("#clearSavedBtn").addEventListener("click", () => {
    saved = [];
    persistSaved();
  });

  $("#randomHackBtn").addEventListener("click", () => {
    const pick = hacks[Math.floor(Math.random() * hacks.length)];
    $("#randomHackResult").innerHTML = `<strong>${pick.title}:</strong> ${pick.summary}`;
  });

  $("#minutesInput").addEventListener("input", e => {
    $("#minutesValue").textContent = e.target.value;
    updateDashboard();
  });
  $("#routineForm").addEventListener("submit", e => {
    e.preventDefault();
    generateRoutine();
  });

  $("#breathStart").addEventListener("click", startBreathing);
  $("#breathStop").addEventListener("click", stopBreathing);
  $("#planBtn").addEventListener("click", makePlan);
  $("#scheduleBtn").addEventListener("click", makeSchedule);
  $("#nextQuestionBtn").addEventListener("click", nextQuestion);
  $("#copyRoutineBtn").addEventListener("click", copyRoutine);
  window.addEventListener("scroll", highlightActiveNav, { passive: true });
  highlightActiveNav();
  $("#dialogClose").addEventListener("click", () => $("#hackDialog").close());
  $("#hackDialog").addEventListener("click", e => {
    const dialog = $("#hackDialog");
    const rect = dialog.getBoundingClientRect();
    const outside = e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom;
    if (outside) dialog.close();
  });
}

function renderFilters() {
  const row = $("#filterRow");
  row.innerHTML = categories.map(category => `<button class="filter-pill ${category === activeCategory ? "active" : ""}" data-category="${category}">${category}</button>`).join("");
  $$(".filter-pill").forEach(btn => {
    btn.addEventListener("click", () => {
      activeCategory = btn.dataset.category;
      renderFilters();
      renderCards();
    });
  });
}

function renderCards() {
  const query = $("#searchInput").value.trim().toLowerCase();
  const filtered = hacks.filter(hack => {
    const categoryMatch = activeCategory === "All" || hack.category === activeCategory;
    const text = `${hack.title} ${hack.category} ${hack.summary} ${hack.why}`.toLowerCase();
    return categoryMatch && (!query || text.includes(query));
  });
  const grid = $("#cardsGrid");
  $("#librarySummary").textContent = `${filtered.length} protocol${filtered.length === 1 ? "" : "s"} shown · ${activeCategory} filter`;
  if (!filtered.length) {
    grid.innerHTML = `<div class="hack-card"><h3>No matches</h3><p>Try a broader search term or choose All.</p></div>`;
    return;
  }
  grid.innerHTML = filtered.map(hack => {
    const isSaved = saved.includes(hack.id);
    const riskClass = hack.risk.includes("Medium") ? "caution" : hack.risk.includes("High") ? "high" : "";
    const evidenceClass = hack.evidence.toLowerCase().split(" ")[0];
    return `
      <article class="hack-card">
        <div class="card-meta">
          <span class="tag">${hack.category}</span>
          <span class="evidence ${evidenceClass}">${hack.evidence}</span>
        </div>
        <h3>${hack.title}</h3>
        <p>${hack.summary}</p>
        <div class="card-meta" style="margin:18px 0 0">
          <span class="risk ${riskClass}">Risk: ${hack.risk}</span>
          <span class="tag">${hack.minutes} min</span>
        </div>
        <div class="card-foot">
          <span>Smallest useful dose</span>
          <span class="dose-bar" aria-hidden="true"><span style="width:${Math.min(100, Math.max(12, hack.minutes * 8))}%"></span></span>
        </div>
        <div class="card-actions">
          <button class="btn primary" data-open="${hack.id}">Learn</button>
          <button class="btn save-btn ${isSaved ? "saved" : ""}" data-save="${hack.id}">${isSaved ? "Saved" : "Save"}</button>
        </div>
      </article>
    `;
  }).join("");

  $$('[data-open]').forEach(btn => btn.addEventListener("click", () => openHack(btn.dataset.open)));
  $$('[data-save]').forEach(btn => btn.addEventListener("click", () => toggleSave(btn.dataset.save)));
}

function openHack(id) {
  const hack = hacks.find(h => h.id === id);
  const sourceLinks = hack.sourceIds.map(sourceId => {
    const src = sources[sourceId];
    return `<li><a href="${src.url}" target="_blank" rel="noopener">${src.title}</a> — ${src.type}</li>`;
  }).join("");
  $("#dialogBody").innerHTML = `
    <div class="dialog-content">
      <p class="eyebrow">${hack.category}</p>
      <h2 id="dialogTitle">${hack.title}</h2>
      <p>${hack.summary}</p>
      <div class="dialog-grid">
        <div><strong>Evidence</strong><span>${hack.evidence}</span></div>
        <div><strong>Risk</strong><span>${hack.risk}</span></div>
        <div><strong>Time</strong><span>${hack.minutes} minutes</span></div>
      </div>
      <h3>Why it may work</h3>
      <p>${hack.why}</p>
      <h3>How to try it</h3>
      <ol>${hack.steps.map(step => `<li>${step}</li>`).join("")}</ol>
      <h3>Safety / limits</h3>
      <p>${hack.caution}</p>
      <h3>Sources</h3>
      <ul>${sourceLinks}</ul>
    </div>
  `;
  $("#hackDialog").showModal();
}

function toggleSave(id) {
  saved = saved.includes(id) ? saved.filter(item => item !== id) : [...saved, id];
  persistSaved();
}

function persistSaved() {
  localStorage.setItem("biohackSaved", JSON.stringify(saved));
  renderSaved();
  renderCards();
  updateSavedStat();
}

function renderSaved() {
  const list = $("#savedList");
  if (!saved.length) {
    list.innerHTML = `<li>No saved hacks yet.</li>`;
    return;
  }
  list.innerHTML = saved.map(id => {
    const hack = hacks.find(h => h.id === id);
    return hack ? `<li>${hack.title}</li>` : "";
  }).join("");
}

function updateSavedStat() {
  $("#statSaved").textContent = saved.length;
  const dashSaved = $("#dashSaved");
  if (dashSaved) dashSaved.textContent = saved.length;
}

function updateDashboard() {
  const dashMinutes = $("#dashMinutes");
  const dashScore = $("#dashScore");
  if (dashMinutes) dashMinutes.textContent = $("#minutesInput").value;
  if (dashScore) dashScore.textContent = `${score}/${quizzes.length}`;
}

function renderSources() {
  const grid = $("#sourcesGrid");
  grid.innerHTML = Object.values(sources).map(src => `
    <article class="source-card">
      <p class="eyebrow">${src.type}</p>
      <h3>${src.title}</h3>
      <p>${src.note}</p>
      <p><a href="${src.url}" target="_blank" rel="noopener">Open source →</a></p>
    </article>
  `).join("");
}

function generateRoutine() {
  const goal = $("#goalSelect").value;
  const minutes = Number($("#minutesInput").value);
  const intensity = $("#intensitySelect").value;
  const pools = {
    focus: ["shutdown-ritual", "implementation-intention", "retrieval-ladder", "slow-exhale"],
    energy: ["light-anchor", "exercise-snacks", "nature-dose", "caffeine-curfew"],
    sleep: ["light-anchor", "caffeine-curfew", "shutdown-ritual", "slow-exhale"],
    stress: ["slow-exhale", "nature-dose", "gratitude-specificity", "cold-face"]
  };
  const selected = pools[goal].map(id => hacks.find(h => h.id === id));
  const cap = intensity === "gentle" ? Math.max(2, Math.floor(minutes / 4)) : intensity === "spicy" ? Math.max(3, Math.floor(minutes / 3)) : Math.max(2, Math.floor(minutes / 3.5));
  let remaining = minutes;
  const routine = [];
  for (const hack of selected) {
    const time = Math.min(hack.minutes, cap, remaining);
    if (time > 0) {
      routine.push({ hack, time });
      remaining -= time;
    }
    if (remaining <= 0) break;
  }
  if (remaining > 0 && routine.length) routine[routine.length - 1].time += remaining;

  updateDashboard();
  $("#routineOutput").innerHTML = `
    <h3>${labelGoal(goal)} routine — ${minutes} minutes</h3>
    <p>Intensity: ${intensity}. Keep the routine easy enough to repeat tomorrow.</p>
    ${routine.map(item => `
      <div class="routine-step">
        <div class="routine-time">${item.time} min</div>
        <div>
          <strong>${item.hack.title}</strong>
          <p>${item.hack.summary}</p>
        </div>
      </div>
    `).join("")}
    <label class="checkline">
      <input type="checkbox" id="routineDone" />
      Mark done today
    </label>
  `;

  const done = $("#routineDone");
  done.addEventListener("change", () => {
    if (done.checked) {
      const today = new Date().toLocaleDateString();
      localStorage.setItem("biohackLastDone", today);
      done.parentElement.append(" — saved for " + today);
    }
  });
}

function labelGoal(goal) {
  return {
    focus: "Focus and learning",
    energy: "Energy and movement",
    sleep: "Sleep and recovery",
    stress: "Stress control"
  }[goal];
}

function startBreathing() {
  stopBreathing();
  let seconds = 60;
  let phase = "inhale";
  const circle = $("#breathCircle");
  const label = $("#breathLabel");
  $("#breathTimer").textContent = "01:00";

  const setPhase = () => {
    circle.classList.remove("inhale", "exhale");
    circle.classList.add(phase);
    label.textContent = phase === "inhale" ? "Inhale" : "Slow exhale";
    phase = phase === "inhale" ? "exhale" : "inhale";
  };

  setPhase();
  breathInterval = setInterval(setPhase, 4000);
  breathCountdown = setInterval(() => {
    seconds -= 1;
    const mins = String(Math.floor(seconds / 60)).padStart(2, "0");
    const secs = String(seconds % 60).padStart(2, "0");
    $("#breathTimer").textContent = `${mins}:${secs}`;
    if (seconds <= 0) stopBreathing("Complete");
  }, 1000);
}

function stopBreathing(message = "Ready") {
  clearInterval(breathInterval);
  clearInterval(breathCountdown);
  breathInterval = null;
  breathCountdown = null;
  $("#breathCircle").classList.remove("inhale", "exhale");
  $("#breathLabel").textContent = message;
  if (message !== "Complete") $("#breathTimer").textContent = "01:00";
}

function makePlan() {
  const trigger = $("#triggerInput").value.trim();
  const action = $("#actionInput").value.trim();
  const output = $("#planOutput");
  if (!trigger || !action) {
    output.textContent = "Fill in both the trigger and the action.";
    return;
  }
  output.innerHTML = `<strong>If</strong> ${escapeHtml(trigger)}, <strong>then</strong> ${escapeHtml(action)}.<br><span class="small-muted">Make it visible where the trigger happens.</span>`;
}

function makeSchedule() {
  const topic = $("#topicInput").value.trim() || "your topic";
  const now = new Date();
  const offsets = [0, 1, 3, 7, 14];
  $("#scheduleList").innerHTML = offsets.map((days, index) => {
    const date = new Date(now);
    date.setDate(now.getDate() + days);
    const label = days === 0 ? "Today" : date.toLocaleDateString(undefined, { month: "short", day: "numeric" });
    const task = index === 0 ? "Initial recall dump" : "Recall first, then patch gaps";
    return `<li><strong>${label}:</strong> ${task} for ${escapeHtml(topic)}</li>`;
  }).join("");
}

function renderQuiz() {
  const quiz = quizzes[currentQuestion];
  answered = false;
  quizFinished = false;
  $("#questionCounter").textContent = `Question ${currentQuestion + 1}/${quizzes.length}`;
  $("#scorePill").textContent = `Score: ${score}`;
  updateDashboard();
  $("#quizQuestion").textContent = quiz.q;
  $("#quizFeedback").textContent = "";
  $("#nextQuestionBtn").textContent = currentQuestion === quizzes.length - 1 ? "Finish" : "Next";
  $("#quizAnswers").innerHTML = quiz.answers.map((answer, index) => `<button class="answer-btn" data-answer="${index}">${answer}</button>`).join("");
  $$(".answer-btn").forEach(btn => btn.addEventListener("click", () => answerQuestion(Number(btn.dataset.answer))));
}

function answerQuestion(index) {
  if (answered || quizFinished) return;
  answered = true;
  const quiz = quizzes[currentQuestion];
  const buttons = $$(".answer-btn");
  buttons.forEach((btn, i) => {
    if (i === quiz.correct) btn.classList.add("correct");
    if (i === index && index !== quiz.correct) btn.classList.add("wrong");
  });
  if (index === quiz.correct) score += 1;
  $("#scorePill").textContent = `Score: ${score}`;
  updateDashboard();
  $("#quizFeedback").textContent = quiz.why;
}

function nextQuestion() {
  if (quizFinished) {
    currentQuestion = 0;
    score = 0;
    renderQuiz();
    return;
  }
  if (!answered) {
    $("#quizFeedback").textContent = "Pick an answer first.";
    return;
  }
  if (currentQuestion === quizzes.length - 1) {
    $("#quizQuestion").textContent = `Finished. Score: ${score}/${quizzes.length}`;
    $("#quizAnswers").innerHTML = "";
    $("#quizFeedback").textContent = score >= 4 ? "You can identify safer experiments." : "Review the card safety notes and try again.";
    $("#nextQuestionBtn").textContent = "Restart";
    quizFinished = true;
    return;
  }
  currentQuestion += 1;
  renderQuiz();
}


function copyRoutine() {
  const steps = Array.from(document.querySelectorAll(".routine-step")).map(step => step.innerText.replace(/\s+/g, " ").trim());
  const text = ["BioHack Lab routine", ...steps].join("\n- ");
  navigator.clipboard?.writeText(text).then(() => {
    $("#copyRoutineBtn").textContent = "Copied routine ✓";
    setTimeout(() => $("#copyRoutineBtn").textContent = "Copy routine summary", 1800);
  }).catch(() => {
    $("#copyRoutineBtn").textContent = "Copy unavailable";
    setTimeout(() => $("#copyRoutineBtn").textContent = "Copy routine summary", 1800);
  });
}

function highlightActiveNav() {
  const sections = ["hacks", "routine", "trainer", "quiz", "sources"];
  const current = sections.findLast(id => {
    const el = document.getElementById(id);
    return el && el.getBoundingClientRect().top <= 120;
  });
  $$(".nav-links a").forEach(link => {
    const href = link.getAttribute("href")?.replace("#", "");
    link.classList.toggle("active", Boolean(current && href === current));
  });
}

function escapeHtml(str) {
  return str.replace(/[&<>'"]/g, tag => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "'": "&#39;",
    '"': "&quot;"
  }[tag]));
}

document.addEventListener("DOMContentLoaded", init);
