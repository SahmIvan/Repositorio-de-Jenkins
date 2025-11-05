const { suma } = require("./index");

const resultado = suma(2, 3);

// Prueba positiva
if (resultado === 5) {
  console.log("PASS");
  // Salir del proceso
  process.exit(0);
} else {
  console.log("FAIL");
  process.exit(1);
}
