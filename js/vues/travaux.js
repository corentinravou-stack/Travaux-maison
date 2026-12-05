// =====================================================================
// Écrans « Travaux » (liste et kanban).
// Le bouton « + » ouvre la fiche de création (voir travail.js).
// =====================================================================

import { travauxActifs } from '../store.js';
import { barreFiltres, lireFiltres, filtrer, trier, carteTravail, colonnesKanban, vide } from './composants.js';

export function vueListe() {
  const f = lireFiltres();
  const liste = trier(filtrer(travauxActifs(), f), f.tri);
  return {
    titre: 'Travaux',
    onglet: 'travaux',
    bascule: { liste: '#/', kanban: '#/kanban', actif: 'liste' },
    contenu: barreFiltres(f) + (liste.length
      ? `<div class="liste">${liste.map((t) => carteTravail(t)).join('')}</div>`
      : vide(travauxActifs().length
        ? 'Aucun travail ne correspond à ces filtres.'
        : 'Aucun travail pour l’instant.<br>Touchez <strong>+</strong> pour noter le premier.')),
  };
}

export function vueKanban() {
  const f = lireFiltres();
  const liste = trier(filtrer(travauxActifs(), f, { avecStatut: false }), f.tri);
  return {
    titre: 'Travaux',
    onglet: 'travaux',
    bascule: { liste: '#/', kanban: '#/kanban', actif: 'kanban' },
    large: true,
    contenu: barreFiltres(f, { avecStatut: false }) + colonnesKanban(liste),
  };
}
