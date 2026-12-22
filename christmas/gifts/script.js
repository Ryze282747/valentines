const redGift = document.getElementById("red-gift");
const greenGift = document.getElementById("green-gift");
const purpleGift = document.getElementById("purple-gift");
const blueGift = document.getElementById("blue-gift");

const gifts = [
  redGift, greenGift,
  purpleGift, blueGift
];

function openGift(e) {
  const id = e.target.id;

  switch (id) {

    case "red-gift":
      window.location.href = "player/";
      break;

    case "green-gift":
      window.location.href = "tree/";
      break;

    case "purple-gift":
      window.location.href = "timer/";
      break;

    case "blue-gift":
      window.location.href = "letter/";
      break;

    default:
      alert("Coming soon :)");
  }
}

for (let gift of gifts) {
  gift.addEventListener("click", openGift);
}