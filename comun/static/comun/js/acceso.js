// Pantalla de acceso: mostrar u ocultar la contraseña.
(function () {
  'use strict';

  const clave = document.getElementById('clave');
  const ver = document.getElementById('ver');

  if (!clave || !ver) {
    return;
  }

  ver.addEventListener('click', () => {
    const oculta = clave.type === 'password';
    clave.type = oculta ? 'text' : 'password';
    ver.setAttribute('aria-pressed', String(oculta));
    ver.setAttribute(
      'aria-label',
      oculta ? 'Ocultar contraseña' : 'Mostrar contraseña',
    );
  });
})();
