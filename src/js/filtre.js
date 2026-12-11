/*
  Filtre de la programmation — visible sur /programmation.html
  (encadré « Filtrer la programmation » : style + mois, bouton « Filtrer »).
  Code généré par IA : Claude Opus 5.5 (Anthropic), décembre 2026.
  Prompt : « Écris en JS un filtre des concerts par style et par mois
  avec des data-attributs sur les cartes, et un texte qui annonce
  le nombre de concerts affichés (aria-live). »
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
