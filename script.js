/**
         * ============================================================================
         * 1. OBJET DE CONFIGURATION ET DONNÉES DU PORTFOLIO (PORTFOLIO_DATA)
         * ============================================================================
         * 💡 GUIDE POUR L'ÉTUDIANT :
         * - Pour modifier un texte : édite directement les champs `appris`, `compris`,
         *   `ameliorer` ou `descriptionTrace` ci-dessous.
         * - Pour lier un vrai fichier (PDF, script R, HTML) : renseigne le chemin
         *   dans `url` (ex: "./fichiers/Storytelling_PPP5_Nathan_CHAPUIS.pdf").
         *   Si `url` est vide (""), l'aperçu interactif et le téléchargement simulé
         *   restent actifs automatiquement.
         */
        const PORTFOLIO_DATA = {
            etudiant: {
                identifiant: "nathan.chapuis",
                nomComplet: "Nathan CHAPUIS",
                formation: "BUT Science des Données — Parcours VCOD (Semestre 5)",
                specialite: "Visualisation, Conception d'Outils Décisionnels & Orientation Cybersécurité",
                objectifPostBut: "Master Cybersécurité en alternance",
                annee: "2026"
            },
            competences: [
                {
                    id: "ue1",
                    code: "UE5.1",
                    coeff: "Coeff 8.00",
                    titre: "Intégrer le traitement de données complexes",
                    description: "Collecte, structuration, sécurisation et migration de flux de données hétérogènes (NoSQL, Big Data, pipelines sécurisés et gouvernance).",
                    saesAssociees: [
                        "R5-05 : PPP5 (Terminé)",
                        "SAE 5-07 : Pentest, Hacking et renforcement (En cours)",
                        "SAE 5-02 / R5-01 : Migration NoSQL (En cours)",
                        "SAE 5-01-VCOD & R5-08 / R5-09 (En cours)"
                    ],
                    preuves: [
                        {
                            id: "p1",
                            numero: "PREUVE #01",
                            statut: "VALIDÉE",
                            titreContexte: "R5-05 PPP5 — STORYTELLING & TRAJECTOIRE DATA / CYBERSÉCURITÉ",
                            trace: {
                                nomFichier: "Storytelling_PPP5_Nathan_CHAPUIS.pdf",
                                url: "",
                                typeFichier: "Support Oral & Trame Narrative PPP5",
                                taille: "1.6 Mo",
                                date: "Novembre 2026",
                                sha256: "4e9a1c7d3049b5a6e1f2c8d9a0b3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b98f4b",
                                descriptionTrace: "Présentation orale structurée en storytelling retraçant mon parcours d'arrivée en BUT Science des Données, mon appétence croissante pour l'architecture sécurisée des systèmes d'information et mon projet de poursuite en Master Cybersécurité en alternance.",
                                apercuCode: `// TRAME STORYTELLING — R5-05 PPP5 (Nathan CHAPUIS)\n[ACTE 1 : GENÈSE]   Découverte de la donnée & intégration du BUT SD (Parcours VCOD)\n[ACTE 2 : DÉCLIC]   Prise de conscience des enjeux d'intégrité, de confidentialité\n                    et de sécurisation des architectures Data / SI\n[ACTE 3 : CAP PRO]  Poursuite visée : Master Cybersécurité en alternance\n                    -> Double compétence rare : Data Engineering + Cyberdéfense`
                            },
                            argumentation: {
                                consignes: "Construire un récit professionnel cohérent (storytelling) expliquant son parcours d'entrée en BUT SD, son positionnement actuel et son projet d'orientation post-BUT.",
                                appris: "Dans le cadre de la ressource R5-05 (PPP5), j'ai appris à structurer mon parcours académique et personnel sous forme de storytelling percutant. J'ai appris à relier mes acquis techniques en traitement et structuration de données (SQL, NoSQL, scripts d'automatisation) avec mon objectif d'intégrer un Master Cybersécurité en alternance.",
                                compris: "J'ai compris que la maîtrise du traitement des données complexes constitue un socle stratégique en cybersécurité : pour protéger une infrastructure, analyser des journaux d'événements (logs) ou détecter des comportements malveillants, il faut d'abord savoir collecter, normaliser et fiabiliser des flux de données hétérogènes.",
                                ameliorer: "Je dois encore affiner mon argumentaire technique lors des entretiens de recrutement pour l'alternance en mettant davantage en avant mes premières réalisations concrètes en durcissement système (SAE 5-07) et en sécurisation des bases de données."
                            }
                        },
                        {
                            id: "p2",
                            numero: "PREUVE #02",
                            statut: "EN COURS",
                            titreContexte: "SAE 5-07 — PENTEST, HACKING ET RENFORCEMENT",
                            trace: {
                                nomFichier: "SAE_5-07_Rapport_Pentest_Hardening_[EN_COURS].pdf",
                                url: "",
                                typeFichier: "Rapport d'Audit Offensif & Plan de Remédiation",
                                taille: "En rédaction",
                                date: "Fin Semestre 5",
                                sha256: "PENDING_MODULE_COMPLETION_SAE_5_07_HASH_AWAITING",
                                descriptionTrace: "Livrable en cours de réalisation : audit de vulnérabilités sur une infrastructure hébergeant des données sensibles, exploitation contrôlée et mise en œuvre des contre-mesures de durcissement.",
                                apercuCode: `[STATUS: MODULE EN COURS DE RÉALISATION — SAE 5-07]\n> Étape 1 : Cartographie réseau & énumération des services [FAIT]\n> Étape 2 : Tests d'intrusion sur services exposés & bases de données [EN COURS]\n> Étape 3 : Rédaction du rapport de remédiation & hardening [À VENIR]`
                            },
                            argumentation: {
                                consignes: "Identifier les failles de sécurité affectant le stockage ou le transit des données et appliquer des mesures de renforcement adaptées.",
                                appris: "Module actuellement en cours : j'acquiers les méthodologies de reconnaissance, d'identification des surfaces d'attaque et d'analyse des configurations défaillantes sur les serveurs hébergeant des bases de données.",
                                compris: "Je mesure concrètement que la fiabilité d'un pipeline de données dépend directement de la robustesse de son infrastructure sous-jacente (gestion des droits, chiffrement des flux, cloisonnement réseau).",
                                ameliorer: "Finaliser les tests de durcissement en laboratoire et rédiger la synthèse complète des vulnérabilités corrigées dès la clôture de la SAÉ."
                            }
                        },
                        {
                            id: "p3",
                            numero: "PREUVE #03",
                            statut: "EN COURS",
                            titreContexte: "SAE 5-02 & R5-01 — MIGRATION VERS UN ENVIRONNEMENT NOSQL",
                            trace: {
                                nomFichier: "SAE_5-02_Migration_NoSQL_Pipeline_[EN_COURS].pdf",
                                url: "",
                                typeFichier: "Architecture NoSQL & Scripts ETL",
                                taille: "En rédaction",
                                date: "Fin Semestre 5",
                                sha256: "PENDING_MODULE_COMPLETION_SAE_5_02_HASH_AWAITING",
                                descriptionTrace: "Livrable en cours de réalisation : migration d'une base relationnelle vers un modèle orienté documents NoSQL avec contrôle de cohérence et optimisation des requêtes.",
                                apercuCode: `[STATUS: MODULE EN COURS DE RÉALISATION — SAE 5-02 / R5-01]\n> Étape 1 : Audit du schéma relationnel source & modélisation JSON [FAIT]\n> Étape 2 : Développement du pipeline ETL de migration [EN COURS]\n> Étape 3 : Tests de performance, indexation & sécurité des accès [À VENIR]`
                            },
                            argumentation: {
                                consignes: "Concevoir et exécuter la migration d'un jeu de données complexe vers un système NoSQL en justifiant les choix d'architecture.",
                                appris: "Module actuellement en cours : j'apprends à repenser la modélisation de données (imbrication vs référencement) pour l'adapter aux contraintes d'un SGBD NoSQL orienté documents.",
                                compris: "Je comprends que le passage au NoSQL répond à des besoins spécifiques de volumétrie et de flexibilité de schéma, mais exige une rigueur accrue sur la validation applicative des données.",
                                ameliorer: "Finaliser le benchmark comparatif des temps de réponse entre l'architecture SQL initiale et la cible NoSQL avant le dépôt final."
                            }
                        }
                    ]
                },
                {
                    id: "ue2",
                    code: "UE5.2",
                    coeff: "Coeff 8.00",
                    titre: "Mettre en oeuvre l'analyse exploratoire de données complexes",
                    description: "Modélisation statistique avancée, data mining, classification supervisée sous R et exploration multidimensionnelle.",
                    saesAssociees: [
                        "R5-02 : Data mining par classification supervisée (Terminé)",
                        "SAE 5-03 : Mise en oeuvre d'un processus de datamining (En cours)",
                        "SAE 5-01-VCOD : Analyse et conception d'un outil décisionnel (En cours)"
                    ],
                    preuves: [
                        {
                            id: "p1",
                            numero: "PREUVE #01",
                            statut: "VALIDÉE",
                            titreContexte: "R5-02 — DATA MINING PAR CLASSIFICATION SUPERVISÉE (R / K-NN / GLM)",
                            trace: {
                                nomFichier: "Script_Classification_Supervisee_R502.R",
                                url: "",
                                typeFichier: "Script R & Rapport d'Évaluation des Modèles",
                                taille: "1.9 Mo",
                                date: "Novembre 2026",
                                sha256: "9e8d7c6b5a4f3e2d1c0b9a8f7e6d5c4b3a2f1e0d9c8b7a6f5e4d3c2b1a0f9e8d",
                                descriptionTrace: "Script R complet et synthèse analytique dédiés à la prédiction de la variable cible binaire Z : nettoyage et normalisation des variables explicatives, partitionnement apprentissage/test, entraînement comparatif de modèles GLM (régression logistique) et k-NN (plus proches voisins), et sélection du meilleur classifieur.",
                                apercuCode: `# R5-02 : Classification supervisée sous R — Prédiction de la variable cible Z\nlibrary(class)\nlibrary(caret)\n\n# 1. Standardisation des prédicteurs quantitatifs pour k-NN\nX_train_scaled <- scale(train_data[, -which(names(train_data) == "Z")])\nX_test_scaled  <- scale(test_data[, -which(names(test_data) == "Z")],\n                        center = attr(X_train_scaled, "scaled:center"),\n                        scale  = attr(X_train_scaled, "scaled:scale"))\n\n# 2. Modèle paramétrique GLM (Régression logistique) vs Non-paramétrique k-NN\nmodele_glm <- glm(Z ~ ., data = train_data, family = binomial(link = "logit"))\npred_knn   <- knn(train = X_train_scaled, test = X_test_scaled, cl = train_data$Z, k = 7)\n\n# 3. Évaluation sur échantillon test (Matrice de confusion & Taux de bien classés)\nconfusionMatrix(pred_knn, test_data$Z)`
                            },
                            argumentation: {
                                consignes: "Mettre en œuvre et comparer plusieurs méthodes de classification supervisée sous R pour prédire une variable cible Z sur un jeu de données complexe.",
                                appris: "Dans le module R5-02, j'ai appris à mener de bout en bout une démarche de classification supervisée sous R : préparation et standardisation des variables explicatives, séparation rigoureuse en échantillons d'apprentissage et de test, puis entraînement et comparaison d'un modèle linéaire généralisé (GLM) et d'un algorithme des k plus proches voisins (k-NN) pour prédire la variable cible Z.",
                                compris: "J'ai compris que le choix d'un algorithme dépend fortement de la structure des données : le k-NN est sensible à l'échelle des variables (d'où l'étape indispensable de centrage-réduction) et au choix de l'hyperparamètre k, tandis que le modèle GLM offre une interprétabilité directe des effets de chaque variable. J'ai également compris que l'évaluation doit impérativement se faire sur l'échantillon test (matrice de confusion, sensibilité, spécificité) pour éviter le surapprentissage.",
                                ameliorer: "Je dois encore approfondir l'automatisation de la validation croisée (k-fold cross-validation) sous R pour optimiser le paramètre k de manière plus systématique, et intégrer le tracé comparatif des courbes ROC-AUC entre GLM, k-NN et arbres de décision."
                            }
                        },
                        {
                            id: "p2",
                            numero: "PREUVE #02",
                            statut: "EN COURS",
                            titreContexte: "SAE 5-03 — MISE EN OEUVRE D'UN PROCESSUS DE DATAMINING",
                            trace: {
                                nomFichier: "SAE_5-03_Processus_Datamining_[EN_COURS].html",
                                url: "",
                                typeFichier: "Notebook Analytique CRISP-DM",
                                taille: "En rédaction",
                                date: "Fin Semestre 5",
                                sha256: "PENDING_MODULE_COMPLETION_SAE_5_03_HASH_AWAITING",
                                descriptionTrace: "Livrable en cours de réalisation : application complète d'un pipeline de fouille de données (exploration, feature engineering, modélisation et restitution métier).",
                                apercuCode: `[STATUS: MODULE EN COURS DE RÉALISATION — SAE 5-03]\n> Étape 1 : Compréhension métier & audit statistique univarié/bivarié [FAIT]\n> Étape 2 : Traitement des valeurs aberrantes & sélection de variables [EN COURS]\n> Étape 3 : Benchmark multi-modèles & recommandations opérationnelles [À VENIR]`
                            },
                            argumentation: {
                                consignes: "Déployer une démarche structurée de datamining sur des données réelles complexes et justifier la pertinence statistique des résultats.",
                                appris: "Module actuellement en cours : j'applique les méthodes d'exploration multivariée et de sélection de variables sur un cas d'étude réel de grande dimension.",
                                compris: "Je comprends que la phase de préparation des données (gestion des valeurs manquantes, encodage, détection d'outliers) représente la majorité du travail et conditionne la qualité des modèles.",
                                ameliorer: "Finaliser le comparatif des performances prédictives et synthétiser les règles de décision extraites pour le commanditaire."
                            }
                        },
                        {
                            id: "p3",
                            numero: "PREUVE #03",
                            statut: "EN COURS",
                            titreContexte: "SAE 5-01-VCOD — ANALYSE EXPLORATOIRE & INDICATEURS DÉCISIONNELS",
                            trace: {
                                nomFichier: "SAE_5-01_Analyse_Exploratoire_KPI_[EN_COURS].pdf",
                                url: "",
                                typeFichier: "Cahier d'Analyse Statistique",
                                taille: "En rédaction",
                                date: "Fin Semestre 5",
                                sha256: "PENDING_MODULE_COMPLETION_SAE_5_01_EXPL_HASH_AWAITING",
                                descriptionTrace: "Livrable en cours de réalisation : croisement de sources de données complexes et définition des indicateurs clés de performance (KPI) pour l'outil décisionnel.",
                                apercuCode: `[STATUS: MODULE EN COURS DE RÉALISATION — SAE 5-01-VCOD]\n> Étape 1 : Recueil du besoin & dictionnaire des données [FAIT]\n> Étape 2 : Analyse exploratoire des corrélations & segmentations [EN COURS]\n> Étape 3 : Validation statistique des KPI retenus [À VENIR]`
                            },
                            argumentation: {
                                consignes: "Extraire des connaissances pertinentes à partir de données complexes pour concevoir des indicateurs décisionnels fiables.",
                                appris: "Module actuellement en cours : j'apprends à traduire des problématiques métiers complexes en hypothèses statistiques vérifiables.",
                                compris: "Je saisis l'importance de vérifier la significativité et la robustesse des tendances observées avant de les exposer dans un tableau de bord décisionnel.",
                                ameliorer: "Compléter l'analyse des segments atypiques et finaliser la documentation méthodologique des indicateurs."
                            }
                        }
                    ]
                },
                {
                    id: "ue3",
                    code: "UE5.3",
                    coeff: "Coeff 8.00",
                    titre: "Intégrer et valoriser sa production dans l'écosystème de l'entreprise",
                    description: "COMPÉTENCE COMPLÈTE (3/3) — Communication internationale en anglais, valorisation des expériences professionnelles (stage), éthique des données et diagnostic RSE.",
                    saesAssociees: [
                        "R5-03 : Anglais pour la coopération internationale (Terminé)",
                        "R5-04 : Communication des données, éthique et responsabilité (Terminé)",
                        "Projet croisé R5-03 × R5-04 : Infographie de stage en anglais (Terminé)"
                    ],
                    preuves: [
                        {
                            id: "p1",
                            numero: "PREUVE #01",
                            statut: "VALIDÉE",
                            titreContexte: "R5-03 ANGLAIS — ORAUX « WHAT'S IN THE NEWS » & BIOGRAPHIES / ÉTUDES DE CAS",
                            trace: {
                                nomFichier: "Supports_Oraux_R503_Anglais.pdf",
                                url: "",
                                typeFichier: "Supports Visuels & Notes de Synthèse (EN)",
                                taille: "2.8 Mo",
                                date: "Novembre 2026",
                                sha256: "5e4d3c2b1a0f9e8d7c6b5a4f3e2d1c0b9a8f7e6d5c4b3a2f1e0d9c8b7a6f5e4d",
                                descriptionTrace: "Recueil des supports de présentations orales réalisées en anglais dans le cadre de R5-03 : revue d'actualité internationale ('What's in the News') et exposés thématiques/biographiques portant sur Gotaga, le Sommet de l'Élevage, la 2CV électrique et le Tesla Roadster.",
                                apercuCode: `// R5-03 ENGLISH FOR INTERNATIONAL COOPERATION — ORAL PORTFOLIO\n1. [WHAT'S IN THE NEWS]  Veille & analyse critique de l'actualité internationale\n2. [BIOGRAPHY / ESPORTS] Gotaga (Corentin Houssein) — Structuration de l'écosystème\n                         esport français & stratégie de marque digitale\n3. [TERRITORY & DATA]    Sommet de l'Élevage — Rayonnement international d'un salon\n                         agricole majeur & enjeux économiques\n4. [GREEN MOBILITY]      2CV Électrique (rétrofit) vs Tesla Roadster — Comparaison\n                         de deux visions de l'innovation automobile électrique`
                            },
                            argumentation: {
                                consignes: "Présenter à l'oral en anglais des sujets d'actualité et des études biographiques ou technologiques variées avec clarté, structure et capacité d'interaction.",
                                appris: "Dans la ressource R5-03, j'ai appris à préparer et délivrer plusieurs présentations orales structurées en anglais sur des thématiques très diversifiées : l'actualité générale ('What's in the News') ainsi que des portraits et études de cas autour de Gotaga, du Sommet de l'Élevage, de la 2CV électrique et du Tesla Roadster. J'ai enrichi mon vocabulaire professionnel couvrant aussi bien le numérique et l'innovation technologique que les enjeux économiques et environnementaux.",
                                compris: "J'ai compris que la communication professionnelle en anglais exige d'adapter son registre et ses supports visuels à l'auditoire pour rendre accessibles des sujets variés (du rétrofit électrique à l'économie de l'esport ou d'un grand événement territorial). La capacité à synthétiser l'information essentielle sans lire ses notes est déterminante pour capter l'attention.",
                                ameliorer: "Je dois continuer à travailler la spontanéité et la fluidité de mes réponses lors des phases de questions-réponses improvisées à la fin des exposés, notamment sur l'emploi des temps et des connecteurs logiques complexes."
                            }
                        },
                        {
                            id: "p2",
                            numero: "PREUVE #02",
                            statut: "VALIDÉE",
                            titreContexte: "PROJET CROISÉ R5-04 × R5-03 — INFOGRAPHIE DE STAGE (10 SEMAINES) EN ANGLAIS",
                            trace: {
                                nomFichier: "Infographie_Stage_10_Semaines_EN.pdf",
                                url: "",
                                typeFichier: "Infographie Haute Définition & Script Oral (EN)",
                                taille: "3.4 Mo",
                                date: "Novembre 2026",
                                sha256: "2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c9d0e1f2a3b",
                                descriptionTrace: "Projet transversal reliant R5-04 (Communication des données) et R5-03 (Anglais) : conception d'une infographie visuelle synthétisant mes 10 semaines de stage (digitalisation de l'entreprise, création et lancement du compte TikTok, mise en place du suivi des stocks sous K22, création d'un portfolio web sous Sanity CMS) accompagnée de sa soutenance orale en anglais.",
                                apercuCode: `// CROSS-CURRICULAR PROJECT [R5-04 DATA COMM × R5-03 ENGLISH]\n// 10-WEEK INTERNSHIP INFOGRAPHIC — KEY DELIVERABLES :\n[PILLAR 1 : DIGITAL PRESENCE] Création & lancement du compte TikTok de l'entreprise\n[PILLAR 2 : INVENTORY DATA]   Structuration & suivi opérationnel des stocks sous K22\n[PILLAR 3 : WEB ARCHITECTURE] Développement d'un portfolio web sous Sanity CMS\n[DELIVERY : ORAL PITCH EN]   Soutenance visuelle et argumentation en anglais`
                            },
                            argumentation: {
                                consignes: "Concevoir une infographie claire et impactante pour restituer une expérience professionnelle de stage, et la présenter à l'oral en anglais en reliant communication visuelle et maîtrise linguistique.",
                                appris: "À travers ce projet transversal reliant R5-04 et R5-03, j'ai appris à synthétiser mes 10 semaines de stage sous la forme d'une infographie claire, hiérarchisée et visuellement attractive, puis à la défendre à l'oral en anglais. J'ai appris à valoriser des missions concrètes de digitalisation : création du compte TikTok de l'entreprise, structuration du suivi des stocks sous K22 et développement d'un portfolio web propulsé par le CMS headless Sanity.",
                                compris: "J'ai compris toute la synergie entre la communication des données (R5-04) et l'anglais professionnel (R5-03) : une infographie réussie ne doit pas être surchargée de texte, mais guider le regard grâce à des pictogrammes, des chiffres clés et une structure logique qui servent d'appui visuel fluide lors d'une prise de parole en langue étrangère.",
                                ameliorer: "Je pourrais encore renforcer l'impact de mes prochaines infographies en intégrant davantage d'indicateurs quantitatifs mesurant l'avant/après de mes actions (ex. gain de temps sur le suivi des stocks sous K22 ou portée des premières publications TikTok)."
                            }
                        },
                        {
                            id: "p3",
                            numero: "PREUVE #03",
                            statut: "VALIDÉE",
                            titreContexte: "R5-04 — BILAN RSE & ANALYSE EXTRA-FINANCIÈRE D'UNE ENTREPRISE CIBLÉE",
                            trace: {
                                nomFichier: "Bilan_RSE_Analyse_Critique_R504.pdf",
                                url: "",
                                typeFichier: "Dossier de Diagnostic RSE & Grille ESG",
                                taille: "2.3 Mo",
                                date: "Novembre 2026",
                                sha256: "6c7d8e9f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d",
                                descriptionTrace: "Étude approfondie et bilan de Responsabilité Sociétale des Entreprises (RSE) d'une organisation ciblée : évaluation des 3 piliers ESG (Environnemental, Social, Gouvernance), vérification de la fiabilité des indicateurs publiés et détection des risques de greenwashing.",
                                apercuCode: `// R5-04 COMMUNICATION DES DONNÉES, ÉTHIQUE & RESPONSABILITÉ\n// GRILLE D'ANALYSE DU BILAN RSE :\n[PILIER E - ENVIRONNEMENT] Bilan carbone (Scopes 1-2-3), sobriété numérique & énergie\n[PILIER S - SOCIAL]        Conditions de travail, inclusion, formation & sécurité\n[PILIER G - GOUVERNANCE]   Éthique des affaires, protection des données & transparence\n[AUDIT CRITIQUE]           Vérification de la cohérence des KPI vs risques de greenwashing`
                            },
                            argumentation: {
                                consignes: "Analyser de manière critique le bilan RSE d'une entreprise ciblée en évaluant la pertinence, la transparence et l'éthique des données communiquées.",
                                appris: "Dans ce travail réalisé en R5-04, j'ai appris à analyser la stratégie et le bilan RSE (Responsabilité Sociétale des Entreprises) d'une entreprise ciblée en décryptant ses rapports extra-financiers selon les critères ESG (Environnement, Social, Gouvernance). J'ai appris à évaluer la pertinence des indicateurs chiffrés publiés et à distinguer les engagements mesurables des discours purement promotionnels.",
                                compris: "J'ai compris que la communication des données en entreprise engage directement sa responsabilité éthique : des indicateurs biaisés, incomplets ou sortis de leur contexte peuvent relever du greenwashing et nuire durablement à la crédibilité de l'organisation. En tant que professionnel de la donnée, notre rôle est de garantir l'intégrité et la transparence des chiffres produits.",
                                ameliorer: "Je souhaite approfondir ma connaissance des référentiels européens de reporting extra-financier (notamment la directive CSRD) afin de mieux maîtriser les normes d'audit des données environnementales et de gouvernance."
                            }
                        }
                    ]
                },
                {
                    id: "ue4",
                    code: "UE5.4",
                    coeff: "Coeff 6.00",
                    titre: "Participer au déploiement d'une solution décisionnelle",
                    description: "Alignement stratégique du projet professionnel, conception logicielle UML, développement web de visualisation et déploiement d'outils BI.",
                    saesAssociees: [
                        "R5-05 : PPP5 — Cartographie des compétences & Master Cyber (Terminé)",
                        "R5-06-VCOD : Développement logiciel & Modélisation UML (En cours)",
                        "R5-07-VCOD : Programmation web pour la visualisation (En cours)",
                        "SAE 5-01-VCOD : Déploiement outil décisionnel (En cours)"
                    ],
                    preuves: [
                        {
                            id: "p1",
                            numero: "PREUVE #01",
                            statut: "VALIDÉE",
                            titreContexte: "R5-05 PPP5 — ALIGNEMENT COMPÉTENCES VCOD & PROJET MASTER CYBERSÉCURITÉ",
                            trace: {
                                nomFichier: "Projet_Professionnel_PPP5_Synthese.pdf",
                                url: "",
                                typeFichier: "Dossier de Positionnement & Roadmap Alternance",
                                taille: "1.5 Mo",
                                date: "Novembre 2026",
                                sha256: "0f1e2d3c4b5a6f7e8d9c0b1a2f3e4d5c6b7a8f9e0d1c2b3a4f5e6d7c8b9a0f1e",
                                descriptionTrace: "Synthèse réflexive issue de R5-05 (PPP5) cartographiant le transfert de mes compétences en conception et déploiement de solutions décisionnelles (VCOD, architecture web/CMS Sanity, gestion de données) vers un poste d'alternant en Master Cybersécurité.",
                                apercuCode: `// R5-05 PPP5 — CARTOGRAPHIE DE TRANSFERT DE COMPÉTENCES (VCOD -> CYBER)\n[COMPÉTENCE VCOD ACQUISE]              [APPLICATION EN CYBERSÉCURITÉ]\n• Architecture ETL & Entrepôts    --->  Collecte & corrélation de logs (SIEM)\n• Dashboards & Visualisation      --->  Tableaux de bord SOC & suivi d'incidents\n• Développement Web / Sanity CMS  --->  Sécurisation applicative (OWASP / API)\n• Analyse statistique & ML (R)    --->  Détection d'anomalies & Threat Hunting`
                            },
                            argumentation: {
                                consignes: "Formaliser son projet professionnel à court et moyen terme en démontrant l'adéquation entre ses compétences techniques acquises en BUT SD et la poursuite d'études visée.",
                                appris: "Grâce à la ressource R5-05 (PPP5), j'ai appris à analyser avec recul l'ensemble des compétences techniques acquises en parcours VCOD (développement d'outils décisionnels, structuration de bases de données, déploiement web comme lors de mon stage sous Sanity CMS) afin de bâtir une feuille de route cohérente vers un Master Cybersécurité en alternance.",
                                compris: "J'ai compris que le déploiement d'une solution décisionnelle et la cybersécurité partagent les mêmes exigences d'architecture : concevoir des systèmes maintenables, maîtriser les flux de données de bout en bout et fournir aux décideurs des tableaux de bord fiables pour piloter les risques.",
                                ameliorer: "Je dois maintenant transformer cette feuille de route en actions concrètes dès ce semestre : finaliser mon portfolio technique en ligne, préparer mes candidatures ciblées pour les Masters Cybersécurité et décrocher un contrat d'alternance cohérent avec ce double profil Data/Cyber."
                            }
                        },
                        {
                            id: "p2",
                            numero: "PREUVE #02",
                            statut: "EN COURS",
                            titreContexte: "R5-06-VCOD — DÉVELOPPEMENT LOGICIEL & MODÉLISATION UML",
                            trace: {
                                nomFichier: "R5-06_Modelisation_UML_Architecture_[EN_COURS].pdf",
                                url: "",
                                typeFichier: "Diagrammes UML & Code Orienté Objet",
                                taille: "En rédaction",
                                date: "Fin Semestre 5",
                                sha256: "PENDING_MODULE_COMPLETION_R5_06_UML_HASH_AWAITING",
                                descriptionTrace: "Livrable en cours de réalisation : conception orientée objet (diagrammes de cas d'utilisation, classes et séquences) et implémentation logicielle respectant les bonnes pratiques de développement.",
                                apercuCode: `[STATUS: MODULE EN COURS DE RÉALISATION — R5-06-VCOD]\n> Étape 1 : Spécification fonctionnelle & diagrammes UML [FAIT]\n> Étape 2 : Implémentation orientée objet & patrons de conception [EN COURS]\n> Étape 3 : Tests unitaires & documentation technique [À VENIR]`
                            },
                            argumentation: {
                                consignes: "Modéliser l'architecture d'une application à l'aide du langage UML et développer des composants logiciels propres et maintenables.",
                                appris: "Module actuellement en cours : j'apprends à formaliser les interactions et la structure d'un logiciel via UML avant la phase de codage.",
                                compris: "Je comprends que la modélisation préalable évite les défauts d'architecture et facilite l'évolution et la sécurisation du code en équipe.",
                                ameliorer: "Finaliser l'implémentation des classes métiers et renforcer la couverture de tests automatisés avant l'évaluation finale."
                            }
                        },
                        {
                            id: "p3",
                            numero: "PREUVE #03",
                            statut: "EN COURS",
                            titreContexte: "R5-07-VCOD — PROGRAMMATION WEB POUR LA VISUALISATION",
                            trace: {
                                nomFichier: "R5-07_Application_Web_Dataviz_[EN_COURS].html",
                                url: "",
                                typeFichier: "Interface Web Interactive & Graphiques",
                                taille: "En rédaction",
                                date: "Fin Semestre 5",
                                sha256: "PENDING_MODULE_COMPLETION_R5_07_WEB_HASH_AWAITING",
                                descriptionTrace: "Livrable en cours de réalisation : développement d'une interface web interactive et responsive dédiée à la visualisation dynamique d'indicateurs décisionnels.",
                                apercuCode: `[STATUS: MODULE EN COURS DE RÉALISATION — R5-07-VCOD]\n> Étape 1 : Maquettage ergonomique & structuration HTML/CSS [FAIT]\n> Étape 2 : Intégration des graphiques dynamiques & filtres JS [EN COURS]\n> Étape 3 : Optimisation responsive & déploiement [À VENIR]`
                            },
                            argumentation: {
                                consignes: "Concevoir et développer une application web de visualisation de données ergonomique, interactive et adaptée aux besoins des utilisateurs.",
                                appris: "Module actuellement en cours : j'approfondis le développement front-end orienté datavisualisation et l'interactivité côté client.",
                                compris: "Je comprends que la qualité d'un outil décisionnel repose autant sur la justesse des calculs en arrière-plan que sur la clarté et la réactivité de son interface utilisateur.",
                                ameliorer: "Finaliser le couplage dynamique des filtres graphiques et vérifier l'accessibilité sur différents formats d'écran."
                            }
                        }
                    ]
                }
            ]
        };

        /**
         * ============================================================================
         * 2. ÉTAT GLOBAL DE L'INTERFACE
         * ============================================================================
         */
        let activeUeId = "ue1";
        let activeProofIndex = 0;
        let isConsignesOpen = false;

        /**
         * ============================================================================
         * 3. EFFET MATRIX RAIN SUR <CANVAS> AVEC CONTRÔLE D'INTENSITÉ
         * ============================================================================
         */
        const matrixCanvas = document.getElementById("matrix-canvas");
        const ctx = matrixCanvas.getContext("2d");
        const matrixModes = [
            { label: "30% [ACTIF]", opacity: 0.30 },
            { label: "12% [DISCRET]", opacity: 0.12 },
            { label: "60% [INTENSE]", opacity: 0.60 },
            { label: "0% [OFF]", opacity: 0.00 }
        ];
        let currentMatrixModeIdx = 0;

        // Caractères Katakana + chiffres + symboles hexadécimaux cyber
        const matrixChars = "アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789ABCDEF@#$%&*";
        const fontSize = 15;
        let columns = 0;
        let drops = [];

        function resizeMatrixCanvas() {
            matrixCanvas.width = window.innerWidth;
            matrixCanvas.height = window.innerHeight;
            columns = Math.floor(matrixCanvas.width / fontSize);
            drops = Array(columns).fill(1).map(() => Math.floor(Math.random() * -50));
        }

        function drawMatrixFrame() {
            // Si le mode est OFF (opacity 0), on économise le CPU
            if (matrixModes[currentMatrixModeIdx].opacity === 0) return;

            ctx.fillStyle = "rgba(5, 8, 10, 0.08)";
            ctx.fillRect(0, 0, matrixCanvas.width, matrixCanvas.height);

            ctx.font = `${fontSize}px "JetBrains Mono", monospace`;

            for (let i = 0; i < drops.length; i++) {
                const text = matrixChars.charAt(Math.floor(Math.random() * matrixChars.length));
                
                // Quelques caractères brillants en blanc/cyan en tête de colonne
                if (Math.random() > 0.96) {
                    ctx.fillStyle = "#b8ffca";
                } else {
                    ctx.fillStyle = "#00ff41";
                }

                ctx.fillText(text, i * fontSize, drops[i] * fontSize);

                if (drops[i] * fontSize > matrixCanvas.height && Math.random() > 0.975) {
                    drops[i] = 0;
                }
                drops[i]++;
            }
        }

        function cycleMatrixMode() {
            currentMatrixModeIdx = (currentMatrixModeIdx + 1) % matrixModes.length;
            const mode = matrixModes[currentMatrixModeIdx];
            matrixCanvas.style.opacity = mode.opacity;
            document.getElementById("matrix-toggle-btn").textContent = mode.label;
            showToast(`Affichage Matrix réglé sur : ${mode.label}`);
        }

        /**
         * ============================================================================
         * 4. EFFET MACHINE À ÉCRIRE DANS L'EN-TÊTE & TÉLÉMÉTRIE SIMULÉE
         * ============================================================================
         */
        function startTypewriterEffect() {
            const target = document.getElementById("typewriter-target");
            const phrase = "./load_portfolio.sh --semestre=5 --track=VCOD";
            let i = 0;

            function typeChar() {
                if (i < phrase.length) {
                    target.textContent += phrase.charAt(i);
                    i++;
                    setTimeout(typeChar, 45);
                }
            }
            typeChar();
        }

        // Simulation légère d'activité CPU dans la barre système
        setInterval(() => {
            const cpuEl = document.getElementById("cpu-stat");
            if (cpuEl) {
                const val = Math.floor(Math.random() * 14) + 8;
                cpuEl.textContent = `${val}%`;
            }
        }, 2500);

        /**
         * ============================================================================
         * 5. MINI-TERMINAL INTERACTIF
         * ============================================================================
         */
        const terminalForm = document.getElementById("terminal-form");
        const terminalInput = document.getElementById("terminal-input");
        const terminalOutput = document.getElementById("terminal-output");

        function appendTerminalLine(htmlContent, className = "text-gray-300") {
            const line = document.createElement("div");
            line.className = className;
            line.innerHTML = htmlContent;
            terminalOutput.appendChild(line);
            terminalOutput.scrollTop = terminalOutput.scrollHeight;
        }

        function executeTerminalCommand(rawCmd) {
            const cmd = rawCmd.trim().toLowerCase();
            if (!cmd) return;

            appendTerminalLine(`<span class="text-cyber-green font-bold">$&gt;</span> <span class="text-white">${escapeHtml(rawCmd)}</span>`);

            switch (cmd) {
                case "help":
                    appendTerminalLine(`Commandes disponibles :<br>
                    • <span class="text-cyber-cyan">status</span> : Afficher l'avancement des modules (6/12 preuves)<br>
                    • <span class="text-cyber-cyan">ls</span> : Lister les 4 compétences (UE5.1 à UE5.4)<br>
                    • <span class="text-cyber-cyan">ue1</span> .. <span class="text-cyber-cyan">ue4</span> : Ouvrir directement une compétence<br>
                    • <span class="text-cyber-cyan">whoami</span> : Afficher le profil de l'étudiant<br>
                    • <span class="text-cyber-cyan">matrix</span> : Basculer l'intensité de la pluie Matrix<br>
                    • <span class="text-cyber-cyan">clear</span> : Effacer le terminal`);
                    break;

                case "status":
                    appendTerminalLine(`<span class="text-cyber-green font-bold">[AVANCEMENT SEMESTRE 5 — 6/12 PREUVES VALIDÉES]</span><br>
                    • <span class="text-cyber-cyan">UE5.1</span> : 1/3 validée (R5-05 PPP5 OK | SAE 5-07 &amp; SAE 5-02 en cours)<br>
                    • <span class="text-cyber-cyan">UE5.2</span> : 1/3 validée (R5-02 Data Mining OK | SAE 5-03 &amp; SAE 5-01 en cours)<br>
                    • <span class="text-cyber-green font-bold">UE5.3 : 3/3 COMPLÈTE ★</span> (R5-03 Anglais, Infographie Stage EN, Bilan RSE R5-04)<br>
                    • <span class="text-cyber-cyan">UE5.4</span> : 1/3 validée (R5-05 PPP5 OK | R5-06 UML &amp; R5-07 Web en cours)`);
                    break;

                case "ls":
                    PORTFOLIO_DATA.competences.forEach((c) => {
                        const nbValidees = c.preuves.filter(p => p.statut === "VALIDÉE").length;
                        const badge = nbValidees === 3 ? `<span class="text-cyber-green">[3/3 COMPLÈTE]</span>` : `<span class="text-cyber-amber">[${nbValidees}/3]</span>`;
                        appendTerminalLine(`drwxr-xr-x  <span class="text-cyber-green">${c.code}</span> (${c.id}) ${badge} — ${c.titre}`);
                    });
                    break;

                case "ue1":
                case "ue5.1":
                    selectUe("ue1");
                    appendTerminalLine(`[OK] Chargement de <span class="text-cyber-green">UE5.1</span>...`, "text-cyber-cyan");
                    break;

                case "ue2":
                case "ue5.2":
                    selectUe("ue2");
                    appendTerminalLine(`[OK] Chargement de <span class="text-cyber-green">UE5.2</span>...`, "text-cyber-cyan");
                    break;

                case "ue3":
                case "ue5.3":
                    selectUe("ue3");
                    appendTerminalLine(`[OK] Chargement de <span class="text-cyber-green">UE5.3</span>...`, "text-cyber-cyan");
                    break;

                case "ue4":
                case "ue5.4":
                    selectUe("ue4");
                    appendTerminalLine(`[OK] Chargement de <span class="text-cyber-green">UE5.4</span>...`, "text-cyber-cyan");
                    break;

                case "whoami":
                    const etu = PORTFOLIO_DATA.etudiant;
                    appendTerminalLine(`User: <span class="text-cyber-green">${etu.nomComplet}</span> (${etu.identifiant}) | Formation: ${etu.formation} | Objectif: <span class="text-cyber-cyan">${etu.objectifPostBut}</span>`);
                    break;

                case "matrix":
                    cycleMatrixMode();
                    appendTerminalLine(`[SYS] Mode Matrix modifié -> ${matrixModes[currentMatrixModeIdx].label}`, "text-cyber-amber");
                    break;

                case "clear":
                    terminalOutput.innerHTML = "";
                    break;

                default:
                    appendTerminalLine(`bash: commande introuvable: <span class="text-cyber-danger">${escapeHtml(cmd)}</span>. Tapez <span class="text-white">help</span>.`, "text-gray-400");
            }
        }

        terminalForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const val = terminalInput.value;
            terminalInput.value = "";
            executeTerminalCommand(val);
        });

        /**
         * ============================================================================
         * 6. RENDU DE L'INTERFACE PÉDAGOGIQUE (4 UE -> 3 PREUVES -> TRACE + ARGU)
         * ============================================================================
         */
        function renderUeNavigation() {
            const container = document.getElementById("ue-tabs-container");
            container.innerHTML = PORTFOLIO_DATA.competences.map((ue) => {
                const isActive = ue.id === activeUeId;
                const nbValidees = ue.preuves.filter(p => p.statut === "VALIDÉE").length;
                const isComplete = nbValidees === ue.preuves.length;

                return `
                    <button 
                        onclick="selectUe('${ue.id}')"
                        class="text-left p-4 rounded-xl border transition-all duration-200 flex flex-col justify-between gap-2 group relative overflow-hidden ${
                            isActive 
                            ? "bg-cyber-panel border-cyber-green shadow-neon-green" 
                            : isComplete
                            ? "bg-cyber-surface/85 border-cyber-green/40 hover:border-cyber-green"
                            : "bg-cyber-surface/75 border-cyber-border hover:border-cyber-cyan/60 hover:bg-cyber-panel/60"
                        }"
                    >
                        <div class="flex items-center justify-between w-full font-mono text-xs">
                            <span class="px-2 py-0.5 rounded font-bold ${
                                isActive ? "bg-cyber-green text-cyber-bg" : "bg-cyber-border text-cyber-cyan"
                            }">
                                ${ue.code}
                            </span>
                            <span class="text-gray-500 text-[11px]">${ue.coeff}</span>
                        </div>
                        <div class="font-sans text-xs sm:text-sm font-semibold leading-snug ${
                            isActive ? "text-white" : "text-gray-300 group-hover:text-white"
                        }">
                            ${ue.titre}
                        </div>
                        <div class="font-mono text-[11px] flex items-center justify-between pt-1 border-t border-cyber-border/50 w-full">
                            <span class="${isComplete ? "text-cyber-green font-bold" : isActive ? "text-cyber-cyan" : "text-cyber-amber"}">
                                ${isComplete ? "★ 3/3 COMPLÈTE" : `${nbValidees}/3 VALIDÉE${nbValidees > 1 ? "S" : ""}`}
                            </span>
                            <span class="text-cyber-cyan opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                        </div>
                    </button>
                `;
            }).join("");
        }

        function renderActiveUeContent() {
            const ue = PORTFOLIO_DATA.competences.find(c => c.id === activeUeId);
            if (!ue) return;

            const currentProof = ue.preuves[activeProofIndex];
            const isProofValid = currentProof.statut === "VALIDÉE";
            const nbValidees = ue.preuves.filter(p => p.statut === "VALIDÉE").length;
            const container = document.getElementById("ue-content-area");

            // Relancer l'animation d'apparition
            container.classList.remove("fade-in-panel");
            void container.offsetWidth;
            container.classList.add("fade-in-panel");

            container.innerHTML = `
                <!-- En-tête de l'UE sélectionnée -->
                <div class="border-b border-cyber-border pb-5 space-y-3">
                    <div class="flex flex-wrap items-center justify-between gap-3">
                        <div class="flex items-center gap-3">
                            <span class="px-3 py-1 rounded-lg bg-cyber-green/15 border border-cyber-green text-cyber-green font-mono text-sm font-bold">
                                ${ue.code}
                            </span>
                            <h2 class="text-lg sm:text-2xl font-bold text-white">
                                ${ue.titre}
                            </h2>
                        </div>
                        <span class="font-mono text-xs px-3 py-1 rounded bg-cyber-surface border ${
                            nbValidees === 3 ? "border-cyber-green text-cyber-green font-bold" : "border-cyber-border text-cyber-cyan"
                        }">
                            ${ue.coeff} • ${nbValidees === 3 ? "3/3 PREUVES VALIDÉES ★" : `${nbValidees}/3 PREUVE VALIDÉE`}
                        </span>
                    </div>

                    <p class="text-sm text-gray-300 leading-relaxed">
                        ${ue.description}
                    </p>

                    <!-- Liste des SAÉ et Ressources du Semestre 5 liées -->
                    <div class="flex flex-wrap items-center gap-2 pt-1">
                        <span class="font-mono text-xs text-gray-500">Ressources &amp; SAÉ S5 :</span>
                        ${ue.saesAssociees.map(sae => `
                            <span class="font-mono text-[11px] px-2.5 py-1 rounded-md bg-cyber-surface border border-cyber-border text-gray-300">
                                ${sae}
                            </span>
                        `).join("")}
                    </div>
                </div>

                <!-- Sélecteur des 3 Preuves (Preuve #01, Preuve #02, Preuve #03) -->
                <div class="space-y-4">
                    <div class="flex flex-wrap items-center justify-between gap-3">
                        <div class="flex flex-wrap items-center gap-2" role="tablist">
                            ${ue.preuves.map((p, idx) => {
                                const active = idx === activeProofIndex;
                                const valid = p.statut === "VALIDÉE";
                                return `
                                    <button 
                                        onclick="selectProof(${idx})"
                                        class="px-3.5 py-2 rounded-lg font-mono text-xs font-semibold transition-all flex items-center gap-2 border ${
                                            active 
                                            ? "bg-cyber-cyan/15 border-cyber-cyan text-white shadow-neon-cyan" 
                                            : "bg-cyber-surface border-cyber-border text-gray-400 hover:text-white hover:border-gray-500"
                                        }"
                                    >
                                        <span class="w-2 h-2 rounded-full ${valid ? "bg-cyber-green" : "bg-cyber-amber"}"></span>
                                        <span>${p.numero}</span>
                                        <span class="text-[10px] px-1.5 py-0.5 rounded border ${
                                            valid 
                                            ? "bg-emerald-950/90 text-cyber-green border-cyber-green/40" 
                                            : "bg-amber-950/80 text-cyber-amber border-cyber-amber/40"
                                        }">
                                            ${p.statut}
                                        </span>
                                    </button>
                                `;
                            }).join("")}
                        </div>

                        <div class="font-mono text-xs text-cyber-green bg-cyber-surface px-3 py-1.5 rounded-lg border border-cyber-border flex flex-wrap items-center gap-2">
                            <span>CONTEXTE : <span class="text-white">${currentProof.titreContexte}</span></span>
                        </div>
                    </div>

                    <!-- =============================================================== -->
                    <!-- GRILLE EN 2 COLONNES : TRACE (GAUCHE) & ARGUMENTATION (DROITE)  -->
                    <!-- =============================================================== -->
                    <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2">
                        
                        <!-- COLONNE DE GAUCHE : TRACE (5 colonnes sur desktop) -->
                        <section class="lg:col-span-5 flex flex-col justify-between bg-cyber-surface/90 border border-cyber-border rounded-xl p-5 space-y-5">
                            <div class="space-y-4">
                                <!-- Titre de section TRACE -->
                                <div class="flex items-center justify-between border-b border-cyber-border pb-3">
                                    <div class="flex items-center gap-2 font-mono text-sm font-bold text-cyber-cyan tracking-wider">
                                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
                                        TRACE
                                    </div>
                                    <span class="font-mono text-[11px] px-2.5 py-0.5 rounded font-semibold border ${
                                        isProofValid 
                                        ? "bg-emerald-950 text-cyber-green border-cyber-green/40" 
                                        : "bg-amber-950/80 text-cyber-amber border-cyber-amber/40"
                                    }">
                                        ${isProofValid ? "VALIDÉE • INTÉGRITÉ OK" : "EN COURS • MODULE S5"}
                                    </span>
                                </div>

                                <!-- Carte Fichier Sécurisé -->
                                <div class="bg-[#060a0e] border border-cyber-border rounded-lg p-4 space-y-3">
                                    <div class="flex items-start justify-between gap-2">
                                        <div class="space-y-1">
                                            <span class="font-mono text-[11px] text-gray-500 block">Lien du livrable / preuve :</span>
                                            <button 
                                                onclick="openPreviewModal()"
                                                class="font-mono text-xs sm:text-sm text-cyber-cyan hover:text-cyber-green underline decoration-cyber-cyan/50 underline-offset-4 text-left break-all font-semibold transition-colors"
                                            >
                                                ${currentProof.trace.nomFichier}
                                            </button>
                                        </div>
                                    </div>

                                    <p class="text-xs text-gray-300 leading-relaxed">
                                        ${currentProof.trace.descriptionTrace}
                                    </p>

                                    <!-- Métadonnées du fichier -->
                                    <div class="grid grid-cols-2 gap-2 pt-2 border-t border-cyber-border/70 font-mono text-[11px] text-gray-400">
                                        <div>TYPE : <span class="text-gray-200">${currentProof.trace.typeFichier}</span></div>
                                        <div>TAILLE : <span class="text-gray-200">${currentProof.trace.taille}</span></div>
                                        <div class="col-span-2 truncate">
                                            SHA-256 : <span class="text-cyber-green/80">${currentProof.trace.sha256}</span>
                                        </div>
                                    </div>
                                </div>

                                <!-- Aperçu visuel / Extrait de code factice de la trace -->
                                <div class="space-y-1.5">
                                    <div class="flex items-center justify-between font-mono text-[11px] text-gray-400">
                                        <span>// APERÇU RAPIDE DE L'ARTEFACT</span>
                                        <span>READ-ONLY</span>
                                    </div>
                                    <pre class="bg-[#030507] border border-cyber-border rounded-lg p-3.5 font-mono text-[11px] text-emerald-300/90 overflow-x-auto leading-relaxed"><code>${escapeHtml(currentProof.trace.apercuCode)}</code></pre>
                                </div>
                            </div>

                            <!-- Bouton d'action Aperçu / Télécharger la trace -->
                            <div class="pt-2">
                                <button 
                                    onclick="openPreviewModal()"
                                    class="w-full py-2.5 px-4 rounded-lg bg-cyber-cyan/10 hover:bg-cyber-cyan/20 border border-cyber-cyan/60 text-cyber-cyan font-mono text-xs font-bold tracking-wide transition-all flex items-center justify-center gap-2 shadow-neon-cyan"
                                >
                                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path></svg>
                                    APERÇU / TÉLÉCHARGER LA TRACE
                                </button>
                            </div>
                        </section>

                        <!-- COLONNE DE DROITE : ARGUMENTATION (7 colonnes sur desktop) -->
                        <section class="lg:col-span-7 bg-cyber-surface/90 border border-cyber-border rounded-xl p-5 space-y-5">
                            <!-- Titre de section ARGUMENTATION -->
                            <div class="flex items-center justify-between border-b border-cyber-border pb-3">
                                <div class="flex items-center gap-2 font-mono text-sm font-bold text-cyber-green tracking-wider">
                                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"></path></svg>
                                    ARGUMENTATION
                                </div>
                                <span class="font-mono text-[11px] text-gray-400">
                                    AUTO-ÉVALUATION RÉFLEXIVE
                                </span>
                            </div>

                            <!-- Accordéon dépliable "Consignes" (fidèle au modèle de référence) -->
                            <div class="border border-cyber-border rounded-lg bg-[#060a0e] overflow-hidden">
                                <button 
                                    onclick="toggleConsignes()"
                                    class="w-full px-4 py-3 flex items-center justify-between text-left font-mono text-xs font-semibold text-gray-200 hover:bg-cyber-panel/70 transition-colors"
                                >
                                    <span class="flex items-center gap-2">
                                        <span class="text-cyber-amber">[?]</span>
                                        <span>Consignes d'évaluation de la preuve</span>
                                    </span>
                                    <svg id="consignes-chevron" class="w-4 h-4 text-cyber-cyan transform transition-transform duration-200 ${isConsignesOpen ? "rotate-180" : ""}" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                                    </svg>
                                </button>
                                <div id="consignes-panel" class="${isConsignesOpen ? "block" : "hidden"} px-4 pb-3.5 pt-1 text-xs text-gray-400 border-t border-cyber-border/60 leading-relaxed">
                                    <p class="text-cyber-cyan/90 font-medium mb-1">Critères attendus pour cette compétence :</p>
                                    <p>${currentProof.argumentation.consignes}</p>
                                </div>
                            </div>

                            <!-- Les 3 blocs structurés avec badges cyber -->
                            <div class="space-y-4">
                                
                                <!-- Bloc 1 : Ce que j'ai appris -->
                                <div class="bg-[#060a0e]/90 border border-cyber-border/80 rounded-lg p-4 space-y-2.5 hover:border-cyber-green/40 transition-colors">
                                    <div class="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-emerald-950/90 border border-cyber-green/40 text-cyber-green font-mono text-xs font-bold">
                                        <span>1. Ce que j'ai appris</span>
                                    </div>
                                    <p class="text-sm text-gray-200 leading-relaxed">
                                        ${currentProof.argumentation.appris}
                                    </p>
                                </div>

                                <!-- Bloc 2 : Qu'est-ce que j'ai compris -->
                                <div class="bg-[#060a0e]/90 border border-cyber-border/80 rounded-lg p-4 space-y-2.5 hover:border-cyber-cyan/40 transition-colors">
                                    <div class="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-cyan-950/90 border border-cyber-cyan/40 text-cyber-cyan font-mono text-xs font-bold">
                                        <span>2. Qu'est-ce que j'ai compris</span>
                                    </div>
                                    <p class="text-sm text-gray-200 leading-relaxed">
                                        ${currentProof.argumentation.compris}
                                    </p>
                                </div>

                                <!-- Bloc 3 : Ce que je dois améliorer -->
                                <div class="bg-[#060a0e]/90 border border-cyber-border/80 rounded-lg p-4 space-y-2.5 hover:border-cyber-amber/40 transition-colors">
                                    <div class="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-amber-950/80 border border-cyber-amber/40 text-cyber-amber font-mono text-xs font-bold">
                                        <span>3. Ce que je dois améliorer</span>
                                    </div>
                                    <p class="text-sm text-gray-200 leading-relaxed">
                                        ${currentProof.argumentation.ameliorer}
                                    </p>
                                </div>

                            </div>
                        </section>

                    </div>
                </div>
            `;
        }

        /**
         * ============================================================================
         * 7. INTERACTIONS UTILISATEUR (NAVIGATION, MODALE, TOAST)
         * ============================================================================
         */
        function selectUe(ueId) {
            activeUeId = ueId;
            activeProofIndex = 0; // Revient à la Preuve #01 lors du changement d'UE
            renderUeNavigation();
            renderActiveUeContent();
        }

        function selectProof(index) {
            activeProofIndex = index;
            renderActiveUeContent();
        }

        function toggleConsignes() {
            isConsignesOpen = !isConsignesOpen;
            const panel = document.getElementById("consignes-panel");
            const chevron = document.getElementById("consignes-chevron");
            if (panel && chevron) {
                panel.classList.toggle("hidden", !isConsignesOpen);
                chevron.classList.toggle("rotate-180", isConsignesOpen);
            }
        }

        function openPreviewModal() {
            const ue = PORTFOLIO_DATA.competences.find(c => c.id === activeUeId);
            const proof = ue.preuves[activeProofIndex];
            const modal = document.getElementById("preview-modal");

            document.getElementById("modal-filename").textContent = proof.trace.nomFichier;
            document.getElementById("modal-hash").textContent = `SHA-256: ${proof.trace.sha256}`;

            document.getElementById("modal-body").innerHTML = `
                <div class="bg-cyber-surface border border-cyber-border rounded-lg p-4 space-y-2">
                    <div class="text-cyber-green font-bold">[MÉTADONNÉES DU LIVRABLE]</div>
                    <div>• <span class="text-gray-400">Compétence :</span> ${ue.code} — ${ue.titre}</div>
                    <div>• <span class="text-gray-400">Preuve :</span> ${proof.numero} (${proof.titreContexte})</div>
                    <div>• <span class="text-gray-400">Format &amp; Taille :</span> ${proof.trace.typeFichier} (${proof.trace.taille})</div>
                    <div>• <span class="text-gray-400">Date de dépôt :</span> ${proof.trace.date}</div>
                </div>

                <div class="space-y-2">
                    <div class="text-cyber-cyan font-bold">[CONTENU DE LA TRACE / EXTRAIT TECHNIQUE]</div>
                    <pre class="bg-[#030507] border border-cyber-border rounded-lg p-4 text-emerald-300 overflow-x-auto leading-relaxed">${escapeHtml(proof.trace.apercuCode)}</pre>
                </div>

                <div class="p-3 rounded-lg bg-amber-950/30 border border-cyber-amber/30 text-cyber-amber text-xs">
                    Note : Ceci est une maquette de démonstration. Pour lier ton vrai fichier PDF/HTML/ZIP, remplace le champ <code>nomFichier</code> ou ajoute un attribut <code>url</code> dans l'objet <code>PORTFOLIO_DATA</code>.
                </div>
            `;

            const dlBtn = document.getElementById("modal-download-btn");
            dlBtn.onclick = () => {
                if (proof.trace.url) {
                    window.open(proof.trace.url, "_blank");
                    showToast(`Ouverture du fichier source : ${proof.trace.nomFichier}`);
                    return;
                }
                // Génère un fichier texte récapitulatif téléchargeable en démonstration
                const blobContent = `PORTFOLIO BUT SD - VCOD (SEMESTRE 5) — ${PORTFOLIO_DATA.etudiant.nomComplet}\nCompétence : ${ue.code} - ${ue.titre}\nPreuve : ${proof.numero} [${proof.statut}] (${proof.titreContexte})\nFichier : ${proof.trace.nomFichier}\nSHA-256 : ${proof.trace.sha256}\n\n--- DESCRIPTION ---\n${proof.trace.descriptionTrace}\n\n--- EXTRAIT TECHNIQUE ---\n${proof.trace.apercuCode}\n`;
                const blob = new Blob([blobContent], { type: "text/plain;charset=utf-8" });
                const url = URL.createObjectURL(blob);
                const a = document.createElement("a");
                a.href = url;
                a.download = proof.trace.nomFichier + ".txt";
                a.click();
                URL.revokeObjectURL(url);
                showToast(`Téléchargement simulé lancé : ${proof.trace.nomFichier}`);
            };

            modal.classList.remove("hidden");
            modal.classList.add("flex");
        }

        function closePreviewModal() {
            const modal = document.getElementById("preview-modal");
            modal.classList.add("hidden");
            modal.classList.remove("flex");
        }

        // Fermeture de la modale avec la touche Échap
        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape") closePreviewModal();
        });

        let toastTimeout = null;
        function showToast(message) {
            const toast = document.getElementById("cyber-toast");
            const toastText = document.getElementById("cyber-toast-text");
            toastText.textContent = message;

            toast.classList.remove("translate-y-24", "opacity-0");
            toast.classList.add("translate-y-0", "opacity-100");

            clearTimeout(toastTimeout);
            toastTimeout = setTimeout(() => {
                toast.classList.add("translate-y-24", "opacity-0");
                toast.classList.remove("translate-y-0", "opacity-100");
            }, 3500);
        }

        function escapeHtml(str) {
            return str
                .replace(/&/g, "&amp;")
                .replace(/</g, "&lt;")
                .replace(/>/g, "&gt;")
                .replace(/"/g, "&quot;")
                .replace(/'/g, "&#039;");
        }

        /**
         * ============================================================================
         * 8. INITIALISATION AU CHARGEMENT DE LA PAGE
         * ============================================================================
         */
        window.onload = function () {
            // 1. Initialisation du Canvas Matrix
            resizeMatrixCanvas();
            window.addEventListener("resize", resizeMatrixCanvas);
            setInterval(drawMatrixFrame, 45);

            // 2. Animation machine à écrire dans l'en-tête
            startTypewriterEffect();

            // 3. Rendu initial des onglets UE et de la première preuve
            renderUeNavigation();
            renderActiveUeContent();
        };
