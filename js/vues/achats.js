// =====================================================================
// Liste d'achats d'un travail (section de la fiche) :
// on tape une ligne pour l'ajouter, on la coche quand c'est acheté,
// on peut la modifier ou la supprimer.
// =====================================================================

import { achatsDe } from '../store.js';
import { esc, actions, toast } from '../ui.js';
import { moteur, creerAchat, modifierAchat, supprimerAchat } from '../donnees.js';

export function sectionAchats(travailId) {
  if (moteur().achatsAbsents) {
    return `
      <h2 class="titre-section">Liste d'achats</h2>
      <p class="aide">La liste d'achats n'est pas encore activée dans la base en ligne
        (une petite opération à faire une fois dans Supabase, voir MISE-EN-SERVICE.md).</p>`;
  }
  const achats = achatsDe(travailId);
  const restants = achats.filter((a) => !a.achete).length;
  return `
    <h2 class="titre-section">Liste d'achats ${restants ? `<span class="compteur">${restants}</span>` : ''}</h2>
    <div class="liste-achats">
      ${achats.map((a) => `
        <div class="ligne-achat${a.achete ? ' achete' : ''}">
          <label class="case-achat"><input type="checkbox" data-change="achat-cocher" data-id="${a.id}" ${a.achete ? 'checked' : ''}
            aria-label="${a.achete ? 'Acheté' : 'À acheter'} : ${esc(a.libelle)}"></label>
          <input class="libelle-achat" value="${esc(a.libelle)}" data-change="achat-renommer" data-id="${a.id}" aria-label="Modifier « ${esc(a.libelle)} »" autocomplete="off">
          <button class="bouton-icone danger" data-action="achat-supprimer" data-id="${a.id}" aria-label="Supprimer « ${esc(a.libelle)} »">🗑</button>
        </div>`).join('')}
    </div>
    <form class="ligne-edition" data-submit="achat-ajouter" data-travail="${travailId}">
      <input name="libelle" placeholder="Ajouter un achat (ex. 2 sacs de plâtre)" autocomplete="off" enterkeyhint="enter" aria-label="Nouvel achat">
      <button type="submit" class="secondaire">Ajouter</button>
    </form>`;
}

actions['achat-ajouter'] = (form) => {
  const libelle = form.libelle.value.trim();
  if (!libelle) return;
  creerAchat(form.dataset.travail, libelle);
  actions['rendre']();
  // On garde le curseur dans le champ pour enchaîner les lignes.
  document.querySelector('[data-submit="achat-ajouter"] input')?.focus();
};

actions['achat-cocher'] = (el) => {
  modifierAchat(el.dataset.id, { achete: el.checked });
  actions['rendre']();
};

actions['achat-renommer'] = (el) => {
  const libelle = el.value.trim();
  if (!libelle) {
    el.value = el.defaultValue;
    toast('Pour retirer cette ligne, touchez 🗑', true);
    return;
  }
  modifierAchat(el.dataset.id, { libelle });
};

actions['achat-supprimer'] = (el) => {
  supprimerAchat(el.dataset.id);
  actions['rendre']();
};
