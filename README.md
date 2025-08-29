# Calculadora de Propinas

Este es un proyecto simple en JavaScript para calcular propinas basado en el monto de la cuenta y el porcentaje de propina deseado.

## Descripción

Este proyecto contiene una función que permite calcular automáticamente la propina a partir del monto de la cuenta y el porcentaje de propina que se desea dar. La función incluye validación para asegurar que los valores ingresados sean positivos.

## Funcionalidades

- **Cálculo de propinas**: Calcula la propina basada en el monto de la cuenta y el porcentaje
- **Validación de datos**: Verifica que los valores ingresados sean positivos
- **Fácil de usar**: Función simple y directa
- **Ejemplos incluidos**: Casos de prueba para demostrar el uso

## Estructura del Proyecto

```
fund-prog-js/
├── index.js          # Archivo principal con la función de cálculo
└── README.md         # Este archivo
```

## Uso

### Función `calculateTip(billAmount, tipPercentage)`

**Parámetros:**
- `billAmount` (number): El monto de la cuenta
- `tipPercentage` (number): El porcentaje de propina (ej: 10 para 10%)

**Retorna:**
- El monto de la propina calculada
- Un mensaje de error si los valores son negativos

### Ejemplos de Uso

```javascript
// Calcular 10% de propina en una cuenta de $100
console.log(calculateTip(100, 10));      // Resultado: 10

// Calcular 25% de propina en una cuenta de $1524.33
console.log(calculateTip(1524.33, 25));  // Resultado: 381.0825

// Intentar con valores negativos
console.log(calculateTip(-50, 10));      // Resultado: "Los valores deben ser positivos"
```

## Instalación y Ejecución

1. **Clona o descarga el proyecto**
2. **Asegúrate de tener Node.js instalado** (versión 12 o superior)
3. **Ejecuta el archivo:**
   ```bash
   node index.js
   ```

## Código

```javascript
// Función para calcular propina
function calculateTip(billAmount, tipPercentage) {
  if (billAmount < 0 || tipPercentage < 0) {
    return "Los valores deben ser positivos";
  }
  return (billAmount * tipPercentage) / 100;
}
```

## Casos de Prueba

El proyecto incluye varios casos de prueba que demuestran:

- Cálculo correcto con valores positivos
- Manejo de decimales
- Validación de valores negativos
- Diferentes porcentajes de propina

## Contribuciones

Si quieres contribuir a este proyecto:

1. Haz un fork del repositorio
2. Crea una rama para tu nueva funcionalidad
3. Realiza tus cambios
4. Envía un pull request

## Licencia

Este proyecto está bajo la Licencia MIT. Puedes usar, modificar y distribuir este código libremente.

## Autor

Desarrollado como parte de un proyecto de fundamentos de programación en JavaScript.

