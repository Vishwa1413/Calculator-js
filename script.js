const display = document.getElementById('display');


const calculatorButtons = document.querySelectorAll('.calculator button');


let displayValue = '0';
let firstOperand = null;
let operator = null;    
let waitingForSecondOperand = false;


function updateDisplay() {
    display.value = displayValue;
}


function handleNumberClick(number) {
    // If we were waiting for the second operand, clear the display for the new number
    if (waitingForSecondOperand) {
        displayValue = number; // Start a new input
        waitingForSecondOperand = false;
    } else {
        // If the current display value is '0', replace it with the new number.
        // Otherwise, append the new number to the current display value.
        displayValue = displayValue === '0' ? number : displayValue + number;
    }
    updateDisplay();
}

// Function to perform the actual calculation
function performCalculation(first, second, op) {
    if (op === '+') return first + second;
    if (op === '-') return first - second;
    if (op === '*') return first * second;
    if (op === '/') {
        // Handle division by zero error
        if (second === 0) {
            alert("Error: Division by zero!");
            resetCalculator(); // Reset calculator on error
            return NaN; // Return NaN to indicate an error
        }
        return first / second;
    }
    // Should not reach here if operator is valid
    return second; // Fallback, though should not be needed
}

// Function to handle clicks on operator buttons
function handleOperatorClick(op) {
    const inputValue = parseFloat(displayValue);

    // If an operator is already set and we are NOT waiting for the second operand,
    // it means we have a chained operation (e.g., 5 + 3 +). Calculate the previous operation first.
    if (operator && !waitingForSecondOperand) {
        const result = performCalculation(firstOperand, inputValue, operator);
        // Update displayValue with the result and set it as the new firstOperand for the next operation
        displayValue = String(result);
        firstOperand = result; // The result becomes the new firstOperand
    } else {
        // If this is the first operator press, or after a calculation, store the current display value as the first operand.
        firstOperand = inputValue;
    }

    // Set the new operator and indicate that we are now waiting for the second operand.
    operator = op;
    waitingForSecondOperand = true;

    // Update the display to show the first operand (or the result of a chained calculation)
    // and prepare for the next number input.
    updateDisplay(); // This will show the firstOperand (or result) as displayValue
}

// Function to handle the '=' button click
function calculate() {
    // If there's no operator or no first operand, pressing '=' does nothing.
    if (operator === null || firstOperand === null) {
        return;
    }

    const secondOperand = parseFloat(displayValue);
    const result = performCalculation(firstOperand, secondOperand, operator);

    // If the calculation was successful (not NaN)
    if (!isNaN(result)) {
        displayValue = String(result); // Update display with the final result
        // Reset state for a new calculation
        firstOperand = null; // Clear first operand
        operator = null;     // Clear operator
        waitingForSecondOperand = false; // Reset flag
        updateDisplay(); // Display the result
    }
}

// Function to clear the calculator (reset to initial state)
function clearCalculator() {
    displayValue = '0';
    firstOperand = null;
    operator = null;
    waitingForSecondOperand = false;
    updateDisplay();
}

// Function to reset the calculator (same as clear for this implementation)
function resetCalculator() {
    clearCalculator();
}

// Add event listeners to all calculator buttons
calculatorButtons.forEach(button => {
    button.addEventListener('click', (event) => {
        const buttonValue = event.target.textContent;

        // Check if the button value is a number
        if (!isNaN(buttonValue) && buttonValue !== ' ') {
            handleNumberClick(buttonValue);
        } else {
            // Handle operators, equals, and clear buttons
            switch (buttonValue) {
                case '+':
                case '-':
                case '*':
                case '/':
                    handleOperatorClick(buttonValue);
                    break;
                case '=':
                    calculate();
                    break;
                case 'C':
                    clearCalculator();
                    break;
                default:
                    
                    break;
            }
        }
    });
});
updateDisplay(); 