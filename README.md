# Tracker d'esprits Fortnite

Petit outil pour suivre les esprits récupérés, avec une version overlay Windows et une version web/mobile.

Le catalogue réunit 69 esprits, dont 27 issus du Chapitre 7 - Saison 4 et 17 du mini-chapitre Treasure Hunters. Les ajouts Fortnitemares Honey et One Wish Willow ont chacun six variantes. Mega Man n'a que sa variante Normal.

## Fonctionnalités

- Fenêtre toujours au-dessus des autres applications (overlay Windows)
- Cases à cocher pour marquer les esprits récupérés
- Barre de progression automatique
- Filtre de recherche
- Filtre "manquants seulement"
- Miniatures des esprits dans la liste (via `esprits_images.json`)
- Sauvegarde locale automatique dans `etat_esprits.json`
- Vue web/mobile dans le dossier `app-mobile/` avec accès rapide et progressions par chapitre/saison

## Fichiers

- `overlay_esprits.py` : application principale Windows
- `app-mobile/` : tracker web/mobile
- `esprits.txt` : liste des esprits de la saison active (1 nom par ligne)
- `esprits_images.json` : catalogue des esprits et images
- `etat_esprits.json` : état sauvegardé (généré automatiquement)
- `etat_esprits_maitrise.json` : suivi des esprits maîtrisés (si utilisé)
- `lancer_overlay.bat` : lanceur rapide Windows

## Utilisation

1. Édite `esprits.txt` si besoin (ou garde la liste déjà pré-remplie).
2. Double-clique sur `lancer_overlay.bat`.
3. Place la fenêtre où tu veux sur ton écran.
4. Coche au fur et à mesure ce que tu as récupéré.
5. Si tu modifies `esprits.txt` ou `esprits_images.json`, clique "Recharger la liste".
6. Pour la version web/mobile, ouvre `app-mobile/index.html` via un petit serveur local ou le fichier servi actuellement par `serve.js`.

## Prérequis

- Windows pour l'overlay Python
- Python 3.10+
- Pillow (pour afficher les miniatures) : `pip install pillow`
- Pour l'app mobile, un navigateur moderne suffit

## Astuce overlay

La fenêtre est semi-transparente et "toujours au-dessus". Si tu veux la rendre plus ou moins visible, change cette ligne dans `overlay_esprits.py` :

```python
self.root.attributes("-alpha", 0.92)
```

Exemple : `0.75` = plus transparent, `1.0` = opaque.

## Mise à jour récente

Le catalogue inclut les 17 esprits disponibles du mini-chapitre Treasure Hunters dans une section distincte, sans modifier la saison 4. Les variantes de toutes les saisons sont alignées sur spritelocker.com : les variantes Or, Maudit et Fortune de Treasure Hunters sont suivies lorsqu'elles existent, et l'overlay Windows affiche aussi la Saison 3.
