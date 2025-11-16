
// Keep state across button clicks so each click advances the counter
var arr1 = [];
var count = 1; // start from 1 for the usual FizzBuzz sequence

function fizzBuzz() {
    var output;

    if (count % 3 === 0 && count % 5 === 0) {
        output = "FizzBuzz";
    } else if (count % 3 === 0) {
        output = "Fizz";
    } else if (count % 5 === 0) {
        output = "Buzz";
    } else {
        output = String(count);
    }

    arr1.push(output);

    var message = arr1.join(', ');

    var messageEl = document.getElementById("getted");
    if (messageEl) {
        messageEl.classList.remove("empty-state");
        messageEl.textContent = message;
    } else {
        // fallback for environments without the element
        alert(message);
    }

    count++;

    // Optional: stop after 100 and disable the button
    if (count > 100) {
        var btn = document.getElementById("playBtn");
        if (btn) {
            btn.disabled = true;
            if (messageEl) messageEl.textContent += ' ✓ Complete!';
        }
    }
}

function resetGame() {
    arr1 = [];
    count = 1;

    var messageEl = document.getElementById("getted");
    if (messageEl) {
        messageEl.classList.add("empty-state");
        messageEl.textContent = "Click \"Play Next\" to start...";
    }

    var btn = document.getElementById("playBtn");
    if (btn) {
        btn.disabled = false;
    }
}

