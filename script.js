const display = document.getElementById("display");
const history = document.getElementById("history");
const calculatorKeys = document.getElementById("calculatorKeys");

let currentInput = "0";
let expression = [];
let operatorUsed = false;
let historyText = "0";

function updateScreen() {
  display.value = currentInput;
  history.textContent = historyText;
}

function resetCalculator() {
  currentInput = "0";
  expression = [];
  operatorUsed = false;
  historyText = "0";
  updateScreen();
}

function appendNumber(value) {
  if (value === "." && currentInput.includes(".")) {
    return;
  }

  if (currentInput === "0" && value !== ".") {
    currentInput = value;
  } else {
    currentInput += value;
  }

  updateScreen();
}

function chooseOperator(nextOperator) {
  if (operatorUsed) {
    expression[expression.length - 1] = nextOperator;
  } else {
    expression.push(currentInput, nextOperator);
    operatorUsed = true;
    currentInput = "0";
  }

  historyText = expression.join(" ");
  updateScreen();
}

function deleteLastCharacter() {
  if (operatorUsed && currentInput === "0" && expression.length) {
    expression.pop();
    operatorUsed = false;
  } else if (currentInput.length > 1) {
    currentInput = currentInput.slice(0, -1);
  } else {
    currentInput = "0";
  }

  historyText = expression.length ? expression.join(" ") : "0";
  updateScreen();
}

function calculateResult() {
  if (!expression.length || operatorUsed === false) {
    return;
  }

  expression.push(currentInput);

  let result = Number(expression[0]);

  for (let index = 1; index < expression.length; index += 2) {
    const operator = expression[index];
    const nextValue = Number(expression[index + 1]);

    if (operator === "+") {
      result += nextValue;
    } else if (operator === "-") {
      result -= nextValue;
    } else if (operator === "*") {
      result *= nextValue;
    } else if (operator === "/") {
      if (nextValue === 0) {
        currentInput = "Error";
        historyText = "Cannot divide by zero";
        expression = [];
        operatorUsed = false;
        updateScreen();
        return;
      }
      result /= nextValue;
    } else if (operator === "%") {
      result %= nextValue;
    }
  }

  historyText = `${expression.join(" ")} =`;
  currentInput = Number.isInteger(result) ? String(result) : result.toFixed(2);
  expression = [];
  operatorUsed = false;
  updateScreen();
}

calculatorKeys.addEventListener("click", (event) => {
  const button = event.target.closest("button");

  if (!button) {
    return;
  }

  const { value, action } = button.dataset;

  if (action === "clear") {
    resetCalculator();
  } else if (action === "delete") {
    deleteLastCharacter();
  } else if (action === "calculate") {
    calculateResult();
  } else if (value === "+" || value === "-" || value === "*" || value === "/" || value === "%") {
    if (currentInput !== "Error") {
      chooseOperator(value);
    }
  } else if (currentInput === "Error") {
    currentInput = value;
    historyText = "0";
    updateScreen();
  } else {
    appendNumber(value);
  }
});

updateScreen();
