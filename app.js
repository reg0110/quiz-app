function responder(opcion) {
  const resultado = document.getElementById("resultado");

  if (opcion === "bien") {
    resultado.textContent = "🎉 ¡Correcto!";
    resultado.style.color = "green";
  } else {
    resultado.textContent = "❌ Incorrecto";
    resultado.style.color = "red";
  }
}