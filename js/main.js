// ============ VALIDACIÓN DEL FORMULARIO ============
// Requisito del examen: mostrar mensajes adecuados al usuario.

// 1. Tomamos los elementos del HTML por su id
const formulario = document.getElementById("formulario");
const mensaje = document.getElementById("mensaje");

// 2. Escuchamos el envío del formulario
formulario.addEventListener("submit", function (evento) {
  evento.preventDefault(); // evita que la página se recargue

  // 3. Leemos los valores y quitamos espacios con trim()
  const nombre = document.getElementById("nombre").value.trim();
  const telefono = document.getElementById("telefono").value.trim();
  const pedido = document.getElementById("pedido").value.trim();

  // 4. Validación: campos vacíos (Escenario 2 de las HU)
  if (nombre === "" || telefono === "" || pedido === "") {
    mensaje.textContent = "Por favor, completa todos los campos.";
    mensaje.className = "mensaje error";
    return; // detiene la función aquí
  }

  // 5. Validación extra: el teléfono debe ser numérico
  if (isNaN(telefono)) {
    mensaje.textContent = "El teléfono debe contener solo números.";
    mensaje.className = "mensaje error";
    return;
  }

  // 6. Todo correcto (Escenario 1 de las HU): mensaje de éxito
  mensaje.textContent = "¡Pedido enviado exitosamente!";
  mensaje.className = "mensaje exito";
  formulario.reset(); // limpia el formulario
});
