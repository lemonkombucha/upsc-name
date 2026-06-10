/* ===== STATE ===== */
const STATE = {
  currentPage: 'dashboard',
  quiz: {
    category: null,
    questions: [],
    currentIdx: 0,
    score: 0,
    answered: [],
    timer: null,
    timeLeft: 0,
    active: false,
    reviewing: false
  },
  syllabus: JSON.parse(localStorage.getItem('upsc_syllabus') || '{}'),
  notes: JSON.parse(localStorage.getItem('upsc_notes') || '{}'),
  streak: parseInt(localStorage.getItem('upsc_streak') || '0'),
  lastVisit: localStorage.getItem('upsc_last_visit') || '',
  darkMode: localStorage.getItem('upsc_dark') === 'true',
  editorialNotes: JSON.parse(localStorage.getItem('upsc_editorial_notes') || '{}')
};

/* ===== INIT ===== */
document.addEventListener('DOMContentLoaded', () => {
  updateStreak();
  if (STATE.darkMode) document.documentElement.setAttribute('data-theme', 'dark');
  renderDashboard();
  renderEditorials();
  renderSyllabus();
  renderCurrentAffairs();
  renderNotes();
  setupEventListeners();
  showPage('dashboard');
});

function setupEventListeners() {
  document.querySelectorAll('.nav-item').forEach(el => {
    el.addEventListener('click', () => showPage(el.dataset.page));
  });

  document.getElementById('toggleDark').addEventListener('click', toggleDark);
  document.getElementById('menuToggle')?.addEventListener('click', toggleSidebar);
}

/* ===== NAVIGATION ===== */
function showPage(page) {
  STATE.currentPage = page;
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  document.getElementById(`page-${page}`)?.classList.add('active');
  document.querySelector(`[data-page="${page}"]`)?.classList.add('active');

  const titles = {
    dashboard: '📊 Dashboard',
    editorial: '📰 The Hindu Editorial',
    quiz: '🎯 Daily Quiz',
    currentaffairs: '🌐 Current Affairs',
    syllabus: '📚 Syllabus Tracker',
    notes: '📝 My Notes',
    mains: '✍️ Mains Practice',
    resources: '🔗 Resources'
  };
  document.getElementById('pageTitle').textContent = titles[page] || page;

  if (page === 'quiz') renderQuizHome();
  closeSidebar();
}

function toggleSidebar() {
  document.querySelector('.sidebar').classList.toggle('open');
}
function closeSidebar() {
  document.querySelector('.sidebar').classList.remove('open');
}

/* ===== DARK MODE ===== */
function toggleDark() {
  STATE.darkMode = !STATE.darkMode;
  localStorage.setItem('upsc_dark', STATE.darkMode);
  document.documentElement.setAttribute('data-theme', STATE.darkMode ? 'dark' : '');
  document.getElementById('toggleDark').textContent = STATE.darkMode ? '☀️' : '🌙';
}

/* ===== STREAK ===== */
function updateStreak() {
  const today = new Date().toDateString();
  const last = STATE.lastVisit;
  if (last !== today) {
    const yesterday = new Date(Date.now() - 86400000).toDateString();
    if (last === yesterday) STATE.streak += 1;
    else if (!last) STATE.streak = 1;
    else STATE.streak = 1;
    localStorage.setItem('upsc_streak', STATE.streak);
    localStorage.setItem('upsc_last_visit', today);
    STATE.lastVisit = today;
  }
}

/* ===== DASHBOARD ===== */
function renderDashboard() {
  const completedTopics = Object.values(STATE.syllabus).filter(v => v === 'done').length;
  const totalTopics = SYLLABUS_DATA.reduce((acc, cat) => acc + cat.topics.length, 0);

  document.getElementById('dash-streak').textContent = STATE.streak;
  document.getElementById('dash-topics-done').textContent = completedTopics;
  document.getElementById('dash-topics-pct').textContent = Math.round((completedTopics / totalTopics) * 100) + '%';
  document.getElementById('dash-progress').style.width = Math.round((completedTopics / totalTopics) * 100) + '%';

  const quizHistory = JSON.parse(localStorage.getItem('upsc_quiz_history') || '[]');
  const avgScore = quizHistory.length
    ? Math.round(quizHistory.reduce((a, b) => a + b.pct, 0) / quizHistory.length)
    : 0;
  document.getElementById('dash-avg-score').textContent = avgScore + '%';
  document.getElementById('dash-quizzes').textContent = quizHistory.length;
}

/* ===== EDITORIALS ===== */
function renderEditorials() {
  const container = document.getElementById('editorials-container');
  container.innerHTML = EDITORIALS_INFO.map(ed => `
    <div class="editorial-card">
      <div class="editorial-date-bar">
        📅 ${formatDate(ed.date)} &nbsp;|&nbsp; <span style="opacity:0.8">${ed.syllabus}</span>
      </div>
      <div class="editorial-body">
        <div class="editorial-title">${ed.title}</div>
        <div class="editorial-summary">${ed.summary}</div>
        <div class="editorial-keywords">
          ${ed.keywords.map(k => `<span class="badge badge-blue">${k}</span>`).join('')}
        </div>
        <div class="vocab-section">
          <div class="vocab-title">Key Terms</div>
          ${ed.vocab.map(v => `
            <div class="vocab-item">
              <span class="vocab-word">${v.word}</span>
              <span class="vocab-meaning">→ ${v.meaning}</span>
            </div>
          `).join('')}
        </div>
        <div class="mt-16">
          <div class="vocab-title">My Notes on this Editorial</div>
          <textarea class="notes-area" style="min-height:80px"
            placeholder="Write your notes, key points, analysis..."
            onchange="saveEditorialNote('${ed.date}', this.value)"
          >${STATE.editorialNotes[ed.date] || ''}</textarea>
        </div>
        <div class="editorial-actions">
          <a href="https://www.thehindu.com/opinion/editorial/" target="_blank" rel="noopener" class="btn btn-primary btn-sm">📖 Read Full Editorial</a>
          <a href="https://www.thehindu.com/" target="_blank" rel="noopener" class="btn btn-ghost btn-sm">🌐 The Hindu</a>
          <button class="btn btn-ghost btn-sm" onclick="showToast('Added to revision list!')">📌 Pin for Revision</button>
        </div>
      </div>
    </div>
  `).join('');
}

function saveEditorialNote(date, text) {
  STATE.editorialNotes[date] = text;
  localStorage.setItem('upsc_editorial_notes', JSON.stringify(STATE.editorialNotes));
  showToast('Note saved!');
}

/* ===== QUIZ ===== */
const CATEGORIES = [
  { id: 'polity', name: 'Polity & Governance', icon: '⚖️' },
  { id: 'history', name: 'History', icon: '🏛️' },
  { id: 'geography', name: 'Geography', icon: '🗺️' },
  { id: 'economy', name: 'Economy', icon: '📈' },
  { id: 'environment', name: 'Environment', icon: '🌿' },
  { id: 'science', name: 'Science & Tech', icon: '🔬' },
  { id: 'currentAffairs', name: 'Current Affairs', icon: '📰' },
  { id: 'mixed', name: 'Mixed (All Topics)', icon: '🎲' }
];

function renderQuizHome() {
  const container = document.getElementById('quiz-container');
  const quizHistory = JSON.parse(localStorage.getItem('upsc_quiz_history') || '[]');
  const lastQuiz = quizHistory[quizHistory.length - 1];

  container.innerHTML = `
    <div class="quiz-container">
      <div class="card mb-16">
        <div class="card-header">
          <div>
            <div class="card-title">Choose Your Quiz Category</div>
            <div class="card-subtitle">Select a topic and test your UPSC preparation</div>
          </div>
          <select id="quiz-count-select" class="btn btn-ghost" style="cursor:pointer">
            <option value="5">5 Questions</option>
            <option value="10" selected>10 Questions</option>
            <option value="15">15 Questions</option>
            <option value="20">20 Questions</option>
          </select>
        </div>
        <div class="category-grid">
          ${CATEGORIES.map(c => {
            const pool = c.id === 'mixed'
              ? Object.values(QUIZ_DATA).flat()
              : QUIZ_DATA[c.id] || [];
            return `
              <div class="cat-card" id="cat-${c.id}" onclick="selectCategory('${c.id}')">
                <div class="cat-icon">${c.icon}</div>
                <div class="cat-name">${c.name}</div>
                <div class="cat-count">${pool.length} questions</div>
              </div>`;
          }).join('')}
        </div>
        <div style="text-align:center; margin-top:16px">
          <button class="btn btn-accent" style="padding:12px 32px;font-size:1rem" onclick="startQuiz()">
            🚀 Start Quiz
          </button>
        </div>
      </div>

      ${lastQuiz ? `
        <div class="card">
          <div class="card-title">Last Quiz Result</div>
          <div class="mt-8 flex-between">
            <span class="text-muted text-sm">${lastQuiz.category} • ${lastQuiz.date}</span>
            <span class="badge badge-${lastQuiz.pct >= 70 ? 'green' : lastQuiz.pct >= 40 ? 'orange' : 'red'}">
              ${lastQuiz.score}/${lastQuiz.total} (${lastQuiz.pct}%)
            </span>
          </div>
        </div>
      ` : ''}
    </div>
  `;
  STATE.quiz.category = null;
}

function selectCategory(id) {
  document.querySelectorAll('.cat-card').forEach(c => c.classList.remove('selected'));
  document.getElementById('cat-' + id)?.classList.add('selected');
  STATE.quiz.category = id;
}

function startQuiz() {
  if (!STATE.quiz.category) { showToast('Please select a category!'); return; }

  const count = parseInt(document.getElementById('quiz-count-select').value);
  let pool = STATE.quiz.category === 'mixed'
    ? Object.values(QUIZ_DATA).flat()
    : QUIZ_DATA[STATE.quiz.category] || [];

  const shuffled = [...pool].sort(() => Math.random() - 0.5).slice(0, count);
  STATE.quiz.questions = shuffled;
  STATE.quiz.currentIdx = 0;
  STATE.quiz.score = 0;
  STATE.quiz.answered = new Array(shuffled.length).fill(null);
  STATE.quiz.timeLeft = count * 60;
  STATE.quiz.active = true;
  STATE.quiz.reviewing = false;

  renderQuestion();
  startTimer();
}

function renderQuestion() {
  const container = document.getElementById('quiz-container');
  const q = STATE.quiz.questions[STATE.quiz.currentIdx];
  const answered = STATE.quiz.answered[STATE.quiz.currentIdx];
  const total = STATE.quiz.questions.length;
  const idx = STATE.quiz.currentIdx;

  container.innerHTML = `
    <div class="quiz-container">
      <div class="quiz-header-bar">
        <div>
          <div class="quiz-progress-text">Question ${idx + 1} of ${total}</div>
          <div class="progress-bar" style="width:200px; margin-top:6px">
            <div class="progress-fill" style="width:${((idx + 1) / total) * 100}%"></div>
          </div>
        </div>
        <div class="quiz-timer" id="quiz-timer">⏱ ${formatTime(STATE.quiz.timeLeft)}</div>
        <div>
          <span class="badge badge-green">✅ ${STATE.quiz.score}</span>
          <button class="btn btn-ghost btn-sm mt-4" onclick="endQuiz()">End Quiz</button>
        </div>
      </div>

      <div class="question-card">
        <div class="question-num">Question ${idx + 1}</div>
        <div class="question-text">${q.q}</div>
        <div class="options-list">
          ${q.options.map((opt, i) => {
            let cls = '';
            if (answered !== null) {
              if (i === q.answer) cls = 'correct';
              else if (i === answered) cls = 'wrong';
            } else if (answered === i) cls = 'selected';
            return `
              <button class="option-btn ${cls}"
                onclick="answerQuestion(${i})"
                ${answered !== null ? 'disabled' : ''}>
                <span class="option-letter">${'ABCD'[i]}</span>
                ${opt}
              </button>`;
          }).join('')}
        </div>

        <div class="explanation-box ${answered !== null && answered !== q.answer ? 'wrong-exp' : ''}"
          id="explanation" style="${answered !== null ? 'display:block' : 'display:none'}">
          💡 <strong>Explanation:</strong> ${q.explanation}
        </div>
      </div>

      <div class="flex-between">
        <button class="btn btn-ghost" onclick="prevQuestion()" ${idx === 0 ? 'disabled' : ''}>← Previous</button>
        ${idx < total - 1
          ? `<button class="btn btn-primary" onclick="nextQuestion()">Next →</button>`
          : `<button class="btn btn-accent" onclick="endQuiz()">Submit Quiz ✓</button>`
        }
      </div>
    </div>
  `;
}

function answerQuestion(choice) {
  if (STATE.quiz.answered[STATE.quiz.currentIdx] !== null) return;
  STATE.quiz.answered[STATE.quiz.currentIdx] = choice;
  const q = STATE.quiz.questions[STATE.quiz.currentIdx];
  if (choice === q.answer) STATE.quiz.score++;
  renderQuestion();
}

function nextQuestion() {
  if (STATE.quiz.currentIdx < STATE.quiz.questions.length - 1) {
    STATE.quiz.currentIdx++;
    renderQuestion();
  }
}

function prevQuestion() {
  if (STATE.quiz.currentIdx > 0) {
    STATE.quiz.currentIdx--;
    renderQuestion();
  }
}

function startTimer() {
  clearInterval(STATE.quiz.timer);
  STATE.quiz.timer = setInterval(() => {
    STATE.quiz.timeLeft--;
    const el = document.getElementById('quiz-timer');
    if (el) el.textContent = '⏱ ' + formatTime(STATE.quiz.timeLeft);
    if (STATE.quiz.timeLeft <= 0) { clearInterval(STATE.quiz.timer); endQuiz(); }
  }, 1000);
}

function endQuiz() {
  clearInterval(STATE.quiz.timer);
  STATE.quiz.active = false;
  const total = STATE.quiz.questions.length;
  const score = STATE.quiz.score;
  const pct = Math.round((score / total) * 100);
  const unanswered = STATE.quiz.answered.filter(a => a === null).length;
  const wrong = total - score - unanswered;

  const history = JSON.parse(localStorage.getItem('upsc_quiz_history') || '[]');
  history.push({
    category: CATEGORIES.find(c => c.id === STATE.quiz.category)?.name || STATE.quiz.category,
    score, total, pct,
    date: new Date().toLocaleDateString('en-IN')
  });
  if (history.length > 50) history.shift();
  localStorage.setItem('upsc_quiz_history', JSON.stringify(history));
  renderDashboard();

  const msg = pct >= 80 ? '🏆 Excellent! Keep it up!' :
    pct >= 60 ? '👍 Good effort! Review the mistakes.' :
    pct >= 40 ? '📖 Keep practicing!' :
    '💪 Need more preparation. Don\'t give up!';

  const container = document.getElementById('quiz-container');
  container.innerHTML = `
    <div class="quiz-container">
      <div class="card result-card">
        <div class="result-score">${pct}%</div>
        <div class="result-label">Score</div>
        <div class="result-message">${msg}</div>
        <div class="result-breakdown">
          <div class="result-stat">
            <div class="result-stat-val" style="color:var(--success)">✅ ${score}</div>
            <div class="result-stat-lbl">Correct</div>
          </div>
          <div class="result-stat">
            <div class="result-stat-val" style="color:var(--danger)">❌ ${wrong}</div>
            <div class="result-stat-lbl">Wrong</div>
          </div>
          <div class="result-stat">
            <div class="result-stat-val" style="color:var(--text-muted)">⬜ ${unanswered}</div>
            <div class="result-stat-lbl">Unattempted</div>
          </div>
        </div>
        <div class="mt-20 flex-center gap-8" style="justify-content:center">
          <button class="btn btn-primary" onclick="renderQuizHome()">New Quiz</button>
          <button class="btn btn-ghost" onclick="reviewAnswers()">Review Answers</button>
        </div>
      </div>
    </div>
  `;
}

function reviewAnswers() {
  STATE.quiz.reviewing = true;
  STATE.quiz.currentIdx = 0;
  renderQuestion();
}

/* ===== CURRENT AFFAIRS ===== */
const CURRENT_AFFAIRS = [
  {
    date: "Jun 7",
    headline: "India's Unemployment Rate Falls to 7.2% in May 2026",
    detail: "CMIE data shows urban unemployment dipped, driven by manufacturing and services sector growth. Rural employment remains stable with MGNREGS absorption.",
    tags: ["Economy", "Employment"],
    syllabus: "GS-3"
  },
  {
    date: "Jun 6",
    headline: "Supreme Court Upholds PMLA Provisions on Bail",
    detail: "SC upheld twin conditions under Prevention of Money Laundering Act (PMLA) for bail, reaffirming the Vijay Madanlal Choudhary ruling.",
    tags: ["Polity", "Judiciary", "GS-2"],
    syllabus: "GS-2"
  },
  {
    date: "Jun 5",
    headline: "World Environment Day: India Pledges Net Zero by 2070",
    detail: "On World Environment Day (June 5), India reaffirmed its Nationally Determined Contributions (NDCs) under Paris Agreement, targeting 500 GW renewable energy by 2030.",
    tags: ["Environment", "International"],
    syllabus: "GS-3"
  },
  {
    date: "Jun 4",
    headline: "RBI's Monetary Policy: Repo Rate Kept Unchanged",
    detail: "RBI MPC unanimously kept repo rate at 6.25%, maintaining 'accommodative' stance while monitoring global volatility and domestic inflation at 4.8%.",
    tags: ["Economy", "Banking"],
    syllabus: "GS-3"
  },
  {
    date: "Jun 3",
    headline: "India Launches Mission Gaganyaan Crew Announcement",
    detail: "ISRO announces selected astronauts for India's first human spaceflight mission. Four IAF pilots selected after training in Russia and indigenous training at ISRO.",
    tags: ["Science & Tech", "Space"],
    syllabus: "GS-3"
  },
  {
    date: "Jun 2",
    headline: "Cabinet Approves National Education Policy Implementation Fund",
    detail: "Union Cabinet approves ₹1.2 lakh crore fund for NEP 2020 implementation over 5 years, focusing on foundational literacy, multidisciplinary education, and research.",
    tags: ["Education", "Governance"],
    syllabus: "GS-2"
  },
  {
    date: "Jun 1",
    headline: "Caste Census Data: Bihar Model Referenced in National Debate",
    detail: "The Parliament sees heated debate on national caste census following Bihar's successful enumeration. OBC representation in public employment is central concern.",
    tags: ["Social Issues", "Polity"],
    syllabus: "GS-1/2"
  },
  {
    date: "May 31",
    headline: "India Signs 10-Year Defence Pact with France",
    detail: "India-France sign 10-year strategic defence partnership covering submarine tech, jet engines, and space cooperation. Follows Modi-Macron bilateral meeting in Paris.",
    tags: ["International Relations", "Defence"],
    syllabus: "GS-2"
  },
  {
    date: "May 30",
    headline: "PM-KISAN 20th Installment Released: ₹2000 to 9.26 cr Farmers",
    detail: "PM-KISAN 20th installment disbursed directly to farmer accounts via DBT. Since 2019 launch, over ₹3.25 lakh crore transferred to farming families.",
    tags: ["Agriculture", "Government Scheme"],
    syllabus: "GS-3"
  },
  {
    date: "May 29",
    headline: "National Tiger Conservation Authority Reports Record 3,682 Tigers",
    detail: "India's tiger population reaches all-time high of 3,682 as per 2024 census, making India home to 75% of world's wild tigers. Project Tiger celebrates 51 years.",
    tags: ["Environment", "Biodiversity"],
    syllabus: "GS-3"
  }
];

function renderCurrentAffairs() {
  const container = document.getElementById('ca-container');
  container.innerHTML = CURRENT_AFFAIRS.map(ca => `
    <div class="ca-item">
      <div class="ca-date">${ca.date}<br><span class="badge badge-gray">${ca.syllabus}</span></div>
      <div class="ca-content">
        <div class="ca-headline">${ca.headline}</div>
        <div class="ca-detail">${ca.detail}</div>
        <div class="ca-tags">${ca.tags.map(t => `<span class="badge badge-blue">${t}</span>`).join('')}</div>
      </div>
    </div>
  `).join('');
}

/* ===== SYLLABUS ===== */
const SYLLABUS_DATA = [
  {
    name: "General Studies Paper I – History, Geography, Society",
    topics: [
      "Ancient Indian History – Indus Valley, Vedic Age",
      "Mauryan & Post-Mauryan Period",
      "Gupta Empire & Classical Age",
      "Medieval India – Delhi Sultanate",
      "Mughal Empire & Vijayanagara",
      "Modern India – British Rule & Resistance",
      "Indian National Movement – Phases",
      "Post-Independence India",
      "World History – Colonialism, World Wars",
      "Indian Society – Diversity, Women's Issues",
      "Urbanization & Globalization Effects",
      "Physical Geography – Geomorphology",
      "Climatology & Oceanography",
      "Indian Geography – Physical Features",
      "Agriculture & Resources",
      "Disaster Management"
    ]
  },
  {
    name: "General Studies Paper II – Polity, Governance, IR",
    topics: [
      "Indian Constitution – Historical Background",
      "Fundamental Rights & Duties",
      "DPSP & Preamble",
      "Parliament & State Legislatures",
      "Executive – President, PM, Council of Ministers",
      "Judiciary – Supreme Court, High Courts",
      "Federalism & Centre-State Relations",
      "Local Governance – 73rd & 74th Amendments",
      "Constitutional Bodies (CAG, EC, UPSC etc.)",
      "Government Policies & Schemes",
      "Social Justice & Rights Issues",
      "International Relations – Bilateral",
      "India & its Neighbourhood",
      "International Organizations (UN, WTO, IMF etc.)",
      "Governance & Transparency Issues"
    ]
  },
  {
    name: "General Studies Paper III – Economy, Environment, Tech",
    topics: [
      "Indian Economy – Planning, Growth",
      "Agriculture & Food Security",
      "Industry & Services Sector",
      "Infrastructure – Energy, Ports, Roads",
      "Investment Models & PPP",
      "Budget, Taxation & Fiscal Policy",
      "Monetary Policy & RBI",
      "External Sector – Trade, BOP, WTO",
      "Science & Technology – Space, Nuclear",
      "IT, Biotechnology & IPR",
      "Cybersecurity & Digital India",
      "Environment – Biodiversity",
      "Climate Change & International Agreements",
      "Disaster Management",
      "Internal Security – Extremism",
      "Border Management & Challenges"
    ]
  },
  {
    name: "General Studies Paper IV – Ethics",
    topics: [
      "Ethics – Definitions, Determinants",
      "Human Values & Moral Thinkers",
      "Attitude & Aptitude",
      "Emotional Intelligence",
      "Ethics in Public Administration",
      "Probity in Governance",
      "Case Studies – Administrative Ethics",
      "Philosophical Concepts – Aristotle, Kant etc."
    ]
  },
  {
    name: "CSAT – Paper II",
    topics: [
      "Comprehension",
      "Logical Reasoning & Analytical Ability",
      "Data Interpretation",
      "Decision Making",
      "Mental Ability",
      "Mathematics – Basic Numeracy"
    ]
  }
];

function renderSyllabus() {
  const container = document.getElementById('syllabus-container');
  container.innerHTML = SYLLABUS_DATA.map((cat, ci) => {
    const done = cat.topics.filter(t => STATE.syllabus[`${ci}-${t}`] === 'done').length;
    const inProg = cat.topics.filter(t => STATE.syllabus[`${ci}-${t}`] === 'progress').length;
    const pct = Math.round((done / cat.topics.length) * 100);

    return `
      <div class="syllabus-category">
        <div class="syllabus-cat-header" onclick="toggleSyllabusSection(${ci})">
          <div>
            <div class="syllabus-cat-name">${cat.name}</div>
            <div class="text-sm text-muted mt-4">${done}/${cat.topics.length} completed &nbsp;|&nbsp; ${inProg} in progress</div>
          </div>
          <div style="display:flex;align-items:center;gap:12px">
            <span class="badge badge-${pct >= 80 ? 'green' : pct >= 50 ? 'orange' : 'blue'}">${pct}%</span>
            <span id="syllabus-toggle-${ci}">▼</span>
          </div>
        </div>
        <div class="progress-bar mb-16"><div class="progress-fill ${pct >= 80 ? 'green' : pct >= 50 ? 'orange' : ''}" style="width:${pct}%"></div></div>
        <div class="syllabus-topics" id="syllabus-topics-${ci}">
          ${cat.topics.map(topic => {
            const key = `${ci}-${topic}`;
            const status = STATE.syllabus[key] || 'not-started';
            return `
              <div class="topic-item" onclick="cycleTopic('${key.replace(/'/g, "\\'")}', ${ci})">
                <div class="topic-check ${status === 'done' ? 'done' : status === 'progress' ? 'in-progress' : ''}">
                  ${status === 'done' ? '✓' : status === 'progress' ? '→' : ''}
                </div>
                <div class="topic-name">${topic}</div>
                <div class="topic-status">${status === 'done' ? '✅ Done' : status === 'progress' ? '🔄 In Progress' : '⬜ Not Started'}</div>
              </div>`;
          }).join('')}
        </div>
      </div>
    `;
  }).join('');
}

function toggleSyllabusSection(ci) {
  const el = document.getElementById(`syllabus-topics-${ci}`);
  const toggle = document.getElementById(`syllabus-toggle-${ci}`);
  if (el.style.display === 'none') {
    el.style.display = '';
    toggle.textContent = '▼';
  } else {
    el.style.display = 'none';
    toggle.textContent = '▶';
  }
}

function cycleTopic(key, catIdx) {
  const current = STATE.syllabus[key] || 'not-started';
  const next = current === 'not-started' ? 'progress' : current === 'progress' ? 'done' : 'not-started';
  STATE.syllabus[key] = next;
  localStorage.setItem('upsc_syllabus', JSON.stringify(STATE.syllabus));
  renderSyllabus();
  renderDashboard();
}

/* ===== NOTES ===== */
const NOTE_SECTIONS = [
  'History – Ancient India',
  'History – Medieval India',
  'History – Modern India',
  'Geography – Physical',
  'Geography – Indian',
  'Polity – Constitutional',
  'Polity – Governance',
  'Economy – Basics',
  'Economy – Current Issues',
  'Environment',
  'Science & Tech',
  'Current Affairs – Monthly',
  'Mains – Essay Ideas',
  'Interview Prep'
];

function renderNotes() {
  const container = document.getElementById('notes-container');
  container.innerHTML = `
    <div class="grid-2">
      <div>
        <div class="card-title mb-16">Note Sections</div>
        ${NOTE_SECTIONS.map((s, i) => `
          <div class="topic-item" onclick="openNote('${s.replace(/'/g, "\\'")}', ${i})" id="note-sec-${i}">
            <div class="topic-check" style="${STATE.notes[s] ? 'background:var(--primary);border-color:var(--primary)' : ''}">
              ${STATE.notes[s] ? '✓' : ''}
            </div>
            <div class="topic-name">${s}</div>
          </div>
        `).join('')}
      </div>
      <div>
        <div id="note-editor-area">
          <div class="card" style="text-align:center;padding:40px">
            <div style="font-size:2rem">📝</div>
            <div class="mt-8 text-muted">Select a section to write notes</div>
          </div>
        </div>
      </div>
    </div>
  `;
}

function openNote(section, idx) {
  document.querySelectorAll('[id^="note-sec-"]').forEach(el => el.style.background = '');
  document.getElementById(`note-sec-${idx}`).style.background = 'var(--bg)';

  document.getElementById('note-editor-area').innerHTML = `
    <div class="card">
      <div class="card-header">
        <div class="card-title">${section}</div>
        <button class="btn btn-primary btn-sm" onclick="saveNote('${section.replace(/'/g, "\\'")}')">Save Notes</button>
      </div>
      <textarea class="notes-area" id="note-text" style="min-height:400px"
        placeholder="Write structured notes here...

Key Points:
•
•

Dates to Remember:


Important Terms:


Connections to Other Topics:

">${STATE.notes[section] || ''}</textarea>
      <div class="mt-8 text-sm text-muted">Last edited: ${STATE.notes[section + '_time'] || 'Never'}</div>
    </div>
  `;
}

function saveNote(section) {
  const text = document.getElementById('note-text').value;
  STATE.notes[section] = text;
  STATE.notes[section + '_time'] = new Date().toLocaleString('en-IN');
  localStorage.setItem('upsc_notes', JSON.stringify(STATE.notes));
  showToast('Notes saved!');
  renderNotes();
}

/* ===== MAINS PRACTICE ===== */
const MAINS_QUESTIONS = [
  { paper: "GS-1", q: "Examine the causes and consequences of the Revolt of 1857. How did it reshape British colonial policy in India?", marks: 20, time: "15 min" },
  { paper: "GS-1", q: "What is the significance of 'Demographic Dividend' for India? What steps are needed to reap its benefits?", marks: 10, time: "7 min" },
  { paper: "GS-2", q: "Analyze the role of the Supreme Court in upholding federalism in India with reference to recent judgments.", marks: 15, time: "10 min" },
  { paper: "GS-2", q: "India's Neighbourhood First Policy has yielded mixed results. Critically examine with examples.", marks: 20, time: "15 min" },
  { paper: "GS-3", q: "What are the challenges in doubling farmers' income by 2022? Suggest measures for sustainable agricultural growth.", marks: 20, time: "15 min" },
  { paper: "GS-3", q: "Discuss the significance of India's space program from the perspective of national security and economic development.", marks: 15, time: "10 min" },
  { paper: "GS-4", q: "What is 'Conflict of Interest' in public service? Discuss with examples how it can be managed.", marks: 10, time: "7 min" },
  { paper: "Essay", q: "Reforms are not made by cowards.", marks: 250, time: "90 min" }
];

function renderMainsPractice() {
  const container = document.getElementById('mains-container');
  const savedAnswers = JSON.parse(localStorage.getItem('upsc_mains_answers') || '{}');

  container.innerHTML = `
    <div class="mb-16">
      <div class="card" style="background:linear-gradient(135deg,#1a237e,#283593);color:white">
        <div style="font-size:0.85rem;opacity:0.8">MAINS ANSWER WRITING TIP</div>
        <div class="mt-8" style="font-size:0.95rem;line-height:1.6">
          Structure every answer: <strong>Introduction → Body (with subheadings) → Conclusion</strong><br>
          For 10-mark: ~150 words | For 15-mark: ~200-250 words | For 20-mark: ~250-300 words
        </div>
      </div>
    </div>

    <div class="tabs">
      ${['GS-1','GS-2','GS-3','GS-4','Essay'].map((p,i) => `
        <div class="tab ${i===0?'active':''}" onclick="switchMainsTab('${p}', this)">${p}</div>
      `).join('')}
    </div>

    ${['GS-1','GS-2','GS-3','GS-4','Essay'].map((paper, pi) => `
      <div class="tab-panel ${pi===0?'active':''}" id="mains-tab-${paper}">
        ${MAINS_QUESTIONS.filter(q => q.paper === paper).map((q, qi) => {
          const key = paper + qi;
          return `
            <div class="card mb-16">
              <div class="flex-between mb-16">
                <span class="badge badge-blue">${paper}</span>
                <span class="badge badge-orange">${q.marks} Marks | ${q.time}</span>
              </div>
              <div style="font-size:1rem;font-weight:500;line-height:1.5;margin-bottom:16px">${q.q}</div>
              <div class="answer-template mb-16">
                <strong>Answer Template:</strong><br>
                <strong>Introduction:</strong> (2-3 lines – context setting)<br>
                <strong>Body:</strong> Main arguments with evidence<br>
                <strong>Conclusion:</strong> Way forward / balanced view
              </div>
              <textarea class="notes-area" style="min-height:160px"
                placeholder="Write your answer here..."
                onchange="saveMainsAnswer('${key}', this.value)"
              >${savedAnswers[key] || ''}</textarea>
              <div class="mt-8 flex-between">
                <span class="text-sm text-muted">Word count: <span id="wc-${key}">0</span></span>
                <button class="btn btn-primary btn-sm" onclick="saveMainsAnswer('${key}', document.querySelector('#mains-tab-${paper} textarea:nth-of-type(${qi+1})').value)">Save</button>
              </div>
            </div>`;
        }).join('')}
      </div>
    `).join('')}
  `;
}

function switchMainsTab(paper, el) {
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.tab-panel').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
  document.getElementById('mains-tab-' + paper)?.classList.add('active');
}

function saveMainsAnswer(key, val) {
  const saved = JSON.parse(localStorage.getItem('upsc_mains_answers') || '{}');
  saved[key] = val;
  localStorage.setItem('upsc_mains_answers', JSON.stringify(saved));
  showToast('Answer saved!');
}

/* ===== RESOURCES ===== */
function renderResources() {
  const container = document.getElementById('resources-container');
  container.innerHTML = `
    <div class="grid-2">
      <div class="card">
        <div class="card-title mb-16">📚 Standard Books</div>
        ${[
          ['History', 'Spectrum Modern India, NCERT 6-12, Bipan Chandra'],
          ['Geography', 'NCERT 11-12, Goh Cheng Leong, Orient Blackswan Atlas'],
          ['Polity', 'M. Laxmikanth Indian Polity, DD Basu'],
          ['Economy', 'Ramesh Singh, Economic Survey, NCERT 11-12'],
          ['Environment', 'Shankar IAS Environment, NCERT Biology'],
          ['Science & Tech', 'NCERT 6-10, Current Affairs based reading'],
          ['Ethics (GS-4)', 'Lexicon for Ethics, Subba Rao Notes'],
          ['Current Affairs', 'The Hindu daily, Yojana, Kurukshetra']
        ].map(([sub, book]) => `
          <div class="topic-item" style="cursor:default">
            <div style="font-weight:600;min-width:120px;font-size:0.85rem">${sub}</div>
            <div class="text-sm text-muted">${book}</div>
          </div>
        `).join('')}
      </div>

      <div class="card">
        <div class="card-title mb-16">🌐 Online Resources</div>
        ${[
          ['The Hindu', 'https://www.thehindu.com', 'Daily editorials & news'],
          ['PIB India', 'https://pib.gov.in', 'Government press releases'],
          ['PRS India', 'https://prsindia.org', 'Parliament bill analysis'],
          ['RSTV/Sansad TV', 'https://sansad.in', 'Parliamentary debates'],
          ['Vision IAS', 'https://visionias.in', 'PT365, Mains 365'],
          ['Insights on India', 'https://insightsonindia.com', 'Secure Initiatives'],
          ['ForumIAS', 'https://forumias.com', 'Answer writing, UPSC community'],
          ['UPSC Official', 'https://upsc.gov.in', 'Syllabus, previous papers']
        ].map(([name, url, desc]) => `
          <div class="topic-item">
            <div style="flex:1">
              <div style="font-weight:600;font-size:0.85rem">${name}</div>
              <div class="text-sm text-muted">${desc}</div>
            </div>
            <a href="${url}" target="_blank" rel="noopener" class="btn btn-ghost btn-sm">Open →</a>
          </div>
        `).join('')}
      </div>

      <div class="card">
        <div class="card-title mb-16">📅 Study Schedule Template</div>
        ${[
          ['5:30 AM', 'Wake up, Newspaper (The Hindu) – 1 hour'],
          ['7:00 AM', 'Current Affairs notes making'],
          ['8:00 AM', 'Breakfast + Short break'],
          ['9:00 AM', 'GS Subject Study (rotate daily)'],
          ['1:00 PM', 'Lunch + Rest'],
          ['2:30 PM', 'Optional Subject / Previous Year Papers'],
          ['5:00 PM', 'Break + Walk'],
          ['6:00 PM', 'Answer writing practice'],
          ['8:00 PM', 'Revision of today\'s topics'],
          ['9:30 PM', 'Quiz / Light reading'],
          ['10:30 PM', 'Sleep – maintain 7-8 hrs']
        ].map(([time, activity]) => `
          <div class="topic-item" style="cursor:default">
            <div style="font-weight:600;min-width:80px;font-size:0.82rem;color:var(--primary)">${time}</div>
            <div class="text-sm">${activity}</div>
          </div>
        `).join('')}
      </div>

      <div class="card">
        <div class="card-title mb-16">📊 Previous Year Papers</div>
        ${[
          ['UPSC Prelims 2024', 'GS Paper I & II (CSAT)'],
          ['UPSC Mains 2024', 'GS 1, 2, 3, 4 + Essay'],
          ['UPSC Prelims 2023', 'GS Paper I & II'],
          ['UPSC Mains 2023', 'GS 1, 2, 3, 4 + Essay'],
          ['UPSC Prelims 2022', 'GS Paper I & II'],
          ['UPSC Mains 2022', 'GS 1, 2, 3, 4 + Essay']
        ].map(([year, papers]) => `
          <div class="topic-item">
            <div style="flex:1">
              <div style="font-weight:600;font-size:0.85rem">${year}</div>
              <div class="text-sm text-muted">${papers}</div>
            </div>
            <a href="https://upsc.gov.in/examinations/previous-question-papers"
              target="_blank" rel="noopener" class="btn btn-primary btn-sm">Download</a>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

/* ===== HELPERS ===== */
function formatDate(str) {
  return new Date(str).toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
}

function formatTime(seconds) {
  const m = Math.floor(seconds / 60).toString().padStart(2, '0');
  const s = (seconds % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
}

function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2500);
}
