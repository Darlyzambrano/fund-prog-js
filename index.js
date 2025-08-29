// Función para calcular propina
function calculateTip(billAmount, tipPercentage) {
  if (billAmount < 0 || tipPercentage < 0) {
    return "Los valores deben ser positivos";
  }
  return (billAmount * tipPercentage) / 100;
}

// Pruebas
console.log(calculateTip(100, 10));      // 10
console.log(calculateTip(1524.33, 25));  // 381.0825
console.log(calculateTip(-50, 10));      // "Los valores deben ser positivos"
