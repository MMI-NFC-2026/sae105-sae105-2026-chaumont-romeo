/*
  menu.js
*/

// On signale que le JS marche : le CSS cache alors le menu (classe .js)
document.documentElement.classList.add('js');

// Le reste attend que la page soit chargée (le script est dans le <head>)
document.addEventListener('DOMContentLoaded', function () {
const boutonOuvrir = document.querySelector('.bouton-menu');
const boutonFermer = document.querySelector('.menu-fermer');
const menu = document.querySelector('#menu');

function ouvrirMenu() {
  document.documentElement.classList.add('menu-ouvert');
  boutonOuvrir.ariaExpanded = 'true';
  boutonFermer.focus();
}

function fermerMenu() {
  document.documentElement.classList.remove('menu-ouvert');
  boutonOuvrir.ariaExpanded = 'false';
  boutonOuvrir.focus();
}

if (boutonOuvrir && boutonFermer && menu) {
  boutonOuvrir.addEventListener('click', ouvrirMenu);
  boutonFermer.addEventListener('click', fermerMenu);

  // Touche Échap pour fermer
  document.addEventListener('keydown', function (evt) {
    if (evt.key === 'Escape' && boutonOuvrir.ariaExpanded === 'true') {
      fermerMenu();
    }
  });
}
});
