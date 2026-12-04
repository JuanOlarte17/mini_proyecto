const formulario = document.querySelector("#formulario");
const contenedor = document.querySelector("#registros");

formulario.addEventListener("submit", (e) => {
  e.preventDefault();

  const datos = new FormData(formulario);

  for (const [nombre, valor] of datos.entries()) {
    if (valor.trim() === "") {
      alert("No puede haber campos vacíos");
      return;
    }
  }

  const registros = JSON.parse(localStorage.getItem("registros")) || [];
  registros.push(Object.fromEntries(datos.entries()));
  localStorage.setItem("registros", JSON.stringify(registros));

  formulario.reset();
  mostrarRegistros();
});

function mostrarRegistros() {
  const registros = JSON.parse(localStorage.getItem("registros")) || [];
  contenedor.innerHTML = "";

  registros.forEach((registro, i) => {
    const p = document.createElement("p");
    p.textContent = (i + 1) + ". " + Object.values(registro).join(" | ");
    contenedor.appendChild(p);
  });
}

mostrarRegistros();
