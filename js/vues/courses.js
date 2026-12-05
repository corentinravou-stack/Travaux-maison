// =====================================================================
// Écran « Courses » : tous les achats pas encore cochés, de tous les
// travaux, regroupés par travail. Cocher ici coche aussi dans le travail.
// =====================================================================

import { etat, parId, travailVisible } from '../store.js';
import { esc, actions } from '../ui.js';
import { moteur, modifierAchat } from '../donnees.js';
import { trier, vide } from './composants.js';

// Lignes cochées depuis l'arrivée sur l'écran : elles restent affichées
// (barrées) pour pouvoir corriger une erreur, jusqu'au prochain changement d'écran.
const cocheesIci = new Set();
window.addEventListener('hashchange', () => cocheesIci.clear());

/** Achats des travaux visibles (ni à la corbeille, ni dans un chantier supprimé). */
const achatsDesTravaux = () => etat.donnees.achats.filter((a) => travailVisible(parId('travaux', a.travail_id)));

/** Nombre de choses à acheter (pastille de l'onglet). */
export const nombreCourses = () => achatsDesTravaux().filter((a) => !a.achete).length;

export function vueCourses() {
  const vue = { titre: 'Courses', onglet: 'courses', sansFab: true };
  if (moteur().achatsAbsents) {
    return { ...vue, contenu: vide('La liste d’achats n’est pas encore activée dans la base en ligne.<br>Voir MISE-EN-SERVICE.md, étape « Mise à jour V1.1 ».') };
  }

  const affiches = achatsDesTravaux().filter((a) => !a.achete || cocheesIci.has(a.id));
  if (!affiches.length) {
    return { ...vue, contenu: vide('Rien à acheter pour l’instant.<br>Ajoutez des achats depuis la fiche d’un travail (section « Liste d’achats »).') };
  }

  const travaux = trier([...new Set(affiches.map((a) => a.travail_id))].map((id) => parId('travaux', id)), 'priorite');
  const restants = affiches.filter((a) => !a.achete).length;

  const groupes = travaux.map((t) => {
    const lignes = affiches
      .filter((a) => a.travail_id === t.id)
      .sort((a, b) => (a.ordre ?? 0) - (b.ordre ?? 0));
    const contexte = [parId('chantiers', t.chantier_id)?.intitule, parId('zones', t.zone_id)?.nom].filter(Boolean).join(' · ');
    return `
      <section class="groupe-courses">
        <a class="titre-courses" href="#/travail/${t.id}">
          <span>${esc(t.intitule)}${contexte ? `<small>${esc(contexte)}</small>` : ''}</span>
          <span aria-hidden="true">›</span>
        </a>
        ${lignes.map((a) => `
          <label class="ligne-achat ligne-courses${a.achete ? ' achete' : ''}">
            <span class="case-achat"><input type="checkbox" data-change="courses-cocher" data-id="${a.id}" ${a.achete ? 'checked' : ''}></span>
            <span class="libelle-achat">${esc(a.libelle)}</span>
          </label>`).join('')}
      </section>`;
  }).join('');

  return {
    ...vue,
    contenu: `
      <p class="aide">${restants ? `${restants} chose${restants > 1 ? 's' : ''} à acheter.` : 'Tout est acheté !'}
        Cochez au fur et à mesure : c’est aussi coché dans le travail.</p>
      ${groupes}`,
  };
}

actions['courses-cocher'] = (el) => {
  cocheesIci.add(el.dataset.id);
  modifierAchat(el.dataset.id, { achete: el.checked });
  actions['rendre']();
};
