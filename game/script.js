// 선택지 정보
const CHOICES = {
  scissors: { name: "가위", emoji: "✌️", beats: "paper" },
  rock:     { name: "바위", emoji: "✊", beats: "scissors" },
  paper:    { name: "보",   emoji: "✋", beats: "rock" },
};

// 점수 및 라운드 상태
let playerScore = 0;
let computerScore = 0;
let drawScore = 0;
let round = 0;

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

// window.onload를 사용해 문서 로드 후 이벤트 연결
window.onload = function () {
  // 문서 객체 선택
  const playerHandEl = document.getElementById("player-hand");
  const computerHandEl = document.getElementById("computer-hand");
  const resultEl = document.getElementById("result");
  const playerScoreEl = document.getElementById("player-score");
  const computerScoreEl = document.getElementById("computer-score");
  const drawScoreEl = document.getElementById("draw-score");
  const historyEl = document.getElementById("history");
  const buttons = document.querySelectorAll(".choice");
  const resetBtn = document.getElementById("reset");

  // 기록 추가 (최신 기록이 위에)
  function addHistory(result, playerChoice, computerChoice) {
    const resultText = { win: "승", lose: "패", draw: "무" }[result];
    const li = document.createElement("li");
    li.textContent =
      `${round}회: 나 ${CHOICES[playerChoice].emoji} ${CHOICES[playerChoice].name} vs ` +
      `컴퓨터 ${CHOICES[computerChoice].emoji} ${CHOICES[computerChoice].name} → ${resultText}`;
    historyEl.prepend(li);
  }

  // 결과 표시, 점수 및 스타일 조작
  function showResult(result, playerChoice, computerChoice) {
    round++;
    let message = "";

    if (result === "win") {
      playerScore++;
      message = "🎉 이겼습니다!";
      resultEl.style.color = "#2e9e4f";
      resultEl.style.backgroundColor = "#eafaf1";
    } else if (result === "lose") {
      computerScore++;
      message = "😢 졌습니다...";
      resultEl.style.color = "#d6334a";
      resultEl.style.backgroundColor = "#fdedec";
    } else {
      drawScore++;
      message = "🤝 비겼습니다!";
      resultEl.style.color = "#e09b00";
      resultEl.style.backgroundColor = "#fef9e7";
    }

    resultEl.textContent = message;
    playerScoreEl.textContent = playerScore;
    computerScoreEl.textContent = computerScore;
    drawScoreEl.textContent = drawScore;

    addHistory(result, playerChoice, computerChoice);
  }

  // 게임 한 판 진행
  function play(playerChoice) {
    const computerChoice = getComputerChoice();

    buttons.forEach(function (btn) {
      btn.disabled = true;
    });

    playerHandEl.textContent = "✊";
    computerHandEl.textContent = "✊";
    playerHandEl.classList.add("shake");
    computerHandEl.classList.add("shake");

    resultEl.textContent = "가위... 바위... 보!";
    resultEl.style.color = "#444";
    resultEl.style.backgroundColor = "transparent";

    setTimeout(function () {
      playerHandEl.classList.remove("shake");
      computerHandEl.classList.remove("shake");

      playerHandEl.textContent = CHOICES[playerChoice].emoji;
      computerHandEl.textContent = CHOICES[computerChoice].emoji;

      const result = getResult(playerChoice, computerChoice);
      showResult(result, playerChoice, computerChoice);

      buttons.forEach(function (btn) {
        btn.disabled = false;
      });
    }, 500);
  }

  // 초기화
  function resetGame() {
    playerScore = 0;
    computerScore = 0;
    drawScore = 0;
    round = 0;

    playerScoreEl.textContent = 0;
    computerScoreEl.textContent = 0;
    drawScoreEl.textContent = 0;
    playerHandEl.textContent = "❔";
    computerHandEl.textContent = "❔";
    resultEl.textContent = "아래에서 하나를 선택하세요!";
    resultEl.style.color = "#444";
    resultEl.style.backgroundColor = "transparent";
    historyEl.innerHTML = "";
  }

  // 선택 버튼에 마우스 이벤트(mouseover, mouseout) 및 클릭 이벤트(onclick) 연결
  for (let i = 0; i < buttons.length; i++) {
    // 마우스를 올렸을 때
    buttons[i].addEventListener("mouseover", function () {
      if (!this.disabled) {
        this.style.backgroundColor = "#f3f0ff";
      }
    });

    // 마우스가 벗어났을 때
    buttons[i].addEventListener("mouseout", function () {
      this.style.backgroundColor = "#fff";
    });

    // 클릭했을 때 (고전 이벤트 모델)
    buttons[i].onclick = function () {
      let playerChoice = this.getAttribute("data-choice");
      play(playerChoice);
    };
  }

  // 다시 시작 버튼 이벤트 연결
  resetBtn.onclick = function () {
    resetGame();
  };
};