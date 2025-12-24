import { Calculator } from './calculator.js';
import { UIController } from './ui.js';

// DOM Selectors
const numberButtons = document.querySelectorAll('[data-number]');
const operationButtons = document.querySelectorAll('[data-operation]');
const equalsButton = document.querySelector('[data-equals]');
const deleteButton = document.querySelector('[data-delete]');
const allClearButton = document.querySelector('[data-all-clear]');
const previousOperandElement = document.querySelector('#previous-operand');
const currentOperandElement = document.querySelector('#current-operand');

// Dependency Injection: Initialize services
const calculator = new Calculator();
const ui = new UIController(previousOperandElement, currentOperandElement);

// Event Listeners
numberButtons.forEach(button => {
    button.addEventListener('click', () => {
        calculator.appendNumber(button.innerText);
        ui.updateDisplay(calculator);
        ui.flashIndicator();
    });
});

operationButtons.forEach(button => {
    button.addEventListener('click', () => {
        calculator.chooseOperation(button.getAttribute('data-operation'));
        ui.updateDisplay(calculator);
        ui.flashIndicator();
    });
});

equalsButton.addEventListener('click', () => {
    calculator.compute();
    ui.updateDisplay(calculator);
    ui.flashIndicator();
});

allClearButton.addEventListener('click', () => {
    calculator.clear();
    ui.updateDisplay(calculator);
    ui.flashIndicator();
});

deleteButton.addEventListener('click', () => {
    calculator.delete();
    ui.updateDisplay(calculator);
    ui.flashIndicator();
});

// Initial display state
ui.updateDisplay(calculator);
console.log("Premium SOLID Calculator Initialized");
