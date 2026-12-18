// ===== 1. DONNÉES DES PROJETS (affichées dans la fenêtre de détail) =====
const PROJETS = {
  ecosignal: {
    titre: "EcoSignal", statut: "En conception", classe: "prevu",
    contexte: "Projet du groupe 5 en L3 (Université Nangui Abrogoua) : une application web pour signaler et suivre les dépôts sauvages dans une zone pilote.",
    fait: ["Plan détaillé du projet rédigé en groupe", "Parcours prévu : signalement avec position et photo, détection des alertes proches, photo après nettoyage et validation", "Protection des données prévue : consentement pour la position, accès limité par rôle, contrôle des photos et retrait des données EXIF inutiles"],
    outils: "Prévus : HTML, CSS, JavaScript, Django, MySQL",
    appris: "Intégrer la vie privée et les droits d’accès dès la conception d’une application."
  },
  vitrinauva: {
    titre: "Vitrinauva Market", statut: "En conception", classe: "prevu",
    contexte: "Une place de marché pour mettre en relation vendeurs et clients sur le marché ivoirien.",
    fait: ["Définition du concept et du public visé", "Choix de l'identité visuelle : logo bleu et jaune", "Pages prévues : accueil, catalogue, fiche produit, espace vendeur, panier et commande, compte client, confiance et assistance"],
    outils: "Site web en français, prix en FCFA, adapté à l'ordinateur, à la tablette et au téléphone",
    appris: "Penser un site à partir des besoins des vendeurs et des clients, et n'annoncer que les services réellement disponibles."
  },
  notes: {
    titre: "Suivi des notes", statut: "En cours", classe: "en-cours",
    contexte: "Les étudiants calculent souvent leurs moyennes à la main. Cette application le fait automatiquement, par matière, par semestre et en général.",
    fait: ["Rédaction du cahier des charges (utilisateurs, besoins, données, planning)", "Conception des tables Semestre, Matière et Note", "Fonctions Python de calcul de moyenne simple et pondérée, testées", "Construction du projet Django étape par étape"],
    outils: "Django, Python, SQLite, HTML, CSS, Chart.js",
    appris: "La moyenne pondérée (somme des note × coefficient ÷ somme des coefficients), les modèles Django et les relations entre tables."
  },
  taches: {
    titre: "Gestionnaire de tâches", statut: "Prévu", classe: "prevu",
    contexte: "Un outil simple pour organiser cours, TD et projets, avec des dates limites et un compte par utilisateur.",
    fait: ["Cahier des charges rédigé : fonctionnalités, pages, données et planning sur 4 semaines"],
    outils: "Django, SQLite, HTML, CSS, JavaScript",
    appris: "Comment décrire précisément un besoin avant de coder : utilisateurs, fonctionnalités, hors périmètre."
  },
  vitrine: {
    titre: "Site vitrine avec réservation", statut: "Prévu", classe: "prevu",
    contexte: "Le site d'un commerce local (salon, restaurant ou maquis) qui présente l'activité et permet de réserver en ligne.",
    fait: ["Cahier des charges rédigé : pages, formulaire de réservation, espace administrateur, maquettes"],
    outils: "HTML, CSS, JavaScript, Django",
    appris: "L'importance d'un site adapté au téléphone et de la vérification des champs d'un formulaire."
  },
  lan: {
    titre: "Premier réseau local", statut: "Terminé", classe: "fini",
    contexte: "Travaux dirigés de réseaux : construire un petit réseau et observer comment les données circulent.",
    fait: ["Réseau de 5 PC, 2 switchs et 1 routeur sur Cisco Packet Tracer", "Plan d'adressage IP et configuration des interfaces du routeur", "Tests avec ping et lecture du TTL", "Observation de l'encapsulation en mode Simulation, et diagnostic de 4 pannes"],
    outils: "Cisco Packet Tracer, IOS (ligne de commande)",
    appris: "Pourquoi les adresses MAC changent à chaque saut alors que les adresses IP restent les mêmes, et le rôle de ARP."
  },
  ethernet: {
    titre: "Ethernet, commutation et ARP", statut: "Terminé", classe: "fini",
    contexte: "Étudier le comportement d'un switch et d'un hub dans un réseau local de 6 PC, 1 serveur et 1 routeur.",
    fait: ["Observation de l'apprentissage de la table MAC d'un switch pas à pas", "Résolution ARP suivie en mode Simulation", "Inondation, filtrage et comparaison hub contre switch", "Comptage des domaines de collision et de diffusion", "Diagnostic de 4 pannes de couches 1 et 2"],
    outils: "Cisco Packet Tracer, commandes show mac address-table, arp -a, show arp",
    appris: "Un switch apprend l'adresse source, puis transmet, filtre ou inonde ; un hub répète tout et provoque des collisions."
  },
  asm: {
    titre: "Programme assembleur 68000", statut: "Terminé", classe: "fini",
    contexte: "Exercice de microprocesseur : écrire en assembleur un programme complet, sans l'instruction DBRA.",
    fait: ["Boucle de saisie de 8 valeurs dans un tableau", "Boucle de recherche du minimum", "Boucle de recherche de l'indice du minimum", "Déclarations de données et messages, affichage avec les appels TRAP du cours"],
    outils: "Assembleur 68000 (simulateur), TRAP #15",
    appris: "Les registres de données et d'adresses, les comparaisons et branchements, l'adressage avec post-incrément."
  },
  graphes: {
    titre: "Théorie des graphes", statut: "Étudié", classe: "fini",
    contexte: "Cours et travaux dirigés sur les graphes et leurs algorithmes.",
    fait: ["Parcours en largeur (BFS) et en profondeur (DFS)", "Connexité et composantes connexes", "Arbres et arbres couvrants", "Graphes pondérés et plus courts chemins", "Illustrations des parcours réalisées en Python"],
    outils: "Python, notions de théorie des graphes",
    appris: "Choisir le bon parcours selon le problème, et distinguer graphe complet et graphe connexe."
  }
};

// ===== 2. MENU TÉLÉPHONE =====
const menuBtn = document.getElementById("menu-btn");
const menu = document.getElementById("menu");
menuBtn.addEventListener("click", function () { menu.classList.toggle("ouvert"); });
menu.querySelectorAll("a").forEach(function (lien) {
  lien.addEventListener("click", function () { menu.classList.remove("ouvert"); });
});

// ===== 3. THÈME CLAIR / SOMBRE =====
const themeBtn = document.getElementById("theme-btn");
function appliquerTheme(sombre) {
  document.body.classList.toggle("sombre", sombre);
  themeBtn.textContent = sombre ? "☀️" : "🌙";
}
let themeSauvegarde = null;
try { themeSauvegarde = localStorage.getItem("theme"); } catch (e) {}
appliquerTheme(themeSauvegarde === "sombre");
themeBtn.addEventListener("click", function () {
  const sombre = !document.body.classList.contains("sombre");
  appliquerTheme(sombre);
  try { localStorage.setItem("theme", sombre ? "sombre" : "clair"); } catch (e) {}
});

// ===== 4. TEXTE QUI SE TAPE TOUT SEUL =====
const motAnime = document.getElementById("mot-anime");
const phrases = ["future spécialiste en cybersécurité", "passionnée de réseaux", "curieuse d'algorithmique", "en licence 3 d'informatique"];
let iPhrase = 0, iLettre = 0, efface = false;
function taper() {
  const phrase = phrases[iPhrase];
  motAnime.textContent = phrase.substring(0, iLettre);
  let delai = efface ? 35 : 75;
  if (!efface && iLettre === phrase.length) { efface = true; delai = 1500; }
  else if (efface && iLettre === 0) { efface = false; iPhrase = (iPhrase + 1) % phrases.length; delai = 400; }
  iLettre += efface ? -1 : 1;
  setTimeout(taper, delai);
}
motAnime.textContent = "";
taper();

// ===== 5. APPARITION, BARRES DE COMPÉTENCES ET COMPTEURS =====
const barres = document.querySelectorAll(".rempli");
barres.forEach(function (b) { b.style.width = "0"; });   // on repart de 0 pour animer

function remplirBarres() {
  barres.forEach(function (b) { b.style.width = b.dataset.niveau + "%"; });
}
function lancerCompteurs() {
  document.querySelectorAll(".nombre").forEach(function (el) {
    const cible = Number(el.dataset.cible);
    let n = 0;
    const pas = setInterval(function () {
      n++;
      el.textContent = n;
      if (n >= cible) clearInterval(pas);
    }, 180);
  });
}
document.querySelectorAll(".nombre").forEach(function (el) { el.textContent = "0"; });

const observateur = new IntersectionObserver(function (entrees) {
  entrees.forEach(function (entree) {
    if (entree.isIntersecting) {
      entree.target.classList.add("visible");
      if (entree.target.id === "competences") remplirBarres();
      if (entree.target.id === "chiffres") lancerCompteurs();
      observateur.unobserve(entree.target);
    }
  });
}, { threshold: 0.15 });
document.querySelectorAll(".reveal").forEach(function (s) { observateur.observe(s); });

// ===== 6. FILTRE DES PROJETS =====
const boutonsFiltre = document.querySelectorAll(".filtre");
const cartes = document.querySelectorAll(".carte");
boutonsFiltre.forEach(function (bouton) {
  bouton.addEventListener("click", function () {
    boutonsFiltre.forEach(function (b) { b.classList.remove("actif"); });
    bouton.classList.add("actif");
    const choix = bouton.dataset.filtre;
    cartes.forEach(function (carte) {
      carte.classList.toggle("cache", !(choix === "tous" || carte.dataset.categorie === choix));
    });
  });
});

// ===== 7. FENÊTRE DE DÉTAIL D'UN PROJET =====
const modal = document.getElementById("modal");
const modalTitre = document.getElementById("modal-titre");
const modalStatut = document.getElementById("modal-statut");
const modalCorps = document.getElementById("modal-corps");
let carteOuverte = null;

function ouvrirProjet(id, carte) {
  const p = PROJETS[id];
  if (!p) return;
  carteOuverte = carte;
  modalTitre.textContent = p.titre;
  modalStatut.textContent = p.statut;
  modalStatut.className = "statut " + p.classe;
  modalCorps.innerHTML = "";

  function bloc(titre, contenu) {
    const h = document.createElement("h4");
    h.textContent = titre;
    modalCorps.appendChild(h);
    if (Array.isArray(contenu)) {
      const ul = document.createElement("ul");
      contenu.forEach(function (t) { const li = document.createElement("li"); li.textContent = t; ul.appendChild(li); });
      modalCorps.appendChild(ul);
    } else {
      const para = document.createElement("p");
      para.textContent = contenu;
      modalCorps.appendChild(para);
    }
  }
  bloc("Contexte", p.contexte);
  bloc("Ce que j'ai fait", p.fait);
  bloc("Outils", p.outils);
  bloc("Ce que j'ai appris", p.appris);

  modal.hidden = false;
  document.getElementById("modal-fermer").focus();
}
function fermerProjet() {
  modal.hidden = true;
  if (carteOuverte) carteOuverte.focus();
}
cartes.forEach(function (carte) {
  carte.addEventListener("click", function () { ouvrirProjet(carte.dataset.id, carte); });
  carte.addEventListener("keydown", function (e) {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); ouvrirProjet(carte.dataset.id, carte); }
  });
});
document.getElementById("modal-fermer").addEventListener("click", fermerProjet);
document.getElementById("modal-fond").addEventListener("click", fermerProjet);
document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !modal.hidden) fermerProjet(); });

// ===== 8. FORMULAIRE DE CONTACT =====
const formulaire = document.getElementById("form-contact");
const champMessage = document.getElementById("message");
const compteur = document.getElementById("compteur");
champMessage.addEventListener("input", function () {
  compteur.textContent = champMessage.value.length + " / 500";
});
function afficherErreur(idChamp, idErreur, texte) {
  document.getElementById(idErreur).textContent = texte;
  document.getElementById(idChamp).classList.toggle("invalide", texte !== "");
  return texte === "";
}
formulaire.addEventListener("submit", function (evenement) {
  evenement.preventDefault();
  const nom = document.getElementById("nom").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = champMessage.value.trim();
  const modeleEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const nomOk = afficherErreur("nom", "err-nom", nom.length < 2 ? "Entre ton nom (2 caractères minimum)." : "");
  const emailOk = afficherErreur("email", "err-email", modeleEmail.test(email) ? "" : "Entre une adresse e-mail valide.");
  const messageOk = afficherErreur("message", "err-message", message.length < 10 ? "Écris un message d'au moins 10 caractères." : "");
  const succes = document.getElementById("succes");
  if (nomOk && emailOk && messageOk) {
    succes.hidden = false;
    location.href = "mailto:angezogbe71@gmail.com?subject=" + encodeURIComponent("Portfolio : message de " + nom) + "&body=" + encodeURIComponent(message + "\n\n" + nom + " (" + email + ")");
    formulaire.reset();
    compteur.textContent = "0 / 500";
  } else {
    succes.hidden = true;
  }
});

// ===== 9. BARRE DE PROGRESSION, RETOUR EN HAUT, LIEN ACTIF =====
const progress = document.getElementById("progress");
const haut = document.getElementById("haut");
const liensMenu = document.querySelectorAll(".menu a");
const sections = document.querySelectorAll("main section[id]");

window.addEventListener("scroll", function () {
  const defile = window.scrollY;
  const total = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = (total > 0 ? (defile / total) * 100 : 0) + "%";
  haut.classList.toggle("visible", defile > 500);

  let courante = "";
  sections.forEach(function (s) { if (defile >= s.offsetTop - 120) courante = s.id; });
  liensMenu.forEach(function (l) { l.classList.toggle("actif", l.getAttribute("href") === "#" + courante); });
});
haut.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });

// ===== 10. ANNÉE DU PIED DE PAGE =====
document.getElementById("annee").textContent = new Date().getFullYear();
