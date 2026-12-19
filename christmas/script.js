const messages = [
  {
    first: "CAN", second: "YOU RESIST?", third: ""
  },
  {
    first: "ARE", second: "YOU SURE?", third: ""
  },
  {
    first: "BABY", second: "PLEASE?", third: ""
  }
]

let noCount = 0;

const firstWord = document.getElementById("first-word")
const secondWord = document.getElementById("second-word");
const thirdWord = document.getElementById("third-word");

const openBtn = document.getElementById("open")
const ignoreBtn = document.getElementById("ignore");

const titles = document.querySelectorAll(
  '.santa-heading .santa-title'
);

function setNewTitle(message) {
  firstWord.innerText = message.first;
  secondWord.innerText = message.second;
  thirdWord.innerText = message.third;
}

function restartAnimations() {
  titles.forEach(title => {
    title.style.animation = 'none';

    // Force browser to recalculate styles
    void title.offsetWidth;

    title.style.animation = '';
  });
}

function ignore() {
  if (noCount < messages.length) {
    let message = messages[noCount];
    setNewTitle(message);
    noCount++;
    ignoreBtn.style.transform = `scale(${1 - noCount * 0.15})`;
    openBtn.style.transform = `scale(${1 + noCount * 0.15})`;
  }
  if (noCount === messages.length) {
    ignoreBtn.style.display = "none";
    openBtn.innerText = "FINE!";
    openBtn.style.width = "7rem";
  }

  restartAnimations();
}

function open() {
  window.location.href = "gifts/index.html";
}

ignoreBtn.addEventListener("click", ignore);
openBtn.addEventListener("click", open);