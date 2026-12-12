"use strict"
const themeBtn = document.getElementById('theme-toggle');
(function () {
  if (localStorage.getItem('color-theme') === 'dark' || (!('color-theme' in localStorage) && window.matchMedia('(prefers-color-scheme:dark)').matches)) {
    document.documentElement.classList.add('dark')
  } else {
    ;
    document.documentElement.classList.remove('dark');
  };

})();


themeBtn.addEventListener('click', function () {
  document.documentElement.classList.toggle('dark');

  if (localStorage.getItem('color-theme') && localStorage.getItem('color-theme') === 'light') {
    localStorage.setItem('color-theme', 'dark');

  } else {
    localStorage.setItem('color-theme', 'light');
  };

});