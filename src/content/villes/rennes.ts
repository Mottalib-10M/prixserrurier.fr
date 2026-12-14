import { defineGuide } from '../../lib/guide-types';
import { grilleVille, est } from '../../lib/ville';

export default defineGuide({
  id: 'rennes',
  group: 'villes',
  order: 11,
  tool: 'prix',
  outil: { defaultVille: 'rennes' },
  related: ['devis-serrurier', 'arnaque-serrurier', 'nantes', 'porte-claquee'],
  sources: ['incDevis', 'dgccrfFiche', 'signalConso'],
  fr: {
    slug: 'serrurier-rennes-prix',
    nav: 'Rennes',
    card: 'Le devis en quatre contrôles, avant de laisser commencer.',
    title: 'Serrurier Rennes : prix 2026 et devis à vérifier sur place',
    description: 'Serrurier à Rennes : prix 2026 d’une ouverture de porte ou d’un cylindre, de jour et de nuit, et les quatre contrôles à faire sur le devis avant le travail.',
    h1: 'Serrurier à Rennes : prix d’une intervention en 2026',
    intro: (h) => { const j = est(h, 'claquee_simple', 'province'); return `À Rennes, un serrurier pour une porte claquée coûte en général ${h.rng(j.bas, j.haut)} en journée. Au-delà de ${h.eur(j.alerte)}, refusez.`; },
    resume: (h) => {
      const j = est(h, 'claquee_simple', 'province'), f = est(h, 'fermee_simple', 'province');
      return `Pour un serrurier à Rennes, notre calcul applique les prix nationaux, faute de mesure publique d’un écart propre à la Bretagne. Une ouverture de porte simple claquée coûte couramment ${h.rng(j.bas, j.haut)} en journée, une porte fermée à clé ${h.rng(f.bas, f.haut)}. Ces chiffres servent surtout au moment critique : quand le professionnel, sur le palier, présente son devis. Quatre contrôles suffisent. Le total est-il toutes taxes comprises, déplacement inclus ? Chaque ligne a-t-elle un prix, plutôt qu’un forfait global ? L’entreprise est-elle identifiée par son nom et son immatriculation ? Le total est-il dans la fourchette courante, ou au moins sous le montant « refusez au-delà de » ? Si l’une des réponses est non, vous pouvez refuser : rien n’est dû pour un travail non commencé, hors déplacement annoncé.`;
    },
    faqs: (h) => [
      { q: 'Puis-je photographier le devis avant de signer ?', a: 'Oui, et c’est recommandé : vous gardez une trace même si l’exemplaire remis se perd. Le professionnel doit de toute façon vous laisser un exemplaire du devis signé. Une photo de la facture, du véhicule et de la carte professionnelle complète le dossier en cas de contestation.' },
      { q: 'Le serrurier peut-il commencer avant que je signe ?', a: 'Il ne devrait pas : le devis doit être remis avant l’exécution du travail. S’il commence sans votre accord écrit, vous n’êtes engagé sur aucun prix précis, ce qui complique les deux côtés. Demandez-lui d’arrêter le temps de lire et de signer.' },
      { q: 'Le serrurier doit-il remettre une facture en plus du devis ?', a: 'Oui, une note ou facture est due pour toute prestation de service d’un certain montant, et vous pouvez toujours la demander. Elle doit reprendre le détail du devis. Comparez-les ligne par ligne : toute ligne nouvelle sur la facture doit correspondre à un accord écrit donné pendant l’intervention.' },
    ],
    body: (h) => {
      const j = est(h, 'claquee_simple', 'province');
      return `<h2>Prix d’un serrurier à Rennes par intervention</h2>
${grilleVille(h, 'Rennes', 'province')}
<h2>Les quatre contrôles du devis sur le palier</h2>
${h.table(['Contrôle', 'Ce qu’il faut voir', 'Si ça manque'], [['Total', 'Montant taxes comprises, déplacement compris', 'Demander le total écrit'], ['Détail', 'Une ligne par prestation et par pièce', 'Refuser le forfait global'], ['Identité', 'Nom, adresse, immatriculation', 'Ne pas signer'], ['Niveau', `Sous ${h.eur(j.alerte)} pour une porte simple claquée`, 'Refuser et rappeler un autre']], 'Devis serrurier : vérification rapide', ['l', 'l', 'l'])}
<p>La liste complète des mentions figure dans la ${h.src('dgccrfFiche', 'fiche de la répression des fraudes (DGCCRF)')} et dans celle de ${h.src('incDevis', 'l’INC')} ; l’outil de la page ${h.a('devis-serrurier', 'devis serrurier')} permet de les cocher une à une.</p>
<h2>Signer engage les deux parties</h2>
<p>Une fois signé, le devis fixe le prix. Le serrurier ne peut pas facturer davantage sans un nouvel accord écrit, même s’il découvre une difficulté. Inversement, vous devez le prix convenu, même si l’ouverture a pris moins de temps que prévu. D’où l’importance de lire avant de signer.</p>
<h2>En cas de désaccord</h2>
<p>Payez par carte ou chèque, jamais plus que le devis signé s’il y en a un, gardez la facture, puis contestez si le prix vous paraît abusif. Contestez par écrit. Signalez l’entreprise sur ${h.src('signalConso', 'SignalConso')} (le site de l’État pour signaler une entreprise) si le devis manquait ou a été dépassé. Un conciliateur de justice (gratuit, nommé par la justice, il aide à trouver un accord) peut ensuite intervenir.</p>`;
    },
  },
  en: {
    slug: 'locksmith-rennes-price',
    nav: 'Rennes',
    card: 'The quote in four checks, before letting work start.',
    title: 'Locksmith Rennes: 2026 prices and the quote to check on site',
    description: 'Locksmith in Rennes: 2026 price of a door opening or a cylinder, by day and at night, and the four checks to run on the quote before the work starts in France.',
    h1: 'Locksmith in Rennes: what a call-out costs in 2026',
    intro: (h) => { const j = est(h, 'claquee_simple', 'province'); return `In Rennes, a locksmith for a slammed door usually costs ${h.rng(j.bas, j.haut)} by day. Above ${h.eur(j.alerte)}, refuse.`; },
    resume: (h) => {
      const j = est(h, 'claquee_simple', 'province'), f = est(h, 'fermee_simple', 'province');
      return `For a locksmith in Rennes, the estimator applies national prices, for lack of a public measure of a gap specific to Brittany. Opening a standard slammed door usually costs ${h.rng(j.bas, j.haut)} by day, a locked door ${h.rng(f.bas, f.haut)}. These figures matter most at the critical moment: when the locksmith, on your doorstep, presents the quote. Four checks are enough. Is the total including VAT, call-out included? Does each line have a price, rather than one global flat rate? Is the business identified by name and registration number? Is the total within the usual range, or at least below the “refuse above” amount? If any answer is no, you can refuse: nothing is owed for work not started, apart from a call-out charge stated in advance.`;
    },
    faqs: (h) => [
      { q: 'Can I photograph the quote before signing?', a: 'Yes, and it is a good idea: you keep a record even if your copy goes missing. The locksmith must leave you a copy of the signed quote anyway. A photo of the invoice, the van and the trade card completes the file if there is a dispute.' },
      { q: 'Can the locksmith start before I sign?', a: 'They should not: the quote must be handed over before the work is done. If they start without your written agreement, you are not bound to any precise price, which complicates things on both sides. Ask them to stop while you read and sign.' },
      { q: 'Must the locksmith give an invoice as well as the quote?', a: 'Yes, a bill or invoice is due for any service above a certain amount, and you can always ask for one. It must repeat the detail of the quote. Compare them line by line: any new line on the invoice must match a written agreement given during the job.' },
    ],
    body: (h) => {
      const j = est(h, 'claquee_simple', 'province');
      return `<h2>Locksmith prices in Rennes by job</h2>
${grilleVille(h, 'Rennes', 'province')}
<h2>The four doorstep checks on the quote</h2>
${h.table(['Check', 'What to look for', 'If it is missing'], [['Total', 'Amount incl. VAT, call-out included', 'Ask for the total in writing'], ['Detail', 'One line per task and per part', 'Refuse a single flat rate'], ['Identity', 'Name, address, registration number', 'Do not sign'], ['Level', `Under ${h.eur(j.alerte)} for a standard slammed door`, 'Refuse and call someone else']], 'Locksmith quote: quick check', ['l', 'l', 'l'])}
<p>The full list of items is in the ${h.src('dgccrfFiche', 'fraud and consumer office (DGCCRF) guidance')} and from ${h.src('incDevis', 'the INC')}; the tool on the ${h.a('devis-serrurier', 'locksmith quote')} page lets you tick them one by one.</p>
<h2>Signing binds both sides</h2>
<p>Once signed, the quote fixes the price. The locksmith cannot charge more without a new written agreement, even if they hit a snag. Conversely, you owe the agreed price even if the opening took less time than expected. Hence the importance of reading before signing.</p>
<h2>If you disagree</h2>
<p>Pay by card or cheque, never more than the signed quote if there is one, keep the invoice, then dispute it if the price seems abusive. Dispute it in writing. Report the business on ${h.src('signalConso', 'SignalConso')} if the quote was missing or exceeded. A court conciliator, free of charge, can then try to reach an agreement.</p>`;
    },
  },
});
