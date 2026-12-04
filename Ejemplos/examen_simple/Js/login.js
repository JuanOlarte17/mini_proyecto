// Examen: login, solo comprueba que usuario y clave coincidan
const form = document.querySelector('#form');

form.addEventListener('submit', function (e) {
  e.preventDefault();

  const correo = document.querySelector('#correo').value;
  const clave  = document.querySelector('#clave').value;
  const usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];

  // find devuelve el usuario que coincida, o undefined
  const encontrado = usuarios.find(u => u.correo === correo && u.clave === clave);

  if (encontrado) {
    localStorage.setItem('sesion', JSON.stringify(encontrado));
    window.location.href = 'Inicio.html';
  } else {
    document.querySelector('#error').textContent = 'Usuario o clave incorrectos';
  }
});
