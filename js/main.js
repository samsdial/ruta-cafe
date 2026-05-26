/**
 * Café y Magia - La Ruta
 * JavaScript vanilla - interactividad básica
 */

document.addEventListener('DOMContentLoaded', function () {
  // Smooth scroll para enlaces internos (backup por si el navegador no soporta scroll-behavior)
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
});
