// Simple popup for newsletter
document.querySelector("form").addEventListener("submit", e => {
  e.preventDefault();
  alert("Thanks for subscribing! 🚀");
});
// Countdown Timer for Deal of the Day
function startCountdown(durationInHours) {
  const countdown = document.getElementById("countdown");
  let endTime = new Date().getTime() + durationInHours * 60 * 60 * 1000;

  function updateTimer() {
    let now = new Date().getTime();
    let distance = endTime - now;

    if (distance < 0) {
      countdown.innerHTML = "Deal Expired ❌";
      return;
    }

    let hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    let minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    let seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById("hours").innerText = hours.toString().padStart(2, "0");
    document.getElementById("minutes").innerText = minutes.toString().padStart(2, "0");
    document.getElementById("seconds").innerText = seconds.toString().padStart(2, "0");
  }

  setInterval(updateTimer, 1000);
}

// Start 6-hour countdown
startCountdown(6);
