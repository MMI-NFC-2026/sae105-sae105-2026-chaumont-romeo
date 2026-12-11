/*
  filtre.js
*/

const formulaire = document.querySelector('#filtre');
const cartes = document.querySelectorAll('#liste-concerts .carte');
const resultat = document.querySelector('#resultat');

function filtrer(evt) {
  evt.preventDefault(); // on reste sur la page, pas d'envoi du formulaire

  const style = formulaire.elements.style.value; // "" = tous
  const mois = formulaire.elements.mois.value;
  let nombre = 0;

  cartes.forEach(function (carte) {
    const bonStyle = style === '' || carte.dataset.style === style;
    const bonMois = mois === '' || carte.dataset.mois === mois;
    carte.hidden = !(bonStyle && bonMois);
    if (!carte.hidden) {
      nombre++;
    }
  });

  if (nombre === 0) {
    resultat.textContent = 'Aucun concert ne correspond à ce filtre.';
  } else if (nombre === 1) {
    resultat.textContent = '1 concert correspond à ce filtre.';
  } else {
    resultat.textContent = nombre + ' concerts correspondent à ce filtre.';
  }
}

if (formulaire && resultat) {
  formulaire.addEventListener('submit', filtrer);
}
