// ----- Sesión -----
const sesion = JSON.parse(localStorage.getItem('sesion'));
if (!sesion) {
  window.location.href = 'index.html';
} else {
  document.querySelector('#nombre').textContent = sesion.nombre;
}
document.querySelector('#salir').addEventListener('click', function () {
  localStorage.removeItem('sesion');
  window.location.href = 'index.html';
});

// ----- FormData -----
const form = document.querySelector('#formDatos');
const mensaje = document.querySelector('#mensaje');
const tabla = document.querySelector('#tabla');

form.addEventListener('submit', function (e) {
  e.preventDefault();

  const datos = new FormData(form);
  const registro = Object.fromEntries(datos);   // {campo: valor}

  // Validar que no haya campos vacíos
  for (const campo in registro) {
    if (registro[campo].trim() === '') {
      mensaje.textContent = 'El campo "' + campo + '" está vacío';
      return;
    }
  }

  // Guardar en localStorage
  const registros = JSON.parse(localStorage.getItem('registros')) || [];
  registros.push(registro);
  localStorage.setItem('registros', JSON.stringify(registros));

  mensaje.textContent = '';
  form.reset();
  mostrar();
});

// ----- Mostrar registros -----
function mostrar() {
  const registros = JSON.parse(localStorage.getItem('registros')) || [];
  tabla.innerHTML = '';
  if (registros.length === 0) return;

  const encabezado = tabla.insertRow();
  Object.keys(registros[0]).forEach(c => encabezado.insertCell().textContent = c);

  registros.forEach(r => {
    const fila = tabla.insertRow();
    Object.values(r).forEach(v => fila.insertCell().textContent = v);
  });
}
mostrar();
