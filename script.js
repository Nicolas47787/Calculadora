const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");
const historyList = document.getElementById("historyList");

let currentInput = "";

buttons.forEach(button => {
  button.addEventListener("click", () => {
    const value = button.dataset.value;

    handleButton(value);
  });
});

function handleButton(value) {

  if (value === "C") {
    clearDisplay();
    return;
  }

  if (value === "=") {
    calculate();
    return;
  }

  currentInput += value;
  updateDisplay();
}

function updateDisplay() {
  display.textContent = currentInput || "0";
}

function clearDisplay() {
  currentInput = "";
  updateDisplay();
}

function calculate() {

  try {

    let expression = currentInput.replace("%", "/100");

    let result = eval(expression);

    addToHistory(currentInput, result);

    currentInput = result.toString();

    updateDisplay();

  } catch (error) {

    display.textContent = "Erro";

    currentInput = "";
  }
}

function addToHistory(expression, result) {

  const li = document.createElement("li");

  li.textContent = `${expression} = ${result}`;

  historyList.prepend(li);
}