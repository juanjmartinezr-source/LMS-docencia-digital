// Utilidades globales: tema, loader, etc.
function setTheme(theme){
  if(theme === 'dark') document.documentElement.setAttribute('data-theme','dark');
  else document.documentElement.removeAttribute('data-theme');
  localStorage.setItem('hti_theme', theme);
  const themeBtn = document.getElementById('themeToggle');
  if(themeBtn) themeBtn.innerHTML = theme === 'dark'
    ? '<i class="fa-solid fa-sun"></i>'
    : '<i class="fa-solid fa-moon"></i>';
}
function toggleTheme(){
  const current = localStorage.getItem('hti_theme') === 'dark' ? 'dark' : 'light';
  const next = current === 'dark' ? 'light' : 'dark';
  setTheme(next);
}
document.addEventListener('DOMContentLoaded', () => {
  const theme = localStorage.getItem('hti_theme') || 'light';
  setTheme(theme);

  // loader simple
  const loader = document.getElementById('loader');
  if(loader) setTimeout(()=>{ loader.style.display='none'; document.body.classList.remove('loaded');}, 600);

  // Botón de tema: disponible en cualquier página que lo incluya
  const themeBtn = document.getElementById('themeToggle');
  if(themeBtn) themeBtn.addEventListener('click', () => toggleTheme());

  // Cerrar sesión: disponible en cualquier página que lo incluya
  const logoutBtn = document.getElementById('logoutBtn');
  if(logoutBtn) logoutBtn.addEventListener('click', () => {
    if(typeof logout === 'function') logout();
    location.href = 'login.html';
  });
});
