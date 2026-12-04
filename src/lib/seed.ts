/**
 * Contenus de démonstration utilisés tant que Supabase n'est pas configuré.
 * Tous les faits ci-dessous proviennent de sources publiques citées (source_url).
 * Ils doivent être relus et validés par l'équipe avant publication.
 * Le fichier supabase/seed.sql reprend les mêmes données pour la base.
 */
import type { GalleryItem, News, Publication, SiteText, TimelineEvent } from "./types";

const PORTRAIT = "/images/portrait-commons.jpg";
const PORTRAIT_CREDIT = "TchibozoAvocat, Wikimedia Commons, CC BY-SA 4.0";

export const seedTexts: SiteText[] = [
  {
    key: "presentation",
    body_fr:
      "Avocat, professeur agrégé de droit privé et de sciences criminelles à l'Université d'Abomey-Calavi, Joseph Djogbénou a été ministre de la Justice puis président de la Cour constitutionnelle du Bénin. Depuis le 8 février 2026, il préside l'Assemblée nationale.",
    body_en:
      "A lawyer and agrégé professor of private law and criminal sciences at the University of Abomey-Calavi, Joseph Djogbénou served as Benin's Minister of Justice and then as President of the Constitutional Court. Since 8 February 2026 he has been President of the National Assembly.",
  },
  {
    key: "bio_academique",
    body_fr:
      "Docteur en droit de l'Université d'Abomey-Calavi (2007), il est agrégé de droit privé et de sciences criminelles du CAMES depuis 2009. Il enseigne le droit à l'Université d'Abomey-Calavi et a consacré plusieurs ouvrages au droit OHADA.",
    body_en:
      "He holds a doctorate in law from the University of Abomey-Calavi (2007) and has been an agrégé in private law and criminal sciences of CAMES since 2009. He teaches law at the University of Abomey-Calavi and has written several books on OHADA law.",
  },
  {
    key: "bio_juridique",
    body_fr:
      "Avocat au Barreau du Bénin, il a notamment publié en 2006 un ouvrage de référence sur l'exécution forcée, réédité en 2011 sous le titre « L'exécution forcée, droit OHADA ».",
    body_en:
      "A member of the Benin Bar, he published a reference work on enforcement proceedings in 2006, republished in 2011 as « L'exécution forcée, droit OHADA ».",
  },
  {
    key: "bio_institutionnel",
    body_fr:
      "Élu député en 2015, il devient ministre de la Justice en 2016, puis préside la Cour constitutionnelle de 2018 à 2022. Président de l'Union progressiste le Renouveau depuis juillet 2022, il est élu président de l'Assemblée nationale pour la 10ᵉ législature le 8 février 2026.",
    body_en:
      "Elected to Parliament in 2015, he became Minister of Justice in 2016 and presided over the Constitutional Court from 2018 to 2022. President of the Progressive Union for Renewal since July 2022, he was elected President of the National Assembly for the 10th legislature on 8 February 2026.",
  },
];

export const seedTimeline: TimelineEvent[] = [
  { id: "t1", dimension: "academique", period: "1969", title_fr: "Naissance à Abomey", title_en: "Born in Abomey", description_fr: null, description_en: null, source_url: "https://en.wikipedia.org/wiki/Joseph_Djogbenou", sort: 10 },
  { id: "t2", dimension: "juridique", period: "2006", title_fr: "« L'exécution forcée : législation béninoise et droit OHADA »", title_en: "« L'exécution forcée : législation béninoise et droit OHADA »", description_fr: "Ouvrage paru aux éditions Juris Ouanilo.", description_en: "Book published by Juris Ouanilo.", source_url: "https://www.ohada.com/actualite/79/publication-dun-ouvrage-ohada-lexecution-forcee-legislation-beninoise-droit-ohada.html", sort: 20 },
  { id: "t3", dimension: "academique", period: "2007", title_fr: "Doctorat en droit", title_en: "Doctorate in law", description_fr: "Université d'Abomey-Calavi.", description_en: "University of Abomey-Calavi.", source_url: "https://beninwebtv.bj/portrait/joseph-fifamin-djogbenou-president-assemblee-nationale/", sort: 30 },
  { id: "t4", dimension: "academique", period: "2009", title_fr: "Agrégation de droit privé et de sciences criminelles", title_en: "Agrégation in private law and criminal sciences", description_fr: "Concours d'agrégation du CAMES.", description_en: "CAMES agrégation examination.", source_url: "https://beninwebtv.bj/portrait/joseph-fifamin-djogbenou-president-assemblee-nationale/", sort: 40 },
  { id: "t5", dimension: "institutionnel", period: "2015", title_fr: "Élu député", title_en: "Elected Member of Parliament", description_fr: null, description_en: null, source_url: "https://beninwebtv.bj/portrait/joseph-fifamin-djogbenou-president-assemblee-nationale/", sort: 50 },
  { id: "t6", dimension: "institutionnel", period: "2016 – 2018", title_fr: "Ministre de la Justice", title_en: "Minister of Justice", description_fr: "Garde des Sceaux dans le gouvernement du président Patrice Talon.", description_en: "Keeper of the Seals in President Patrice Talon's government.", source_url: "https://en.wikipedia.org/wiki/Joseph_Djogbenou", sort: 60 },
  { id: "t7", dimension: "institutionnel", period: "2018 – 2022", title_fr: "Président de la Cour constitutionnelle", title_en: "President of the Constitutional Court", description_fr: "De juin 2018 à sa démission, le 12 juillet 2022.", description_en: "From June 2018 until his resignation on 12 July 2022.", source_url: "https://en.wikipedia.org/wiki/Joseph_Djogbenou", sort: 70 },
  { id: "t8", dimension: "institutionnel", period: "2022", title_fr: "Président de l'Union progressiste le Renouveau", title_en: "President of the Progressive Union for Renewal", description_fr: "Depuis le 16 juillet 2022.", description_en: "Since 16 July 2022.", source_url: "https://en.wikipedia.org/wiki/Joseph_Djogbenou", sort: 80 },
  { id: "t9", dimension: "academique", period: "2023", title_fr: "Leçon inaugurale du trentenaire de l'OHADA", title_en: "Inaugural lecture for the 30th anniversary of OHADA", description_fr: "Prononcée à Kinshasa le 18 octobre 2023.", description_en: "Delivered in Kinshasa on 18 October 2023.", source_url: "https://www.ohada.com/uploads/actualite/6974/Lecon-inaugurale-Joseph-Djogbenou-Kinshasa-18102023.pdf", sort: 90 },
  { id: "t10", dimension: "institutionnel", period: "2026", title_fr: "Président de l'Assemblée nationale", title_en: "President of the National Assembly", description_fr: "Élu le 8 février 2026 pour la 10ᵉ législature.", description_en: "Elected on 8 February 2026 for the 10th legislature.", source_url: "https://beninwebtv.bj/benin-joseph-djogbenou-elu-president-de-lassemblee-nationale-pour-la-10%e1%b5%89-legislature/", sort: 100 },
  { id: "t11", dimension: "institutionnel", period: "2026", title_fr: "Grand-Croix de l'Ordre national du Bénin", title_en: "Grand Cross of the National Order of Benin", description_fr: "Conférée le 15 avril 2026 à Porto-Novo.", description_en: "Conferred on 15 April 2026 in Porto-Novo.", source_url: "https://lanouvelletribune.info/2026/04/benin-joseph-djogbenou-eleve-a-la-dignite-de-grand-croix-de-lordre-national/", sort: 110 },
];

export const seedNews: News[] = [
  {
    id: "n1",
    slug: "grand-croix-ordre-national",
    category: "institution",
    published_at: "2026-04-15",
    title_fr: "Élevé à la dignité de Grand-Croix de l'Ordre national",
    title_en: "Raised to the dignity of Grand Cross of the National Order",
    excerpt_fr: "Lors de son installation à la présidence de l'Assemblée nationale, à Porto-Novo, Joseph Djogbénou a reçu la plus haute distinction de l'Ordre national du Bénin.",
    excerpt_en: "At his installation as President of the National Assembly in Porto-Novo, Joseph Djogbénou received the highest distinction of Benin's National Order.",
    body_fr: "Le 15 avril 2026 à Porto-Novo, au cours de la cérémonie d'installation officielle du président de l'Assemblée nationale, Joseph Djogbénou a été élevé à la dignité de Grand-Croix de l'Ordre national du Bénin.\n\nLa distinction lui a été remise par la Grande chancelière des Ordres nationaux. Elle découle de la loi n° 2024-24 du 26 juin 2024, qui prévoit l'investiture de droit du président de l'Assemblée nationale dans cette dignité.",
    body_en: "On 15 April 2026 in Porto-Novo, during the official installation ceremony of the President of the National Assembly, Joseph Djogbénou was raised to the dignity of Grand Cross of the National Order of Benin.\n\nThe distinction was presented by the Grand Chancellor of the National Orders, under Law No. 2024-24 of 26 June 2024, which provides for the President of the National Assembly to hold this dignity by right.",
    image_url: null,
    image_credit: null,
    source_url: "https://lanouvelletribune.info/2026/04/benin-joseph-djogbenou-eleve-a-la-dignite-de-grand-croix-de-lordre-national/",
    featured: false,
    status: "published",
  },
  {
    id: "n2",
    slug: "election-presidence-assemblee-nationale",
    category: "institution",
    published_at: "2026-02-08",
    title_fr: "Élu président de l'Assemblée nationale pour la 10ᵉ législature",
    title_en: "Elected President of the National Assembly for the 10th legislature",
    excerpt_fr: "Seul candidat lors de la séance inaugurale, Joseph Djogbénou a été élu avec 109 voix pour, sans vote contre ni abstention.",
    excerpt_en: "The only candidate at the inaugural sitting, Joseph Djogbénou was elected with 109 votes in favour, none against and no abstentions.",
    body_fr: "Le dimanche 8 février 2026, lors de la séance inaugurale de la 10ᵉ législature, les députés ont élu Joseph Djogbénou à la présidence de l'Assemblée nationale du Bénin.\n\nSeul candidat, il a recueilli 109 voix pour, aucune contre et aucune abstention. Il succède à Louis Vlavonou.",
    body_en: "On Sunday 8 February 2026, at the inaugural sitting of the 10th legislature, members of Parliament elected Joseph Djogbénou President of the National Assembly of Benin.\n\nThe only candidate, he received 109 votes in favour, none against and no abstentions. He succeeds Louis Vlavonou.",
    image_url: null,
    image_credit: null,
    source_url: "https://beninwebtv.bj/benin-joseph-djogbenou-elu-president-de-lassemblee-nationale-pour-la-10%e1%b5%89-legislature/",
    featured: true,
    status: "published",
  },
  {
    id: "n3",
    slug: "lecon-inaugurale-trentenaire-ohada-kinshasa",
    category: "conference",
    published_at: "2023-10-18",
    title_fr: "Leçon inaugurale au colloque du trentenaire de l'OHADA",
    title_en: "Inaugural lecture at the OHADA 30th anniversary symposium",
    excerpt_fr: "À Kinshasa, Joseph Djogbénou a prononcé la leçon inaugurale du colloque consacré au bilan et aux perspectives de l'OHADA, trente ans après sa création.",
    excerpt_en: "In Kinshasa, Joseph Djogbénou delivered the inaugural lecture of the symposium on OHADA's record and prospects, thirty years after its creation.",
    body_fr: "Le 18 octobre 2023 à Kinshasa, Joseph Djogbénou a prononcé la leçon inaugurale du colloque commémoratif du trentenaire de l'OHADA, intitulée « Des perles pour les noces ou des noces pour des perles ? ».\n\nSon propos revient sur les acquis du droit uniforme des affaires, en matière d'intégration et d'attractivité, puis sur les défis de son expansion et de son actualisation.",
    body_en: "On 18 October 2023 in Kinshasa, Joseph Djogbénou delivered the inaugural lecture of the symposium marking the 30th anniversary of OHADA, entitled « Des perles pour les noces ou des noces pour des perles ? ».\n\nThe lecture reviews the achievements of uniform business law in integration and attractiveness, then the challenges of its expansion and modernisation.",
    image_url: null,
    image_credit: null,
    source_url: "https://www.ohada.com/uploads/actualite/6974/Lecon-inaugurale-Joseph-Djogbenou-Kinshasa-18102023.pdf",
    featured: false,
    status: "published",
  },
];

export const seedPublications: Publication[] = [
  { id: "p1", kind: "ouvrage", title_fr: "L'exécution forcée, droit OHADA (2ᵉ édition)", title_en: null, year: "2011", publisher: "Éditions CREDIJ", description_fr: "Deuxième édition, mise à jour de la jurisprudence de la Cour commune de justice et d'arbitrage (CCJA).", description_en: "Second edition, updated with the case law of the Common Court of Justice and Arbitration (CCJA).", cover_url: null, link_url: "https://www.ohada.com/actualite/1176/publication-dun-ouvrage-ohada-lexecution-forcee-droit-ohada-deuxieme-edition-du-professeur-joseph-djogbenou.html", sort: 10, status: "published" },
  { id: "p2", kind: "ouvrage", title_fr: "L'exécution forcée : législation béninoise et droit OHADA", title_en: null, year: "2006", publisher: "Juris Ouanilo", description_fr: "Étude de l'exécution forcée en droit béninois au regard de l'Acte uniforme OHADA sur les voies d'exécution. Préface du Professeur Dorothé C. Sossa.", description_en: "A study of enforcement proceedings in Beninese law in light of the OHADA Uniform Act on enforcement. Foreword by Professor Dorothé C. Sossa.", cover_url: null, link_url: "https://www.ohada.com/actualite/79/publication-dun-ouvrage-ohada-lexecution-forcee-legislation-beninoise-droit-ohada.html", sort: 20, status: "published" },
  { id: "p3", kind: "ouvrage", title_fr: "Introduction à l'étude du droit : perspectives africaines", title_en: null, year: null, publisher: null, description_fr: "Ouvrage coécrit avec le Professeur Dorothé Sossa. Éditeur et année à confirmer.", description_en: "Co-written with Professor Dorothé Sossa. Publisher and year to be confirmed.", cover_url: null, link_url: "https://www.ohada.com/actualite/1415/parution-de-louvrage-ohada-lintroduction-a-letude-du-droit-perspectives-africaines-des-professeurs-agreges-des-facultes-de-droit-mm-dorothe-sossa-ancien-ministre-secretaire-permanent-en-exercice-de-lohada-et-joseph-djogbenou.html", sort: 30, status: "published" },
  { id: "p4", kind: "discours", title_fr: "« Des perles pour les noces ou des noces pour des perles ? »", title_en: null, year: "2023", publisher: "Leçon inaugurale, Kinshasa", description_fr: "Leçon inaugurale du colloque « L'OHADA, trente ans après : bilan et perspectives », prononcée le 18 octobre 2023.", description_en: "Inaugural lecture of the symposium « OHADA, thirty years on: record and prospects », delivered on 18 October 2023.", cover_url: null, link_url: "https://www.ohada.com/uploads/actualite/6974/Lecon-inaugurale-Joseph-Djogbenou-Kinshasa-18102023.pdf", sort: 40, status: "published" },
];

export const seedGallery: GalleryItem[] = [
  { id: "g1", album_fr: "Portraits", album_en: "Portraits", caption_fr: "Joseph Djogbénou", caption_en: "Joseph Djogbénou", taken_on: "2016-06-04", media_type: "image", media_url: PORTRAIT, video_url: null, credit: PORTRAIT_CREDIT, width: 183, height: 276, sort: 10, status: "published" },
  { id: "g2", album_fr: "Assemblée nationale", album_en: "National Assembly", caption_fr: "Installation à la présidence de l'Assemblée nationale, Porto-Novo", caption_en: "Installation as President of the National Assembly, Porto-Novo", taken_on: "2026-04-15", media_type: "image", media_url: null, video_url: null, credit: null, width: null, height: null, sort: 20, status: "published" },
  { id: "g3", album_fr: "Assemblée nationale", album_en: "National Assembly", caption_fr: "Séance inaugurale de la 10ᵉ législature", caption_en: "Inaugural sitting of the 10th legislature", taken_on: "2026-02-08", media_type: "image", media_url: null, video_url: null, credit: null, width: null, height: null, sort: 30, status: "published" },
  { id: "g4", album_fr: "Conférences", album_en: "Lectures", caption_fr: "Colloque du trentenaire de l'OHADA, Kinshasa", caption_en: "OHADA 30th anniversary symposium, Kinshasa", taken_on: "2023-10-18", media_type: "image", media_url: null, video_url: null, credit: null, width: null, height: null, sort: 40, status: "published" },
];

export const PORTRAIT_IMAGE = { src: PORTRAIT, credit: PORTRAIT_CREDIT, width: 183, height: 276 };
