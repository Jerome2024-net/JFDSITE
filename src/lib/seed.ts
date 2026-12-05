/**
 * Contenus de démonstration utilisés tant que Supabase n'est pas configuré.
 * Tous les faits ci-dessous proviennent de sources publiques citées (source_url).
 * Ils doivent être relus et validés par l'équipe avant publication.
 * Le fichier supabase/seed.sql reprend les mêmes données pour la base.
 */
import type { GalleryItem, News, Publication, SiteText, TimelineEvent } from "./types";

const AN = "https://assemblee-nationale.bj/wp-content/uploads/";
const AN_CREDIT = "Assemblée nationale du Bénin";
const PORTRAIT = `${AN}PAN-DJOGBENOU-Joseph-Fifamin.png`;
const PORTRAIT_LANDSCAPE = `${AN}PAN-DJOGBENOU-Joseph-5036x3357-1024x683.jpg`;
const SRC_AAHJF = "https://assemblee-nationale.bj/index.php/2026/02/16/association-africaine-des-hautes-juridictions-francophones-le-pan-joseph-fifamin-djogbenou-prend-part-a-la-ceremonie-douverture-de-des-21eme-assises-statutaires-a-cotonou/";
const SRC_SYNAPA = "https://assemblee-nationale.bj/index.php/2026/02/18/assemblee-nationale-le-president-joseph-fifamin-djogbenou-echange-avec-le-bureau-du-syndicat-du-personnel-2/";
const SRC_PAYSBAS = "https://assemblee-nationale.bj/index.php/2026/02/23/audience-a-lassemblee-nationale-le-president-joseph-djogbenou-echange-avec-lambassadeur-du-royaume-des-pays-bas-pres-le-benin/";
const SRC_CES = "https://assemblee-nationale.bj/index.php/2026/02/24/ouverture-de-la-premiere-session-ordinaire-du-ces-au-titre-de-lannee-2026-le-president-gbaguidi-felicite-le-professeur-joseph-fifamin-djogbenou-pour-son-election-au-perchoir/";
const img = (name: string) => `${AN}${name}.jpeg`;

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
    image_url: PORTRAIT_LANDSCAPE,
    image_credit: AN_CREDIT,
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
    image_url: PORTRAIT,
    image_credit: AN_CREDIT,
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
  {
    id: "n4",
    slug: "assises-aa-hjf-sofitel-cotonou",
    category: "conference",
    published_at: "2026-02-16",
    title_fr: "Ouverture des 21ᵉˢ assises de l'Association africaine des hautes juridictions francophones",
    title_en: "Opening of the 21st statutory meetings of the African Association of Francophone High Courts",
    excerpt_fr: "Au Dôme du Sofitel Marina Hôtel de Cotonou, le président de l'Assemblée nationale a pris part à l'ouverture des assises de l'AA-HJF, couplées à un colloque international.",
    excerpt_en: "At the Dome of the Sofitel Marina Hotel in Cotonou, the President of the National Assembly attended the opening of the AA-HJF statutory meetings and an international symposium.",
    body_fr: "Le lundi 16 février 2026, le Dôme du Sofitel Marina Hôtel de Cotonou a accueilli la cérémonie d'ouverture des 21ᵉˢ assises statutaires de l'Association africaine des hautes juridictions francophones (AA-HJF). Elles étaient couplées à un colloque international consacré à « La protection juridictionnelle des droits fondamentaux en contexte de crises sécuritaires ».\n\nOrganisé par la Cour suprême du Bénin, l'événement a réuni des présidents et membres de hautes juridictions africaines, des experts, des universitaires et des partenaires, dont l'Organisation internationale de la Francophonie. Le Professeur Joseph Fifamin Djogbénou, président de l'Assemblée nationale, figurait parmi les présidents d'institutions présents.",
    body_en: "On Monday 16 February 2026, the Dome of the Sofitel Marina Hotel in Cotonou hosted the opening ceremony of the 21st statutory meetings of the African Association of Francophone High Courts (AA-HJF), held together with an international symposium on « The judicial protection of fundamental rights in times of security crises ».\n\nOrganised by the Supreme Court of Benin, the event brought together presidents and members of African high courts, experts, academics and partners including the International Organisation of La Francophonie. Professor Joseph Fifamin Djogbénou, President of the National Assembly, was among the heads of institutions in attendance.",
    image_url: img("WhatsApp-Image-2026-02-16-at-20.25.03-1"),
    image_credit: AN_CREDIT,
    source_url: SRC_AAHJF,
    featured: false,
    status: "published",
  },
  {
    id: "n5",
    slug: "rencontre-syndicat-personnel-parlementaire",
    category: "rencontre",
    published_at: "2026-02-18",
    title_fr: "Rencontre avec le bureau du syndicat du personnel parlementaire",
    title_en: "Meeting with the parliamentary staff union",
    excerpt_fr: "Le président de l'Assemblée nationale a ouvert une série de rencontres avec l'administration parlementaire en recevant le bureau exécutif du Synapa.",
    excerpt_en: "The President of the National Assembly began a series of meetings with the parliamentary administration by receiving the executive board of the staff union, Synapa.",
    body_fr: "Le mercredi 18 février 2026, Joseph Fifamin Djogbénou a entamé une série de rencontres avec le personnel de l'administration parlementaire. Il a d'abord reçu le bureau exécutif du Syndicat autonome du personnel de l'Assemblée nationale (Synapa).\n\nLe secrétaire général du syndicat a présenté cette audience comme une démarche de prise de contact et de dialogue, et a assuré le président de l'accompagnement du personnel tout au long de la législature.",
    body_en: "On Wednesday 18 February 2026, Joseph Fifamin Djogbénou began a series of meetings with the staff of the parliamentary administration, starting with the executive board of the National Assembly staff union (Synapa).\n\nThe union's secretary general described the meeting as a first contact aimed at dialogue, and pledged the staff's support throughout the legislature.",
    image_url: img("WhatsApp-Image-2026-02-25-at-19.09.35-1"),
    image_credit: AN_CREDIT,
    source_url: SRC_SYNAPA,
    featured: false,
    status: "published",
  },
  {
    id: "n6",
    slug: "audience-ambassadeur-pays-bas",
    category: "rencontre",
    published_at: "2026-02-23",
    title_fr: "Audience avec l'ambassadeur du Royaume des Pays-Bas",
    title_en: "Audience with the Ambassador of the Kingdom of the Netherlands",
    excerpt_fr: "Au Palais des Gouverneurs à Porto-Novo, le président de l'Assemblée nationale a reçu l'ambassadeur Joris P.W. Jurriëns pour évoquer la coopération entre les deux pays.",
    excerpt_en: "At the Governors' Palace in Porto-Novo, the President of the National Assembly received Ambassador Joris P.W. Jurriëns to discuss cooperation between the two countries.",
    body_fr: "Le lundi 23 février 2026, à son cabinet du Palais des Gouverneurs à Porto-Novo, le président Joseph Fifamin Djogbénou a reçu en audience Joris P.W. Jurriëns, ambassadeur extraordinaire et plénipotentiaire du Royaume des Pays-Bas près le Bénin.\n\nLes échanges ont porté sur la coopération bilatérale, notamment les programmes de l'Institut pour la gouvernance démocratique (IGD) qui renforcent les capacités des jeunes et des femmes.",
    body_en: "On Monday 23 February 2026, at his office in the Governors' Palace in Porto-Novo, President Joseph Fifamin Djogbénou received Joris P.W. Jurriëns, Ambassador Extraordinary and Plenipotentiary of the Kingdom of the Netherlands to Benin.\n\nTheir discussion covered bilateral cooperation, including the programmes of the Institute for Democratic Governance (IGD) that build the capacities of young people and women.",
    image_url: img("WhatsApp-Image-2026-02-25-at-19.09.47-1"),
    image_credit: AN_CREDIT,
    source_url: SRC_PAYSBAS,
    featured: false,
    status: "published",
  },
  {
    id: "n7",
    slug: "session-conseil-economique-et-social-2026",
    category: "institution",
    published_at: "2026-02-24",
    title_fr: "Ouverture de la première session ordinaire 2026 du Conseil économique et social",
    title_en: "Opening of the Economic and Social Council's first ordinary session of 2026",
    excerpt_fr: "Invité à la cérémonie d'ouverture au Novotel Orisha de Cotonou, le président de l'Assemblée nationale a été félicité par le président du CES pour son élection au perchoir.",
    excerpt_en: "A guest at the opening ceremony at the Novotel Orisha in Cotonou, the President of the National Assembly was congratulated by the Council's president on his election.",
    body_fr: "Le mardi 24 février 2026, la salle de conférence du Novotel Orisha de Cotonou a accueilli l'ouverture officielle de la première session ordinaire du Conseil économique et social (CES) au titre de l'année 2026, en présence du président de l'Assemblée nationale, le Professeur Joseph Fifamin Djogbénou.\n\nDans son discours, le président du CES, Conrad Gbaguidi, l'a félicité pour son élection à la tête du Parlement.",
    body_en: "On Tuesday 24 February 2026, the conference room of the Novotel Orisha in Cotonou hosted the official opening of the first ordinary session of 2026 of the Economic and Social Council (CES), attended by the President of the National Assembly, Professor Joseph Fifamin Djogbénou.\n\nIn his speech, CES President Conrad Gbaguidi congratulated him on his election as head of Parliament.",
    image_url: img("WhatsApp-Image-2026-02-25-at-19.09.57"),
    image_credit: AN_CREDIT,
    source_url: SRC_CES,
    featured: false,
    status: "published",
  },
];

/** Couvertures publiées par l'éditeur ou le libraire (LGDJ, OHADA.com). */
const LGDJ = "https://www.lgdj.fr/";
/** Page auteur du libraire LGDJ : ensemble des ouvrages en vente. */
export const BOOKSTORE_AUTHOR_URL = "https://www.lgdj.fr/auteurs/djogbenou-joseph.html";

/** CV publié par la Faculté de droit (FADESP) : source des contributions déclarées par l'auteur. */
const CV_URL = "https://www.fadesp.net/fr/wp-content/uploads/2016/08/cv-djogbenou.pdf";

export const seedPublications: Publication[] = [
  { id: "p5", kind: "ouvrage", title_fr: "Propos sur la justice et le procès", title_en: null, year: "2025", publisher: "Éditions du CREDIJ", description_fr: "Ouvrage de 496 pages (ISBN 978-99982-2-398-1).", description_en: "A 496-page book (ISBN 978-99982-2-398-1).", cover_url: LGDJ + "111400-home_default/propos-sur-la-justice-et-le-proces.jpg", link_url: LGDJ + "propos-sur-la-justice-et-le-proces-9789998223981.html", buy_url: LGDJ + "propos-sur-la-justice-et-le-proces-9789998223981.html", sort: 1, status: "published" },
  { id: "p6", kind: "ouvrage", title_fr: "Autour du recouvrement et des voies d'exécution : actualités et virtualités", title_en: null, year: "2025", publisher: "Éditions du CREDIJ, coll. Bibliothèque des actes", description_fr: "Ouvrage collectif publié sous la direction de Joseph Djogbénou : actes du colloque international des 24 et 25 octobre 2024.", description_en: "Collective work edited by Joseph Djogbénou: proceedings of the international symposium held on 24 and 25 October 2024.", cover_url: LGDJ + "111385-home_default/autour-du-recouvrement-et-des-voies-d-execution-actualites-et-virtualites.jpg", link_url: LGDJ + "autour-du-recouvrement-et-des-voies-d-execution-actualites-et-virtualites-9789998221420.html", buy_url: LGDJ + "autour-du-recouvrement-et-des-voies-d-execution-actualites-et-virtualites-9789998221420.html", sort: 2, status: "published" },
  { id: "p7", kind: "ouvrage", title_fr: "Études de théorie générale du droit et du procès", title_en: null, year: "2025", publisher: "Éditions du CREDIJ, coll. Les Cahiers du CREDIJ", description_fr: "Ouvrage collectif publié sous la direction de Joseph Djogbénou.", description_en: "Collective work edited by Joseph Djogbénou.", cover_url: LGDJ + "111397-home_default/etudes-de-theorie-generale-de-droit-et-du-proces.jpg", link_url: LGDJ + "etudes-de-theorie-generale-de-droit-et-du-proces-4444000001210.html", buy_url: LGDJ + "etudes-de-theorie-generale-de-droit-et-du-proces-4444000001210.html", sort: 3, status: "published" },
  { id: "p8", kind: "ouvrage", title_fr: "Le droit, les droits : introduction théorique à l'étude du droit", title_en: null, year: "2024", publisher: "Éditions du CREDIJ", description_fr: "Ouvrage de 350 pages (ISBN 978-99982-68-92-0).", description_en: "A 350-page book (ISBN 978-99982-68-92-0).", cover_url: "/images/couvertures/le-droit-les-droits.jpg", link_url: "https://biblio.ohada.org/index.php?lvl=notice_display&id=11677", buy_url: null, sort: 4, status: "published" },
  { id: "p9", kind: "ouvrage", title_fr: "Code de procédure civile, commerciale, sociale, administrative et des comptes 2019, commenté et annoté", title_en: null, year: "2019", publisher: "Éditions du CREDIJ", description_fr: "Code commenté et annoté (ISBN 978-99982-55-26-5).", description_en: "Annotated code with commentary (ISBN 978-99982-55-26-5).", cover_url: LGDJ + "45443-home_default/code-de-procedure-civile-commerciale-sociale-administrative-et-des-comptes-2019.jpg", link_url: LGDJ + "code-de-procedure-civile-commerciale-sociale-administrative-et-des-comptes-2019-9789998255265.html", buy_url: LGDJ + "code-de-procedure-civile-commerciale-sociale-administrative-et-des-comptes-2019-9789998255265.html", sort: 5, status: "published" },
  { id: "p10", kind: "ouvrage", title_fr: "Code foncier et domanial 2016, commenté et annoté", title_en: null, year: "2016", publisher: "Éditions du CREDIJ", description_fr: "Première édition (ISBN 978-99919-2-150-1).", description_en: "First edition (ISBN 978-99919-2-150-1).", cover_url: LGDJ + "111386-home_default/code-foncier-et-domanial-2016.jpg", link_url: LGDJ + "code-foncier-et-domanial-2016-9789991921501.html", buy_url: LGDJ + "code-foncier-et-domanial-2016-9789991921501.html", sort: 6, status: "published" },
  { id: "p1", kind: "ouvrage", title_fr: "L'exécution forcée, droit OHADA (2ᵉ édition)", title_en: null, year: "2011", publisher: "Éditions CREDIJ", description_fr: "Deuxième édition, mise à jour de la jurisprudence de la Cour commune de justice et d'arbitrage (CCJA).", description_en: "Second edition, updated with the case law of the Common Court of Justice and Arbitration (CCJA).", cover_url: "https://www.ohada.com/uploads/actualite/1176/couverture.jpg", link_url: "https://www.ohada.com/actualite/1176/publication-dun-ouvrage-ohada-lexecution-forcee-droit-ohada-deuxieme-edition-du-professeur-joseph-djogbenou.html", buy_url: null, sort: 10, status: "published" },
  { id: "p2", kind: "ouvrage", title_fr: "L'exécution forcée : législation béninoise et droit OHADA", title_en: null, year: "2006", publisher: "Juris Ouanilo", description_fr: "Étude de l'exécution forcée en droit béninois au regard de l'Acte uniforme OHADA sur les voies d'exécution. Préface du Professeur Dorothé C. Sossa.", description_en: "A study of enforcement proceedings in Beninese law in light of the OHADA Uniform Act on enforcement. Foreword by Professor Dorothé C. Sossa.", cover_url: null, link_url: "https://www.ohada.com/actualite/79/publication-dun-ouvrage-ohada-lexecution-forcee-legislation-beninoise-droit-ohada.html", buy_url: null, sort: 20, status: "published" },
  { id: "p3", kind: "ouvrage", title_fr: "Introduction à l'étude du droit : perspectives africaines", title_en: null, year: "2011", publisher: "Éditions du CREDIJ", description_fr: "Ouvrage coécrit avec le Professeur Dorothé Sossa. Édition revue en 2020 (ISBN 978-99982-55-44-9).", description_en: "Co-written with Professor Dorothé Sossa. Revised edition published in 2020 (ISBN 978-99982-55-44-9).", cover_url: null, link_url: "https://www.ohada.com/actualite/1415/parution-de-louvrage-ohada-lintroduction-a-letude-du-droit-perspectives-africaines-des-professeurs-agreges-des-facultes-de-droit-mm-dorothe-sossa-ancien-ministre-secretaire-permanent-en-exercice-de-lohada-et-joseph-djogbenou.html", buy_url: null, sort: 15, status: "published" },
  { id: "p4", kind: "discours", title_fr: "« Des perles pour les noces ou des noces pour des perles ? »", title_en: null, year: "2023", publisher: "Leçon inaugurale, Kinshasa", description_fr: "Leçon inaugurale du colloque « L'OHADA, trente ans après : bilan et perspectives », prononcée le 18 octobre 2023.", description_en: "Inaugural lecture of the symposium « OHADA, thirty years on: record and prospects », delivered on 18 October 2023.", cover_url: null, link_url: "https://www.ohada.com/uploads/actualite/6974/Lecon-inaugurale-Joseph-Djogbenou-Kinshasa-18102023.pdf", buy_url: null, sort: 40, status: "published" },
  { id: "c1", kind: "article", title_fr: "Procédures civiles d'exécution et urgence sanitaire : le cas de la pandémie de la COVID-19", title_en: null, year: "2020", publisher: "Bulletin ERSUMA de pratique professionnelle, n° 31, numéro spécial « Droit OHADA et COVID-19 », mars 2020, p. 11", description_fr: null, description_en: null, cover_url: null, link_url: "https://biblio.ohada.org/doc_num.php?explnum_id=4897", buy_url: null, sort: 101, status: "published" },
  { id: "c2", kind: "article", title_fr: "À la recherche des principes directeurs spécifiques au procès devant la Cour commune de justice et d'arbitrage (CCJA)", title_en: null, year: "2015", publisher: "Recueil Penant, n° 890, 2015", description_fr: null, description_en: null, cover_url: null, link_url: "https://www.ohada.com/actualite/2520/parution-du-numero-890-de-la-revue-penant.html", buy_url: null, sort: 104, status: "published" },
  { id: "c3", kind: "article", title_fr: "Le contrôle de constitutionnalité des décisions de justice : une fantaisie de plus ?", title_en: null, year: "2014", publisher: "Afrilex, Université de Bordeaux, avril 2014", description_fr: null, description_en: null, cover_url: null, link_url: "https://afrilex.u-bordeaux.fr/2014/04/23/le-controle-de-constitutionalite-des-decisions-de-justice-une-fantaisie-de-plus/", buy_url: null, sort: 105, status: "published" },
  { id: "c4", kind: "article", title_fr: "La cause dans les contrats conclus sur le fondement des Actes uniformes de l'OHADA", title_en: null, year: "2009", publisher: "Recueil Penant, n° 867, avril-juin 2009, p. 133-172 (Ohadata D-09-46)", description_fr: "Également publié dans la Revue béninoise des sciences juridiques et administratives, n° 20-21, 2008-2009, p. 51-102.", description_en: "Also published in the Revue béninoise des sciences juridiques et administratives, no. 20-21, 2008-2009, pp. 51-102.", cover_url: null, link_url: "https://biblio.ohada.org/index.php?lvl=notice_display&id=2309", buy_url: null, sort: 109, status: "published" },
  { id: "c5", kind: "article", title_fr: "Le juge et la protection des intérêts des parties dans une phase de procédure collective", title_en: null, year: "2005", publisher: "Revue Droit et Lois, n° 5, octobre 2005", description_fr: null, description_en: null, cover_url: null, link_url: CV_URL, buy_url: null, sort: 111, status: "published" },
  { id: "c6", kind: "article", title_fr: "Le régime des nullités en matière de procédures simplifiées de recouvrement et des voies d'exécution", title_en: null, year: "2005", publisher: "Revue Droit et Lois, n° 5, octobre 2005", description_fr: null, description_en: null, cover_url: null, link_url: CV_URL, buy_url: null, sort: 112, status: "published" },
  { id: "c7", kind: "article", title_fr: "Commentaire de l'avis n° 1/2003/EP du 14 juin 2003 de la CCJA : la compétence du juge des référés en matière de résiliation du bail commercial et d'expulsion du preneur au regard de l'article 101 AUDCG", title_en: null, year: null, publisher: "Revue trimestrielle de droit et jurisprudence des affaires, n° 1, p. 115 (Ohadata D-04-46)", description_fr: null, description_en: null, cover_url: null, link_url: "https://www.ohada.com/documentation/doctrine/ohadata/D-04-46.html", buy_url: null, sort: 113, status: "published" },
  { id: "c8", kind: "article", title_fr: "L'effectivité des décisions des juridictions constitutionnelles", title_en: null, year: "2021", publisher: "L'État inachevé. Mélanges en l'honneur du professeur Koffi Ahadzi-Nonou, Presses universitaires juridiques de Poitiers, 2021, p. 491-512", description_fr: "Contribution à un ouvrage collectif.", description_en: "Chapter in a collective work.", cover_url: null, link_url: "https://courconstitutionnelle.bj/files/documents/1692864033_etudes_en_lhonne.pdf", buy_url: null, sort: 100, status: "published" },
  { id: "c9", kind: "article", title_fr: "La réception de l'affacturage en droit OHADA des contrats", title_en: null, year: "2018", publisher: "Mélanges en l'honneur du professeur Filiga Michel Sawadogo, Éditions du CREDIJ, 2018, p. 329", description_fr: "Contribution à un ouvrage collectif.", description_en: "Chapter in a collective work.", cover_url: null, link_url: "https://www.eureka-sas.org/table-des-melanges-africains/3189831_melanges-en-l-honneur-du-professeur-filiga-michel-sawadogo", buy_url: null, sort: 103, status: "published" },
  { id: "c10", kind: "article", title_fr: "La réforme de la procédure civile, commerciale, administrative, sociale et des comptes du Bénin : une légistique impossible ?", title_en: null, year: "2014", publisher: "De l'esprit du droit africain. Mélanges en l'honneur de Paul-Gérard Pougoué, Wolters Kluwer / Éditions du CREDIJ, 2014", description_fr: "Contribution à un ouvrage collectif.", description_en: "Chapter in a collective work.", cover_url: null, link_url: CV_URL, buy_url: null, sort: 106, status: "published" },
  { id: "c11", kind: "article", title_fr: "Saisie des droits d'associés et valeurs mobilières", title_en: null, year: "2011", publisher: "Encyclopédie du droit OHADA, sous la direction de Paul-Gérard Pougoué, Lamy, 2011", description_fr: "Contribution à un ouvrage collectif.", description_en: "Chapter in a collective work.", cover_url: null, link_url: CV_URL, buy_url: null, sort: 107, status: "published" },
  { id: "c12", kind: "article", title_fr: "L'idée de révision de la Constitution béninoise du 11 décembre 1990 : entre progrès et regrets", title_en: null, year: "2010", publisher: "Projet de révision de la Constitution béninoise, Fondation Konrad Adenauer, Cotonou, 2010", description_fr: "Contribution à un ouvrage collectif.", description_en: "Chapter in a collective work.", cover_url: null, link_url: CV_URL, buy_url: null, sort: 108, status: "published" },
  { id: "c13", kind: "article", title_fr: "Les personnes et la famille en République du Bénin : de la réalité sociale à l'actualité juridique", title_en: null, year: "2007", publisher: "La personne, la famille et le droit en République du Bénin, Juris Ouanilo, 2007", description_fr: "Contribution à un ouvrage collectif.", description_en: "Chapter in a collective work.", cover_url: null, link_url: CV_URL, buy_url: null, sort: 110, status: "published" },
  { id: "c14", kind: "article", title_fr: "Justice de « déjudiciarisation » et justice « restaurative » : quelles perspectives pour une justice pénale sans juges dans la protection de l'enfant en droit béninois", title_en: null, year: "2019", publisher: "Études en l'honneur des 2ᵉ et 3ᵉ mandatures de la Cour constitutionnelle du Bénin, 2019, p. 363", description_fr: "Contribution à un ouvrage collectif.", description_en: "Chapter in a collective work.", cover_url: null, link_url: "https://courconstitutionnelle.bj/files/documents/1678271709_etudes_en_lhonne.pdf", buy_url: null, sort: 102, status: "published" },
  { id: "c15", kind: "article", title_fr: "L'inamovibilité des magistrats du siège : le temps est-il compté ?", title_en: null, year: null, publisher: "Études en l'honneur de Madame Elisabeth K. Pognon et de la première mandature de la Cour constitutionnelle du Bénin, p. 57", description_fr: "Coécrit avec Enagnon Gildas Nonnou.", description_en: "Co-written with Enagnon Gildas Nonnou.", cover_url: null, link_url: "https://www.courconstitutionnelle.bj/files/documents/1678271069_etudes_en_lhonne.pdf", buy_url: null, sort: 114, status: "published" },
  { id: "c16", kind: "article", title_fr: "Les méthodes et techniques juridictionnelles de protection des droits de l'homme", title_en: null, year: null, publisher: "Études en l'honneur de la 5ᵉ mandature de la Cour constitutionnelle du Bénin, tome 1, p. 57", description_fr: "Contribution à un ouvrage collectif.", description_en: "Chapter in a collective work.", cover_url: null, link_url: "https://www.courconstitutionnelle.bj/files/documents/1692864205_etudes_en_lhonne.pdf", buy_url: null, sort: 115, status: "published" },
  { id: "c17", kind: "article", title_fr: "Les chiffres de la justice constitutionnelle", title_en: null, year: null, publisher: "Études en l'honneur de la 4ᵉ mandature de la Cour constitutionnelle du Bénin, tome 1 : La régulation, p. 31", description_fr: "Contribution à un ouvrage collectif.", description_en: "Chapter in a collective work.", cover_url: null, link_url: "https://www.courconstitutionnelle.bj/files/documents/1692863922_etudes_en_lhonne.pdf", buy_url: null, sort: 116, status: "published" },
  { id: "c18", kind: "discours", title_fr: "Critiques apodictiques de la thèse de la simplification des motivations des juridictions suprêmes", title_en: null, year: "2022", publisher: "VIIᵉ Congrès de l'AHJUCAF, Cotonou, 30 juin et 1er juillet 2022 (actes, communications inaugurales, p. 34)", description_fr: null, description_en: null, cover_url: null, link_url: "https://www.ahjucaf.org/sites/default/files/inline-files/Congr%C3%A8s%20de%20Cotonou_AHJUCAF2022_web_0.pdf", buy_url: null, sort: 117, status: "published" },
  { id: "c19", kind: "discours", title_fr: "A la recherche des principes directeurs du procès devant les juridictions d'intégration", title_en: null, year: "2014", publisher: "Colloque « Juge, justice et intégration par le droit », Université d'Abomey-Calavi, 20 janvier 2014", description_fr: null, description_en: null, cover_url: null, link_url: CV_URL, buy_url: null, sort: 118, status: "published" },
  { id: "c20", kind: "discours", title_fr: "L'informel et le règlement des litiges par application du droit OHADA", title_en: null, year: "2013", publisher: "Colloque « Le système juridique de l'OHADA et l'attractivité des États parties, 20 ans après », Sorbonne, Paris, 20 juin 2013", description_fr: null, description_en: null, cover_url: null, link_url: CV_URL, buy_url: null, sort: 119, status: "published" },
  { id: "c21", kind: "discours", title_fr: "Le juge judiciaire et les libertés", title_en: null, year: "2013", publisher: "Rentrée solennelle du CREDIJ et du Centre de droit constitutionnel, Université d'Abomey-Calavi, 11 novembre 2013", description_fr: null, description_en: null, cover_url: null, link_url: CV_URL, buy_url: null, sort: 120, status: "published" },
  { id: "c22", kind: "discours", title_fr: "Point de vue sur l'attractivité économique du droit OHADA", title_en: null, year: "2012", publisher: "Conférence de lancement de l'Encyclopédie du droit OHADA, Cotonou, 27 avril 2012", description_fr: null, description_en: null, cover_url: null, link_url: CV_URL, buy_url: null, sort: 121, status: "published" },
  { id: "c23", kind: "discours", title_fr: "La privatisation du droit constitutionnel : le regard du privatiste", title_en: null, year: "2012", publisher: "Rentrée solennelle du CREDIJ et du Centre de droit constitutionnel, Université d'Abomey-Calavi, 12 avril 2012", description_fr: null, description_en: null, cover_url: null, link_url: CV_URL, buy_url: null, sort: 122, status: "published" },
  { id: "c24", kind: "discours", title_fr: "Recouvrement de créance et crise financière : à la recherche de solutions alternatives", title_en: null, year: "2010", publisher: "IIIᵉ Congrès africain des juristes d'entreprise (COJA 2010)", description_fr: null, description_en: null, cover_url: null, link_url: "https://www.ohada.com/uploads/actualite/879/crise-et-techniques-de-recouvrement.pdf", buy_url: null, sort: 123, status: "published" },
  { id: "c25", kind: "discours", title_fr: "Le binôme banque et justice dans le développement économique des États parties au traité de l'OHADA", title_en: null, year: "2010", publisher: "Session annuelle de l'Association africaine des juristes de banque et établissements financiers, Kinshasa, 28 avril 2010", description_fr: null, description_en: null, cover_url: null, link_url: CV_URL, buy_url: null, sort: 124, status: "published" },
  { id: "c26", kind: "discours", title_fr: "La cybercriminalité : enjeux et défis pour le Bénin", title_en: null, year: "2010", publisher: "Conférence du CAPOD, Cotonou, 30 juin 2010", description_fr: null, description_en: null, cover_url: null, link_url: CV_URL, buy_url: null, sort: 125, status: "published" },
  { id: "c27", kind: "discours", title_fr: "Justice de déjudiciarisation et justice restauratrice au profit de l'enfant", title_en: null, year: "2009", publisher: "Colloque de l'AA-HJF sur la protection des droits de l'enfant, Cotonou, 19 décembre 2009", description_fr: null, description_en: null, cover_url: null, link_url: CV_URL, buy_url: null, sort: 126, status: "published" },
  { id: "c28", kind: "discours", title_fr: "Les tendances essentielles de la jurisprudence de la Cour commune de justice et d'arbitrage", title_en: null, year: "2009", publisher: "Session annuelle de l'ASJBEF, Cotonou, 23 juin 2009", description_fr: null, description_en: null, cover_url: null, link_url: CV_URL, buy_url: null, sort: 127, status: "published" },
  { id: "c29", kind: "discours", title_fr: "Le principe de sécurité juridique et judiciaire dans l'espace OHADA", title_en: null, year: "2008", publisher: "Session annuelle de l'ASJBEF, Ouagadougou, 17 avril 2008", description_fr: null, description_en: null, cover_url: null, link_url: CV_URL, buy_url: null, sort: 128, status: "published" },
  { id: "c30", kind: "discours", title_fr: "L'instance judiciaire au cœur du droit communautaire harmonisé : la Cour commune de justice et d'arbitrage", title_en: null, year: "2007", publisher: "Centre international de formation des avocats francophones (CIFAF), Porto-Novo, septembre 2007", description_fr: null, description_en: null, cover_url: null, link_url: CV_URL, buy_url: null, sort: 129, status: "published" },
  { id: "c31", kind: "discours", title_fr: "L'entraide judiciaire dans la législation béninoise : perspective de coopération avec la Cour pénale internationale", title_en: null, year: "2003", publisher: "Atelier sur la répression des violations du droit international humanitaire au Bénin, Cotonou, 12 décembre 2003", description_fr: null, description_en: null, cover_url: null, link_url: CV_URL, buy_url: null, sort: 130, status: "published" },
  { id: "p11", kind: "ouvrage", title_fr: "Bénin : le secteur de la justice et l'État de droit", title_en: null, year: "2010", publisher: "Open Society Initiative for West Africa (OSIWA), AfriMAP, Dakar", description_fr: "Rapport d'étude dont il a mené les recherches et assuré la rédaction.", description_en: "Study report, researched and written by Joseph Djogbénou.", cover_url: "https://www.yumpu.com/fr/image/facebook/29113532.jpg", link_url: "https://www.yumpu.com/fr/document/view/29113532/bacnin-afrimap", buy_url: null, sort: 18, status: "published" },
];

type G = Omit<GalleryItem, "id" | "status" | "media_type" | "video_url" | "width" | "height"> & Partial<Pick<GalleryItem, "width" | "height">>;
const AAHJF = { album_fr: "Assises de l'AA-HJF, Sofitel Marina Cotonou", album_en: "AA-HJF meetings, Sofitel Marina Cotonou", taken_on: "2026-02-16", credit: AN_CREDIT };
const galleryRows: G[] = [
  { album_fr: "Portraits officiels", album_en: "Official portraits", caption_fr: "Portrait officiel du président de l'Assemblée nationale", caption_en: "Official portrait of the President of the National Assembly", taken_on: null, media_url: PORTRAIT, credit: AN_CREDIT, width: 1170, height: 1954, sort: 10 },
  { album_fr: "Portraits officiels", album_en: "Official portraits", caption_fr: "Joseph Fifamin Djogbénou", caption_en: "Joseph Fifamin Djogbénou", taken_on: null, media_url: PORTRAIT_LANDSCAPE, credit: AN_CREDIT, width: 1024, height: 683, sort: 20 },
  ...["03-1", "03", "04-2", "04-3"].map((n, i) => ({ ...AAHJF, caption_fr: "Ouverture des 21ᵉˢ assises statutaires de l'AA-HJF", caption_en: "Opening of the 21st AA-HJF statutory meetings", media_url: img(`WhatsApp-Image-2026-02-16-at-20.25.${n}`), sort: 30 + i })),
  ...["47-1", "47", "48"].map((n, i) => ({ album_fr: "Audiences", album_en: "Audiences", caption_fr: "Audience avec l'ambassadeur du Royaume des Pays-Bas, Porto-Novo", caption_en: "Audience with the Ambassador of the Netherlands, Porto-Novo", taken_on: "2026-02-23", credit: AN_CREDIT, media_url: img(`WhatsApp-Image-2026-02-25-at-19.09.${n}`), sort: 50 + i })),
  ...["35-1", "35-2", "35"].map((n, i) => ({ album_fr: "Audiences", album_en: "Audiences", caption_fr: "Rencontre avec le bureau du Synapa", caption_en: "Meeting with the Synapa staff union board", taken_on: "2026-02-18", credit: AN_CREDIT, media_url: img(`WhatsApp-Image-2026-02-25-at-19.09.${n}`), sort: 60 + i })),
  ...["57"].map((n, i) => ({ album_fr: "Institutions", album_en: "Institutions", caption_fr: "Session ordinaire du Conseil économique et social, Cotonou", caption_en: "Ordinary session of the Economic and Social Council, Cotonou", taken_on: "2026-02-24", credit: AN_CREDIT, media_url: img(`WhatsApp-Image-2026-02-25-at-19.09.${n}`), sort: 70 + i })),
];

export const seedGallery: GalleryItem[] = galleryRows.map((r, i) => ({
  id: `g${i + 1}`,
  media_type: "image",
  video_url: null,
  width: r.width ?? null,
  height: r.height ?? null,
  status: "published",
  ...r,
}));

/** Portrait principal transmis par l'équipe (décembre 2026). */
export const PORTRAIT_IMAGE = { src: "/images/portrait-joseph-djogbenou.jpg", credit: null as string | null, width: 648, height: 810 };
