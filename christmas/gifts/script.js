const redGift = document.getElementById("red-gift");
const greenGift = document.getElementById("green-gift");
const purpleGift = document.getElementById("purple-gift");
const blueGift = document.getElementById("blue-gift");

const gifts = [
  redGift, greenGift,
  purpleGift, blueGift
];

function openGift() {
  window.location.href = "player/";
}

for (let gift of gifts) {
  gift.addEventListener("click", openGift);
}