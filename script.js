let currentInput = '0';
let previousInput = '';
let operator = null;
let shouldResetDisplay = false;

const display = document.getElementById('display');
const preview = document.getElementById('preview');

function updateDisplay() {
    display.innerText = formatNumber(currentInput);
    if (operator && previousInput) {
        preview.innerText = `${formatNumber(previousInput)} ${getOperatorSymbol(operator)}`;
    } else {
        preview.innerText = '';
    }
}

function formatNumber(num) {
    if (num === 'Error') return num;
    let parts = num.toString().split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    return parts.join('.');
}

function getOperatorSymbol(op) {
    if (op === '*') return '×';
    if (op === '/') return '÷';
    return op;
}

function appendNumber(number) {
    if (currentInput === '0' || shouldResetDisplay) {
        currentInput = number;
        shouldResetDisplay = false;
    } else {
        if (number === '.' && currentInput.includes('.')) return;
        currentInput += number;
    }
    updateDisplay();
}

function appendNominal(nominal) {
    if (currentInput === '0' || shouldResetDisplay) {
        return; // Jangan tambahkan ribuan jika angka masih kosong/nol
    } else {
        currentInput += nominal;
    }
    updateDisplay();
}

function appendOperator(op) {
    if (operator !== null) calculate();
    previousInput = currentInput;
    operator = op;
    shouldResetDisplay = true;
    updateDisplay();
}

function clearDisplay() {
    currentInput = '0';
    previousInput = '';
    operator = null;
    shouldResetDisplay = false;
    updateDisplay();
}

function calculate() {
    if (operator === null || shouldResetDisplay) return;
    
    let result;
    const prev = parseFloat(previousInput);
    const current = parseFloat(currentInput);

    if (isNaN(prev) || isNaN(current)) return;

    switch (operator) {
        case '+': result = prev + current; break;
        case '-': result = prev - current; break;
        case '*': result = prev * current; break;
        case '/': 
            result = current === 0 ? 'Error' : prev / current; 
            break;
        default: return;
    }

    // Membatasi angka desimal maksimal 4 angka di belakang koma
    if (result !== 'Error' && result.toString().includes('.')) {
        result = parseFloat(result.toFixed(4));
    }

    preview.innerText = `${formatNumber(previousInput)} ${getOperatorSymbol(operator)} ${formatNumber(currentInput)} =`;
    currentInput = result.toString();
    operator = null;
    shouldResetDisplay = true;
    display.innerText = formatNumber(currentInput);
}
