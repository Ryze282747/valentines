const redGift = document.getElementById("red-gift");
const greenGift = document.getElementById("green-gift");
const purpleGift = document.getElementById("purple-gift");
const blueGift = document.getElementById("blue-gift");

const gifts = [
  redGift, greenGift,
  purpleGift, blueGift
];

let count = 0;

function openGift() {
  count++;

  if (count == 3) {
    alert("kalma yang wala pa");
    count = 0;
    return;
  }

  alert("Coming soon :)");
}

for (let gift of gifts) {
  gift.addEventListener("click", openGift);
}