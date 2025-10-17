
// Creado Por: [Danie José Pérez Dávila] Cuenta: 31441198 DESARROLLO DE APLICACIONES DE VANGUARDIA 2025Q4


// 1. Importar el módulo de Express
const express = require('express');

// 2. Crear una instancia de la aplicación Express
const app = express();

// 3. Definir el puerto
const PORT = 3000;

// 4. Crear la ruta principal (raíz)
app.get('/', (req, res) => {
  res.send('¡Hola Mundo! Servidor creado desde VS Code para servidor básico con Node.js.');
});

// 5. Iniciar el servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});