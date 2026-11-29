# Trésors de la Sunnah

Jeu-questionnaire islamique interactif, inspiré des jeux télévisés à buzzers, consacré à la religion musulmane et en particulier aux hadiths du **Sahih al-Boukhari**.

## Deux versions

| | **Version smartphone** (`mobile.html`) | **Version ordinateur** (`ordinateur.html`) |
|---|---|---|
| Écran | Portrait, tout sur un téléphone | Grand écran, lisible à distance (vidéoprojecteur, télévision) |
| Buzzers | Zones tactiles multi-touch : 2 zones, 3 zones ou grille 2 × 2, option « face à face » | Touches **A**, **F**, **J**, **L** (ou 1 à 4, ou clic) ; zones en une rangée |
| Animateur | Boutons tactiles | Raccourcis : Espace, Entrée, R, V, X, K (maintenir), Échap — ou souris |
| Révélation | Carte puis boutons en dessous | Carte et boutons de validation côte à côte |

`index.html` est une page d'accueil qui propose les deux versions et recommande celle adaptée à l'appareil. Les deux versions partagent le même moteur, les mêmes questions et la même bibliothèque : une correction de contenu profite aux deux.

Dans les deux versions : **mode solo** (record personnel conservé) et **multijoueur de 2 à 4 joueurs**.

## Lancer le jeu

Aucune installation ni compilation : HTML, CSS et JavaScript sans dépendance.

- Ouvrir `index.html` dans un navigateur, **ou**
- servir le dossier (recommandé pour l'installation sur l'écran d'accueil et le mode hors-ligne) :

```bash
python3 -m http.server 8000
# puis ouvrir http://<adresse-de-l-ordinateur>:8000 sur le téléphone
```

Le jeu peut être hébergé tel quel sur n'importe quel hébergement statique (GitHub Pages, Netlify, Vercel…). Une fois ouvert en HTTPS, il s'installe comme une application (« Ajouter à l'écran d'accueil ») et fonctionne hors-ligne.

## Déroulement d'une question

1. **Affichage** de la question et du bouton « Lancer la question ».
2. **Lancement** : chronomètre de 20 s, tous les buzzers s'activent (animation + son).
3. **Premier buzz** : le chronomètre général s'arrête, les autres buzzers sont bloqués, la zone du joueur est mise en évidence (« C'est à toi de répondre ! ») et un second chronomètre de 10 s démarre. Sans réponse dans le délai : réponse non donnée (0 point).
4. **Carte « Afficher la réponse »** : retournement 3D ; la réponse n'est insérée dans la page qu'au moment du retournement.
5. **Validation manuelle** par l'animateur : +10 / −5. Après une erreur, rebond : seuls les joueurs n'ayant pas encore répondu peuvent buzzer.
6. **Question suivante** : scores conservés, buzzers et chronomètres réinitialisés.

L'animateur peut aussi maintenir la clé (en haut) pour voir la réponse discrètement, et « Valider sans révéler » pour garder un rebond équitable.

Bonus de série (option) : +5 points toutes les 3 bonnes réponses consécutives.

Raccourcis clavier (version ordinateur) : `A` `F` `J` `L` (ou `1`–`4`) buzzers · `Espace` lancer / retourner / continuer · `Entrée` réponse donnée · `R` retourner la carte · `V` bonne réponse · `X` mauvaise réponse · `K` (maintenir) voir la réponse · `Échap` quitter.

## Architecture

```
index.html            Choix de la version (smartphone / ordinateur)
mobile.html           Version smartphone : écrans et sprite d'icônes SVG
ordinateur.html       Version ordinateur : mêmes écrans + barre des raccourcis
css/styles.css        Identité visuelle commune (jetons de couleur, motifs, animations)
css/desktop.css       Mise en page grand écran (chargée par ordinateur.html)
js/data/hadiths.js    Bibliothèque des hadiths (texte arabe, traduction, référence, commentaire)
js/data/questions.js  Catégories, niveaux et banque de questions
js/engine.js          Moteur de jeu pur (phases, buzzers, chronomètres, scores) — sans DOM
js/services.js        Stockage local, sons synthétisés (Web Audio), vibrations
js/app.js             Interface commune ; `TS.LAYOUT = "desktop"` active clavier et grand écran
sw.js, manifest       Application installable et hors-ligne
```

**Fiabilité du buzzer** : les appuis sont capturés en `pointerdown` (multi-touch). JavaScript traite les événements un par un ; le premier appel à `Game.buzz()` qui trouve la phase « open » la bascule immédiatement en « answering », donc tout appui suivant, même quasi simultané, est refusé.

**Chronomètres** : calculés à partir de l'horloge (`performance.now()`), et non en comptant des ticks, ce qui évite toute dérive.

**Stockage local** : dernière configuration (noms, options), meilleurs scores par joueur, record solo et rotation des questions déjà posées (les questions inédites sont proposées en priorité).

## Contenus religieux

- 119 questions, 10 catégories, 3 niveaux (débutant, intermédiaire, expert).
- 42 hadiths référencés : Sahih al-Boukhari (et Sahih Muslim pour les six piliers de la foi et la création des anges), avec la numérotation de Muhammad Fu'âd 'Abd al-Bâqî, utilisée notamment par l'édition de Fath al-Bârî et par sunnah.com.
- Chaque hadith indique : texte arabe (partie prophétique, parfois en extrait, sans l'isnâd), traduction française, recueil, numéro, livre (chapitre), rapporteur, et la nature du texte (parole prophétique, hadith qudsi, récit d'un compagnon).
- Les explications sont marquées comme **commentaires** et distinguées du texte des hadiths.
- Les questions qui ne reposent pas sur un hadith précis citent le Coran (sourate et verset) ou indiquent « ouvrages de sîra », « consensus des savants », etc.

> Les références ont été choisies parmi des hadiths très connus, mais **une relecture par une personne qualifiée** est vivement recommandée avant une diffusion publique. Pour ajouter du contenu, compléter `js/data/hadiths.js` puis `js/data/questions.js`, en vérifiant chaque référence dans une édition identifiée.
