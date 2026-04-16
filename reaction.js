let trials = 0;
let correct = 0;
let sumRT = 0;
let maxTrials = 10;

let expected = '';
let startTime = 0;
let active = false;

function resetStats() {
    trials = 0;
    correct = 0;
    sumRT = 0;
    document.getElementById("stats").innerText = "Trials: 0 | Accuracy: 0.00% | Avg RT: 0.00 ms";
}

function startTest() {
    maxTrials = parseInt(document.getElementById("trialCount").value, 10) || 10;
    resetStats();

    document.getElementById("feedback").innerText = "Get Ready...";
    document.getElementById("startBtn").disabled = true;

    startTrial();
}

function startTrial() {
    if (trials >= maxTrials) {
        finishTest();
        return;
    }

    active = false;
    let delay = 1000 + Math.random() * 2000;

    setTimeout(() => {
        let rand = Math.random();

        if (rand < 0.5) {
            let letter = String.fromCharCode(65 + Math.floor(Math.random() * 26));
            document.getElementById("stimulus").innerText = letter;
            expected = 'A';
        } else {
            let num = Math.floor(Math.random() * 10);
            document.getElementById("stimulus").innerText = num;
            expected = 'L';
        }

        startTime = performance.now();
        active = true;
        document.getElementById("feedback").innerText = "Respond Now!";
    }, delay);
}

function finishTest() {
    active = false;
    document.getElementById("feedback").innerText = `Test complete! You finished ${trials} trial${trials === 1 ? '' : 's'}.`;
    document.getElementById("startBtn").disabled = false;
}

// Key handling
document.addEventListener("keydown", function(e) {
    if (!active) return;

    let key = e.key.toUpperCase();
    if (key !== 'A' && key !== 'L') return;

    let rt = performance.now() - startTime;

    trials++;
    sumRT += rt;

    if (key === expected) {
        correct++;
        document.getElementById("feedback").innerText = `Correct! RT: ${rt.toFixed(2)} ms`;
    } else {
        document.getElementById("feedback").innerText = `Wrong! RT: ${rt.toFixed(2)} ms`;
    }

    let avg = sumRT / trials;
    document.getElementById("stats").innerText =
        `Trials: ${trials} | Accuracy: ${(correct / trials * 100).toFixed(2)}% | Avg RT: ${avg.toFixed(2)} ms`;

    active = false;

    if (trials < maxTrials) {
        setTimeout(startTrial, 1000);
    } else {
        finishTest();
    }
});