let teams = [];
let totalQuestions = 25;
let answeredCount = 0;
let currentTeamIndex = 0;
let timerInterval;
let timeLeft = 30;

// 5 kategorií × 5 otázek (ekonomické téma)
const questionsData = [
  // FINANCE
  { category: "Finance", question: "Co je inflace?", answers: ["Růst cenové hladiny", "Pokles cen", "Zvýšení úrokových sazeb"], correct: 0 },
  { category: "Finance", question: "Co znamená zkratka ČNB?", answers: ["Česká národní banka", "Centrální národní banka", "Československá národní burza"], correct: 0 },
  { category: "Finance", question: "K čemu slouží úrok?", answers: ["Odměna za půjčení peněz", "Poplatek za vedení účtu", "Daň z příjmu"], correct: 0 },
  { category: "Finance", question: "Co znamená pojem likvidita?", answers: ["Schopnost rychle přeměnit majetek na hotovost", "Míra zdanění příjmu", "Výše úroku"], correct: 0 },
  { category: "Finance", question: "Kdy je rozpočet vyrovnaný?", answers: ["Příjmy se rovnají výdajům", "Příjmy jsou vyšší než výdaje", "Výdaje převyšují příjmy"], correct: 0 },

  // PODNIKÁNÍ
  { category: "Podnikání", question: "Kdo je podnikatel?", answers: ["Osoba, která podniká za účelem zisku", "Zaměstnanec firmy", "Úředník na úřadě"], correct: 0 },
  { category: "Podnikání", question: "Co je IČO?", answers: ["Identifikační číslo organizace", "Interní číslo obchodu", "Individuální ceník obchodníka"], correct: 0 },
  { category: "Podnikání", question: "K čemu slouží faktura?", answers: ["Doklad o prodeji zboží nebo služby", "Smlouva o zaměstnání", "Potvrzení o přijetí do školy"], correct: 0 },
  { category: "Podnikání", question: "Jaký je hlavní cíl podnikání?", answers: ["Dosahovat zisku", "Pomáhat konkurenci", "Zvyšovat daně"], correct: 0 },
  { category: "Podnikání", question: "Co je živnost?", answers: ["Soustavná výdělečná činnost", "Nezisková organizace", "Příležitostný přivýdělek"], correct: 0 },

  // MAKROEKONOMIE
  { category: "Makroekonomie", question: "Co měří HDP?", answers: ["Hospodářský výkon země", "Počet obyvatel", "Výši inflace"], correct: 0 },
  { category: "Makroekonomie", question: "Kdo stanovuje úrokové sazby v ČR?", answers: ["Česká národní banka", "Ministerstvo financí", "Evropská komise"], correct: 0 },
  { category: "Makroekonomie", question: "Jak se nazývá dlouhodobý pokles ekonomiky?", answers: ["Recese", "Inflace", "Deflace"], correct: 0 },
  { category: "Makroekonomie", question: "Jak se nazývá období hospodářského růstu?", answers: ["Expanze", "Recese", "Krizová fáze"], correct: 0 },
  { category: "Makroekonomie", question: "K čemu slouží státní rozpočet?", answers: ["Plán příjmů a výdajů státu", "Daňový zákon", "Účetní uzávěrka"], correct: 0 },

  // DANĚ
  { category: "Daně", question: "Co znamená zkratka DPH?", answers: ["Daň z přidané hodnoty", "Daň z příjmu", "Daň z podnikání"], correct: 0 },
  { category: "Daně", question: "Kdo platí daň z příjmu fyzických osob?", answers: ["Občané", "Firmy", "Banka"], correct: 0 },
  { category: "Daně", question: "Jaká je základní sazba DPH v ČR (2025)?", answers: ["21 %", "15 %", "10 %"], correct: 0 },
  { category: "Daně", question: "K čemu slouží daňové přiznání?", answers: ["K vyčíslení a přiznání daně", "K žádosti o dotaci", "K nákupu zboží"], correct: 0 },
  { category: "Daně", question: "Kdo vybírá daně?", answers: ["Finanční úřad", "Soud", "Pojišťovna"], correct: 0 },

  // INVESTICE
  { category: "Investice", question: "Co je akcie?", answers: ["Podíl na vlastnictví firmy", "Státní dluhopis", "Pojištění"], correct: 0 },
  { category: "Investice", question: "Která investice je nejméně riziková?", answers: ["Spořicí účet", "Akcie", "Kryptoměna"], correct: 0 },
  { category: "Investice", question: "Co znamená diverzifikace?", answers: ["Rozložení rizika mezi více investic", "Soustředění na jednu investici", "Zvýšení úrokové míry"], correct: 0 },
  { category: "Investice", question: "Kdo spravuje podílové fondy?", answers: ["Investiční společnost", "Státní úřad", "Obchodník s cennými papíry"], correct: 0 },
  { category: "Investice", question: "Co je dividendový výnos?", answers: ["Podíl ze zisku firmy vyplacený akcionářům", "Výše inflace", "Ztráta na akcii"], correct: 0 },
];

// === FUNKCE ===

function startGame() {
  const count = parseInt(document.getElementById('team-count').value);
  teams = Array.from({ length: count }, (_, i) => ({ id: i + 1, score: 0 }));
  answeredCount = 0;
  currentTeamIndex = 0;

  renderScoreboard();
  generateBoard();
}

function renderScoreboard() {
  const board = document.getElementById('scoreboard');
  board.innerHTML = '';
  teams.forEach((t, i) => {
    const div = document.createElement('div');
    div.className = 'team';
    if (i === currentTeamIndex) div.style.border = '2px solid #1e40af';
    div.id = `team-${t.id}`;
    div.innerText = `Tým ${t.id}: ${t.score} bodů`;
    board.appendChild(div);
  });
}

function generateBoard() {
  const board = document.getElementById('game-board');
  board.innerHTML = '';

  const categories = ["Finance", "Podnikání", "Makroekonomie", "Daně", "Investice"];
  const points = [100, 200, 300, 400, 500];

  categories.forEach(cat => {
    const div = document.createElement('div');
    div.className = 'category';
    div.innerText = cat;
    board.appendChild(div);
  });

  for (let i = 0; i < 5; i++) {
    categories.forEach((cat) => {
      const div = document.createElement('div');
      div.className = 'question';
      div.innerText = points[i];
      div.dataset.points = points[i];
      div.dataset.category = cat;
      div.onclick = () => openQuestion(cat, points[i], div);
      board.appendChild(div);
    });
  }
}

function openQuestion(category, points, element) {
  element.onclick = null;
  element.style.background = '#9ca3af';
  element.innerText = '—';
  answeredCount++;

  const modal = document.getElementById('question-modal');
  const q = getQuestion(category, points);
  if (!q) return;

  document.getElementById('modal-question').innerText = `${q.question} (${points} bodů)`;
  const answersDiv = document.getElementById('modal-answers');
  answersDiv.innerHTML = '';

  q.answers.forEach((ans, index) => {
    const btn = document.createElement('button');
    btn.innerText = ans;
    btn.onclick = () => checkAnswer(index === q.correct, points);
    answersDiv.appendChild(btn);
  });

  const feedback = document.createElement('div');
  feedback.id = 'feedback';
  feedback.style.marginTop = '10px';
  answersDiv.appendChild(feedback);

  // přidáme časovač
  const timerDiv = document.createElement('div');
  timerDiv.id = 'timer';
  timerDiv.style.marginTop = '15px';
  timerDiv.style.fontWeight = 'bold';
  timerDiv.innerText = `⏳ Čas: 30 s`;
  answersDiv.appendChild(timerDiv);

  startTimer(points);

  modal.style.display = 'flex';
}

function getQuestion(category, points) {
  const available = questionsData.filter(q => q.category === category);
  return available[(points / 100 - 1) % available.length];
}

function startTimer(points) {
  timeLeft = 30;
  clearInterval(timerInterval);

  timerInterval = setInterval(() => {
    const timer = document.getElementById('timer');
    if (!timer) return;
    timeLeft--;
    timer.innerText = `⏳ Čas: ${timeLeft} s`;

    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      handleTimeout(points);
    }
  }, 1000);
}

function handleTimeout(points) {
  const feedback = document.getElementById('feedback');
  feedback.innerText = "⏰ Čas vypršel! Tým ztrácí body.";
  feedback.style.color = "red";

  const activeTeam = teams[currentTeamIndex];
  activeTeam.score -= points;
  renderScoreboard();

  setTimeout(() => {
    closeModal();
    nextTeam();
    if (answeredCount === totalQuestions) announceWinner();
  }, 3000);
}

function checkAnswer(isCorrect, points) {
  clearInterval(timerInterval);

  const activeTeam = teams[currentTeamIndex];
  const feedback = document.getElementById('feedback');
  feedback.innerText = isCorrect ? "✅ Správně!" : "❌ Špatně!";
  feedback.style.color = isCorrect ? "green" : "red";

  if (isCorrect) {
    activeTeam.score += points;
  } else {
    activeTeam.score -= points;
  }

  renderScoreboard();

  setTimeout(() => {
    closeModal();
    nextTeam();
    if (answeredCount === totalQuestions) announceWinner();
  }, 3000);
}

function nextTeam() {
  currentTeamIndex = (currentTeamIndex + 1) % teams.length;
  renderScoreboard();
}

function closeModal() {
  clearInterval(timerInterval);
  document.getElementById('question-modal').style.display = 'none';
}

function announceWinner() {
  const maxScore = Math.max(...teams.map(t => t.score));
  const winners = teams.filter(t => t.score === maxScore).map(t => `Tým ${t.id}`).join(', ');
  const modal = document.getElementById('question-modal');
  document.getElementById('modal-question').innerText = `🎉 Gratulujeme! Vyhrává ${winners} s ${maxScore} body!`;
  document.getElementById('modal-answers').innerHTML = '<button onclick="startGame()">Hrát znovu</button>';
  modal.style.display = 'flex';
}
