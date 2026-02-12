function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  if (b === 0) {
    return 'Cannot divide by zero';
  }
  return a / b;
}

// Example usage:
console.log(add(10, 5));        // Output: 15
console.log(subtract(10, 5));   // Output: 5
console.log(multiply(10, 5));   // Output: 50
console.log(divide(10, 5));     // Output: 2
