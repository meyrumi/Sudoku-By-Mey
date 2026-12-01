"use strict";
let solution = [];
let startingGrid = [];
const grille = document.querySelector("#grille");
const temps = document.querySelector("#temps");
const saisieMobile = document.querySelector("#saisie-mobile");
const texteErreurs = document.querySelector("#erreurs");
const libelleErreurs = document.querySelector("#libelle-erreurs");
const boutonVies = document.querySelector("#bouton-vies");
const texteVies = document.querySelector("#texte-vies");
const boutonIndice = document.querySelector("#indice");
const texteIndices = document.querySelector("#texte-indices");
const motSudoku = document.querySelector("#mot-sudoku");
const messageSudoku = document.querySelector("#message-sudoku");
const nomMey = document.querySelector("#nom-mey");
const texteCitation = document.querySelector("#texte-citation");
const auteurCitation = document.querySelector("#auteur-citation");
const barreProgression = document.querySelector("#barre-progression");
const texteProgression = document.querySelector("#texte-progression");
const boutonNotes = document.querySelector("#bouton-notes");
const boutonPause = document.querySelector("#bouton-pause");
const iconePause = document.querySelector("#icone-pause");
const messagePause = document.querySelector("#message-pause");
const carteGrille = document.querySelector(".carte-grille");
const boiteMessage = document.querySelector("#message");
const fenetreResultat = document.querySelector("#fenetre-resultat");
const tempsFinal = document.querySelector("#temps-final");
const messageResultat = document.querySelector("#message-resultat");
const titreResultat = document.querySelector("#titre-resultat");
const texteResultat = document.querySelector("#texte-resultat");
let grilleJoueur = [];
let casesBloquees = [];
let notesCases = [];
let ligneChoisie = -1;
let colonneChoisie = -1;
let erreurs = 0;
let difficulte = "facile";
let viesActivees = false;
let indicesUtilises = 0;
let clicsNomMey = 0;
let clicsSudoku = 0;
let indicesIllimites = false;
const MAX_INDICES = 3;
const MAX_VIES = 5;
const MAX_VIES_DIFFICILE = 3;
const casesParDifficulte = {
  "tres-facile": 50,
  facile: 45,
  normal: 38,
  difficile: 32,
  expert: 27,
  professionnel: 22
};
let secondesJouees = 0;
let modeNotes = false;
let jeuEnPause = false;
let partieTerminee = false;
let minuterieMessage;
const citations = [
  { texte: "L'imagination est plus importante que le savoir.", auteur: "Albert Einstein" },
  { texte: "Le hasard ne favorise que les esprits préparés.", auteur: "Louis Pasteur" },
  { texte: "Rien ne se perd, rien ne se crée, tout se transforme.", auteur: "Antoine Lavoisier" },
  { texte: "Le plus incompréhensible dans l'univers, c'est qu'il soit compréhensible.", auteur: "Albert Einstein" },
  { texte: "Ce n'est pas parce que les choses sont difficiles que nous n'osons pas ; c'est parce que nous n'osons pas qu'elles sont difficiles.", auteur: "Sénèque" },
  { texte: "L'homme est né libre, et partout il est dans les fers.", auteur: "Jean-Jacques Rousseau" },
  { texte: "On ne se baigne jamais deux fois dans le même fleuve.", auteur: "Héraclite" },
  { texte: "Le meilleur moyen de se venger d'un ennemi, c'est de ne pas lui ressembler.", auteur: "Marc Aurèle" },
  { texte: "Il faut imaginer Sisyphe heureux.", auteur: "Albert Camus" },
  { texte: "Deviens ce que tu es.", auteur: "Friedrich Nietzsche" },
  { texte: "L'homme est la mesure de toute chose.", auteur: "Protagoras" },
  { texte: "Nous souffrons plus souvent en imagination qu'en réalité.", auteur: "Sénèque" },
  { texte: "Nous ne nous tenons jamais au temps présent.", auteur: "Blaise Pascal" },
  { texte: "La vie oscille, comme un pendule, de la souffrance à l'ennui.", auteur: "Arthur Schopenhauer" },
  { texte: "La mort n'est rien pour nous : quand nous sommes, la mort n'est pas là ; quand la mort est là, nous ne sommes plus.", auteur: "Épicure" },
  { texte: "On ne voit bien qu'avec le cœur. L'essentiel est invisible pour les yeux.", auteur: "Antoine de Saint-Exupéry" },
  { texte: "La seule vraie sagesse est de savoir que vous ne savez rien.", auteur: "Socrate" },
  { texte: "Le bonheur dépend de nous-mêmes.", auteur: "Aristote" },
  { texte: "Celui qui déplace une montagne commence par déplacer de petites pierres.", auteur: "Confucius" },
  { texte: "Ce qui ne me tue pas me rend plus fort.", auteur: "Friedrich Nietzsche" },
  { texte: "L'univers est transformation ; la vie est opinion.", auteur: "Marc Aurèle" },
  { texte: "La connaissance parle, mais la sagesse écoute.", auteur: "Jimi Hendrix" },
  { texte: "Le silence éternel de ces espaces infinis m'effraie.", auteur: "Blaise Pascal" },
  { texte: "L'enfer, c'est les autres.", auteur: "Jean-Paul Sartre" },
  { texte: "Nous sommes faits de la même matière que les rêves.", auteur: "William Shakespeare" },
  { texte: "On ne peut rien gagner sans perdre, même le Paradis exige la mort.", auteur: "Albert Einstein" },
  { texte: "Avec une bonne logique, on peut changer le numérique.", auteur: "Mey" }
];
function afficherCitation() {
  const indexCitation = Math.floor(Math.random() * citations.length);
  texteCitation.textContent = citations[indexCitation].texte;
  auteurCitation.textContent = citations[indexCitation].auteur;
}
// Mélange les chiffres pour que chaque partie soit différente.
function melangerListe(list) {
  for (let index = list.length - 1; index > 0; index--) {
    const indexAleatoire = Math.floor(Math.random() * (index + 1));
    const valeurSauvee = list[index];
    list[index] = list[indexAleatoire];
    list[indexAleatoire] = valeurSauvee;
  }
}
// Crée une grille complète qui respecte les règles du Sudoku.
function creerSolution() {
  const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];
  const grid = [];
  melangerListe(numbers);
  for (let row = 0; row < 9; row++) {
    grid[row] = [];
    for (let column = 0; column < 9; column++) {
      const indexChiffre = (row * 3 + Math.floor(row / 3) + column) % 9;
      grid[row][column] = numbers[indexChiffre];
    }
  }
  return grid;
}
function creerGrilleDepart(answer) {
  const grid = copierGrille(answer);
  const positions = [];
  const casesDonnees = casesParDifficulte[difficulte];
  for (let position = 0; position < 81; position++) {
    positions.push(position);
  }
  melangerListe(positions);
  for (let index = 0; index < 81 - casesDonnees; index++) {
    const position = positions[index];
    const row = Math.floor(position / 9);
    const column = position % 9;
    grid[row][column] = 0;
  }
  return grid;
}
// Copie une grille pour que la grille de départ ne soit pas modifiée.
function copierGrille(grid) {
  const copy = [];
  for (let row = 0; row < 9; row++) {
    copy[row] = [];
    for (let column = 0; column < 9; column++) {
      copy[row][column] = grid[row][column];
    }
  }
  return copy;
}
function nouvellePartie() {
  solution = creerSolution();
  startingGrid = creerGrilleDepart(solution);
  grilleJoueur = copierGrille(startingGrid);
  casesBloquees = [];
  notesCases = [];
  for (let row = 0; row < 9; row++) {
    casesBloquees[row] = [];
    notesCases[row] = [];
    for (let column = 0; column < 9; column++) {
      casesBloquees[row][column] = startingGrid[row][column] !== 0;
      notesCases[row][column] = "";
    }
  }
  ligneChoisie = -1;
  colonneChoisie = -1;
  erreurs = 0;
  indicesUtilises = 0;
  secondesJouees = 0;
  modeNotes = false;
  jeuEnPause = false;
  partieTerminee = false;
  actualiserErreurs();
  temps.textContent = "00:00";
  barreProgression.style.width = "0%";
  texteProgression.textContent = "À toi de jouer, chaque case compte.";
  boutonNotes.setAttribute("aria-pressed", "false");
  fenetreResultat.hidden = true;
  actualiserBoutonPause();
  afficherCitation();
  afficherGrille();
}
function actualiserBoutonIndice() {
  const indicesRestants = Math.max(0, nombreIndicesMax() - indicesUtilises);
  if (indicesRestants === 0) {
    texteIndices.textContent = "Aucun indice restant";
  } else if (indicesRestants === 1) {
    texteIndices.textContent = "1 indice restant";
  } else {
    texteIndices.textContent = indicesRestants + " indices restants";
  }
  boutonIndice.disabled = partieTerminee || jeuEnPause || (!indicesIllimites && indicesRestants === 0);
}
function nombreIndicesMax() {
  if (difficulte === "expert") {
    return 2;
  }
  if (difficulte === "professionnel") {
    return 1;
  }
  return MAX_INDICES;
}
function nombreViesMax() {
  if (difficulte === "difficile" || difficulte === "expert" || difficulte === "professionnel") {
    return MAX_VIES_DIFFICILE;
  }
  return MAX_VIES;
}
function actualiserBoutonPause() {
  boutonPause.setAttribute("aria-pressed", jeuEnPause);
  boutonPause.disabled = partieTerminee;
  iconePause.textContent = jeuEnPause ? "▶" : "||";
  const texteBoutonPause = jeuEnPause ? "Reprendre le jeu" : "Mettre le timer en pause";
  boutonPause.setAttribute("aria-label", texteBoutonPause);
  boutonPause.title = texteBoutonPause;
  carteGrille.classList.toggle("en-pause", jeuEnPause);
  messagePause.hidden = !jeuEnPause;
  boutonNotes.disabled = jeuEnPause || partieTerminee;
  actualiserBoutonsChiffres();
  actualiserBoutonIndice();
}
function afficherGrille() {
  grille.innerHTML = "";
  for (let row = 0; row < 9; row++) {
    for (let column = 0; column < 9; column++) {
      const caseElement = document.createElement("button");
      const value = grilleJoueur[row][column];
      caseElement.type = "button";
      caseElement.className = "case";
      caseElement.setAttribute("role", "gridcell");
      caseElement.setAttribute("aria-label", "Ligne " + (row + 1) + ", colonne " + (column + 1));
      if (casesBloquees[row][column]) {
        caseElement.classList.add("chiffre-fixe", "verrouillee");
      }
      if (row === ligneChoisie && column === colonneChoisie) {
        caseElement.classList.add("selectionnee");
      }
      if (value !== 0) {
        caseElement.textContent = value;
        if (value !== solution[row][column]) {
          caseElement.classList.add("incorrecte");
        }
      } else if (notesCases[row][column] !== "") {
        afficherNotes(caseElement, notesCases[row][column]);
      }
      caseElement.addEventListener("click", function () {
        const positionCase = caseElement.getBoundingClientRect();
        ligneChoisie = row;
        colonneChoisie = column;
        afficherGrille();
        const clavierTactile = window.matchMedia("(pointer: coarse)").matches || window.matchMedia("(max-width: 760px)").matches;
        if (clavierTactile && !casesBloquees[row][column] && !partieTerminee && !jeuEnPause) {
          saisieMobile.style.left = positionCase.left + positionCase.width / 2 - 16 + "px";
          saisieMobile.style.top = positionCase.top + positionCase.height / 2 - 16 + "px";
          saisieMobile.focus();
        }
      });
      grille.appendChild(caseElement);
    }
  }
  actualiserProgression();
  actualiserBoutonsChiffres();
  actualiserBoutonIndice();
}
function afficherNotes(caseElement, notes) {
  const noteGrid = document.createElement("span");
  noteGrid.className = "grille-notes";
  for (let number = 1; number <= 9; number++) {
    const note = document.createElement("span");
    if (notes.includes(String(number))) {
      note.textContent = number;
    }
    noteGrid.appendChild(note);
  }
  caseElement.appendChild(noteGrid);
}
function actualiserBoutonsChiffres() {
  const buttons = document.querySelectorAll(".bouton-chiffre");
  for (let indexBouton = 0; indexBouton < buttons.length; indexBouton++) {
    const button = buttons[indexBouton];
    const number = Number(button.dataset.chiffre);
    let nombreChiffres = 0;
    for (let row = 0; row < 9; row++) {
      for (let column = 0; column < 9; column++) {
        if (grilleJoueur[row][column] === number) {
          nombreChiffres++;
        }
      }
    }
    button.disabled = partieTerminee
      || jeuEnPause
      || ligneChoisie === -1
      || casesBloquees[ligneChoisie][colonneChoisie]
      || nombreChiffres === 9;
  }
}
function actualiserProgression() {
  let casesRemplies = 0;
  let casesVidesDepart = 0;
  for (let row = 0; row < 9; row++) {
    for (let column = 0; column < 9; column++) {
      if (startingGrid[row][column] === 0) {
        casesVidesDepart++;
        if (grilleJoueur[row][column] === solution[row][column]) {
          casesRemplies++;
        }
      }
    }
  }
  const percent = Math.round(casesRemplies / casesVidesDepart * 100);
  barreProgression.style.width = percent + "%";
  if (percent === 100) {
    texteProgression.textContent = "Grille complète ! Vérifions ça.";
  } else if (percent > 0) {
    texteProgression.textContent = percent + "% de ta grille est remplie.";
  } else {
    texteProgression.textContent = "À toi de jouer, chaque case compte.";
  }
}
function afficherMessage(message) {
  boiteMessage.textContent = message;
  boiteMessage.classList.add("affiche");
  clearTimeout(minuterieMessage);
  minuterieMessage = setTimeout(function () {
    boiteMessage.classList.remove("affiche");
  }, 2400);
}
function actualiserErreurs() {
  if (viesActivees) {
    libelleErreurs.textContent = "Vies restantes";
    texteErreurs.textContent = nombreViesMax() - erreurs;
  } else {
    libelleErreurs.textContent = "Erreurs :";
    texteErreurs.textContent = erreurs;
  }
}
function afficherDefaite() {
  partieTerminee = true;
  messageResultat.textContent = "PARTIE PERDUE";
  titreResultat.textContent = "Tu as perdu !";
  texteResultat.textContent = "Tu as utilisé tes " + nombreViesMax() + " vies. Lance une nouvelle grille pour rejouer.";
  tempsFinal.textContent = temps.textContent;
  fenetreResultat.hidden = false;
  actualiserBoutonPause();
}
function entrerChiffre(number) {
  if (partieTerminee || jeuEnPause) {
    return;
  }
  if (ligneChoisie === -1) {
    afficherMessage("Choisis d'abord une case vide.");
    return;
  }
  if (casesBloquees[ligneChoisie][colonneChoisie]) {
    afficherMessage("Cette case fait déjà partie de la grille.");
    return;
  }
  if (modeNotes) {
    const anciennesNotes = notesCases[ligneChoisie][colonneChoisie];
    const texteChiffre = String(number);
    if (anciennesNotes.includes(texteChiffre)) {
      notesCases[ligneChoisie][colonneChoisie] = anciennesNotes.replace(texteChiffre, "");
    } else {
      notesCases[ligneChoisie][colonneChoisie] = anciennesNotes + texteChiffre;
    }
  } else {
    grilleJoueur[ligneChoisie][colonneChoisie] = number;
    notesCases[ligneChoisie][colonneChoisie] = "";
    if (number !== solution[ligneChoisie][colonneChoisie]) {
      erreurs++;
      actualiserErreurs();
      afficherMessage("Ce chiffre ne semble pas être le bon. Tu peux le corriger.");
    }
  }
  afficherGrille();
  if (viesActivees && erreurs >= nombreViesMax()) {
    afficherDefaite();
    return;
  }
  if (!modeNotes && grilleEstComplete()) {
    verifierGrille();
  }
}
function effacerChiffreChoisi() {
  if (jeuEnPause || ligneChoisie === -1 || casesBloquees[ligneChoisie][colonneChoisie]) {
    return;
  }
  grilleJoueur[ligneChoisie][colonneChoisie] = 0;
  notesCases[ligneChoisie][colonneChoisie] = "";
  afficherGrille();
}
function grilleEstComplete() {
  for (let row = 0; row < 9; row++) {
    for (let column = 0; column < 9; column++) {
      if (grilleJoueur[row][column] === 0) {
        return false;
      }
    }
  }
  return true;
}
function verifierGrille() {
  if (partieTerminee) {
    return;
  }
  if (!grilleEstComplete()) {
    afficherMessage("Il reste encore quelques cases à remplir.");
    return;
  }
  for (let row = 0; row < 9; row++) {
    for (let column = 0; column < 9; column++) {
      if (grilleJoueur[row][column] !== solution[row][column]) {
        afficherMessage("Pas encore tout à fait : vérifie les cases en rose.");
        return;
      }
    }
  }
  partieTerminee = true;
  messageResultat.textContent = "BIEN JOUÉ";
  titreResultat.textContent = "Tu l'as fait !";
  texteResultat.textContent = "La grille est complète. Prends une petite seconde pour savourer.";
  tempsFinal.textContent = temps.textContent;
  fenetreResultat.hidden = false;
  actualiserBoutonPause();
}
function donnerIndice() {
  if (partieTerminee || jeuEnPause || (!indicesIllimites && indicesUtilises >= nombreIndicesMax())) {
    return;
  }
  const casesVides = [];
  for (let row = 0; row < 9; row++) {
    for (let column = 0; column < 9; column++) {
      if (grilleJoueur[row][column] === 0) {
        casesVides.push({ row: row, column: column });
      }
    }
  }
  if (casesVides.length === 0) {
    verifierGrille();
    return;
  }
  const indexAleatoire = Math.floor(Math.random() * casesVides.length);
  ligneChoisie = casesVides[indexAleatoire].row;
  colonneChoisie = casesVides[indexAleatoire].column;
  grilleJoueur[ligneChoisie][colonneChoisie] = solution[ligneChoisie][colonneChoisie];
  casesBloquees[ligneChoisie][colonneChoisie] = true;
  notesCases[ligneChoisie][colonneChoisie] = "";
  indicesUtilises++;
  afficherGrille();
  afficherMessage("Une case au hasard a été révélée.");
  if (grilleEstComplete()) {
    verifierGrille();
  }
}
function actualiserChronometre() {
  if (partieTerminee || jeuEnPause) {
    return;
  }
  secondesJouees++;
  const minutes = Math.floor(secondesJouees / 60);
  const seconds = secondesJouees % 60;
  let texteMinutes = String(minutes);
  let texteSecondes = String(seconds);
  if (minutes < 10) {
    texteMinutes = "0" + texteMinutes;
  }
  if (seconds < 10) {
    texteSecondes = "0" + texteSecondes;
  }
  temps.textContent = texteMinutes + ":" + texteSecondes;
}
function changerDifficulte(nouvelleDifficulte) {
  const difficultesDisponibles = ["tres-facile", "facile", "normal", "difficile", "expert", "professionnel"];
  if (!difficultesDisponibles.includes(nouvelleDifficulte)) {
    return;
  }
  if (nouvelleDifficulte === difficulte) {
    return;
  }
  difficulte = nouvelleDifficulte;
  viesActivees = difficulte === "difficile" || difficulte === "expert" || difficulte === "professionnel";
  boutonVies.hidden = false;
  boutonVies.textContent = viesActivees ? "Désactiver les vies" : "Activer les vies";
  boutonVies.setAttribute("aria-pressed", viesActivees);
  const nomDifficulte = difficulte === "tres-facile" ? "Très facile" : difficulte.charAt(0).toUpperCase() + difficulte.slice(1);
  let descriptionVies = "5 vies si activées.";
  if (difficulte === "difficile" || difficulte === "expert" || difficulte === "professionnel") {
    descriptionVies = "3 vies maximum si activées.";
  }
  texteVies.textContent = "Changer cette option réinitialisera la grille. En mode " + nomDifficulte
    + ", tu as " + casesParDifficulte[difficulte] + " chiffres de départ et " + descriptionVies;
  const boutonsDifficulte = document.querySelectorAll(".niveau-disponible");
  for (let index = 0; index < boutonsDifficulte.length; index++) {
    const bouton = boutonsDifficulte[index];
    const estActif = bouton.dataset.mode === difficulte;
    bouton.classList.toggle("niveau-actuel", estActif);
    bouton.setAttribute("aria-pressed", estActif);
    const nomBouton = bouton.textContent.trim();
    bouton.setAttribute("aria-label", estActif ? nomBouton + ", difficulté actuelle" : "Choisir la difficulté " + nomBouton);
  }
  nouvellePartie();
}
const boutonsChiffres = document.querySelectorAll(".bouton-chiffre");
for (let index = 0; index < boutonsChiffres.length; index++) {
  boutonsChiffres[index].addEventListener("click", function () {
    const number = Number(boutonsChiffres[index].dataset.chiffre);
    entrerChiffre(number);
  });
}
document.querySelector("#bouton-nouvelle-grille").addEventListener("click", nouvellePartie);
document.querySelector("#rejouer").addEventListener("click", nouvellePartie);
document.querySelector("#indice").addEventListener("click", donnerIndice);
const boutonsDifficulte = document.querySelectorAll(".niveau-disponible");
for (let index = 0; index < boutonsDifficulte.length; index++) {
  const bouton = boutonsDifficulte[index];
  bouton.addEventListener("click", function () {
    changerDifficulte(bouton.dataset.mode);
  });
}
boutonPause.addEventListener("click", function () {
  if (partieTerminee) {
    return;
  }
  jeuEnPause = !jeuEnPause;
  actualiserBoutonPause();
});
nomMey.addEventListener("click", function () {
  if (indicesIllimites) {
    return;
  }
  clicsNomMey++;
  if (clicsNomMey === 15) {
    indicesIllimites = true;
    actualiserBoutonIndice();
  }
});
boutonNotes.addEventListener("click", function () {
  if (jeuEnPause || partieTerminee) {
    return;
  }
  modeNotes = !modeNotes;
  boutonNotes.setAttribute("aria-pressed", modeNotes);
  if (modeNotes) {
    afficherMessage("Mode notes activé.");
  } else {
    afficherMessage("Mode notes désactivé.");
  }
});
boutonVies.addEventListener("click", function () {
  viesActivees = !viesActivees;
  boutonVies.textContent = viesActivees ? "Désactiver les vies" : "Activer les vies";
  boutonVies.setAttribute("aria-pressed", viesActivees);
  nouvellePartie();
  afficherMessage(viesActivees ? "Vies activées. La grille a été réinitialisée." : "Vies désactivées. La grille a été réinitialisée.");
});
document.addEventListener("keydown", function (event) {
  if (event.target !== saisieMobile && event.key >= "1" && event.key <= "9") {
    entrerChiffre(Number(event.key));
  }
  if (event.key === "Backspace" || event.key === "Delete") {
    effacerChiffreChoisi();
  }
});
saisieMobile.addEventListener("input", function () {
  const texteSaisi = saisieMobile.value;
  saisieMobile.value = "";
  if (/^[1-9]$/.test(texteSaisi)) {
    entrerChiffre(Number(texteSaisi));
  }
  if (!partieTerminee && !jeuEnPause && (window.matchMedia("(pointer: coarse)").matches || window.matchMedia("(max-width: 760px)").matches)) {
    saisieMobile.focus();
  }
});

setInterval(actualiserChronometre, 1000);
nouvellePartie();
