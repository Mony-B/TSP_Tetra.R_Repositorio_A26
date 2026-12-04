// Pantallas de acceso y registro: mostrar u ocultar la contraseña.
(function () {
  'use strict';

  const campos = document.querySelectorAll('input[data-clave]');
  const ver = document.getElementById('ver');

  if (campos.length === 0 || !ver) {
    return;
  }

  ver.addEventListener('click', () => {
    const oculta = campos[0].type === 'password';
    campos.forEach((campo) => {
      campo.type = oculta ? 'text' : 'password';
    });
    ver.setAttribute('aria-pressed', String(oculta));
    ver.setAttribute(
      'aria-label',
      oculta ? 'Ocultar contraseña' : 'Mostrar contraseña',
    );
  });
})();
