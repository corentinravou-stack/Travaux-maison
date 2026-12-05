# Évolutions demandées

Liste tenue au fil des retours d'usage. Les demandes de la V1.1 seront
traitées ensemble, après 2 à 3 semaines d'utilisation.

## À confirmer

- *Proposé* : bouton « Changer mon mot de passe » dans Réglages.

## V1.1 — fait le 05/12/2026

- **Fiche complète à la création** : le « + » ouvre directement la fiche
  complète (la feuille d'ajout rapide et « Plus de détails » sont supprimées).
  Rien n'est enregistré avant « ✓ Valider » ; « ‹ » abandonne la saisie
  (confirmation demandée si quelque chose a été saisi).
- **Bouton « ✓ Valider »** en haut de la fiche (création et modification) :
  enregistre et ramène à l'écran précédent. En modification, les champs
  continuent aussi de s'enregistrer seuls, rien n'est perdu en sortant par « ‹ ».
- **Liste d'achats dans chaque travail** : ajouter une ligne (Entrée ou
  « Ajouter »), la cocher, la modifier, la supprimer (🗑). Les lignes cochées
  passent en bas, barrées. Table `achats`, migration
  `supabase/migrations/2026-12-05-achats.sql`.
- **Écran « Courses »** (nouvel onglet 🛒, avec le nombre de choses à acheter) :
  tous les achats non cochés, regroupés par travail. Cocher ici coche dans le
  travail ; la ligne reste affichée barrée jusqu'au changement d'écran, pour
  pouvoir corriger une erreur.

## Déjà corrigé

- Pièce à créer deux fois (réseau lent : affichage tardif puis doublon) —
  corrigé le 28/11/2026.
