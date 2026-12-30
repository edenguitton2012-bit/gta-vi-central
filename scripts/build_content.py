import json
S=lambda n,u:{"n":n,"u":u}
ROCK=S("Rockstar Newswire","https://www.rockstargames.com/newswire")
STEALTH=S("Stealthy Gaming","https://stealthygaming.com/gta-6-money-glitch/")
VCH=S("Vice City Hustle","https://www.vicecityhustle.com/guides/gta-6-money-glitches")
VCT=S("Vice City Times","https://vicecitytimes.com/news/gta-6-glitches-that-still-work/")
META=S("MetaForge","https://metaforge.app/gta-6/gta-6-endings-how-to-get-every-ending")
GTAB=S("GTABase","https://www.gtabase.com/gta-6/articles/gta-6-endings-explained")
DUURO=S("Duuro Plays","https://duuro.net/blog/gta-6-easter-eggs")
KEEN=S("KeenGamer","https://www.keengamer.com/articles/guides/gta-6-all-easter-eggs-secrets-and-locations/")
GUIDE=S("gta.guide – véhicules","https://gta.guide/gta-6/guides/rare-vehicles")
OUT=S("OutputLag – armes","https://outputlag.com/guides/gta-6-unique-weapons-locations/")
PPX=S("PowerPyx – missions","https://www.powerpyx.com/gta-6-full-walkthrough-all-missions/")
PPXS=S("PowerPyx – annexes","https://www.powerpyx.com/gta-6-all-strangers-freaks-side-missions/")
VAN=S("Vandal","https://vandal.elespanol.com/en/grand-theft-auto-6/grand-theft-auto-6-characters.html")
LOAD=S("The Loadout","https://theloadout.com/gta-6/characters")
GB=S("GTABase – personnages","https://www.gtabase.com/gta-6/characters/")

def news(i,t,d,title,text,*src): return dict(id="n-"+i,type=t,date=d,title=title,text=text,src=list(src))
NEWS=[
 news("vignette","leak","2026-12-30","Une option pour réduire le vignettage trouvée dans les fichiers","Des dataminers ont repéré un réglage caché pour atténuer le vignettage, et un autre lié au filtre jaune. Rockstar n'a rien annoncé.",S("Vice","https://www.vice.com/en/article/gta-6-update-leak-new-graphics-settings/"),S("PlayStation LifeStyle","https://www.playstationlifestyle.net/2026/12/30/gta-6-ps5-update-vignetting-change-leak")),
 news("relation","leak","2026-12-30","Relation Jason/Lucia : des réglages durcis en silence ?","Selon le dataminer Tez2, le patch 1.003.001 aurait réduit des points de relation et raccourci le délai avant qu'ils baissent. Non confirmé par Rockstar.",S("AroundPrague","https://aroundprague.cz/en/news/us/gta-6-patch-makes-jason-and-lucias-relationship-harder-to-keep-dataminer-says")),
 news("armure","presse","2026-12-26","Un bug de gilet pare-balles déshabillerait Jason","Un bug lié au gilet pare-balles est signalé par des joueurs.",S("VGTimes","https://vgtimes.com/games/gta-6/news/")),
 news("psblog","presse","2026-12-18","GTA VI élu meilleur jeu PS5 2026 par les lecteurs du PS Blog","Lucia et Jason prennent aussi les deux premières places des meilleurs nouveaux personnages.",S("Vice Signal","https://www.gta-6-online.com/news")),
 news("ost","officiel","2026-12-11","La bande originale de Justice est disponible","Rockstar annonce la sortie de Grand Theft Auto VI: Original Score.",ROCK,S("Rockstar (FR)","https://www.rockstargames.com/fr/newswire?hash=19YUByB")),
 news("tga","presse","2026-12-10","Game of the Year aux Game Awards","GTA VI remporte le titre de jeu de l'année et 8 récompenses au total.",S("GTA Rocks","https://gtarocks.com/en/news")),
 news("online","rumeur","2026-12-09","GTA 6 Online : pas avant l'été 2027 ?","Kotaku rapporte un lancement visé environ six mois après le jeu. Rockstar n'a annoncé aucun mode en ligne.",S("Eastern Herald","https://easternherald.com/2026/12/20/gta-vi-online-is-still-unannounced-and-the-loudest-rumors-are-the-weakest/")),
 news("patch","presse","2026-12-08","Patch 1.003.001 : missions bloquées corrigées","Le correctif débloque Fully Catered, Power Play et The Cartel Heist. Des joueurs constatent qu'il supprime aussi l'ancien glitch d'argent, sans mention dans les notes.",S("GTA 6 Updates","https://gta6updates.net/"),S("Vice","https://www.vice.com/en/article/gta-6-update-1-003-001-money-glitch/")),
 news("store","officiel","2026-12-03","Nouveautés de la collection GTA VI au Rockstar Store","Rockstar présente de nouveaux articles dérivés.",ROCK),
 news("sortie","officiel","2026-11-19","Grand Theft Auto VI est disponible","Sortie sur PS5 et Xbox Series X|S.",ROCK),
 news("pc","rumeur","2026-10-13","Version PC : une fenêtre janvier–mars 2027 évoquée","GamesBeat cite des sources anonymes. Aucune version PC ni date n'est annoncée par Rockstar.",S("Hypebeast","https://hypebeast.com/2026/12/take-two-confirms-grand-theft-auto-6-pc-release"),S("Code for Gaming","https://codeforgaming.com/pc-release-and-online/")),
]

def g(i,cat,title,status,checked,summary,need,steps,warn,src,place=None):
    return dict(id="g-"+i,cat=cat,title=title,status=status,checked=checked,summary=summary,need=need,steps=steps,warn=warn,src=src,place=place)
GL=[
 g("echelle","argent","Duplication à l'échelle (solo)","ok","2026-12-28","Le contenu d'un sac de butin augmente quand on le ramasse puis qu'on grimpe aussitôt. Gains rapportés : environ 170 000 à 300 000 $ par sac.",
  ["Un sac de butin rempli","Une échelle (ex. près de Crosstown Cutz, nord de Vice City)"],
  ["Sauvegarde manuellement.","Remplis un sac de butin.","Place-toi à gauche de l'échelle.","Pose le sac depuis la roue des objets.","Tourne-toi, dos à l'échelle, puis ramasse le sac.","Pousse vers l'échelle avant la fin de l'animation de ramassage.","Vérifie la valeur du sac et recommence."],
  "Un testeur a vu un sac retomber vers 180 000 $ en insistant trop.",[STEALTH,VCH],"gl-echelle"),
 g("passer","duplication","Duplication « passer le sac »","ok","2026-12-28","Deux passages de sac enchaînés entre Jason et Lucia doublent son contenu.",
  ["Chapitre 2 ou plus","Jason et Lucia ensemble","Un sac de butin"],
  ["Sauvegarde manuellement.","Place-toi près d'un mur ou d'une voiture.","Flèche droite, puis « Passer le sac ».","Mets-toi aussitôt à couvert (ou accroupi).","Relance un second passage avant la fin du premier.","Change de personnage et vérifie que la valeur a doublé."],
  "Le timing est serré.",[STEALTH,S("KeenGamer","https://www.keengamer.com/articles/guides/how-to-do-the-new-gta-6-money-duplication-glitch-after-patch-crouch-method/")]),
 g("hotdog","argent","Sac près du stand à hot-dogs (Emerald Springs)","verify","2026-12-28","Poser puis reprendre le sac à un endroit précis augmenterait sa valeur. Les sources ne s'accordent pas sur sa fiabilité.",
  ["Un sac rempli","Emerald Springs (Kelly County)"],
  ["Sauvegarde manuellement.","Achète deux hot-dogs au stand (facultatif selon les sources).","Monte sur la terrasse derrière le stand, dans le triangle de rambarde.","Dos à la rambarde, pose le sac derrière toi.","Sans bouger, tourne seulement la caméra jusqu'à l'invite.","Ramasse : réussi si le personnage ne se baisse pas."],
  "À confirmer.",[STEALTH,VCH],"gl-hotdog"),
 g("bateau","argent","Sac sur le bateau (Saber Shipping Yard)","verify","2026-12-30","Signalé le 29–30 décembre par quelques vidéos de joueurs.",
  ["Un sac rempli","Le bateau blanc sur remorque à l'ouest de Saber Shipping Yard"],
  ["Sauvegarde manuellement.","Passe en caméra 3.","Pose un pied sur la marche du bateau.","Pose le sac puis reprends-le.","Vérifie la valeur avant de recommencer."],
  "Très récent. L'effet des bijoux sur le sac est débattu.",[VCH]),
 g("voiture","vehicules","Duplication de voitures (Scooter Bros)","verify","2026-12-09","Une copie de la voiture sortie resterait dans le garage.",
  ["Mission « Moses » terminée (appli Scooter Bros)","Deux véhicules en garage (certains guides : deux garages)","Jason et Lucia ensemble"],
  ["Sauvegarde manuellement.","Sors du garage la voiture à copier et reste au volant.","Attends que la porte se ferme complètement.","Ouvre Scooter Bros sur le téléphone.","Demande l'AUTRE véhicule stocké.","Laisse la cinématique finir, puis retourne au garage."],
  "Des échecs feraient perdre la voiture d'origine.",[S("GAMES.GG","https://games.gg/grand-theft-auto-vi/guides/gta-6-car-duplication-glitch/"),VCH],None),
 g("god","bugs","« God mode » avec la course de drones","ok","2026-12-21","La police et les PNJ ne réagissent plus. Téléphone et roue des armes sont bloqués.",
  ["250 $","Un van Top Fun Drones (ex. Washington Island)"],
  ["Sauvegarde manuellement.","Paie l'entrée au van puis recule avant le départ.","Bouscule le PNJ à la tablette pour l'énerver.","Retourne au van et choisis une course normale (pas le mode libre).","Lance le drone juste avant que le PNJ te pousse.","Pour annuler : option « Réparer » d'une station-service, pose le drone, maintiens Rond/B."],
  "Si les fonctions restent bloquées, recharge ta sauvegarde.",[S("KeenGamer","https://www.keengamer.com/articles/guides/gta-6-how-to-do-the-god-mode-glitch/"),STEALTH],"gl-drone"),
 g("invisible","bugs","Semi-invisibilité (Euroform Automotive)","verify","2026-12-24","Les ennemis ignoreraient le personnage entré dans l'atelier. Résultats irréguliers.",
  ["Jason et Lucia ensemble","Un véhicule personnel enregistré","Un second véhicule"],
  ["Sauvegarde manuellement.","Gare ton véhicule à moitié dans le garage d'Euroform Automotive.","Prends un second véhicule avec ton partenaire.","Pousse ton véhicule entièrement dans l'atelier.","Passe sur Lucia et dis à Jason d'attendre (flèche droite).","Avec Lucia, approche du véhicule, appuie pour monter et bascule sur Jason pendant l'animation.","Quitte aussitôt le menu de l'atelier (Rond/B)."],
  "Chutes, noyade et explosions restent mortelles. Une mission annule en général l'effet.",[S("GTALab","https://www.gtalab.gg/en/news/gta-6-invisibility-glitch-semi-god-mode-guide"),S("ShowGamer","https://showgamer.com/en/guides/10159-kak-stat-nevidimkoy-v-gta-6-bag-na-nevidimost-i-bessmertie")],"gl-euroform"),
 g("tank","vehicules","Enregistrer le tank chez Moses","verify","2026-12-23","Permettrait d'enregistrer le tank, normalement refusé. Disparaîtrait après rechargement.",
  ["Chapitre 2, offre d'enregistrement gratuit de Moses","Le tank du bunker présidentiel"],
  ["Sauvegarde dans un emplacement séparé.","Amène le tank devant le garage de Moses.","Avec une autre voiture, pousse la pile de pneus sous la porte pour qu'elle reste ouverte.","Glisse le tank dans l'ouverture pour lancer l'enregistrement."],
  "Consomme l'enregistrement gratuit. Risque de rester coincé.",[VCT,S("LeoniHub","https://leonihub.com/en/glitches/")],"gl-moses"),
 g("thrax","bugs","Astuce : un Thrax au moteur quasi incassable","verify","2026-12-28","Des feux accessoires créeraient une barrière invisible à l'avant.",
  ["Un Truffade Thrax enregistré","1 050 $"],
  ["Va chez Wasteland Off-Road (Port Gellhorn).","Lumières > Phares > Feux avant.","Installe les Sport Hood Lights."],"Un seul témoignage à ce jour.",[VCT]),
 g("sinfrontera","argent","Re-braquer la Sinfrontera National Bank","verify","2026-12-21","Après The Cartel Heist, les coffres de bureau rapporteraient environ 10 000 $ chacun. La chambre forte reste fermée.",
  ["Mission The Cartel Heist terminée","Un pick-up"],
  ["Sauvegarde manuellement.","Utilise le hayon du pick-up et un changement de personnage pour passer la vitre.","Fouille les coffres des bureaux."],"Méthode peu détaillée : consulte la source.",[VCH]),
 g("cheat","bugs","Astuce : codes de triche (ce n'est pas un glitch)","ok","2026-12-30","Après la fin de l'histoire, des codes sont disponibles, dont 250 000 $.",["Histoire terminée"],
  ["Sauvegarde avant.","Active le code voulu.","Recharge ensuite ta sauvegarde pour retrouver l'enregistrement et les trophées."],"Désactive sauvegarde et trophées pour la session.",[VCH,GTAB]),
 g("poser","duplication","Ancien glitch « poser et reprendre le sac »","patched","2026-12-08","Corrigé par le patch 1.003.001 (non mentionné dans les notes).",[],[],"Ne fonctionne plus à jour.",[STEALTH,VCH]),
 g("grange","argent","Grange rouge : sauvegarder et recharger","patched","2026-12-01","Boucle de butin près de Hamlet, signalée comme corrigée.",[],[],"Statut « probablement corrigé ».",[STEALTH],"gl-grange"),
]

# Carte : x (ouest->est), y (nord->sud), schéma 1000x1000
def p(i,cat,name,region,x,y,info,*src): return dict(id=i,cat=cat,name=name,region=region,x=x,y=y,info=info,src=list(src))
PL=[
 p("m-pipework","mission","Pipework","Leonida Keys · Key Lento",400,868,"Chapitre 1 : Jason va collecter le loyer de Mandy.",LOAD,PPX),
 p("m-swamped","mission","Swamped","Leonida Keys · Key Lento",428,884,"Chapitre 1, contact Brian Heder. Dis la vérité à Lucia sur la retraite de Brian.",S("Space4Games","https://space4games.com/en/games-en/gta-6-all-missions-chapters-story-progress/"),GTAB),
 p("m-impound","mission","Unwanted Attention","Hamlet · fourrière",470,706,"Chapitre 1. La Phoenix est suspendue à une dépanneuse à la fourrière de la police.",GUIDE,PPX),
 p("m-lawyer","mission","Lawyer Up (Abe Gonzalez)","Vice City · Downtown",720,602,"Chapitre 4 : rencontre avec l'avocat Abe Gonzalez.",LOAD),
 p("a-scooter","annexe","Shirley : rhum et scooter (manquables)","Key Lento",378,884,"Deux missions disponibles au chapitre 1 uniquement.",PPXS),
 p("a-kirk","annexe","Kirk : chasse au Skunk Ape","Hamlet · Skeeter's Bar",448,690,"Quêtes annexes du chapitre 1, certaines de nuit.",PPXS,DUURO),
 p("a-kyle","annexe","Kyle : ferme McKittrick","Kelly County",330,310,"Quêtes à partir du chapitre 2. L'avion Mallard se débloque après.",PPXS,GUIDE),
 p("a-tourists","annexe","Alvan : touristes disparus","Port Gellhorn · Starlet Motel",235,280,"À partir du chapitre 2, regarde les affiches à la réception.",DUURO),
 p("a-yasmani","annexe","Yasmani : braquages","Vice City · Little Cuba",680,632,"Chapitre 3. Receleur de bijoux et billets marqués.",PPXS,LOAD),
 p("s-ufo","secret","Enlèvement OVNI","Kelly County · près du Starlet Motel",205,250,"Va seul, de nuit (après 2 h) au nord-ouest du motel et cherche la voiture qui clignote.",DUURO,KEEN),
 p("s-alien","secret","Laboratoire extraterrestre","South Point Airfield, sud de Hamlet",462,746,"Se débloque après l'enlèvement OVNI.",KEEN,DUURO),
 p("s-skunk","secret","Skunk Ape","Grassrivers · Cottonmouth Lake",430,640,"Au sud de Hamlet, dans les marais autour du lac.",DUURO,KEEN),
 p("s-egg","secret","L'œuf littéral","Bluegrass Radio Mast, nord de Hamlet",505,655,"Grimpe au sommet, prends un œuf peint dans le nid et lance-le.",DUURO,KEEN),
 p("s-portal","secret","Portail vers Vice City 2002","Key Lento · Badger R&D Radio Tower",455,858,"Énigme de 12 sous-stations LPL puis réacteur 2 de Turtle Head (19 h–6 h). Récompense liée à Tommy Vercetti.",DUURO,KEEN),
 p("s-scarface","secret","Chambre Scarface","Vice City · Ocean Beach, Sunlite Motel",790,628,"Visite entre 12 h et 13 h.",KEEN,DUURO),
 p("s-dexter","secret","Appartement de Dexter","Washington Island · Trinity Apartments",772,668,"Fouille le toit puis les docks voisins.",KEEN,DUURO),
 p("s-it","secret","Clin d'œil à « Ça »","Ocean Beach · immeuble Haymarket",806,598,"Prends l'ascenseur près du ballon rouge.",KEEN),
 p("s-hat","secret","Chapeau d'Arthur Morgan","Port Gellhorn sud · Orchard Avenue",215,355,"Vide-grenier devant la maison bleue.",KEEN,DUURO),
 p("s-satan","secret","Combat contre Satan","Port Gellhorn nord",222,210,"Au garage ouvert des métalleux, de nuit, chapitre 2 ou plus.",KEEN),
 p("s-ghost","secret","La fille fantôme","Route à l'ouest du lac Tallaloko",495,250,"Seul avec un véhicule personnel, 21 h–5 h, sans niveau de recherche.",KEEN),
 p("s-glide","secret","The Gliding Man","Mount Kalaga · tours de guet",470,95,"Suis les journaux des tours de guet. Code du cabanon rapporté : 69185. Mystère non résolu.",S("GameSpot","https://www.gamespot.com/articles/gta-6-gliding-man-firewatch-towers-lummox-county/"),DUURO),
 p("s-meteor","secret","Météorite de Kalaga","Campement au sud du barrage Dawson",540,160,"Cratère fumant près d'un campement abîmé.",DUURO,KEEN),
 p("s-monument","secret","Monument de Manifest Canyon","Kelly County nord",300,215,"Lié au mystère du culte des quatre cavaliers.",KEEN),
 p("s-mario","secret","Bloc Super Mario","Près de Moreau (Lummox County)",600,190,"Utilise le bang dans les ruines de l'usine à papier puis saute dans le bloc.",DUURO,KEEN),
 p("s-dogisland","secret","Île aux chiens","Gambit Bay",560,900,"Nage loin de ton bateau, prends le jet-ski de Cool Dog et suis les chiens.",DUURO),
 p("s-flush","secret","The Final Flush","Corsair Key",490,842,"Scanne l'affiche QR des toilettes publiques avec WAiNK.",DUURO,KEEN),
 p("l-kraken","lieu","Épave USS Kraken","Fond marin au sud-est de Gloriana Key",545,942,"Équipement de plongée nécessaire.",KEEN),
 p("l-sos","lieu","SOS Island","Leonida Bay",340,790,"Île marquée SOS, accessible en bateau.",DUURO),
 p("l-rail","lieu","Entrepôt d'armes secret","Sous le pont ferroviaire Bluegrass",530,625,"Portes bleues verrouillées.",DUURO),
 p("w-vf5","arme","Crabshack VF5","Marais de Pelican Valley",395,585,"Avant-poste abandonné : PC « CLEAVES », coffre 0072, porte 0212.",OUT,DUURO),
 p("w-w22","arme","Kingfishers W-22","Île de Wetman Bay",345,700,"Étui dans la cabane de pêche, gardée. Accès en bateau.",OUT),
 p("w-type9","arme","Conspiracist Type 9","Vice City ouest · Balsero",642,585,"Bunker sous la remorque à antenne satellite, trappe à l'arrière.",OUT),
 p("w-kz59","arme","Drug Mule KZ-59","Nord des Riquezas Keys",310,842,"Sous une vedette coulée. Plongée requise.",OUT),
 p("w-knife","arme","Couteau maudit","Little Hardin Island",630,882,"Lis le journal dans la maison en ruine, puis plonge de nuit sur la petite épave.",OUT,DUURO),
 p("w-sms","arme","Gun Nut SMS-01","Sud-est de Key Lento",478,894,"Étui sur le plan de travail d'une maison de plage. Propriétaire armé.",OUT),
 p("w-556","arme","Cockroach Xtreme 556","Tequesta · Sunrise Motel",682,540,"Dans un garage de la cour du motel.",OUT),
 p("v-tank","vehicule","Tank Rhino et jet Lazer","Mile Zero Air Station (sud-ouest)",255,870,"Disponibles après Gone Fishing. Réaction militaire immédiate.",GUIDE),
 p("v-duster","vehicule","Biplan Duster","Boundary Road, près de Key Lento",420,826,"Petite piste, dès le chapitre 1.",GUIDE),
 p("v-penumbra","vehicule","Penumbra « Fast & Furious »","Vespucci Island · garage d'une villa",748,575,"Accessible dès le mode libre.",GUIDE,KEEN),
 p("v-ecto","vehicule","Ecto-1","Capri · Fortuna Street",815,690,"Maison décorée pour Halloween.",KEEN),
 p("v-charger","vehicule","Charger de Dom","Grayson, près de la voie ferrée",690,672,"Derrière une maison.",KEEN),
 p("v-barbie","vehicule","Voiture Barbie","Sud de Waning Sands",765,520,"Devant une villa rose.",KEEN),
 p("v-christine","vehicule","Christine","Nord de Leonard County",500,330,"Garage face à une ferme.",KEEN),
 p("v-moto","vehicule","Western Nightblade","Ambrosia · base du MC",525,390,"Chapitre 2, commande de Moses.",GUIDE),
 p("v-jet","vehicule","Jet privé Cellerica","Nord de Belville",585,345,"Après les missions d'Andy.",GUIDE),
 p("gl-echelle","glitch","Glitch de l'échelle","Vice City nord · Crosstown Cutz",722,540,"Voir le tutoriel dans Glitchs.",STEALTH),
 p("gl-hotdog","glitch","Glitch des hot-dogs","Emerald Springs (Kelly County)",285,385,"Voir le tutoriel dans Glitchs.",STEALTH),
 p("gl-drone","glitch","God mode drone","Washington Island",750,688,"Van Top Fun Drones.",S("KeenGamer","https://www.keengamer.com/articles/guides/gta-6-how-to-do-the-god-mode-glitch/")),
 p("gl-euroform","glitch","Invisibilité Euroform","Vice City",700,570,"Atelier Euroform Automotive (position dans la ville non précisée).",S("GTALab","https://www.gtalab.gg/en/news/gta-6-invisibility-glitch-semi-god-mode-guide")),
 p("gl-moses","glitch","Tank chez Moses","Port Gellhorn",255,320,"Garage de Moses.",VCT),
 p("gl-grange","glitch","Grange rouge (corrigé)","Sud de Vice-Dale, est de Hamlet",590,700,"Corrigé : conservé pour mémoire.",STEALTH),
]

def c(i,name,role,desc,src,spoiler=False,actor=None,group="Histoire"):
    return dict(id="c-"+i,name=name,role=role,desc=desc,src=src,spoiler=spoiler,actor=actor,group=group)
CH=[
 c("jason","Jason Duval","Protagoniste jouable","Ancien militaire pris dans le trafic de drogue des Keys. Il travaille pour Brian Heder, qui le loge. Profil criminel propre à surveiller : il pèse sur la fin.",[VAN,META],group="Protagonistes"),
 c("lucia","Lucia Caminos","Protagoniste jouable","Élevée à Liberty City, passée par le pénitencier de Leonida, en liberté conditionnelle au début. Elle aspire à une vie tranquille.",[VAN],group="Protagonistes"),
 c("tomas","Tomás « Tommy » Caminos","Famille","Fils de Lucia et Jason. Jason ignore son existence au début ; l'enfant est confié à la tante de Lucia.",[LOAD],True,group="Protagonistes"),
 c("cal","Cal Hampton","Ami de Jason","Associé de Brian, amateur de théories du complot qui écoute les fréquences des garde-côtes.",[VAN]),
 c("brian","Brian Heder","Trafiquant","Patron et propriétaire de Jason au début de l'histoire.",[VAN]),
 c("lori","Lori Heder","Entourage","Troisième femme de Brian, à l'aise avec les armes.",[VAN]),
 c("boobie","Boobie Ike","Entrepreneur","Magnat de l'immobilier, patron du Jack of Hearts, produit de la musique avec Dre'Quan.",[VAN]),
 c("drequan","Dre'Quan Priest","Producteur","Associé de Boobie, venu de la rue, concentré sur la musique.",[VAN]),
 c("dimez","Real Dimez (Bae-Luxe et Roxy)","Duo de rap","Deux amies d'enfance très présentes sur les réseaux, signées chez Only Raw Records.",[VAN,S("Game Informer","https://www.gameinformer.com/2025/05/06/rockstar-details-9-of-grand-theft-auto-vis-presumably-many-many-characters")]),
 c("raul","Raul Bautista","Braqueur","Braqueur de banques expérimenté qui recrute pour ses coups.",[VAN]),
 c("stefanie","Stefanie","Travailleuse sociale","Suit la liberté conditionnelle de Lucia.",[VAN]),
 c("phil","Phil Cassidy","Armurier","Patron d'Ammu-Nation ; différent du personnage des anciens épisodes.",[VAN]),
 c("mandy","Mandy","Locataire de Brian","Voisine à Key Lento, rencontrée pendant Pipework. Attirée par Jason ; aucune romance possible.",[LOAD],False,"Lexie Shoaibi"),
 c("yasmani","Yasmani Cabrera","Receleur","Tient une boutique à Little Cuba, rachète bijoux et billets marqués, donne des braquages.",[S("HeistAtlas","https://heistatlas.com/en/database/characters/")],False,"Hiram Delgado"),
 c("abe","Abraham « Abe » Gonzalez","Avocat","Dirige le Lucretia Law Group ; Valentina oriente le couple vers lui au chapitre 4.",[LOAD,GB],True,"Nick Pupo"),
 c("mendez","Capitaine Aldo Méndez","Antagoniste","Capitaine de police corrompu de Vice City. La décision à son sujet oriente la fin.",[GB],True,"Chris McKinney"),
]

def m(i,kind,title,text,*src): return dict(id="y-"+i,kind=kind,title=title,text=text,src=list(src))
MY=[
 m("valise","trailer","La mallette du visuel de la bande-annonce 2","Sur l'illustration du ponton, Lucia tient une mallette. Depuis la sortie, des joueurs la relient au disque dur et à la statuette de la fin du chapitre 1 (spoiler).",S("CDKeyPrices","https://cdkeyprices.uk/news/gta-6-hid-two-big-plot-points-in-plain-sight-before-launch")),
 m("collier","trailer","Le collier « Tomás »","Visible sur une image d'août 2026, il annonçait l'enfant (spoiler).",S("CDKeyPrices","https://cdkeyprices.uk/news/gta-6-hid-two-big-plot-points-in-plain-sight-before-launch")),
 m("chop","trailer","Chop sur un panneau","Un panneau « attention au chien » reprend le portrait de Chop, le rottweiler de GTA V.",S("CrashMods","https://crashmods.com/news/gta-6-secrets-easter-eggs/")),
 m("petty","trailer","L'autocollant « Petty Forever »","Hommage à Tom Petty, dont un titre accompagne la première bande-annonce.",S("CrashMods","https://crashmods.com/news/gta-6-secrets-easter-eggs/")),
 m("fed","théorie","Jason travaille-t-il avec les fédéraux ?","Théorie née avant la sortie à partir d'une réplique de la bande-annonce 2.",S("FandomScoop","https://fandomscoop.com/gta-6-hidden-details-trailer-2/")),
 m("gliding","non résolu","The Gliding Man","Une silhouette flottante décrite dans les journaux des guetteurs de Mount Kalaga. Personne n'a trouvé comment la rencontrer. Le lien avec les OVNI n'est qu'une hypothèse.",S("GameSpot","https://www.gamespot.com/articles/gta-6-gliding-man-firewatch-towers-lummox-county/"),S("Duuro Plays","https://duuro.net/blog/gta-6-gliding-man")),
 m("clones","non résolu","Les clones des NoFlushers","La mission du Dr Merle mène à un bunker de Frampton Island avec un clone mort. L'origine reste inconnue.",S("GameRant","https://gamerant.com/gta-6-unsolved-mysteries-explained/")),
 m("cavaliers","non résolu","Le culte des quatre cavaliers","Statues de chevaux et symboles sur la carte ; leur déchiffrage donne le code 7304.",S("GameRant","https://gamerant.com/gta-6-unsolved-mysteries-explained/")),
 m("mandy","théorie","Mandy, tueuse en série ?","Des indices autour de sa maison nourrissent cette théorie de joueurs. Rien de confirmé.",S("GTA Scoop","https://gtascoop.com/wiki/characters/")),
 m("portail","résolu","Le retour à Vice City 2002","L'énigme des sous-stations ouvre un portail et donne la chemise de Tommy Vercetti.",DUURO,KEEN),
 m("ovni","résolu","OVNI et extraterrestre","L'enlèvement mène à un laboratoire d'aérodrome où l'on libère l'extraterrestre.",S("GTA Rocks","https://gtarocks.com/en/news")),
 m("skunk","résolu","Le Skunk Ape","La version locale de Bigfoot se traque avec Kirk dans les marais.",DUURO),
]

END=dict(
 sources=[META,GTAB,S("OutputLag – fins","https://outputlag.com/guides/gta-6-endings/"),S("Forbes","https://www.forbes.com/sites/paultassi/2026/12/04/how-to-get-all-known-gta-6-endings-with-the-best-and-worst-one/"),PPX],
 endings=[
  dict(id="best",name="Two Years Later",tag="Meilleure",req="Tirer sur Méndez · relation Hot Together · profils propres · 2 000 000 $ d'épargne familiale · Swim for It puis Exit",out="Jason sort de prison deux ans plus tard et la famille est réunie."),
  dict(id="prison",name="Jason Takes the Fall",tag="Bonne",req="Comme la meilleure fin, mais avec moins de 2 000 000 $",out="Lucia s'échappe, Jason va en prison."),
  dict(id="swim",name="Failed Escape / Armed Swim",tag="Mauvaise",req="Swim for It avec un profil Violent ou pire (ou invite Exit manquée)",out="La fuite tourne mal."),
  dict(id="nosur",name="No Surrender",tag="Mauvaise",req="Choisir No Surrender sur le pont",out="Jason et Lucia meurent ; la famille de Lucia élève Tomás."),
  dict(id="rocco",name="Fuite avec Rocco",tag="Secrète",req="Couple séparé · deux profils Professionnels · accepter l'accord de Méndez (500 000 $ minimum)",out="Jason s'enfuit avec le chien Rocco."),
  dict(id="tower",name="Stay Down / Defend Jason",tag="Sombre",req="Accepter l'accord avec Jason Violent ou pire (condition de profil non confirmée)",out="Jason est abattu à la tour ; le sort de Lucia dépend du choix."),
  dict(id="swamp",name="Le marais",tag="Pire",req="Accepter l'accord sans remplir les autres conditions (non confirmé)",out="Méndez emmène le couple au marais."),
 ],
 choices=[
  ["Ch. 1 · Hey Arnold!","Épargner Arnold","Garde le profil propre ; un SMS de Brian avec 10 000 $ suit. Tirer fait passer Jason à « Hardened ».","reco"],
  ["Ch. 1 · Island Dreams","Harponner le requin","Sauve Dobbs, effet positif rapporté.","reco"],
  ["Ch. 1 · Swamped","Parler à Lucia de la retraite de Brian","Se taire nuit à la relation plus tard.","reco"],
  ["Ch. 1 · Day Release","Jet-ski avec Jason, puis se tenir la main au saut","Les deux aident la relation.","reco"],
  ["Ch. 1 · Pipework","Mandy : provoquer ou apaiser","Effet sur la fin non établi.","info"],
  ["Ch. 3 · Safe Word","Dire non au réalisateur","Accepter pèse sur la relation avec Lucia.","reco"],
  ["Final · Protective Custody","Tirer sur Méndez","Mène au pont. Ne pas tirer puis accepter l'accord mène à la tour ou au marais.","key"],
  ["Final · The End of the Road","Swim for It, puis Exit","No Surrender tue le couple. Ne pas rater l'invite Exit.","key"],
 ],
 path=[
  ["lucia","Entretenir la relation : rendez-vous, activités, cadeaux, courses, travaux à la maison, réponses rapides aux messages."],
  ["clean","Rester « Professional » : peu de violence, pas de morts inutiles. Rester trop longtemps « Psycho » devient définitif (Irredeemable)."],
  ["save","Verser 2 000 000 $ sur l'épargne familiale (appli BuckMe). Les dépôts ne se retirent pas."],
  ["abe","Chapitre 5 : payer les honoraires d'Abe (150 000 $) avant Protective Custody."],
  ["slot","Faire une sauvegarde manuelle avant Protective Custody (point de non-retour, pas de rejouabilité des missions)."],
  ["shoot","Tirer sur Méndez."],
  ["swim","Choisir Swim for It, puis appuyer sur Exit."],
 ],
 missable=[["Ch. 1","Get Shirley's Rum"],["Ch. 1","Steal the Scooter"],["Ch. 1","Meditate with Lucia (seconde chance au ch. 2 selon une source)"],["Ch. 1","Ring the Bell!"],["Ch. 3","Race Against Yago (chronométrée)"],["Ch. 4","Pool Day"],["Ch. 4","This Is a Free Call From… (Shayna, Lucia)"]],
 allies="Aide confirmée qui compte : sauver Dobbs et épargner Arnold. Les séries Kirk, Kyle, Alvan, Yago, Dr Merle, Freddie, Police de Capri, Dodos Rising, Papa Audacity et Pilot Pete comptent pour le trophée des annexes, sans effet connu sur la fin."
)
json.dump(dict(updated="2026-12-30",news=NEWS,glitches=GL,places=PL,characters=CH,mysteries=MY,ending=END),open("site/data/content.json","w"),ensure_ascii=False,indent=1)
open("site/data/content.js","w").write("window.CONTENT="+json.dumps(json.load(open("site/data/content.json")),ensure_ascii=False)+";")
print(len(NEWS),len(GL),len(PL),len(CH),len(MY))
