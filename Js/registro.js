const form   = document.querySelector('#form');
const nombre = document.querySelector('#nombre');
const correo = document.querySelector('#correo');
const clave  = document.querySelector('#clave');

// Expresiones regulares
const regexNombre = /^[A-Za-zÁÉÍÓÚáéíóúÑñ ]{3,}$/;
const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const regexClave  = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d).{8,}$/;

// Valida un campo y muestra el error; devuelve true si es válido
function validar(input, regex, errorId, mensaje) {
  const ok = regex.test(input.value);
  document.querySelector(errorId).textContent = ok ? '' : mensaje;
  return ok;
}
const vNombre = () => validar(nombre, regexNombre, '#errNombre', 'Solo letras, mínimo 3');
const vCorreo = () => validar(correo, regexCorreo, '#errCorreo', 'Correo no válido');
const vClave  = () => validar(clave, regexClave, '#errClave', 'Mínimo 8, con mayúscula, minúscula y número');

// Validación en tiempo real
nombre.addEventListener('input', vNombre);
correo.addEventListener('input', vCorreo);
clave.addEventListener('input', vClave);

form.addEventListener('submit', function (e) {
  e.preventDefault();
  if (!(vNombre() & vCorreo() & vClave())) return;

  const usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];

  if (usuarios.find(u => u.correo === correo.value)) {
    document.querySelector('#errCorreo').textContent = 'Ese correo ya existe';
    return;
  }

  usuarios.push({ nombre: nombre.value, correo: correo.value, clave: clave.value });
  localStorage.setItem('usuarios', JSON.stringify(usuarios));
  window.location.href = 'Index.html';
});
