// 선택지 정보
const CHOICES = {
  scissors: { name: "가위", emoji: "✌️", beats: "paper" },
  rock:     { name: "바위", emoji: "✊", beats: "scissors" },
  paper:    { name: "보",   emoji: "✋", beats: "rock" },
};

// 점수
let playerScore = 0;
let computerScore = 0;
let drawScore = 0;
let round = 0;

// HTML 요소 가져오기
const playerHandEl = document.getElementById("player-hand");
const computerHandEl = document.getElementById("computer-hand");
const resultEl = document.getElementById("result");
const playerScoreEl = document.getElementById("player-score");
const computerScoreEl = document.getElementById("computer-score");
const drawScoreEl = document.getElementById("draw-score");
const historyEl = document.getElementById("history");
const buttons = document.querySelectorAll(".choice");
const resetBtn = document.getElementById("reset");

// 컴퓨터가 무작위로 선택
function getComputerChoice() {
  const keys = Object.keys(CHOICES);
  const randomIndex = Math.floor(Math.random() * keys.length);
  return keys[randomIndex];
}

// 승패 판정: "win" | "lose" | "draw"
function getResult(player, computer) {
  if (player === computer) return "draw";
  if (CHOICES[player].beats === computer) return "win";
  return "lose";
}

// 게임 한 판 진행
function play(playerChoice) {
  const computerChoice = getComputerChoice();

  // 버튼 잠시 비활성화 + 흔드는 애니메이션
  buttons.forEach((btn) => (btn.disabled = true));
  playerHandEl.textContent = "✊";
  computerHandEl.textContent = "✊";
  playerHandEl.classList.add("shake");
  computerHandEl.classList.add("shake");
  resultEl.textContent = "가위... 바위... 보!";
  resultEl.className = "result";

  setTimeout(() => {
    playerHandEl.classList.remove("shake");
    computerHandEl.classList.remove("shake");

    playerHandEl.textContent = CHOICES[playerChoice].emoji;
    computerHandEl.textContent = CHOICES[computerChoice].emoji;

    const result = getResult(playerChoice, computerChoice);
    showResult(result, playerChoice, computerChoice);

    buttons.forEach((btn) => (btn.disabled = false));
  }, 500);
}

// 결과 표시 및 점수 업데이트
function showResult(result, playerChoice, computerChoice) {
  round++;
  let message = "";

  if (result === "win") {
    playerScore++;
    message = "🎉 이겼습니다!";
  } else if (result === "lose") {
    computerScore++;
    message = "😢 졌습니다...";
  } else {
    drawScore++;
    message = "🤝 비겼습니다!";
  }

  resultEl.textContent = message;
  resultEl.className = "result " + result;

  playerScoreEl.textContent = playerScore;
  computerScoreEl.textContent = computerScore;
  drawScoreEl.textContent = drawScore;

  addHistory(result, playerChoice, computerChoice);
}

// 기록 추가 (최신 기록이 위에)
function addHistory(result, playerChoice, computerChoice) {
  const resultText = { win: "승", lose: "패", draw: "무" }[result];
  const li = document.createElement("li");
  li.textContent =
    `${round}회: 나 ${CHOICES[playerChoice].emoji} ${CHOICES[playerChoice].name} vs ` +
    `컴퓨터 ${CHOICES[computerChoice].emoji} ${CHOICES[computerChoice].name} → ${resultText}`;
  historyEl.prepend(li);
}

// 초기화
function resetGame() {
  playerScore = computerScore = drawScore = round = 0;
  playerScoreEl.textContent = 0;
  computerScoreEl.textContent = 0;
  drawScoreEl.textContent = 0;
  playerHandEl.textContent = "❔";
  computerHandEl.textContent = "❔";
  resultEl.textContent = "아래에서 하나를 선택하세요!";
  resultEl.className = "result";
  historyEl.innerHTML = "";
}

// 이벤트 연결
buttons.forEach((btn) => {
  btn.addEventListener("click", () => play(btn.dataset.choice));
});
resetBtn.addEventListener("click", resetGame);
