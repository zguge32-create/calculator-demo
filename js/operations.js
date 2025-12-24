/**
 * Interface-like base class for all operations (LSP)
 */
export class Operation {
    execute(a, b) {
        throw new Error("Method 'execute()' must be implemented.");
    }
}

/**
 * Concrete operations (OCP - easily extendable)
 */
export class AddOperation extends Operation {
    execute(a, b) {
        return a + b;
    }
}

export class SubtractOperation extends Operation {
    execute(a, b) {
        return a - b;
    }
}

export class MultiplyOperation extends Operation {
    execute(a, b) {
        return a * b;
    }
}

export class DivideOperation extends Operation {
    execute(a, b) {
        if (b === 0) return "Error";
        return a / b;
    }
}

/**
 * Factory or Registry for operations (DIP support)
 */
export const OperationsRegistry = {
    '+': new AddOperation(),
    '-': new SubtractOperation(),
    '*': new MultiplyOperation(),
    '/': new DivideOperation(),
};
