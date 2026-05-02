let clockInterval;

function updateClock() {

  let now = new Date();

  let hours = String(now.getHours()).padStart(2, '0');
  let minutes = String(now.getMinutes()).padStart(2, '0');
  let seconds = String(now.getSeconds()).padStart(2, '0');

  let time = `${hours}:${minutes}:${seconds}`;

  document.getElementById("clock").innerHTML = time;
}

function startClock() {

  if (!clockInterval) {
    updateClock();

    clockInterval = setInterval(updateClock, 1000);
  }
}

function stopClock() {

  clearInterval(clockInterval);

  clockInterval = null;
}

startClock();