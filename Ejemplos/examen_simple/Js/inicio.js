// Examen: mostrar el nombre de la persona que ingresó
const sesion = JSON.parse(localStorage.getItem('sesion'));

if (!sesion) {
  window.location.href = 'Index.html';   // nadie ha iniciado sesión
} else {
  document.querySelector('#nombre').textContent = sesion.nombre;
}

document.querySelector('#salir').addEventListener('click', function () {
  localStorage.removeItem('sesion');
  window.location.href = 'Index.html';
});
