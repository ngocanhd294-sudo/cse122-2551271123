const expressionOutput = document.getElementById("expression");
const resultOutput = document.getElementById("result");
const keypad = document.getElementById("keypad");
const clearButton = document.getElementById("clear");

const operators = {
  "+": { priority: 1, calculate: (left, right) => left + right },
  "-": { priority: 1, calculate: (left, right) => left - right },
  "*": { priority: 2, calculate: (left, right) => left * right },
  "/": { priority: 2, calculate: (left, right) => left / right },
  "%": { priority: 2, calculate: (left, right) => left % right },
};

const numberPattern = /^(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i;
const symbols = { "*": "×", "/": "÷", "-": "−" };

let expression = "";
let previousResult = null;
let hasError = false;

function evaluateExpression(input) {
  const tokens =
    input.match(/(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?|[()+*/%-]/gi) ?? [];

  if (tokens.join("") !== input) {
    throw new Error("Biểu thức không hợp lệ");
  }

  let position = 0;

  function readValue() {
    const token = tokens[position];
    position++;

    if (token === "+" || token === "-") {
      const value = readValue();
      return token === "-" ? -value : value;
    }

    if (token === "(") {
      const value = readExpression(1);

      if (tokens[position] !== ")") {
        throw new Error("Thiếu dấu ngoặc đóng");
      }

      position++;
      return value;
    }

    if (token === undefined || !numberPattern.test(token)) {
      throw new Error("Biểu thức không hợp lệ");
    }

    return Number(token);
  }

  function readExpression(minPriority) {
    let value = readValue();

    while (Object.hasOwn(operators, tokens[position])) {
      const symbol = tokens[position];
      const operator = operators[symbol];

      if (operator.priority < minPriority) {
        break;
      }

      position++;
      const right = readExpression(operator.priority + 1);

      if ((symbol === "/" || symbol === "%") && right === 0) {
        throw new Error("Không thể chia cho 0");
      }

      value = operator.calculate(value, right);
    }

    return value;
  }

  const result = readExpression(1);

  if (position !== tokens.length) {
    throw new Error("Biểu thức không hợp lệ");
  }

  if (!Number.isFinite(result)) {
    throw new Error("Kết quả vượt giới hạn");
  }

  return result;
}

function showExpression() {
  expressionOutput.textContent = expression.replace(
    /[*/-]/g,
    (symbol) => symbols[symbol],
  );
}

function showResult(value, isError = false) {
  resultOutput.textContent = value;
  resultOutput.classList.toggle("is-error", isError);
}

function resetCalculator() {
  expression = "";
  previousResult = null;
  hasError = false;
  showExpression();
  showResult("0");
}

function calculateResult() {
  if (expression === "") {
    return;
  }

  try {
    const result = evaluateExpression(expression);
    previousResult = String(Number(result.toPrecision(12)));
    hasError = false;
    showResult(previousResult);
  } catch (error) {
    previousResult = null;
    hasError = true;
    showResult(error.message, true);
  }
}

function handleInput(value) {
  if (value === "C") {
    resetCalculator();
    return;
  }

  if (value === "=") {
    calculateResult();
    return;
  }

  if (value === "Backspace") {
    if (previousResult !== null) {
      resetCalculator();
      return;
    }

    expression = expression.slice(0, -1);
    hasError = false;
    showExpression();
    showResult("0");
    return;
  }

  if (previousResult !== null) {
    expression = Object.hasOwn(operators, value) ? previousResult : "";
    previousResult = null;
    showResult("0");
  }

  if (hasError) {
    hasError = false;
    showResult("0");
  }

  if (expression.length < 200) {
    expression += value;
    showExpression();
  }
}

keypad.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-value]");

  if (button) {
    handleInput(button.dataset.value);
  }
});

clearButton.addEventListener("click", resetCalculator);

document.addEventListener("keydown", (event) => {
  if (event.ctrlKey || event.altKey || event.metaKey) {
    return;
  }

  const key = event.key;

  if (key === "Enter" && event.target instanceof HTMLButtonElement) {
    return;
  }

  if (key === "Enter" || key === "=") {
    event.preventDefault();
    handleInput("=");
  } else if (key === "Escape" || key.toLowerCase() === "c") {
    event.preventDefault();
    handleInput("C");
  } else if (key === "Backspace" || /^[0-9.+*/%()-]$/.test(key)) {
    event.preventDefault();
    handleInput(key);
  }
});
