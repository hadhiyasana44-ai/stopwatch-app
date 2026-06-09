let startTime = 0;
let elapsedTime = 0;
let timerInterval = null;

function startStopwatch() {
    if (timerInterval) return;

    startTime = Date.now() - elapsedTime;

    timerInterval = setInterval(() => {
        elapsedTime = Date.now() - startTime;
        updateDisplay();
    }, 10);
}

function pauseStopwatch() {
    clearInterval(timerInterval);
    timerInterval = null;
}

function resetStopwatch() {
    clearInterval(timerInterval);
    timerInterval = null;

    elapsedTime = 0;
    document.getElementById("display").textContent =
        "00:00:00.000";
}

function updateDisplay() {
    const ms = elapsedTime % 1000;

    const seconds = Math.floor(elapsedTime / 1000) % 60;

    const minutes = Math.floor(elapsedTime / (1000 * 60)) % 60;

    const hours = Math.floor(elapsedTime / (1000 * 60 * 60));

    document.getElementById("display").textContent =
        `${String(hours).padStart(2, "0")}:` +
        `${String(minutes).padStart(2, "0")}:` +
        `${String(seconds).padStart(2, "0")}.` +
        `${String(ms).padStart(3, "0")}`;
}
function recordLap() {
    if (elapsedTime === 0) return;

    const lap = document.createElement("li");
    lap.textContent =
        document.getElementById("display").textContent;

    document.getElementById("laps").appendChild(lap);
}
function toggleDarkMode() {
    document.body.classList.toggle("dark");
}
