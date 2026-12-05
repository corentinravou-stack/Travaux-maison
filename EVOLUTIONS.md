# Évolutions demandées

Liste tenue au fil des retours d'usage. Les demandes de la V1.1 seront
traitées ensemble, après 2 à 3 semaines d'utilisation.

## V1.1 — à faire

- **Bouton « ✓ Valider » sur la fiche d'un travail** (création et modification) :
  aujourd'hui chaque champ s'enregistre seul et on sort avec « ‹ Retour », ce
  qui n'est pas naturel. Ajouter une coche de validation qui enregistre et
  ramène à l'écran précédent.
- **Ouvrir directement la fiche complète à la création d'un travail**, au lieu
  de la feuille d'ajout rapide (intitulé, pièce, priorité) suivie de « Plus de
  détails ». À combiner avec le bouton « ✓ Valider » ci-dessus.
- **Liste d'achats dans chaque travail** : liste libre de choses à acheter
  (« 2 sacs de plâtre », « chevilles 6 mm »…). On tape une ligne pour l'ajouter,
  on la coche quand c'est acheté, on peut la modifier ou la supprimer.
  Technique : nouvelle table `achats` (travail, libellé, acheté oui/non, ordre),
  donc une migration SQL à exécuter dans Supabase.
- **Écran « Courses »** (confirmé) : regroupe tous les achats non cochés de
  tous les travaux, avec le nom du travail, pour faire les courses en une fois.
  Cocher depuis cet écran coche aussi dans le travail.
- **Supprimer la feuille d'ajout rapide** (confirmé) : le « + » ouvre
  directement la fiche complète (voir plus haut). Pas d'option « ajouter et
  continuer ».
- *Proposé, à confirmer* : bouton « Changer mon mot de passe » dans Réglages.

## Déjà corrigé

- Pièce à créer deux fois (réseau lent : affichage tardif puis doublon) —
  corrigé le 28/11/2026.
