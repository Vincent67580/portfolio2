// src/data/projects.js
export const projects = [
{
  id: 1,
  title: "Portfolio personnel (V1)",
  description: "Développement complet de mon premier site portfolio afin de présenter mes compétences, mes projets et mon parcours professionnel. Le site a été entièrement conçu en HTML, CSS et JavaScript, avec une attention particulière portée à la responsivité et l’esthétique.",
  image: "images/imageProjetPortfolio.png",
  link: "https://vincent67580.github.io/portfolio",
  
  tech: ["HTML", "CSS", "JavaScript"],
  
  // Bibliothèques et Outils
  details: [
    { name: "HTML5", icon: "vscode-icons:file-type-html" },
    { name: "CSS3", icon: "simple-icons:css3", color: "#1572B6" },
    { name: "JavaScript", icon: "logos:javascript" },
    { name: "VS Code", icon: "vscode-icons:file-type-vscode" },
    { name: "GitHub Pages", icon: "mdi:github", color: "#000000" }
  ],
  
  // Fonctionnalités 
  features: [
    { label: "Design Responsive", icon: "mdi:devices", color: "#4CAF50" },
    { label: "Interface Esthétique", icon: "mdi:palette", color: "#FF7043" },
    { label: "Hébergement automatisé", icon: "mdi:cloud-check", color: "#0288D1" }
  ]
},
{
  id: 2,
  title: "Application Python de gestion de rendez-vous",
  description: "Développement d’une application en Python fonctionnant en mode console, permettant de gérer des rendez-vous clients (ajout, affichage, modification, suppression) et d’envoyer automatiquement un e-mail de confirmation ou d’annulation à chaque action.",
  image: "images/imageProjetPythonGestionRDV.png",
  // Liens vers les fichiers dans ton dossier public/projets/
  link: "projets/projetPythonGestionRDV.txt", 
  downloadLink: "projets/projetPythonGestionRDV.zip",
  // Catégories techniques
  tech: ["Python", "SQLite3"],
  // Liste détaillée 
  details: [
    { name: "Python", icon: "logos:python" },
    { name: "SQLite3", icon: "logos:sqlite" },
    { name: "smtplib", icon: "mdi:email-send", color: "#0078D4" },
    { name: "email", icon: "mdi:email", color: "#E53935" }
  ],
  // fonctionnalités avec leurs icônes respectives
  features: [
    { label: "Prise de rendez-vous", icon: "mdi:calendar-plus", color: "#4CAF50" },
    { label: "Suppression / modification", icon: "mdi:calendar-remove", color: "#FF7043" },
    { label: "Notifications e-mail", icon: "mdi:email-fast", color: "#0288D1" }
  ]
},
{
  id: 3,
  title: "Bot Python de recherche de restaurants",
  description: "Développement d’un bot console permettant de rechercher des restaurants autour d’une ville via les API OpenStreetMap (Nominatim & Overpass). L’utilisateur choisit le rayon, le nombre de résultats et peut exporter la liste au format CSV.",
  image: "images/imageProjetPythonBotResto.png",
  
  link: "projets/projetPythonBotRechercheResto.txt",
  downloadLink: "projets/projetPythonBotRechercheResto.zip",
  
  tech: ["Python", "API", "CSV"],
  
  // Bibliothèques et API avec leurs icônes respectives
  details: [
    { name: "Python", icon: "logos:python" },
    { name: "Requests", icon: "simple-icons:python", color: "#3776AB" },
    { name: "JSON", icon: "vscode-icons:file-type-json" },
    { name: "CSV", icon: "bi:filetype-csv", color: "#0A7F42" },
    { name: "Nominatim", icon: "simple-icons:openstreetmap", color: "#77B255" },
    { name: "Overpass API", icon: "mdi:earth", color: "#2E7D32" }
  ],
  
  // Fonctionnalités clés
  features: [
    { label: "Recherche par ville & rayon", icon: "mdi:magnify", color: "#1565C0" },
    { label: "Affichage des coordonnées GPS", icon: "mdi:silverware-fork-knife", color: "#8D6E63" },
    { label: "Export automatique CSV", icon: "bi:filetype-csv", color: "#0A7F42" }
  ]
},
// {
//   id: 4,
//   title: "Web application recherche de restaurants",
//   description: "Développement d’une application web interactive permettant de localiser des restaurants autour d’une ville. Utilisation d'OpenStreetMap pour les données et Leaflet pour le rendu cartographique, avec options de filtrage par rayon et export CSV.",
//   image: "images/imageProjetRechercheRestaurant.png",
//   // Chemin vers ton fichier HTML de démo dans le dossier public
//   link: "projets/rechercheRestaurant.html", 
  
//   tech: ["HTML", "CSS","JavaScript", "Leaflet", "APIs"],

//   // Bibliothèques et API
//   details: [
//     { name: "JavaScript", icon: "logos:javascript" },
//     { name: "HTML5", icon: "vscode-icons:file-type-html" },
//     { name: "CSS3", icon: "simple-icons:css3", color: "#1572B6" },
//     { name: "Leaflet", icon: "simple-icons:leaflet", color: "#4A90E2" },
//     { name: "Overpass API", icon: "mdi:earth", color: "#2E7D32" },
//     { name: "Photon", icon: "mdi:map-marker-radius", color: "#FF5722" }
//   ],

//   // Fonctionnalités
//   features: [
//     { label: "Carte interactive Leaflet", icon: "mdi:map", color: "#4CAF50" },
//     { label: "Géocodage (Nominatim/Photon)", icon: "mdi:magnify", color: "#1565C0" },
//     { label: "Affichage détaillé des résultats", icon: "mdi:format-list-bulleted", color: "#FF9800" },
//     { label: "Export des données en CSV", icon: "bi:filetype-csv", color: "#0A7F42" }
//   ]
// },
{
  id: 5,
  title: "Echéancier Fiscal - Excel & VBA",
  description: `Projet Réaliser en Stage.

  Outil automatisé de génération d'échéanciers fiscaux semestriels sous Excel grâce à une macro VBA. Intègre un calcul intelligent des dates d'échéances fiscales avec gestion dynamique des weekends et des jours fériés spécifiques au régime local Alsace-Moselle.`,
  image: "images/ImageProjetEcheancier.png",
  link: "#",  
  documentPath: "documents/mode-operatoire-echeancier.pdf",
  downloadLink: "projets/echeancier-fiscal.xlsm",
  tech: ["Excel", "VBA", "Macros", "Automatisation"],
  
  details: [
    { name: "Excel", icon: "vscode-icons:file-type-excel" },
    { name: "VBA", icon: "vscode-icons:file-type-vba", color: "#107C41" },
    { name: "Macros", icon: "mdi:play-box", color: "#EAB308" }
  ],
  
  features: [
    { label: "Génération dynamique par semestre", icon: "mdi:calendar-range", color: "#3B82F6" },
    { label: "Gestion weekends & Jours fériés", icon: "mdi:calendar-check", color: "#10B981" },
    { label: "Spécificité Alsace-Moselle", icon: "mdi:map-marker-radius", color: "#8B5CF6" },
    { label: "Automatisation par bouton", icon: "mdi:gesture-tap-button", color: "#F43F5E" }
  ]
},

{
  id: 6,
  title: "Portfolio personnel",
  description: "Conception et développement d'une application web moderne avec React.js. Architecture basée sur des composants réutilisables, gestion du routage dynamique et déploiement automatisé via GitHub Actions.",
  image: "images/imagePortfolioReact.png", 
  link: "https://vincent67580.github.io/portfolio2", 
  
  tech: ["React", "Vite", "React Router"],
  
  details: [
    { name: "React", icon: "logos:react" },
    { name: "Vite", icon: "logos:vitejs" },
    { name: "React Router", icon: "logos:react-router" },
    { name: "Iconify", icon: "simple-icons:iconify", color: "#1797DB" },
    { name: "CSS3", icon: "simple-icons:css3", color: "#1572B6" }
  ],
  
  features: [
    { label: "Architecture Composants", icon: "mdi:hexagon-multiple", color: "#61DAFB" },
    { label: "Routage Dynamique", icon: "mdi:routes", color: "#FF4400" },
    { label: "Design Antéchronologique", icon: "mdi:sort-variant", color: "#4CAF50" },
    { label: "Optimisation Vite.js", icon: "mdi:lightning-bolt", color: "#FFD600" }
  ]
},
{
  id: 7,
  title: "Dashboard Météo React",
  description: "Tableau de bord météo moderne sous React.js proposant des prévisions en temps réel et sur 7 jours. Intègre géolocalisation, gestion des favoris via localStorage, thèmes dynamiques jour/nuit et alertes météo avec l'API Open-Meteo.",
  image: "images/imageProjetMeteo.png",
  link: "https://vincent67580.github.io/Meteo/",
  
  tech: ["React", "Vite", "JavaScript", "API", "CSS"],

  // Bibliothèques, outils et API exacts
  details: [
    { name: "React", icon: "logos:react" },
    { name: "Vite", icon: "logos:vitejs" },
    { name: "JavaScript", icon: "logos:javascript" },
    { name: "Open-Meteo API", icon: "carbon:weather-front-cold", color: "#60A5FA" },
    { name: "Lucide Icons", icon: "simple-icons:lucide", color: "#F43F5E" },
    { name: "CSS Modules", icon: "simple-icons:css3", color: "#1572B6" }
  ],

  // Fonctionnalités clés extraites de ton README
  features: [
    { label: "Autocomplétion & Géolocalisation", icon: "mdi:crosshairs-gps", color: "#3B82F6" },
    { label: "Favoris (localStorage)", icon: "mdi:star", color: "#EAB308" },
    { label: "Prévisions horaires & 7 jours", icon: "mdi:calendar-clock", color: "#10B981" },
    { label: "Alertes météo & Thèmes jour/nuit", icon: "mdi:theme-light-dark", color: "#8B5CF6" }
  ]
},
{
  id: 8,
  title: "Gourmand - Application Recettes cuisine",
  description: "Application web full-stack développée avec Symfony 7 pour la découverte, publication et gestion de recettes. Projet exécutable uniquement en environnement local avec espace d'administration sécurisé pour la création et modification des recettes.",
  image: "images/imageProjetGourmand.png",
  link: "https://github.com/Vincent67580/gourmand",

  tech: ["Symfony", "PHP", "MySQL", "Twig", "Bootstrap"],

  // Stack technique et outils backend exacts du projet
  details: [
    { name: "Symfony 7", icon: "logos:symfony", color: "#000000" },
    { name: "PHP 8.2", icon: "logos:php", color: "#777BB4" },
    { name: "Doctrine ORM", icon: "logos:doctrine", color: "#FC6A31" },
    { name: "MySQL / MariaDB", icon: "logos:mysql", color: "#4479A1" },
    { name: "Twig", icon: "vscode-icons:file-type-twig", color: "#A8B200" },
    { name: "Bootstrap", icon: "logos:bootstrap", color: "#7952B3" }
  ],

  // Fonctionnalités clés issues du projet
  features: [
    { label: "Projet local PHP / MySQL", icon: "mdi:laptop", color: "#64748B" },
    { label: "Espace Admin & Sécurité", icon: "mdi:shield-lock", color: "#EF4444" },
    { label: "Top 3 & Compteur de vues dynamique", icon: "mdi:trophy-outline", color: "#EAB308" },
    { label: "Gestion CRUD des recettes", icon: "mdi:silverware-fork-knife", color: "#F97316" },
    { label: "Persistance des données via Doctrine", icon: "mdi:database-cog", color: "#10B981" }
  ]
}, 
{
  id: 9,
  title: "CarbuPrix - Comparateur de Carburants",
  description: "Application web permettant de localiser les stations-services environnantes et de comparer les prix des carburants en temps réel à partir des données ouvertes du gouvernement.",
  image: "images/imageProjetCarbuPrix.png",
  link: "https://vincent67580.github.io/CarbuPrix/",

  tech: ["React", "Vite", "JavaScript", "API", "CSS"],

  // Stack technique et outils
  details: [
    { name: "React", icon: "logos:react" },
    { name: "Vite", icon: "logos:vitejs" },
    { name: "JavaScript", icon: "logos:javascript" },
    { name: "Open Data API", icon: "carbon:data-share", color: "#3B82F6" },
    { name: "CSS3", icon: "simple-icons:css3", color: "#1572B6" }
  ],

  // Fonctionnalités clés
  features: [
    { label: "Prix en temps réel & Géolocalisation", icon: "mdi:gas-station", color: "#EF4444" },
    { label: "Filtres par type de carburant", icon: "mdi:filter-variant", color: "#3B82F6" },
    { label: "Tri par proximité & Tarifs", icon: "mdi:sort-numeric-ascending", color: "#10B981" },
    { label: "Itinéraire vers la station", icon: "mdi:navigation-variant", color: "#8B5CF6" }
  ]
},

{
  id: 10, // Ajuste l'ID selon le nombre total de tes projets
  title: "MiamMap - Recherche restaurant",
  description: `Application web interactive haute performance développée en React (Vite) permettant de rechercher, filtrer et géolocaliser des restaurants en temps réel.

Intègre les données libres d'OpenStreetMap (Nominatim et Overpass API) avec des requêtes résilientes pour contourner les blocages CORS, ainsi qu'un affichage riche des détails (horaires, contacts, accessibilité PMR).`,
  image: "images/imageProjetMiamMap.png", 
  link: "https://vincent67580.github.io/MiamMap/",
  
  tech: ["React", "Vite", "JavaScript", "API", "CSS"],
  
  details: [
    { name: "React", icon: "logos:react" },
    { name: "Vite", icon: "logos:vitejs" },
    { name: "JavaScript", icon: "logos:javascript" },
    { name: "Leaflet", icon: "simple-icons:leaflet", color: "#199900" },
    { name: "OpenStreetMap API", icon: "mdi:map-marker", color: "#007ACC" },
    { name: "CSS3", icon: "simple-icons:css3", color: "#1572B6" }
  ],
  
  features: [
    { label: "Géolocalisation & Recherche Nominatim", icon: "mdi:crosshairs-gps", color: "#3B82F6" },
    { label: "Requêtes Overpass résilientes (Promise.any)", icon: "mdi:server-network", color: "#10B981" },
    { label: "Rayon de recherche dynamique (1 à 20 km)", icon: "mdi:radar", color: "#EAB308" },
    { label: "Filtres cuisine", icon: "mdi:theme-light-dark", color: "#8B5CF6" }
  ]
},

];