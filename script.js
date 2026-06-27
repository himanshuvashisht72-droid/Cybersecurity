// ==============================
// Live Date & Time
// ==============================

function updateDateTime() {
    const now = new Date();

    document.getElementById("date").innerHTML =
        now.toLocaleDateString();

    document.getElementById("time").innerHTML =
        now.toLocaleTimeString();
}

setInterval(updateDateTime, 1000);
updateDateTime();


// ==============================
// Counters
// ==============================

let keyCount = 0;
let spaceCount = 0;
let threatCounter = 0;

const typingArea = document.getElementById("typingArea");
const keyCounter = document.getElementById("keyCounter");
const spaceCounter = document.getElementById("spaceCounter");
const threat = document.getElementById("threatCounter");
const status = document.getElementById("status");
const progressBar = document.getElementById("progressBar");
const terminal = document.getElementById("terminalLog");


// ==============================
// Keyboard Activity (No Logging)
// ==============================

typingArea.addEventListener("keydown", function (event) {

    // Count every key press
    keyCount++;
    keyCounter.innerHTML = keyCount;

    // Count only Spacebar presses
    if (event.code === "Space") {
        spaceCount++;
        spaceCounter.innerHTML = spaceCount;

        addLog("Spacebar pressed.");
    }

    // Simulated threat level
    if (keyCount % 20 === 0) {
        threatCounter++;
        threat.innerHTML = threatCounter;

        status.innerHTML =
            "High keyboard activity detected (simulation).";

        progressBar.style.width =
            Math.min(threatCounter * 10, 100) + "%";

        addLog("Threat level increased.");
    }
});


// ==============================
// Terminal Output
// ==============================

function addLog(message) {

    const time = new Date().toLocaleTimeString();

    terminal.innerHTML +=
        `<br>> [${time}] ${message}`;

    terminal.scrollTop = terminal.scrollHeight;
}


// ==============================
// Fake Monitoring Messages
// ==============================

const messages = [
    "Monitoring keyboard activity...",
    "System secure.",
    "No keystrokes stored.",
    "Threat simulator active.",
    "Educational mode enabled.",
    "Scanning input events..."
];

setInterval(() => {

    const msg =
        messages[Math.floor(Math.random() * messages.length)];

    addLog(msg);

}, 5000);