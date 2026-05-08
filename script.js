// ===== ELEMENTS =====
const gameArea = document.getElementById("gameArea");
const player = document.getElementById("player");
const coinText = document.getElementById("coin");
const hpText = document.getElementById("hp");
const translationBox = document.getElementById("translationBox");

// ===== PLAYER =====
let playerX = window.innerWidth / 2;

player.style.left = playerX + "px";

// ===== GAME DATA =====
let coins = 0;
let hp = 5;

// ===== WORDS =====
const words = [
  { eng: "apple", uz: "olma" },
  { eng: "book", uz: "kitob" },
  { eng: "water", uz: "suv" },
  { eng: "friend", uz: "do'st" },
  { eng: "school", uz: "maktab" },
  { eng: "sun", uz: "quyosh" },
  { eng: "moon", uz: "oy" }
];

// ===== PLAYER MOVEMENT =====
document.addEventListener("keydown", function (e) {

  // LEFT
  if (e.key === "ArrowLeft") {
    playerX -= 30;
  }

  // RIGHT
  if (e.key === "ArrowRight") {
    playerX += 30;
  }

  // LIMIT
  if (playerX < 0) {
    playerX = 0;
  }

  if (playerX > window.innerWidth - 80) {
    playerX = window.innerWidth - 80;
  }

  // MOVE PLAYER
  player.style.left = playerX + "px";

  // SHOOT
  if (e.code === "Space") {
    shoot();
  }

});

// ===== CREATE WORD =====
function createWord() {

  const word = document.createElement("div");

  word.classList.add("word");

  // RANDOM WORD
  const randomWord =
    words[Math.floor(Math.random() * words.length)];

  word.innerText = randomWord.eng;

  word.dataset.translation = randomWord.uz;

  // RANDOM POSITION
  word.style.left =
    Math.random() * (window.innerWidth - 100) + "px";

  word.style.top = "0px";

  gameArea.appendChild(word);

  // FALL
  let fall = setInterval(function () {

    let topValue = parseInt(word.style.top);

    topValue += 3;

    word.style.top = topValue + "px";

    // TOUCH BOTTOM
    if (topValue > window.innerHeight - 120) {

      hp--;

      hpText.innerText = hp;

      word.remove();

      clearInterval(fall);

      if (hp <= 0) {
        gameOver();
      }

    }

  }, 20);

}

// ===== SHOOT =====
function shoot() {

  const bullet = document.createElement("div");

  bullet.classList.add("bullet");

  bullet.style.left = playerX + 30 + "px";

  bullet.style.bottom = "90px";

  gameArea.appendChild(bullet);

  let bulletBottom = 90;

  // BULLET MOVE
  let bulletMove = setInterval(function () {

    bulletBottom += 10;

    bullet.style.bottom = bulletBottom + "px";

    // WORDS
    const allWords =
      document.querySelectorAll(".word");

    allWords.forEach(function (word) {

      const bulletRect =
        bullet.getBoundingClientRect();

      const wordRect =
        word.getBoundingClientRect();

      // COLLISION
      if (
        bulletRect.left < wordRect.right &&
        bulletRect.right > wordRect.left &&
        bulletRect.top < wordRect.bottom &&
        bulletRect.bottom > wordRect.top
      ) {

        // SHOW TRANSLATION
        translationBox.innerText =
          word.innerText + " = " +
          word.dataset.translation;

        // COINS
        coins += 10;

        coinText.innerText = coins;

        // REMOVE
        word.remove();

        bullet.remove();

        clearInterval(bulletMove);

      }

    });

    // REMOVE BULLET
    if (bulletBottom > window.innerHeight) {

      bullet.remove();

      clearInterval(bulletMove);

    }

  }, 20);

}

// ===== GAME OVER =====
function gameOver() {

  alert("GAME OVER");

  location.reload();

}

// ===== START =====
setInterval(createWord, 1500);