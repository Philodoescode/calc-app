// Calculator logic
const num1Input = document.getElementById('num1');
const num2Input = document.getElementById('num2');
const operationSelect = document.getElementById('operation');
const calculateButton = document.getElementById('calculate');
const resultElement = document.getElementById('result');

calculateButton.addEventListener('click', () => {
    const num1 = parseFloat(num1Input.value);
    const num2 = parseFloat(num2Input.value);
    const operation = operationSelect.value;
    let result;

    switch (operation) {
        case 'add': result = num1 + num2; break;
        case 'subtract': result = num1 - num2; break;
        case 'multiply': result = num1 * num2; break;
        case 'divide': result = num1 / num2; break;
        default: result = 'Invalid operation';
    }

    resultElement.textContent = `Result: ${result}`;
});

// Password toggle logic (same IDs)
const passwordFields = document.querySelectorAll('#passwordField');
const showPasswordToggles = document.querySelectorAll('#showPassword');

showPasswordToggles.forEach((toggle, index) => {
    toggle.addEventListener('change', () => {
        const field = passwordFields[index];
        field.type = toggle.checked ? 'text' : 'password';
    });
});
