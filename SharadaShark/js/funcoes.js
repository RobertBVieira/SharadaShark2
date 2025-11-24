// =========================
// 1. DADOS E VARIÁVEIS
// =========================

const QUESTIONS = [
  { q: "Qual é o maior planeta do Sistema Solar?", a: ["Terra","Júpiter","Saturno","Marte"], correct: 1 },
  { q: "Quantos continentes existem (modelo 6)?", a: ["5","6","7","8"], correct: 1 },
  { q: "Capital da França?", a: ["Londres","Berlim","Madri","Paris"], correct: 3 },
  { q: "Qual elemento químico é o O?", a: ["Ouro","Osmium","Oxigênio","Prata"], correct: 2 },
  { q: "Quem pintou a Mona Lisa?", a: ["Van Gogh","Picasso","Da Vinci","Michelangelo"], correct: 2 },
  { q: "Quanto é 7 x 8?", a: ["54","56","48","64"], correct: 1 }
];

let score = 0;
let index = 0;
let sharkDistance = 5; 
let isAnswering = false; // Para impedir clique duplo

// =========================
// 2. SELETORES DOM
// =========================

const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const scoreEl = document.getElementById("score");
const sharkStatusEl = document.getElementById("shark-status");
const feedbackEl = document.getElementById("feedback");

// Telas e overlays
const sharkAttackEl = document.getElementById("shark-attack");
const sharkImgEl = document.getElementById("shark");
const finalScoreEl = document.getElementById("final-score");
const gameOverScreenEl = document.getElementById("game-over-screen");
const restartBtn = document.getElementById("restart-btn");

// =========================
// 3. LÓGICA DO JOGO
// =========================

function updateUI(){
  scoreEl.textContent = "Pontos: " + score;
  sharkStatusEl.textContent = "Distância do Tubarão: " + sharkDistance + "m";
  
  // Muda cor se o tubarão estiver perto
  if(sharkDistance <= 2) {
    sharkStatusEl.style.color = "#ff4444";
  } else {
    sharkStatusEl.style.color = "#fff";
  }
}

function showQuestion(){
  if(index >= QUESTIONS.length){
    return winGame();
  }

  isAnswering = false;
  const q = QUESTIONS[index];
  questionEl.textContent = q.q;
  answersEl.innerHTML = "";
  feedbackEl.textContent = "";

  // Criar botões
  q.a.forEach((alt, i) => {
    const btn = document.createElement("button");
    btn.textContent = alt;
    btn.className = "btn"; // Importante para o CSS
    btn.onclick = () => checkAnswer(i, btn);
    answersEl.appendChild(btn);
  });
  
  updateUI();
}

function checkAnswer(selectedIndex, btnElement){
  if(isAnswering) return; // Evita múltiplos cliques
  isAnswering = true;

  const correctIndex = QUESTIONS[index].correct;
  const buttons = answersEl.querySelectorAll("button");

  // Travar botões
  buttons.forEach(b => b.disabled = true);

  if(selectedIndex === correctIndex){
    score++;
    feedbackEl.textContent = "✔ Boa! O tubarão ficou para trás.";
    feedbackEl.style.color = "#28a745";
    btnElement.classList.add("correct");
    
    // Recupera distância se acertar (opcional)
    if(sharkDistance < 5) sharkDistance++;
    
  } else {
    sharkDistance--;
    feedbackEl.textContent = "✘ Errou! O tubarão avançou!";
    feedbackEl.style.color = "#dc3545";
    btnElement.classList.add("incorrect");
    
    // Mostra qual era a correta
    buttons[correctIndex].classList.add("correct");
  }

  updateUI();

  // Delay antes da próxima ação
  setTimeout(() => {
    if(sharkDistance <= 0){
      triggerGameOver();
    } else {
      index++;
      showQuestion();
    }
  }, 1500);
}

// =========================
// 4. FIM DE JOGO
// =========================

function triggerGameOver(){
  // 1. Mostrar overlay preto
  sharkAttackEl.style.display = "flex";
  
  // 2. Animar tubarão subindo
  // Pequeno delay para o navegador processar o display:flex
  setTimeout(() => {
    sharkImgEl.classList.add("attacking");
  }, 50);

  // 3. Mostrar tela final depois do susto
  setTimeout(() => {
    gameOverScreenEl.style.display = "flex";
    finalScoreEl.textContent = score;
  }, 2000);
}

function winGame(){
  alert("🎉 Parabéns! Você sobreviveu a todas as perguntas. Pontuação: " + score);
  // Reiniciar
  resetGame();
}

function resetGame(){
  score = 0;
  index = 0;
  sharkDistance = 5;
  
  // Esconder telas de fim de jogo
  sharkAttackEl.style.display = "none";
  sharkImgEl.classList.remove("attacking");
  gameOverScreenEl.style.display = "none";
  
  // Reembaralhar (opcional, mas legal)
  QUESTIONS.sort(() => Math.random() - 0.5);
  
  showQuestion();
}

// Configurar botão de reiniciar
restartBtn.addEventListener("click", resetGame);

// Começar o jogo
resetGame();