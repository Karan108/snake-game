const board = document.querySelector(".board");
const startButton = document.querySelector(".btn-start");
const modal = document.querySelector(".modal");
const startModal = document.querySelector(".start-game");
const restartModal = document.querySelector(".restart-game");
const restartButton = document.querySelector(".btn-restart");
const gameOverScore = document.querySelector(".final-score");

const scoreDisplay = document.querySelector(".score");
const highScoreDisplay = document.querySelector(".high-score");
const timerDisplay = document.querySelector(".time");

let highScore = localStorage.getItem("highScore") || 0;
highScoreDisplay.textContent = highScore;

const blockHeight = 50;
const blockWidth = 50;

const boardWidth = board.clientWidth;
const boardHeight = board.clientHeight;

const cols = Math.floor(boardWidth / blockWidth);
const rows = Math.floor(boardHeight / blockHeight);

const blocks = [];

let score = 0;
scoreDisplay.textContent = score;

let timerIntervalId = null;
let time = "00:00";
timerDisplay.innerText = time;

let snake = [{ x: 4, y: 5 }];
let food = {
  x: Math.floor(Math.random() * rows),
  y: Math.floor(Math.random() * cols),
};

let intervalId = null;

let direction = "right";

for (let row = 0; row < rows; row++) {
  for (let col = 0; col < cols; col++) {
    let block = document.createElement("div");
    block.classList.add("block");
    board.appendChild(block);
    blocks[`${row}-${col}`] = block;
  }
}

function render() {
  blocks[`${food.x}-${food.y}`].classList.add("food");

  let head;

  switch (direction) {
    case "up":
      head = { x: snake[0].x - 1, y: snake[0].y };
      break;
    case "down":
      head = { x: snake[0].x + 1, y: snake[0].y };
      break;
    case "left":
      head = { x: snake[0].x, y: snake[0].y - 1 };
      break;
    case "right":
      head = { x: snake[0].x, y: snake[0].y + 1 };
      break;
  }
  if (head.x < 0 || head.x >= rows || head.y < 0 || head.y >= cols) {
    clearInterval(intervalId);
    clearInterval(timerIntervalId);
    time = "00:00";
    timerDisplay.innerText = time;
    modal.style.display = "flex";
    restartModal.style.display = "flex";
    startModal.style.display = "none";
    blocks[`${food.x}-${food.y}`].classList.remove("food");

    food = {
      x: Math.floor(Math.random() * rows),
      y: Math.floor(Math.random() * cols),
    };
    blocks[`${food.x}-${food.y}`].classList.add("food");
    if (score > highScore) {
      highScore = score;
      localStorage.setItem("highScore", highScore);
      highScoreDisplay.textContent = highScore;
    }
    gameOverScore.textContent = score;
    score = 0;
    scoreDisplay.textContent = score;
  }
  if (head.x === food.x && head.y === food.y) {
    blocks[`${food.x}-${food.y}`].classList.remove("food");
    score += 10;
    scoreDisplay.textContent = score;
    food = {
      x: Math.floor(Math.random() * rows),
      y: Math.floor(Math.random() * cols),
    };
    blocks[`${food.x}-${food.y}`].classList.add("food");
    snake.unshift(head);
  }
  snake.forEach((segment) => {
    blocks[`${segment.x}-${segment.y}`].classList.remove("snake");
  });

  snake.unshift(head);
  snake.pop();

  snake.forEach((segment) => {
    blocks[`${segment.x}-${segment.y}`].classList.add("snake");
  });
}

addEventListener("keydown", (e) => {
  const key = e.key;
  switch (key) {
    case "ArrowUp":
      direction = "up";
      break;
    case "ArrowDown":
      direction = "down";
      break;
    case "ArrowLeft":
      direction = "left";
      break;
    case "ArrowRight":
      direction = "right";
      break;
  }
});
const startGame = () => {
  time = "00:00";
  intervalId = setInterval(() => {
    render();
  }, 500);
  timerIntervalId = setInterval(() => {
    let [min, sec] = time.split(":").map(Number);
    if (sec == 59) {
      min += 1;
      sec = 0;
    } else {
      sec += 1;
    }
    time = `${min}:${sec}`;
    timerDisplay.innerText = time;
  }, 1000);
};

startButton.addEventListener("click", () => {
  modal.style.display = "none";
  startGame();
});

restartButton.addEventListener("click", () => {
  modal.style.display = "none";
  startModal.style.display = "none";
  restartModal.style.display = "none";
  snake = [{ x: 4, y: 5 }];
  startGame();
});
