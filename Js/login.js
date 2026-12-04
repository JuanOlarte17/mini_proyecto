const form = document.querySelector('#form');

form.addEventListener('submit', function (e) {
  e.preventDefault();
  const correo = document.querySelector('#correo').value;
  const clave  = document.querySelector('#clave').value;

  const usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];
  const usuario = usuarios.find(u => u.correo === correo && u.clave === clave);

  if (usuario) {
    localStorage.setItem('sesion', JSON.stringify(usuario));
    window.location.href = 'Inicio.html';
  } else {
    document.querySelector('#error').textContent = 'Correo o clave incorrectos';
  }
});
