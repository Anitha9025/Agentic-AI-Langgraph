// script.js
// Simple calculator implementation
// This script assumes the DOM structure defined in index.html

'use strict';

/**
 * Calculator class handles the logic and UI updates for a basic arithmetic calculator.
 */
class Calculator {
  /**
   * @param {HTMLElement} displayElement - The element where the current input / result is shown.
   */
  constructor(displayElement) {
    this.display = displayElement;
    this.currentInput = '';
    this.previousValue = null; // holds the first operand when an operator is chosen
    this.operator = null; // '+', '-', '*', '/' or null
    this.updateDisplay();
  }

  /** Append a digit (or decimal point) to the current input. */
  appendDigit(digit) {
    // Prevent multiple leading zeros (e.g., "00") unless a decimal point follows.
    if (digit === '0' && this.currentInput === '0') return;
    // Allow a single decimal point.
    if (digit === '.' && this.currentInput.includes('.')) return;
    this.currentInput += digit;
    this.updateDisplay();
  }

  /** Store the current input as the previous value and set the operator. */
  setOperator(op) {
    // If there is already a pending operation, calculate it first.
    if (this.operator && this.currentInput !== '') {
      this.calculate();
    }
    // Only set previousValue if we have something typed.
    if (this.currentInput !== '') {
      this.previousValue = parseFloat(this.currentInput);
    } else if (this.previousValue === null) {
      // No input yet – treat missing value as 0.
      this.previousValue = 0;
    }
    this.operator = op;
    this.currentInput = '';
    this.updateDisplay();
  }

  /** Perform the calculation based on the stored operator and operands. */
  calculate() {
    if (this.operator === null) return; // nothing to do
    const current = this.currentInput === '' ? 0 : parseFloat(this.currentInput);
    const prev = this.previousValue !== null ? this.previousValue : 0;
    let result;
    switch (this.operator) {
      case '+':
        result = prev + current;
        break;
      case '-':
        result = prev - current;
        break;
      case '*':
        result = prev * current;
        break;
      case '/':
        if (current === 0) {
          this.display.textContent = 'Error';
          // Reset state after an error.
          this.currentInput = '';
          this.previousValue = null;
          this.operator = null;
          return;
        }
        result = prev / current;
        break;
      default:
        return;
    }
    // Store the result as the new current input for further chaining.
    this.currentInput = String(result);
    this.previousValue = null;
    this.operator = null;
    this.updateDisplay();
  }

  /** Reset the calculator to its initial state. */
  clear() {
    this.currentInput = '';
    this.previousValue = null;
    this.operator = null;
    this.updateDisplay();
  }

  /** Update the display element with the appropriate value. */
  updateDisplay() {
    if (this.currentInput !== '') {
      this.display.textContent = this.currentInput;
    } else if (this.previousValue !== null) {
      this.display.textContent = String(this.previousValue);
    } else {
      this.display.textContent = '0';
    }
  }
}

// Instantiate the calculator once the DOM is ready.
document.addEventListener('DOMContentLoaded', () => {
  const displayEl = document.getElementById('display');
  if (!displayEl) {
    console.error('Calculator display element not found');
    return;
  }
  const calc = new Calculator(displayEl);

  // Delegated event listener for all calculator buttons.
  const buttonsContainer = document.querySelector('.buttons');
  if (!buttonsContainer) {
    console.error('Buttons container not found');
    return;
  }

  buttonsContainer.addEventListener('click', (e) => {
    const target = e.target;
    if (!target.matches('button')) return; // ignore clicks outside buttons
    const action = target.dataset.action;
    const value = target.dataset.value;

    switch (action) {
      case 'digit':
        calc.appendDigit(value);
        break;
      case 'operator':
        calc.setOperator(value);
        break;
      case 'equals':
        calc.calculate();
        break;
      case 'clear':
        calc.clear();
        break;
      default:
        // No action needed for unknown data-action values.
        break;
    }
  });
});
