function calculateTip(billAmount, tipPercentage) {
  return billAmount * (tipPercentage / 100);
}

// Probando la función
console.log(calculateTip(100, 10)); 