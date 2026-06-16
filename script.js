const screen = document.getElementById("screen");

/* =========================
   DISPLAY FUNCTIONS
========================= */

function appendValue(value) {
    screen.value += value;
}

function clearDisplay() {
    screen.value = "";
}

function backspace() {
    screen.value = screen.value.slice(0, -1);
}

/* =========================
   CALCULATE
========================= */

function calculate() {

    try {

        if (screen.value.trim() === "") {
            return;
        }

        let expression = screen.value;

        let result = eval(expression);

        if (
            result === Infinity ||
            result === -Infinity ||
            isNaN(result)
        ) {
            throw new Error("Invalid");
        }

        screen.value = result;

    } catch (error) {
        screen.value = "Error";

        setTimeout(() => {
            screen.value = "";
        }, 1200);
    }
}

/* =========================
   KEYBOARD SUPPORT
========================= */

document.addEventListener("keydown", (event) => {

    const key = event.key;

    if (
        (key >= "0" && key <= "9") ||
        key === "+" ||
        key === "-" ||
        key === "*" ||
        key === "/" ||
        key === "." ||
        key === "%"
    ) {
        appendValue(key);
    }

    else if (key === "Enter") {
        event.preventDefault();
        calculate();
    }

    else if (key === "Backspace") {
        backspace();
    }

    else if (key === "Escape") {
        clearDisplay();
    }
});