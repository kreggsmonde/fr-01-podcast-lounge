// Daily Video History Log & Topic Registry
const PODCAST_HISTORY = [
  {
    "episode": 1,
    "topic": "The Art of Unhurried Mornings",
    "date": "2026-10-15T08:09:53.953606",
    "duration_sec": 75.28,
    "duration_min": 1.25,
    "video_file": "podcast_ep1_20261015_080823.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 2,
    "topic": "Finding Quiet in the Everyday: Cultivating Inner Peace",
    "date": "2026-10-15T08:49:32.789771",
    "duration_sec": 1121.69,
    "duration_min": 18.69,
    "video_file": "podcast_ep2_20261015_083217.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 3,
    "topic": "La Douceur des Instants Suspendus : Savourer le Présent sans Attente",
    "date": "2026-10-17T11:55:54.953798",
    "duration_sec": 1103.35,
    "duration_min": 18.39,
    "video_file": "podcast_ep3_20261017_113716.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 4,
    "topic": "L'Écoute Profonde : Réapprendre à Entendre le Monde Intérieur",
    "date": "2026-10-18T05:40:04.529829",
    "duration_sec": 1150.58,
    "duration_min": 19.18,
    "video_file": "podcast_ep4_20261018_052115.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 5,
    "topic": "La Joie Subtile des Petites Victoires Quotidiennes",
    "date": "2026-10-19T05:56:38.300939",
    "duration_sec": 1120.87,
    "duration_min": 18.68,
    "video_file": "podcast_ep5_20261019_053823.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 6,
    "topic": "L'Art Délicat de la Respiration Consciente : Un Havre de Paix au Quotidien",
    "date": "2026-10-19T20:05:57.378558",
    "duration_sec": 1007.4,
    "duration_min": 16.79,
    "video_file": "podcast_ep6_20261019_200001.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 7,
    "topic": "Le Jardin Secret de l'Esprit : Cultiver la Sérénité Intérieure",
    "date": "2026-10-20T05:56:44.732345",
    "duration_sec": 1028.42,
    "duration_min": 17.14,
    "video_file": "podcast_ep7_20261020_053840.mp4",
    "platform": "Facebook, YouTube"
  },
  {
    "episode": 8,
    "topic": "Le Reflet Paisible des Eaux Calmes : Observer ses Pensées sans Jugement",
    "date": "2026-10-21T05:53:40.400668",
    "duration_sec": 1092.79,
    "duration_min": 18.21,
    "video_file": "podcast_ep8_20261021_054101.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 9,
    "topic": "L'Écho Doux des Souvenirs : Accueillir le Passé avec Bienveillance",
    "date": "2026-10-22T06:03:46.426508",
    "duration_sec": 1144.32,
    "duration_min": 19.07,
    "video_file": "podcast_ep9_20261022_054220.mp4",
    "platform": "Facebook, YouTube"
  },
  {
    "episode": 10,
    "topic": "La Mélodie Intérieure : Harmoniser le Corps et l'Esprit par le Mouvement Doux",
    "date": "2026-10-23T05:58:58.487133",
    "duration_sec": 1024.13,
    "duration_min": 17.07,
    "video_file": "podcast_ep10_20261023_054153.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 11,
    "topic": "L'Art de Flâner : Redécouvrir le Cheminement Lent et la Présence",
    "date": "2026-10-24T05:37:54.120024",
    "duration_sec": 1031.16,
    "duration_min": 17.19,
    "video_file": "podcast_ep11_20261024_051938.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 12,
    "topic": "La Sérénité des Pauses : Ralentir pour Mieux Respirer",
    "date": "2026-10-25T05:55:23.884919",
    "duration_sec": 1027.37,
    "duration_min": 17.12,
    "video_file": "podcast_ep12_20261025_053640.mp4",
    "platform": "Facebook, YouTube"
  },
  {
    "episode": 13,
    "topic": "La Grâce du Lâcher-prise : Naviguer avec Légèreté dans le Courant de la Vie",
    "date": "2026-10-26T06:01:57.601046",
    "duration_sec": 1054.06,
    "duration_min": 17.57,
    "video_file": "podcast_ep13_20261026_054335.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 14,
    "topic": "Le Fil Invisible : Tisser des Liens Doux avec le Monde",
    "date": "2026-10-27T06:11:01.073760",
    "duration_sec": 1041.29,
    "duration_min": 17.35,
    "video_file": "podcast_ep14_20261027_055559.mp4",
    "platform": "Facebook, YouTube"
  },
  {
    "episode": 15,
    "topic": "L'Art d'Écouter le Silence Intérieur : Trouver la Clarté dans le Calme",
    "date": "2026-10-29T00:07:12.517382",
    "duration_sec": 138.41,
    "duration_min": 2.31,
    "video_file": "podcast_ep15_20261029_000612.mp4",
    "platform": "None"
  },
  {
    "episode": 16,
    "topic": "L'Éclat Discret des Petits Rituels : Ancrer sa Journée dans la Douceur",
    "date": "2026-10-29T06:53:09.135035",
    "duration_sec": 1000.94,
    "duration_min": 16.68,
    "video_file": "podcast_ep16_20261029_064253.mp4",
    "platform": "Facebook, YouTube"
  },
  {
    "episode": 17,
    "topic": "Le Parfum des Heures Lentes : Cultiver l'Appréciation du Temps qui Passe",
    "date": "2026-10-30T07:01:51.783528",
    "duration_sec": 1070.86,
    "duration_min": 17.85,
    "video_file": "podcast_ep17_20261030_064411.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 18,
    "topic": "L'Écoute de Soi dans le Bruissement des Feuilles : Un Dialogue Intime avec la Nature",
    "date": "2026-10-31T06:46:40.705822",
    "duration_sec": 1100.21,
    "duration_min": 18.34,
    "video_file": "podcast_ep18_20261031_063449.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 19,
    "topic": "Le Rituel Sacré du Soir : Apprivoiser l'Obscurité pour un Sommeil Paisible",
    "date": "2026-11-01T07:21:26.773718",
    "duration_sec": 984.53,
    "duration_min": 16.41,
    "video_file": "podcast_ep19_20261101_070533.mp4",
    "platform": "Facebook, YouTube"
  },
  {
    "episode": 20,
    "topic": "Le Souffle de la Terre : Se Reconnecter à l'Essentiel par les Sons Naturels",
    "date": "2026-11-02T07:24:26.799039",
    "duration_sec": 996.67,
    "duration_min": 16.61,
    "video_file": "podcast_ep20_20261102_070829.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 21,
    "topic": "L'Art de Marcher dans le Silence : Cultiver la Présence à Chaque Pas",
    "date": "2026-11-03T07:44:26.650632",
    "duration_sec": 1024.37,
    "duration_min": 17.07,
    "video_file": "podcast_ep21_20261103_073054.mp4",
    "platform": "Facebook, YouTube"
  },
  {
    "episode": 22,
    "topic": "Le Murmure des Possibles : Ouvrir son Cœur à l'Inattendu",
    "date": "2026-11-04T07:23:10.703576",
    "duration_sec": 1045.78,
    "duration_min": 17.43,
    "video_file": "podcast_ep22_20261104_071149.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 23,
    "topic": "L'Art de la Fenêtre Ouverte : Laisser Entrer la Lumière et le Calme",
    "date": "2026-11-05T07:52:56.386634",
    "duration_sec": 1073.11,
    "duration_min": 17.89,
    "video_file": "podcast_ep23_20261105_073915.mp4",
    "platform": "Facebook, YouTube"
  },
  {
    "episode": 24,
    "topic": "Le Chant Discret des Objets : Écouter la Vie Quotidienne",
    "date": "2026-11-06T07:49:41.946223",
    "duration_sec": 998.21,
    "duration_min": 16.64,
    "video_file": "podcast_ep24_20261106_073631.mp4",
    "platform": "None"
  },
  {
    "episode": 25,
    "topic": "L'Art de la Pause Bienveillante : Accueillir le Vide pour Mieux Se Retrouver",
    "date": "2026-11-07T07:02:16.445318",
    "duration_sec": 1045.3,
    "duration_min": 17.42,
    "video_file": "podcast_ep25_20261107_064731.mp4",
    "platform": "None"
  },
  {
    "episode": 26,
    "topic": "Le Fil d'Or de la Gratitude : Illuminer le Quotidien par de Douces Reconnaissances",
    "date": "2026-11-08T07:07:22.893789",
    "duration_sec": 994.8,
    "duration_min": 16.58,
    "video_file": "podcast_ep26_20261108_065420.mp4",
    "platform": "YouTube"
  },
  {
    "episode": 27,
    "topic": "Le Cocon du Silence Intérieur : S'ancrer dans la Paix, loin du Brouhaha Extérieur",
    "date": "2026-11-09T07:50:13.326900",
    "duration_sec": 1038.36,
    "duration_min": 17.31,
    "video_file": "podcast_ep27_20261109_073439.mp4",
    "platform": "None"
  },
  {
    "episode": 28,
    "topic": "L'Art de la Transition Douce : Naviguer entre les Moments avec Sagesse",
    "date": "2026-11-10T08:16:05.306252",
    "duration_sec": 1081.56,
    "duration_min": 18.03,
    "video_file": "podcast_ep28_20261110_075758.mp4",
    "platform": "YouTube"
  },
  {
    "episode": 29,
    "topic": "L'Écoute des Nuances : Découvrir la Beauté des Sons Subtils",
    "date": "2026-11-11T07:38:18.410394",
    "duration_sec": 1009.2,
    "duration_min": 16.82,
    "video_file": "podcast_ep29_20261111_072735.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 30,
    "topic": "L'Art de la Lenteur Appréciée : Savourer chaque Battement de Cœur",
    "date": "2026-11-12T08:06:23.110759",
    "duration_sec": 1023.41,
    "duration_min": 17.06,
    "video_file": "podcast_ep30_20261112_075527.mp4",
    "platform": "Facebook, YouTube"
  },
  {
    "episode": 31,
    "topic": "L'Art Subtil de L'Observation Intérieure : Naviguer la Rivière des Émotions",
    "date": "2026-11-13T07:49:51.109410",
    "duration_sec": 1050.12,
    "duration_min": 17.5,
    "video_file": "podcast_ep31_20261113_073355.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 32,
    "topic": "Le Silence Créateur : Faire Naître la Sérénité dans le Calme Résonnant",
    "date": "2026-11-14T07:32:48.592751",
    "duration_sec": 1070.93,
    "duration_min": 17.85,
    "video_file": "podcast_ep32_20261114_071759.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 33,
    "topic": "L'Art Délicat de l'Abandon Doux : Se laisser porter par le rythme naturel de la vie",
    "date": "2026-11-15T07:45:37.831676",
    "duration_sec": 1092.48,
    "duration_min": 18.21,
    "video_file": "podcast_ep33_20261115_072842.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 34,
    "topic": "Le Murmure des Fenêtres Ouvertes : Laisser la Douceur du Monde Entrer",
    "date": "2026-11-16T07:52:23.222367",
    "duration_sec": 1106.69,
    "duration_min": 18.44,
    "video_file": "podcast_ep34_20261116_073451.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 35,
    "topic": "Le Miroir de l'Âme : Cultiver la Clarté par le Regard Intérieur",
    "date": "2026-11-17T08:59:59.975025",
    "duration_sec": 994.22,
    "duration_min": 16.57,
    "video_file": "podcast_ep35_20261117_084547.mp4",
    "platform": "Facebook, YouTube"
  },
  {
    "episode": 36,
    "topic": "La Symphonie du Silence : Composer la Paix dans le Bruit du Monde",
    "date": "2026-11-18T08:23:34.198102",
    "duration_sec": 1042.03,
    "duration_min": 17.37,
    "video_file": "podcast_ep36_20261118_080947.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 37,
    "topic": "Le Fil d'Argent des Pensées : Tisser la Sérénité dans le Flux Mental",
    "date": "2026-11-19T08:41:09.852441",
    "duration_sec": 969.98,
    "duration_min": 16.17,
    "video_file": "podcast_ep37_20261119_082603.mp4",
    "platform": "Facebook, YouTube"
  },
  {
    "episode": 38,
    "topic": "Le Jardin Secret de l'Attention : Cultiver la Présence dans les Détails Discrets",
    "date": "2026-11-20T08:17:13.781589",
    "duration_sec": 1085.93,
    "duration_min": 18.1,
    "video_file": "podcast_ep38_20261120_080026.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 39,
    "topic": "L'Éveil Doux du Présent : Ancrer son Esprit dans la Joie Simple du Quotidien",
    "date": "2026-11-21T08:06:04.917841",
    "duration_sec": 958.03,
    "duration_min": 15.97,
    "video_file": "podcast_ep39_20261121_075627.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 40,
    "topic": "L'Écho des Souvenirs Doux : Nourrir son Âme par la Rétrospection Bienveillante",
    "date": "2026-11-22T07:56:15.983068",
    "duration_sec": 929.42,
    "duration_min": 15.49,
    "video_file": "podcast_ep40_20261122_074210.mp4",
    "platform": "Facebook, YouTube"
  },
  {
    "episode": 41,
    "topic": "Le Fil d'Eau des Pensées : Accueillir et Laisser Glisser le Courant Mental",
    "date": "2026-11-23T08:44:47.806141",
    "duration_sec": 980.83,
    "duration_min": 16.35,
    "video_file": "podcast_ep41_20261123_083147.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 42,
    "topic": "Le Chant des Petits Riens : Trouver la Joie dans l'Infime",
    "date": "2026-11-24T10:56:11.492450",
    "duration_sec": 1071.72,
    "duration_min": 17.86,
    "video_file": "podcast_ep42_20261124_103852.mp4",
    "platform": "Facebook, YouTube"
  },
  {
    "episode": 43,
    "topic": "Le Souffle des Souvenirs : Composer avec la Mélancolie pour une Paix Intérieure",
    "date": "2026-11-25T09:42:33.583571",
    "duration_sec": 1069.32,
    "duration_min": 17.82,
    "video_file": "podcast_ep43_20261125_092916.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 44,
    "topic": "L'Art Discret du Regard Posé : Voir la Beauté Cachée dans le Quotidien",
    "date": "2026-11-26T09:20:44.498162",
    "duration_sec": 1027.61,
    "duration_min": 17.13,
    "video_file": "podcast_ep44_20261126_090705.mp4",
    "platform": "Facebook, YouTube"
  },
  {
    "episode": 45,
    "topic": "Le Temps Suspendu : Cultiver l'Instant Présent pour une Sérénité Durable",
    "date": "2026-11-27T09:40:10.158019",
    "duration_sec": 999.74,
    "duration_min": 16.66,
    "video_file": "podcast_ep45_20261127_092336.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 46,
    "topic": "La Danse des Ombres et Lumières : Accueillir les Nuances de sa Journée",
    "date": "2026-11-28T08:53:51.290954",
    "duration_sec": 1018.15,
    "duration_min": 16.97,
    "video_file": "podcast_ep46_20261128_083855.mp4",
    "platform": "None"
  },
  {
    "episode": 47,
    "topic": "Le Parfum des Heures Suspendues : Cultiver l'Art de Ralentir le Temps",
    "date": "2026-11-29T08:29:56.305333",
    "duration_sec": 1143.53,
    "duration_min": 19.06,
    "video_file": "podcast_ep47_20261129_081611.mp4",
    "platform": "YouTube"
  },
  {
    "episode": 48,
    "topic": "Le Chant Subtil des Choses Oubliées : Réveiller la Poésie du Quotidien",
    "date": "2026-11-30T09:34:57.198292",
    "duration_sec": 970.08,
    "duration_min": 16.17,
    "video_file": "podcast_ep48_20261130_092335.mp4",
    "platform": "None"
  },
  {
    "episode": 49,
    "topic": "Le Refuge Intime des Sons Familiers : Composer sa Bulle de Sérénité",
    "date": "2026-12-01T17:14:02.751836",
    "duration_sec": 991.13,
    "duration_min": 16.52,
    "video_file": "podcast_ep49_20261201_165805.mp4",
    "platform": "YouTube"
  },
  {
    "episode": 50,
    "topic": "Le Murmure des Soupirs : Accueillir la Douce Fatigue du Jour",
    "date": "2026-12-02T22:35:18.039629",
    "duration_sec": 970.61,
    "duration_min": 16.18,
    "video_file": "podcast_ep50_20261202_222035.mp4",
    "platform": "None"
  },
  {
    "episode": 51,
    "topic": "How to Stop Translating in Your Head",
    "date": "2026-12-04T01:52:04.452387",
    "duration_sec": 1247.42,
    "duration_min": 20.79,
    "video_file": "podcast_ep51_20261204_014100.mp4",
    "platform": "None"
  },
  {
    "episode": 52,
    "topic": "L'Écho du Silence Retrouvé : Laisser Résonner la Paix Après le Bruit",
    "date": "2026-12-05T08:59:17.062416",
    "duration_sec": 1039.75,
    "duration_min": 17.33,
    "video_file": "podcast_ep52_20261205_084358.mp4",
    "platform": "None"
  },
  {
    "episode": 53,
    "topic": "La Douce Alchimie des Gestes Simples : Transformer le Quotidien par l'Attention",
    "date": "2026-12-06T08:39:55.702735",
    "duration_sec": 962.13,
    "duration_min": 16.04,
    "video_file": "podcast_ep53_20261206_082959.mp4",
    "platform": "YouTube"
  },
  {
    "episode": 54,
    "topic": "Le Fil Invisible des Connexions : Ressentir l'Appartenance dans la Douceur du Monde",
    "date": "2026-12-07T09:34:54.861240",
    "duration_sec": 1030.51,
    "duration_min": 17.18,
    "video_file": "podcast_ep54_20261207_092252.mp4",
    "platform": "None"
  },
  {
    "episode": 55,
    "topic": "Le Lait Chaud des Souvenirs : Réconfort et Douceur dans la Mélancolie Amicale",
    "date": "2026-12-08T11:50:06.199174",
    "duration_sec": 995.23,
    "duration_min": 16.59,
    "video_file": "podcast_ep55_20261208_113455.mp4",
    "platform": "YouTube"
  },
  {
    "episode": 56,
    "topic": "La Sérénité par les Petits Pas : Cultiver la Joie dans la Progression Lente",
    "date": "2026-12-09T12:31:55.226069",
    "duration_sec": 904.89,
    "duration_min": 15.08,
    "video_file": "podcast_ep56_20261209_121733.mp4",
    "platform": "None"
  },
  {
    "episode": 57,
    "topic": "Le Jardin Secret de l'Âme : Cultiver la Paix Intérieure au Fil des Saisons Intérieures",
    "date": "2026-12-10T15:13:06.058811",
    "duration_sec": 1016.5,
    "duration_min": 16.94,
    "video_file": "podcast_ep57_20261210_145957.mp4",
    "platform": "YouTube"
  },
  {
    "episode": 58,
    "topic": "Le Fil d'Or des Instants Présents : Tisser la Joie dans le Quotidien",
    "date": "2026-12-11T16:17:10.327341",
    "duration_sec": 999.02,
    "duration_min": 16.65,
    "video_file": "podcast_ep58_20261211_160044.mp4",
    "platform": "None"
  },
  {
    "episode": 59,
    "topic": "Le Chant Silencieux des Pas : Cultiver la Présence à Chaque Mouvement",
    "date": "2026-12-12T15:30:39.453351",
    "duration_sec": 995.11,
    "duration_min": 16.59,
    "video_file": "podcast_ep59_20261212_151823.mp4",
    "platform": "None"
  },
  {
    "episode": 60,
    "topic": "Le Parfum Subtil de l'Instant Présent : Respirer la Joie dans le Quotidien",
    "date": "2026-12-14T15:23:59.563761",
    "duration_sec": 1035.6,
    "duration_min": 17.26,
    "video_file": "podcast_ep60_20261214_151241.mp4",
    "platform": "None"
  },
  {
    "episode": 61,
    "topic": "Le Chant des Choses Endormies : Réveiller la Beauté dans le Lentissement",
    "date": "2026-12-15T20:17:00.416335",
    "duration_sec": 1063.49,
    "duration_min": 17.72,
    "video_file": "podcast_ep61_20261215_195842.mp4",
    "platform": "YouTube"
  },
  {
    "episode": 62,
    "topic": "Le Souffle Léger des Nuages : Accueillir le Changement avec Douceur",
    "date": "2026-12-16T12:17:50.105701",
    "duration_sec": 1063.17,
    "duration_min": 17.72,
    "video_file": "podcast_ep62_20261216_120212.mp4",
    "platform": "None"
  },
  {
    "episode": 63,
    "topic": "Le Reflet Paisible des Lacs Intérieurs : Cultiver la Clarté en Accueillant le Lâcher-prise",
    "date": "2026-12-17T07:03:57.737287",
    "duration_sec": 995.9,
    "duration_min": 16.6,
    "video_file": "podcast_ep63_20261217_065047.mp4",
    "platform": "YouTube"
  },
  {
    "episode": 64,
    "topic": "Le Voile Délicat des Rêveries : Nourrir son Monde Intérieur par la Lenteur Créative",
    "date": "2026-12-18T06:21:33.393883",
    "duration_sec": 1018.77,
    "duration_min": 16.98,
    "video_file": "podcast_ep64_20261218_060923.mp4",
    "platform": "None"
  },
  {
    "episode": 65,
    "topic": "L'Écoute Silencieuse des Choses : Découvrir le Monde par la Réception Douce",
    "date": "2026-12-19T06:06:40.845455",
    "duration_sec": 971.5,
    "duration_min": 16.19,
    "video_file": "podcast_ep65_20261219_055336.mp4",
    "platform": "None"
  },
  {
    "episode": 66,
    "topic": "Finding Solace in Solitude",
    "date": "2026-12-20T06:05:05.686793",
    "duration_sec": 1255.2,
    "duration_min": 20.92,
    "video_file": "podcast_ep66_20261220_055203.mp4",
    "platform": "YouTube"
  },
  {
    "episode": 67,
    "topic": "The Language of Kindness",
    "date": "2026-12-21T06:58:43.491910",
    "duration_sec": 1254.53,
    "duration_min": 20.91,
    "video_file": "podcast_ep67_20261221_064700.mp4",
    "platform": "None"
  },
  {
    "episode": 68,
    "topic": "Le Murmure des Pages Blanches : Accueillir l'Inconnu avec Sérénité",
    "date": "2026-12-22T07:29:17.431188",
    "duration_sec": 1048.8,
    "duration_min": 17.48,
    "video_file": "podcast_ep68_20261222_071605.mp4",
    "platform": "YouTube"
  },
  {
    "episode": 69,
    "topic": "Le Jardin Intime des Sens : Cultiver la Présence par la Lenteur Épicurienne",
    "date": "2026-12-23T07:06:54.356533",
    "duration_sec": 1080.24,
    "duration_min": 18.0,
    "video_file": "podcast_ep69_20261223_065114.mp4",
    "platform": "None"
  },
  {
    "episode": 70,
    "topic": "L'Art Subtil de l'Écoute de Soi : Cultiver la Sagesse Intérieure par le Silence Parlant",
    "date": "2026-12-24T07:13:11.830010",
    "duration_sec": 1044.07,
    "duration_min": 17.4,
    "video_file": "podcast_ep70_20261224_065914.mp4",
    "platform": "YouTube"
  },
  {
    "episode": 71,
    "topic": "Le Miroir Intime des Émotions : Naviguer la Complexité avec Douceur et Clarté",
    "date": "2026-12-25T07:33:15.123751",
    "duration_sec": 1075.61,
    "duration_min": 17.93,
    "video_file": "podcast_ep71_20261225_072008.mp4",
    "platform": "None"
  },
  {
    "episode": 72,
    "topic": "Le Fil d'Argent des Pensées Errantes : Accueillir le Lâcher-prise avec Douceur",
    "date": "2026-12-26T07:09:02.343265",
    "duration_sec": 971.01,
    "duration_min": 16.18,
    "video_file": "podcast_ep72_20261226_065649.mp4",
    "platform": "None"
  },
  {
    "episode": 73,
    "topic": "La Mélodie Douce de l'Intention : Guider sa Journée avec Sérénité",
    "date": "2026-12-27T07:00:56.885629",
    "duration_sec": 978.0,
    "duration_min": 16.3,
    "video_file": "podcast_ep73_20261227_064820.mp4",
    "platform": "YouTube"
  },
  {
    "episode": 74,
    "topic": "Le Fil Invisible des Soupirs : Retrouver sa Voix Authentique dans le Calme",
    "date": "2026-12-28T07:53:05.431611",
    "duration_sec": 990.05,
    "duration_min": 16.5,
    "video_file": "podcast_ep74_20261228_074023.mp4",
    "platform": "None"
  },
  {
    "episode": 75,
    "topic": "L'Ancre Douce du Moment Présent : Cultiver sa Stabilité Intérieure face aux Courants de la Vie",
    "date": "2026-12-29T08:09:57.553897",
    "duration_sec": 1114.39,
    "duration_min": 18.57,
    "video_file": "podcast_ep75_20261229_075207.mp4",
    "platform": "YouTube"
  },
  {
    "episode": 76,
    "topic": "Le Rituel Doux du Matin : Éveiller son Jour avec Gratitude et Lenteur",
    "date": "2026-12-30T07:50:29.879107",
    "duration_sec": 1052.35,
    "duration_min": 17.54,
    "video_file": "podcast_ep76_20261230_073442.mp4",
    "platform": "None"
  },
  {
    "episode": 77,
    "topic": "Le Fil d'Eau des Pensées : Laisser les Idées S'écouler avec Douceur",
    "date": "2026-12-31T07:51:53.003390",
    "duration_sec": 1153.63,
    "duration_min": 19.23,
    "video_file": "podcast_ep77_20261231_073928.mp4",
    "platform": "YouTube"
  },
  {
    "episode": 78,
    "topic": "Le Voile Léger des Absences Bienveillantes : Trouver la Paix dans le Vide Créé",
    "date": "2027-01-01T08:04:36.201064",
    "duration_sec": 1184.33,
    "duration_min": 19.74,
    "video_file": "podcast_ep78_20270101_075100.mp4",
    "platform": "None"
  },
  {
    "episode": 79,
    "topic": "Le Souffle des Racines : Retrouver sa Force Tranquille dans l'Ancrage du Présent",
    "date": "2027-01-02T07:39:48.443789",
    "duration_sec": 1176.34,
    "duration_min": 19.61,
    "video_file": "podcast_ep79_20270102_072725.mp4",
    "platform": "None"
  }
];
if (typeof module !== 'undefined' && module.exports) { module.exports = PODCAST_HISTORY; }
if (typeof window !== 'undefined') { window.PODCAST_HISTORY = PODCAST_HISTORY; }
