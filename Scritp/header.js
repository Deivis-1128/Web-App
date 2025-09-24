// Activar íconos de navegación
document.querySelectorAll('.nav-icon').forEach(icon => {
  icon.addEventListener('click', () => {
    document.querySelectorAll('.nav-icon').forEach(i => i.classList.remove('active'));
    icon.classList.add('active');
  });
});

// Toggle Dark Mode
const toggleBtn = document.querySelector('.dark-mode-toggle');
toggleBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
});
