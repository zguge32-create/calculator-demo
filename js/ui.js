export class UIController {
    constructor(previousOperandElement, currentOperandElement) {
        this.previousOperandElement = previousOperandElement;
        this.currentOperandElement = currentOperandElement;
    }

    updateDisplay(calculator) {
        this.currentOperandElement.innerText =
            calculator.getDisplayNumber(calculator.currentOperand);

        if (calculator.operation != null) {
            this.previousOperandElement.innerText =
                `${calculator.getDisplayNumber(calculator.previousOperand)} ${this._getSymbol(calculator.operation)}`;
        } else {
            this.previousOperandElement.innerText = '';
        }
    }

    _getSymbol(op) {
        const symbols = { '+': '+', '-': '−', '*': '×', '/': '÷' };
        return symbols[op] || op;
    }

    flashIndicator() {
        const indicator = document.querySelector('.led-status');
        indicator.style.background = '#38bdf8';
        indicator.style.boxShadow = '0 0 15px #38bdf8';
        setTimeout(() => {
            indicator.style.background = '#22c55e';
            indicator.style.boxShadow = '0 0 10px #22c55e';
        }, 150);
    }
}
