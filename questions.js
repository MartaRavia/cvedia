// SECTION: Questions (red tab, always last).
// QUESTIONS: each group = ["Group name", [["Question"], ["Question"], ...]]
// Edit the text between quotes. Keep commas and brackets as they are.
const QUESTIONS = [
  ["Budget and approvals", [
    ["What is the yearly marketing budget, and how is it split (programs, events, tools, partners, content)?"],
    ["How is spend approved: who signs off, at what thresholds, how long does it take?"]
  ]],
  ["Ownership and team", [
    ["Who owns partner relationships today: sales, a partner manager, leadership?"],
    ["Who reviews technical claims, and how fast?"]
  ]],
  ["Leads and sales", [
    ["How are leads handled today and who follows up?"],
    ["What is the current sales process and average cycle for partner-sourced vs. direct deals?"],
    ["Is there a partner program, deal registration or margin structure?"],
    ["Do we have win/loss notes or customer lists for interviews?"]
  ]],
  ["Goals and measurement", [
    ["What does success look like at 6 and 12 months (pipeline, leads, partner activation)?"],
    ["What are the top 3 markets or verticals leadership wants to grow?"]
  ]],
  ["Legal and AI", [
    ["Are there company rules on AI tools, customer data and call recording?"],
    ["Can we name competitors and customers in public content?"]
  ]]
];

let userQuestions = [];

function renderQuestions() {
  app.innerHTML = `<div class="qp"><h2 style="margin:0 0 4px">Questions I would ask in the first conversations</h2><div class="sub">Answers shape the budget, tools and priorities in this plan.</div>${QUESTIONS.map(g => `<div class="qg"><h4>${g[0]}</h4>${g[1].map(x => `<div class="qi">${x[0]}</div>`).join('')}</div>`).join('')}<div class="qg"><h4>Your additions</h4>${userQuestions.map(x => `<div class="qi">${x}</div>`).join('')}</div><div class="qadd"><input id="qin" placeholder="Add a question..."><button onclick="addQuestion()">Add</button></div></div>`;
}
function addQuestion() { const v = document.getElementById('qin').value.trim(); if (v) { userQuestions.push(v); renderQuestions(); } }
registerSection('questions', 'Questions', renderQuestions, 'q');
