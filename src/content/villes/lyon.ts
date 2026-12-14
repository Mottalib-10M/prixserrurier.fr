import { defineGuide } from '../../lib/guide-types';
import { grilleVille, est } from '../../lib/ville';

export default defineGuide({
  id: 'lyon',
  group: 'villes',
  order: 3,
  tool: 'prix',
  outil: { defaultVille: 'lyon' },
  related: ['porte-claquee', 'devis-serrurier', 'serrurier-nuit', 'paris'],
  sources: ['habitatpresto', 'goodassur', 'obat', 'mesdepanneurs'],
  fr: {
    slug: 'serrurier-lyon-prix',
    nav: 'Lyon',
    card: 'Forfait tout compris ou déplacement à part : bien comparer.',
    title: 'Serrurier Lyon : prix 2026, forfait et frais de déplacement',
    description: 'Serrurier à Lyon : prix 2026 d’une ouverture de porte ou d’un cylindre, de jour et de nuit, et comparer un forfait tout compris et un déplacement à part.',
    h1: 'Serrurier à Lyon : prix et frais de déplacement en 2026',
    intro: (h) => { const j = est(h, 'claquee_simple', 'province'); return `À Lyon, un serrurier pour une porte claquée coûte en général ${h.rng(j.bas, j.haut)} en journée. Au-delà de ${h.eur(j.alerte)}, refusez.`; },
    resume: (h) => {
      const j = est(h, 'claquee_simple', 'province'), c = est(h, 'cylindre', 'province');
      return `Pour un serrurier à Lyon, notre calcul applique les prix nationaux : aucune source publique ne mesure un écart propre à la métropole lyonnaise. Une ouverture de porte simple claquée coûte couramment ${h.rng(j.bas, j.haut)} en journée et un changement de barillet (la pièce où entre la clé) standard ${h.rng(c.bas, c.haut)}, fourniture et pose comprises. Ces fourchettes viennent de forfaits qui incluent le plus souvent le déplacement. Or certains professionnels annoncent un prix d’ouverture bas et facturent le déplacement à part : Habitatpresto relève 50 à 60 euros de déplacement dans les grandes métropoles, une catégorie dont Lyon fait partie. Un « 69 euros l’ouverture » peut donc finir à plus de 120 euros. La seule comparaison valable porte sur le total toutes taxes comprises, déplacement inclus, tel qu’il figurera sur le devis.`;
    },
    faqs: (h) => [
      { q: 'Le déplacement est-il dû si je refuse le devis ?', a: 'Oui, s’il a été annoncé avant que le serrurier se déplace : le professionnel peut facturer le déplacement et, s’il est payant, le devis. S’il ne l’a pas annoncé, vous pouvez contester. D’où l’intérêt de demander au téléphone le montant exact du déplacement et s’il reste dû en cas de refus.' },
      { q: 'Un serrurier peut-il facturer à l’heure plutôt qu’au forfait ?', a: 'Oui, s’il a affiché ou annoncé son taux horaire avant d’intervenir. Pour une ouverture courante, le forfait protège mieux le client : il ne dépend pas de la durée. Si un taux horaire vous est proposé, demandez une estimation du temps et faites-la écrire sur le devis.' },
      { q: 'Le prix annoncé peut-il changer selon l’arrondissement lyonnais ?', a: 'Un forfait annoncé ne devrait pas varier d’un quartier à l’autre de la ville. Seul le déplacement peut différer si l’entreprise est installée loin, et il doit alors être annoncé avant de partir. Un supplément de zone découvert sur la facture, non mentionné au téléphone ni sur le devis, n’est pas dû.' },
    ],
    body: (h) => {
      const j = est(h, 'claquee_simple', 'province');
      return `<h2>Prix d’un serrurier à Lyon par intervention</h2>
${grilleVille(h, 'Lyon', 'province')}
<h2>Forfait tout compris contre prix d’appel</h2>
${h.table(['Offre annoncée', 'Déplacement', 'Total réel'], [['Ouverture 69 € « hors frais »', `${h.rng(50, 60)} en métropole`, h.rng(119, 129)], ['Ouverture 110 € tout compris', 'inclus', h.eur(110)]], 'Exemple de comparaison, montants taxes comprises', ['l', 'r', 'r'])}
<p>Dans cet exemple, l’offre la plus basse au téléphone est la plus chère à la fin. Les forfaits publiés par ${h.src('goodassur', 'Goodassur')}, ${h.src('obat', 'Obat')} et ${h.src('mesdepanneurs', 'MesDépanneurs')} sont présentés comme des prix d’intervention complets ; le déplacement séparé vient de ${h.src('habitatpresto', 'Habitatpresto')}.</p>
<h2>Ce qu’il faut demander au téléphone</h2>
<ul>
<li>Le prix total de l’ouverture, taxes et déplacement compris.</li>
<li>Si le déplacement reste dû en cas de refus du devis, et combien.</li>
<li>Si un supplément s’applique à l’heure d’arrivée prévue.</li>
</ul>
<p>Un professionnel sérieux répond à ces trois questions en une minute. Si le total annoncé pour une porte simple claquée dépasse ${h.eur(j.alerte)} en journée, il dépasse tous les prix publiés.</p>
<h2>Après l’intervention</h2>
<p>Comparez la facture au devis ligne par ligne : chaque ajout doit avoir été accepté par écrit. Une ligne « frais de dossier » ou « intervention d’urgence » absente du devis n’est pas due.</p>`;
    },
  },
  en: {
    slug: 'locksmith-lyon-price',
    nav: 'Lyon',
    card: 'All-in flat rate or separate call-out: comparing properly.',
    title: 'Locksmith Lyon: 2026 prices, flat rates and call-out fees',
    description: 'Locksmith in Lyon: 2026 price of a door opening or a cylinder, by day and at night, and how to compare an all-in flat rate with a separate call-out charge.',
    h1: 'Locksmith in Lyon: prices and call-out charges in 2026',
    intro: (h) => { const j = est(h, 'claquee_simple', 'province'); return `In Lyon, a locksmith for a slammed door usually costs ${h.rng(j.bas, j.haut)} by day. Above ${h.eur(j.alerte)}, refuse.`; },
    resume: (h) => {
      const j = est(h, 'claquee_simple', 'province'), c = est(h, 'cylindre', 'province');
      return `For a locksmith in Lyon, the estimator applies national prices: no public source measures a gap specific to the Lyon area. Opening a standard slammed door usually costs ${h.rng(j.bas, j.haut)} by day and replacing a standard cylinder (the part the key goes into) ${h.rng(c.bas, c.haut)}, supplied and fitted. These ranges come from flat rates that mostly include the call-out. Yet some firms quote a low opening price and bill the call-out separately: Habitatpresto finds 50 to 60 euros for travel in big cities, a category that includes Lyon. An “opening for 69 euros” can therefore end up above 120 euros. The only valid comparison is the total including VAT and call-out, as it will appear on the quote. Ask for that single figure before the locksmith sets off.`;
    },
    faqs: (h) => [
      { q: 'Do I owe the call-out if I refuse the quote?', a: 'Yes, if it was stated before the locksmith set off: they can bill the call-out and, if it is charged, the quote. If it was not stated, you can dispute it. Hence the point of asking on the phone for the exact call-out charge and whether it is due if you refuse.' },
      { q: 'Can a locksmith charge by the hour instead of a flat rate?', a: 'Yes, if the hourly rate was displayed or stated before the job. For an everyday opening, a flat rate protects the customer better: it does not depend on time taken. If you are offered an hourly rate, ask for a time estimate and have it written on the quote.' },
      { q: 'Can the quoted price change by Lyon district?', a: 'A stated flat rate should not vary from one part of the city to another. Only the call-out charge may differ if the business is based far away, and it must then be stated before setting off. A zone supplement found on the bill, not mentioned on the phone or the quote, is not owed.' },
    ],
    body: (h) => {
      const j = est(h, 'claquee_simple', 'province');
      return `<h2>Locksmith prices in Lyon by job</h2>
${grilleVille(h, 'Lyon', 'province')}
<h2>All-in flat rate against a teaser price</h2>
${h.table(['Offer quoted', 'Call-out', 'Real total'], [['Opening €69 “excl. charges”', `${h.rng(50, 60)} in a big city`, h.rng(119, 129)], ['Opening €110 all-in', 'included', h.eur(110)]], 'Example comparison, amounts incl. VAT', ['l', 'r', 'r'])}
<p>In this example the lowest offer on the phone is the dearest in the end. The flat rates published by ${h.src('goodassur', 'Goodassur')}, ${h.src('obat', 'Obat')} and ${h.src('mesdepanneurs', 'MesDépanneurs')} are presented as complete job prices; the separate call-out figure comes from ${h.src('habitatpresto', 'Habitatpresto')}.</p>
<h2>What to ask on the phone</h2>
<ul>
<li>The total price including VAT for the opening, call-out included.</li>
<li>Whether the call-out is still due if you refuse the quote, and how much.</li>
<li>Whether a surcharge applies at the expected arrival time.</li>
</ul>
<p>A reputable firm answers these three questions in a minute. If the total quoted for a standard slammed door exceeds ${h.eur(j.alerte)} by day, it is above every published price.</p>
<h2>After the job</h2>
<p>Compare the invoice with the quote line by line: every addition must have been agreed in writing. An “admin fee” or “emergency call-out” line missing from the quote is not owed.</p>`;
    },
  },
});
