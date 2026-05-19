const countdownTarget = new Date('2027-04-15T00:00:00Z');
const countdownBox = document.querySelector('.countdown-box');

function formatTime(value) {
  return String(value).padStart(2, '0');
}

function updateCountdown() {
  const now = new Date();
  const diff = countdownTarget - now;

  if (diff <= 0) {
    countdownBox.innerHTML = '<h3>Launch is Live</h3><strong>Now</strong><p>Hop in and play!</p>';
    clearInterval(timer);
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  countdownBox.innerHTML = `
    <h3>Launch Countdown</h3>
    <strong>${formatTime(days)}d ${formatTime(hours)}h ${formatTime(minutes)}m ${formatTime(seconds)}s</strong>
    <p>Server launch: 15 April 2027</p>
  `;
}

if (countdownBox) {
  const timer = setInterval(updateCountdown, 1000);
  updateCountdown();
}
