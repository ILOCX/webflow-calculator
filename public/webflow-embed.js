/**
 * Webflow Calculator Embed Script
 *
 * This script can be embedded directly into Webflow pages to add calculator functionality.
 * It communicates with your deployed Next.js API for server-side calculations.
 *
 * Usage in Webflow:
 * 1. Create a Custom Code embed block in Webflow
 * 2. Add HTML structure (see webflow-embed.html)
 * 3. Include this JavaScript in a <script> tag or as a separate file
 * 4. Update the API_ENDPOINT variable with your deployed URL
 */

(function() {
  // Configuration - UPDATE THIS with your deployed Webflow Cloud URL
  const API_ENDPOINT = 'YOUR_DEPLOYED_URL/api/calculate';

  // Calculator state
  let display = '0';
  let firstNumber = null;
  let operation = null;
  let waitingForSecondNumber = false;

  // Get DOM elements
  const displayElement = document.getElementById('calc-display');

  function updateDisplay() {
    if (displayElement) {
      displayElement.textContent = display;
    }
  }

  function handleNumber(num) {
    if (waitingForSecondNumber) {
      display = num;
      waitingForSecondNumber = false;
    } else {
      display = display === '0' ? num : display + num;
    }
    updateDisplay();
  }

  function handleDecimal() {
    if (waitingForSecondNumber) {
      display = '0.';
      waitingForSecondNumber = false;
    } else if (!display.includes('.')) {
      display = display + '.';
    }
    updateDisplay();
  }

  function handleClear() {
    display = '0';
    firstNumber = null;
    operation = null;
    waitingForSecondNumber = false;
    updateDisplay();
  }

  function handleOperation(op) {
    const inputNumber = parseFloat(display);

    if (firstNumber === null) {
      firstNumber = inputNumber;
    } else if (operation) {
      performCalculation(operation, firstNumber, inputNumber);
      return;
    }

    waitingForSecondNumber = true;
    operation = op;
  }

  async function performCalculation(op, num1, num2) {
    display = 'Calculating...';
    updateDisplay();

    try {
      const response = await fetch(API_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          operation: op,
          num1: num1,
          num2: num2,
        }),
      });

      const data = await response.json();

      if (data.error) {
        display = 'Error';
        firstNumber = null;
        operation = null;
      } else {
        display = typeof data.result === 'string' ? data.result : String(data.result);
        firstNumber = data.result;
        operation = null;
      }
    } catch (error) {
      console.error('Calculation error:', error);
      display = 'Error';
      firstNumber = null;
      operation = null;
    }

    waitingForSecondNumber = true;
    updateDisplay();
  }

  function handleEquals() {
    if (operation && firstNumber !== null) {
      const secondNumber = parseFloat(display);
      performCalculation(operation, firstNumber, secondNumber);
    }
  }

  function handleSqrt() {
    const currentNumber = parseFloat(display);
    performCalculation('sqrt', currentNumber);
  }

  function handlePercentage() {
    if (operation && firstNumber !== null) {
      const secondNumber = parseFloat(display);
      performCalculation('percentage', firstNumber, secondNumber);
    }
  }

  // Attach event listeners when DOM is ready
  document.addEventListener('DOMContentLoaded', function() {
    // Number buttons
    for (let i = 0; i <= 9; i++) {
      const btn = document.getElementById('calc-btn-' + i);
      if (btn) {
        btn.addEventListener('click', () => handleNumber(String(i)));
      }
    }

    // Operation buttons
    const operations = {
      'calc-btn-add': 'add',
      'calc-btn-subtract': 'subtract',
      'calc-btn-multiply': 'multiply',
      'calc-btn-divide': 'divide'
    };

    for (const [id, op] of Object.entries(operations)) {
      const btn = document.getElementById(id);
      if (btn) {
        btn.addEventListener('click', () => handleOperation(op));
      }
    }

    // Function buttons
    const btnClear = document.getElementById('calc-btn-clear');
    if (btnClear) btnClear.addEventListener('click', handleClear);

    const btnEquals = document.getElementById('calc-btn-equals');
    if (btnEquals) btnEquals.addEventListener('click', handleEquals);

    const btnDecimal = document.getElementById('calc-btn-decimal');
    if (btnDecimal) btnDecimal.addEventListener('click', handleDecimal);

    const btnSqrt = document.getElementById('calc-btn-sqrt');
    if (btnSqrt) btnSqrt.addEventListener('click', handleSqrt);

    const btnPercent = document.getElementById('calc-btn-percent');
    if (btnPercent) btnPercent.addEventListener('click', handlePercentage);

    updateDisplay();
  });
})();
