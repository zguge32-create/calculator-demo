# Design Document - SOLID Calculator

## Architecture Overview
The project follows a modular architecture designed around SOLID principles to ensure maintainability and extensibility.

## SOLID Implementation Details

### 1. Single Responsibility Principle (SRP)
- **`CalculatorCore`**: Responsible only for orchestrating calculations.
- **`MathOperations`**: Separate classes for each math logic.
- **`UIController`**: Handles all DOM manipulations and display logic.
- **`InputManager`**: Captures user inputs (clicks/keyboard) and routes them.

### 2. Open/Closed Principle (OCP)
- We define an `Operation` interface. 
- New operations (e.g., Power, Modulo) can be added by creating new classes that implement `Operation` without modifying the core calculator logic.

### 3. Liskov Substitution Principle (LSP)
- Every concrete operation class (e.g., `AddOperation`, `DivideOperation`) can be substituted for the base `Operation` type without breaking the application. Special care is taken for edge cases like division by zero.

### 4. Interface Segregation Principle (ISP)
- Interfaces are kept focused. The `CalculatorDisplay` interface only exposes what the UI needs, and the `MathEngine` only exposes calculation methods.

### 5. Dependency Inversion Principle (DIP)
- The high-level `Calculator` class depends on the generic `Operation` interface rather than concrete math classes. These dependencies are injected at runtime.

## UI/UX Design
- **Theme**: Premium Dark Mode.
- **Visuals**: Glassmorphism effect, subtle gradients, and micro-interactions on button hover/click.
- **Layout**: Centered, responsive container.

## Class Diagram (Conceptual)
- `Calculator` (Context)
- `Operation` (Interface) -> `Add`, `Subtract`, `Multiply`, `Divide`
- `Display` (Interface) -> `WebDisplay`
- `InputProvider` (Interface) -> `MouseInput`, `KeyboardInput`
