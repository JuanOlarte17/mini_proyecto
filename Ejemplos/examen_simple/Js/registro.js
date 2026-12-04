// Examen: registro sin validaciones
const form = document.querySelector('#form');

form.addEventListener('submit', function (e) {
  e.preventDefault();

  // 1. Leer lo que hay en localStorage (o un arreglo vacío)
  const usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];

  // 2. Crear el usuario y agregarlo al arreglo
  usuarios.push({
    nombre: document.querySelector('#nombre').value,
    correo: document.querySelector('#correo').value,
    clave:  document.querySelector('#clave').value
  });

  // 3. Guardar el arreglo y pasar al login
  localStorage.setItem('usuarios', JSON.stringify(usuarios));
  window.location.href = 'Index.html';
});
