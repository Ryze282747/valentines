
const nextBtn = document.getElementById("next-btn");

document.addEventListener("DOMContentLoaded", () => {

  // RELATIONSHIP START DATE
  // February 14, 2025 - 12:35 PM
  // Uses the device's local timezone.

  const startDate = new Date(2025, 1, 14, 12, 35, 0).getTime();


  // GET HTML ELEMENTS

  const daysElement = document.querySelector(".days-number");

  const hoursElement = document.querySelector(
    ".time-unit:nth-of-type(1) .time-number"
  );

  const minutesElement = document.querySelectorAll(".time-number")[1];

  const secondsElement = document.querySelectorAll(".time-number")[2];


  // CHECK ELEMENTS

  if (
    !daysElement ||
    !hoursElement ||
    !minutesElement ||
    !secondsElement
  ) {
    console.error("Relationship counter: Missing HTML elements.");
    return;
  }


  // FORMAT NUMBERS

  function formatNumber(number) {
    return String(number).padStart(2, "0");
  }


  // UPDATE COUNTER

  function updateCounter() {

    const now = Date.now();

    const elapsedTime = Math.max(0, now - startDate);

    // TOTAL ELAPSED SECONDS

    const totalSeconds = Math.floor(elapsedTime / 1000);

    // CALCULATE TIME UNITS

    const days = Math.floor(totalSeconds / 86400);

    const hours = Math.floor(
      (totalSeconds % 86400) / 3600
    );

    const minutes = Math.floor(
      (totalSeconds % 3600) / 60
    );

    const seconds = totalSeconds % 60;


    // UPDATE HTML

    daysElement.textContent = days;

    hoursElement.textContent = formatNumber(hours);

    minutesElement.textContent = formatNumber(minutes);

    secondsElement.textContent = formatNumber(seconds);

  }


  // INITIAL UPDATE

  updateCounter();


  // UPDATE EVERY SECOND

  setInterval(updateCounter, 1000);


});

function next() {
  window.location.href = "../letter";
}

nextBtn.addEventListener("click", next);