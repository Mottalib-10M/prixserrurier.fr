import { defineGuide } from '../../lib/guide-types';
import { grilleVille, est } from '../../lib/ville';

export default defineGuide({
  id: 'lille',
  group: 'villes',
  order: 10,
  tool: 'prix',
  outil: { defaultVille: 'lille' },
  related: ['paris', 'porte-claquee', 'serrurier-nuit', 'changement-cylindre'],
  sources: ['goodassur', 'mesdepanneurs'],
  fr: {
    slug: 'serrurier-lille-prix',
    nav: 'Lille',
    card: 'Une des rares villes où des moyennes locales sont publiées.',
    title: 'Serrurier Lille : prix 2026, ouverture de porte et serrure',
    description: 'Serrurier à Lille : prix 2026 d’une ouverture de porte ou d’un cylindre, de jour et de nuit, comparé aux moyennes lilloises publiées par deux guides de prix.',
    h1: 'Serrurier à Lille : combien coûte une intervention en 2026',
    intro: (h) => { const j = est(h, 'claquee_simple', 'province'); return `À Lille, un serrurier pour une porte claquée coûte en général ${h.rng(j.bas, j.haut)} en journée. Au-delà de ${h.eur(j.alerte)}, refusez.`; },
    resume: (h) => {
      const j = est(h, 'claquee_simple', 'province'), n = est(h, 'claquee_simple', 'province', 'hors');
      return `Pour un serrurier à Lille, notre calcul donne le prix national, faute de mesure publique d’un écart régional pour les Hauts-de-France : une ouverture de porte simple claquée coûte couramment ${h.rng(j.bas, j.haut)} en journée et ${h.rng(n.bas, n.haut)} le soir, la nuit ou le week-end. Deux guides publient des chiffres propres à Lille, ce qui permet une vérification. Goodassur relève une ouverture simple autour de 90 euros et 130 euros de main-d’œuvre pour un changement de serrure, des montants proches du bas de nos fourchettes. MesDépanneurs publie 108 à 180 euros pour une intervention de nuit ou de week-end à Lille, à comparer à notre fourchette de nuit. Les deux sources vont dans le même sens : les prix lillois relevés sont nettement inférieurs aux prix parisiens publiés par les mêmes guides.`;
    },
    faqs: (h) => [
      { q: 'Un serrurier venant de Belgique peut-il intervenir à Lille ?', a: 'Oui, un professionnel établi dans un autre pays de l’Union peut intervenir en France. Il reste soumis aux règles françaises de protection du consommateur pour une intervention chez vous : prix annoncés avant de se déplacer et devis écrit avant le travail. Vérifiez son numéro d’entreprise sur le devis.' },
      { q: 'Les prix publiés pour Lille sont-ils fiables ?', a: 'Ce sont des moyennes déclarées par deux sites, sans méthode détaillée. Nous les montrons pour comparaison, sans les intégrer au calcul. Leur intérêt tient à leur concordance : deux sources indépendantes situent Lille sous Paris, dans le bas ou le milieu des fourchettes nationales.' },
      { q: 'Une serrure à gorges se change-t-elle au prix d’un barillet (la pièce où entre la clé) ?', a: 'Non. Une serrure à gorges n’a pas de barillet amovible : changer la combinaison oblige à remplacer la serrure ou à la faire modifier, ce qui coûte plus cher. Certains modèles acceptent une adaptation pour barillet européen. Demandez au serrurier les deux options chiffrées avant de choisir.' },
    ],
    body: (h) => {
      const j = est(h, 'claquee_simple', 'province'), n = est(h, 'claquee_simple', 'province', 'hors'), s = est(h, 'serrure_1pt', 'province');
      return `<h2>Prix d’un serrurier à Lille par intervention</h2>
${grilleVille(h, 'Lille', 'province')}
<h2>Les moyennes lilloises publiées, face à l’estimation</h2>
${h.table(['Prestation', 'Moyenne publiée à Lille', 'Estimation nationale'], [['Ouverture de porte simple, journée', `${h.eur(90)} (Goodassur)`, h.rng(j.bas, j.haut)], ['Ouverture, nuit ou week-end', `${h.rng(108, 180)} (MesDépanneurs)`, h.rng(n.bas, n.haut)], ['Changement de serrure, main-d’œuvre', `${h.eur(130)} (Goodassur)`, `${h.rng(s.bas, s.haut)} posée`]], 'Lille : prix publiés et estimation, taxes comprises', ['l', 'r', 'r'])}
<p>La moyenne de ${h.src('goodassur', 'Goodassur')} pour une ouverture simple à Lille se situe dans notre fourchette de jour. La fourchette de nuit de ${h.src('mesdepanneurs', 'MesDépanneurs')} recoupe la nôtre. La main-d’œuvre d’un changement de serrure, 130 euros, ne comprend pas la serrure elle-même, d’où l’écart avec le prix posé.</p>
<h2>Maisons de ville et portes anciennes</h2>
<p>Le bâti lillois compte beaucoup de maisons mitoyennes en brique, avec des portes d’entrée anciennes en bois. Leurs serrures, parfois à clé à gorges plutôt qu’à barillet, ne se changent pas comme un barillet européen : si le serrurier propose de remplacer toute la serrure, demandez si un barillet adaptable existe, ce qui coûte souvent bien moins cher.</p>
<h2>Avant d’accepter un prix à Lille</h2>
<p>Si le prix annoncé dépasse ${h.eur(j.alerte)} en journée pour une porte simple claquée, il dépasse tous les prix publiés, y compris ceux des guides qui relèvent les tarifs les plus hauts. Refusez avant le début du travail et appelez quelqu’un d’autre.</p>`;
    },
  },
  en: {
    slug: 'locksmith-lille-price',
    nav: 'Lille',
    card: 'One of the few cities with published local averages.',
    title: 'Locksmith Lille: 2026 prices for door opening and locks',
    description: 'Locksmith in Lille: 2026 price of a door opening or a cylinder, by day and at night, compared with the Lille averages published by two French price guides.',
    h1: 'Locksmith in Lille: what a call-out costs in 2026',
    intro: (h) => { const j = est(h, 'claquee_simple', 'province'); return `In Lille, a locksmith for a slammed door usually costs ${h.rng(j.bas, j.haut)} by day. Above ${h.eur(j.alerte)}, refuse.`; },
    resume: (h) => {
      const j = est(h, 'claquee_simple', 'province'), n = est(h, 'claquee_simple', 'province', 'hors');
      return `For a locksmith in Lille, the estimator gives the national price, for lack of any public measure of a regional gap in Hauts-de-France: opening a standard slammed door usually costs ${h.rng(j.bas, j.haut)} by day and ${h.rng(n.bas, n.haut)} in the evening, at night or at weekends. Two guides publish Lille-specific figures, which allows a cross-check. Goodassur finds a simple opening at around 90 euros and 130 euros of labour for a lock change, close to the bottom of our ranges. MesDépanneurs publishes 108 to 180 euros for a night or weekend job in Lille, to compare with our night range. Both sources point the same way: the Lille prices they report are well below the Paris prices published by the same guides.`;
    },
    faqs: (h) => [
      { q: 'Can a locksmith from Belgium work in Lille?', a: 'Yes, a business established in another EU country may work in France. For a job at your home it remains bound by French consumer rules: prices stated before travelling and a written quote before the work. Check its company number on the quote.' },
      { q: 'Are the prices published for Lille reliable?', a: 'They are averages declared by two websites, with no detailed method. We show them for comparison without using them in the calculation. Their value lies in agreeing: two independent sources put Lille below Paris, in the lower or middle part of the national ranges.' },
      { q: 'Is a lever lock replaced at the price of a cylinder (the part the key goes into)?', a: 'No. A lever lock has no removable cylinder: changing the combination means replacing or reworking the lock, which costs more. Some models can be adapted to take a euro cylinder. Ask the locksmith for both options, priced, before choosing, and keep the old lock’s details.' },
    ],
    body: (h) => {
      const j = est(h, 'claquee_simple', 'province'), n = est(h, 'claquee_simple', 'province', 'hors'), s = est(h, 'serrure_1pt', 'province');
      return `<h2>Locksmith prices in Lille by job</h2>
${grilleVille(h, 'Lille', 'province')}
<h2>Published Lille averages against the estimate</h2>
${h.table(['Service', 'Published average in Lille', 'National estimate'], [['Standard door opening, daytime', `${h.eur(90)} (Goodassur)`, h.rng(j.bas, j.haut)], ['Opening, night or weekend', `${h.rng(108, 180)} (MesDépanneurs)`, h.rng(n.bas, n.haut)], ['Lock change, labour', `${h.eur(130)} (Goodassur)`, `${h.rng(s.bas, s.haut)} fitted`]], 'Lille: published prices and estimate, incl. VAT', ['l', 'r', 'r'])}
<p>The ${h.src('goodassur', 'Goodassur')} average for a simple opening in Lille sits inside our daytime range. The ${h.src('mesdepanneurs', 'MesDépanneurs')} night range overlaps ours. The 130 euros of labour for a lock change excludes the lock itself, hence the gap with the fitted price.</p>
<h2>Terraced houses and old doors</h2>
<p>Much of Lille’s housing is brick terraces with old wooden front doors. Their locks, sometimes lever locks rather than cylinder locks, are not changed like a euro cylinder: if the locksmith suggests replacing the whole lock, ask whether a retrofit cylinder exists, which often costs far less.</p>
<h2>Before accepting a price in Lille</h2>
<p>If the price quoted exceeds ${h.eur(j.alerte)} by day for a standard slammed door, it is above every published price, including those of the guides that report the highest rates. Refuse before the work starts and call someone else.</p>`;
    },
  },
});
