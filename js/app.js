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

// ---- Progreso del estudiante ----
// El progreso real se basa en dos cosas: cuántos de los módulos del curso
// ya abrió el estudiante (ver sus recursos en curso.html) y si ya entregó
// el proyecto final (exam.html). Se guarda por usuario en LocalStorage.
function progressKey(){
  const user = (typeof getCurrentUser === 'function') ? getCurrentUser() : null;
  const uid = user ? (user.username || user.id || 'anon') : 'anon';
  return `hti_progress_${uid}`;
}
function loadProgressState(){
  try{ return JSON.parse(localStorage.getItem(progressKey()) || '{}'); }catch(e){ return {}; }
}
function saveProgressState(p){
  localStorage.setItem(progressKey(), JSON.stringify(p));
}
function markModuleViewed(moduleId){
  const p = loadProgressState();
  p.modulesViewed = p.modulesViewed || [];
  const key = String(moduleId);
  if(!p.modulesViewed.includes(key)) p.modulesViewed.push(key);
  saveProgressState(p);
}
function markProjectSubmitted(){
  const p = loadProgressState();
  p.projectSubmitted = true;
  saveProgressState(p);
}
function isModuleViewed(moduleId){
  const p = loadProgressState();
  return (p.modulesViewed || []).includes(String(moduleId));
}
// totalModules = número de módulos del curso (hoy 5, tomado de modules.json)
function getProgressSummary(totalModules){
  const p = loadProgressState();
  const viewedCount = (p.modulesViewed || []).length;
  const projectSubmitted = !!p.projectSubmitted;
  const totalSteps = totalModules + 1; // +1 = entrega del proyecto final
  const doneSteps = Math.min(viewedCount, totalModules) + (projectSubmitted ? 1 : 0);
  const percent = totalSteps > 0 ? Math.round((doneSteps / totalSteps) * 100) : 0;
  return { viewedCount: Math.min(viewedCount, totalModules), totalModules, projectSubmitted, percent };
}
