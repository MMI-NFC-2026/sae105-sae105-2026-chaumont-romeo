/*
  Menu repliable — visible sur toutes les pages, par ex. /index.html
  (bouton « Ouvrir le menu » en haut à droite).
  Code généré par IA : Claude Opus 5.5 (Anthropic), décembre 2026.
  Prompt : « Écris un menu repliable accessible en JS : aria-expanded,
  bloquer le défilement quand il est ouvert, fermer avec Échap,
  remettre le focus sur le bouton. »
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
