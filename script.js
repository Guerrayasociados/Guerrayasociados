document.querySelectorAll('.toggle').forEach(btn => {
  btn.addEventListener('click', () => {

    const card = btn.closest('.card');
    const icono = btn.querySelector('.icono');

    card.classList.toggle('activo');

    icono.textContent = card.classList.contains('activo') ? '-' : '+';

  });
});