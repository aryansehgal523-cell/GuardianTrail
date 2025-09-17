(function(){
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Populate language selector
  const langSelect = document.getElementById('langSelect');
  if (langSelect && window.I18N) {
    Object.entries(window.I18N.locales).forEach(([code, name]) => {
      const opt = document.createElement('option');
      opt.value = code; opt.textContent = name;
      if (code === window.I18N.current) opt.selected = true;
      langSelect.appendChild(opt);
    });
    langSelect.addEventListener('change', (e)=>{
      window.I18N.set(e.target.value);
    })
  }

  // Simple nav hover underline
  document.querySelectorAll('nav a').forEach(a=>{
    a.addEventListener('mouseenter',()=>a.style.textDecoration='underline');
    a.addEventListener('mouseleave',()=>a.style.textDecoration='none');
  })
})();