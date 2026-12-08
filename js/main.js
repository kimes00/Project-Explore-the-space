document.addEventListener('DOMContentLoaded', () => {
  const currentLang = localStorage.getItem('space_lang') || 'ar';
  setLanguage(currentLang);

  const langBtn = document.getElementById('lang-btn');
  if (langBtn) {
    langBtn.addEventListener('click', () => {
      const nextLang = document.documentElement.lang === 'ar' ? 'en' : 'ar';
      setLanguage(nextLang);
    });
  }

  const menuToggle = document.getElementById('menu-toggle');
  const navMenu = document.getElementById('nav-menu');
  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      navMenu.classList.toggle('open');
    });
  }
});

function setLanguage(lang) {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  localStorage.setItem('space_lang', lang);

  const langBtn = document.getElementById('lang-btn');
  if (langBtn) {
    langBtn.textContent = lang === 'ar' ? 'English' : 'العربية';
  }

  window.dispatchEvent(new CustomEvent('langChanged', { detail: lang }));
}