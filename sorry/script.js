const messages = [
  "Please po?", "Bati napo:<", "Sorry na po:<", "pweaseeeeeeee", "please.", "awit.", "bati na po, pleasee", "batii naaaa" 
];

let noCount = 0;

const noButton = document.getElementById("no");
const yesButton = document.getElementById("yes");
const messageText = document.getElementById("message");

noButton.addEventListener("click", rejectSorry);
yesButton.addEventListener("click", acceptSorry);

function rejectSorry() {
  if (noCount < messages.length) {
    messageText.innerText = messages[ noCount ];
    noCount++;
    noButton.style.transform = `scale(${1 - noCount * 0.1})`;
    yesButton.style.transform = `scale(${1 + noCount * 0.1})`;
  }
  if (noCount === messages.length) {
    noButton.style.display = "none";
  }
}

function acceptSorry() {
  document.getElementById("valentine").innerHTML = `
        <img src="https://media1.tenor.com/m/iDwWRqp17EQAAAAd/hug-hugs-and-love.gif" class="gif">
        <div class="question">YAYYYYYY BATI NAA HA! HAHAHAHAHA</div>
    `;
  launchConfetti();
  startHeartRain();
}

function launchConfetti() {
  const duration = 2 * 1000;
  const end = Date.now() + duration;

  (function frame() {
    confetti({
      particleCount: 5,
      angle: 60,
      spread: 55,
      origin: { x: 0 }
    });
    confetti({
      particleCount: 5,
      angle: 120,
      spread: 55,
      origin: { x: 1 }
    });

    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  })();
}

function startHeartRain() {
  const heartContainer = document.getElementById("heart-container");
  setInterval(() => {
    let heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerHTML = "❤️";
    heart.style.left = Math.random() * window.innerWidth + "px";
    heartContainer.appendChild(heart);

    setTimeout(() => {
      heart.remove();
    }, 5000);
  }, 300);
}
