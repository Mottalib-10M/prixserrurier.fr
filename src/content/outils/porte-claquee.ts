import { defineGuide, type Helpers } from '../../lib/guide-types';

const ex = (h: Helpers) => ({ j: h.M.estimer('claquee_simple'), n: h.M.estimer('claquee_simple', 'hors'), i: h.M.estimer('claquee_simple', 'jour', 'idf'), in: h.M.estimer('claquee_simple', 'hors', 'idf'), b: h.M.estimer('claquee_blindee'), bn: h.M.estimer('claquee_blindee', 'hors') });

export default defineGuide({
  id: 'porte-claquee',
  group: 'ouverture',
  order: 1,
  tool: 'prix',
  outil: { defaultIntervention: 'claquee_simple' },
  related: ['porte-fermee-a-cle', 'porte-blindee', 'serrurier-nuit', 'arnaque-serrurier'],
  sources: ['goodassur', 'obat', 'habitatpresto', 'mesdepanneurs', 'dgccrfFiche'],
  fr: {
    slug: 'prix-ouverture-porte-claquee',
    nav: 'Porte claquée',
    card: 'Le prix habituel d’une ouverture sans casse, de jour et de nuit.',
    title: 'Prix ouverture de porte claquée 2026 : le juste tarif',
    description: 'Prix d’une ouverture de porte claquée en 2026 : fourchette de jour et de nuit tirée de quatre guides de prix, seuil d’alerte, et pourquoi rien n’est cassé.',
    h1: 'Prix d’une ouverture de porte claquée en 2026',
    intro: 'Clés restées dedans, porte claquée sans tour de clé : voici le prix normal pour l’ouverture.',
    resume: (h) => {
      const e = ex(h);
      return `Une porte claquée est une porte fermée sans tour de clé : seul le loquet que fait bouger la poignée la retient. Le serrurier l’ouvre sans rien casser, en glissant une fine lame de plastique entre la porte et le cadre pour repousser ce loquet. L’opération prend rarement plus de quelques minutes. Les quatre guides de prix que nous avons relevés publient pour une porte simple des fourchettes qui vont de 55 à 180 euros ; leur médiane donne un prix habituel de ${h.rng(e.j.bas, e.j.haut)}, taxes comprises, en journée, déplacement compris dans la plupart des forfaits. Le soir, la nuit ou le week-end, comptez ${h.rng(e.n.bas, e.n.haut)}. Pour une porte blindée claquée, la fourchette monte à ${h.rng(e.b.bas, e.b.haut)}. Au-dessus de ${h.eur(e.j.alerte)} de jour, aucun guide ne justifie le prix.`;
    },
    faqs: (h) => [
      { q: 'Comment savoir si ma porte est claquée ou fermée à clé ?', a: `Si vous êtes sorti en tirant la porte derrière vous sans tourner la clé, elle est claquée. Si quelqu’un a donné un tour de clé, ou si la serrure se verrouille seule en fermant, comme certaines serrures 3 points (ferment en 3 endroits) automatiques, elle est fermée à clé : le prix passe alors de ${h.rng(ex(h).j.bas, ex(h).j.haut)} à la fourchette de la page ${h.lang === 'fr' ? 'porte fermée à clé' : 'locked door'}.` },
      { q: 'Faut-il changer la serrure après une porte claquée ?', a: 'Non. La porte n’était pas verrouillée, la serrure n’a pas été forcée et les clés sont toujours les vôtres, à l’intérieur. Un serrurier qui propose de percer le barillet (la pièce où entre la clé) ou de remplacer la serrure pour une porte simplement claquée doit dire pourquoi la lame de plastique ne suffit pas, et l’écrire sur le devis avant de commencer.' },
      { q: 'Combien de temps dure l’ouverture d’une porte claquée ?', a: 'Quelques minutes une fois le serrurier sur place, rarement plus d’un quart d’heure sur une porte simple. Le délai d’arrivée pèse davantage : comptez souvent trente minutes à une heure en ville. Une intervention facturée au temps passé pour une porte claquée doit donc rester modeste ; un forfait fixe, annoncé avant le déplacement, protège mieux.' },
    ],
    body: (h) => {
      const e = ex(h);
      return `<h2>Prix d’une ouverture de porte claquée : ce que publient les guides</h2>
<p>Chaque guide a sa méthode, et les écarts sont réels. ${h.src('goodassur', 'Goodassur')} publie 55 à 85 euros pour une porte simple, en moyenne nationale constatée. ${h.src('obat', 'Obat')}, éditeur de logiciels pour artisans, annonce 70 à 90 euros. ${h.src('habitatpresto', 'Habitatpresto')} donne 90 à 150 euros en journée, ${h.src('mesdepanneurs', 'MesDépanneurs')} 130 à 180 euros pour les prix de son propre réseau. Notre calcul retient le milieu des prix bas, ${h.eur(e.j.bas)}, et le milieu des prix hauts, ${h.eur(e.j.haut)}.</p>
${h.table(['Situation', 'Prix habituel', 'Refusez au-delà de'], [['Porte simple, journée', h.rng(e.j.bas, e.j.haut), h.eur(e.j.alerte)], ['Porte simple, soir, nuit ou week-end', h.rng(e.n.bas, e.n.haut), h.eur(e.n.alerte)], ['Porte simple, Paris et sa région, journée', h.rng(e.i.bas, e.i.haut), h.eur(e.i.alerte)], ['Porte simple, Paris et sa région, soir, nuit, week-end', h.rng(e.in.bas, e.in.haut), h.eur(e.in.alerte)], ['Porte blindée, journée', h.rng(e.b.bas, e.b.haut), h.eur(e.b.alerte)], ['Porte blindée, soir, nuit ou week-end', h.rng(e.bn.bas, e.bn.haut), h.eur(e.bn.alerte)]], 'Ouverture d’une porte claquée, estimation 2026, taxes comprises', ['l', 'r', 'r'])}
<h2>Pourquoi ce dépannage ne devrait jamais rien casser</h2>
<p>La fine lame de plastique vient à bout de la quasi-totalité des portes claquées. Elle échoue sur une porte équipée d’une plaque métallique qui couvre l’espace entre la porte et le cadre, ou sur une serrure qui se verrouille seule. Le serrurier passe alors par d’autres techniques : un perçage n’est presque jamais nécessaire. Le perçage du barillet n’a de sens que si la porte est réellement verrouillée.</p>
<h2>Les frais qui s’ajoutent, et ceux qui ne devraient pas</h2>
<p>La plupart des forfaits publiés incluent le déplacement et la main-d’œuvre. Quand le déplacement est facturé à part, Habitatpresto relève 30 à 40 euros en province et 50 à 60 euros dans les métropoles. Aucune pièce ne devrait apparaître sur la facture d’une simple ouverture, puisque rien n’est remplacé. Une ligne « matériel », « outillage spécial » ou « urgence » non annoncée au téléphone ni écrite sur le devis est un motif de contestation.</p>
<h2>Assurance et prix au téléphone</h2>
<p>Votre contrat d’assurance habitation peut comporter une assistance serrurerie : la page ${h.a('assurance-serrurier', 'assurance et serrurier')} explique comment le vérifier. Enfin, demandez au téléphone le prix total, déplacement compris, et faites-le confirmer par écrit sur place, comme l’exige la ${h.src('dgccrfFiche', 'répression des fraudes (DGCCRF)')}.</p>`;
    },
  },
  en: {
    slug: 'slammed-door-opening-price',
    nav: 'Slammed door',
    card: 'The usual price of a damage-free opening, day and night.',
    title: 'Slammed door opening price in France 2026: fair rate',
    description: 'What opening a slammed door costs in France in 2026: day and night ranges from four price guides, a warning threshold, and why it should open without damage.',
    h1: 'Price of opening a slammed door in France in 2026',
    intro: 'Keys left inside, door slammed without turning the key: here is the normal price for opening it in France.',
    resume: (h) => {
      const e = ex(h);
      return `A slammed door is a door shut without turning the key: only the catch the handle moves holds it. A locksmith opens it without breaking anything by sliding a thin flexible plastic strip between door and frame to push that bolt back. It rarely takes more than a few minutes. The four French price guides we checked publish ranges for a standard door running from 55 to 180 euros; their median gives a usual price of ${h.rng(e.j.bas, e.j.haut)} including VAT during the day, with the call-out included in most flat rates. In the evening, at night or at weekends, expect ${h.rng(e.n.bas, e.n.haut)}. For a slammed armoured door the range rises to ${h.rng(e.b.bas, e.b.haut)}. Above ${h.eur(e.j.alerte)} by day, no guide supports the price.`;
    },
    faqs: (h) => [
      { q: 'How do I tell a slammed door from a locked one?', a: `If you left by pulling the door shut without turning the key, it is slammed. If someone turned the key, or the lock bolts itself when the door closes, as some automatic 3-point locks (bolting in 3 places) do, it is locked: the price then moves from ${h.rng(ex(h).j.bas, ex(h).j.haut)} to the range on the locked door page.` },
      { q: 'Does the lock need replacing after a slammed door?', a: 'No. The door was not locked, the lock was not forced and the keys are still yours, inside. A locksmith who suggests drilling the cylinder (the part the key goes into) or replacing the lock on a door that only slammed must explain why the plastic strip will not work, and write it on the quote before starting.' },
      { q: 'How long does opening a slammed door take?', a: 'A few minutes once the locksmith is there, rarely more than a quarter of an hour on a standard door. Arrival time matters more: often thirty minutes to an hour in a city. A job billed by time spent for a slammed door should therefore stay modest; a fixed flat rate, stated before the call-out, protects you better.' },
    ],
    body: (h) => {
      const e = ex(h);
      return `<h2>Slammed door opening price: what the guides publish</h2>
<p>Each guide has its own method and the gaps are real. ${h.src('goodassur', 'Goodassur')} publishes 55 to 85 euros for a standard door, as an observed national average. ${h.src('obat', 'Obat')}, which makes software for tradespeople, says 70 to 90 euros. ${h.src('habitatpresto', 'Habitatpresto')} gives 90 to 150 euros by day, ${h.src('mesdepanneurs', 'MesDépanneurs')} 130 to 180 euros for its own network’s prices. The estimator takes the median of the low ends, ${h.eur(e.j.bas)}, and of the high ends, ${h.eur(e.j.haut)}.</p>
${h.table(['Situation', 'Usual price', 'Refuse above'], [['Standard door, daytime', h.rng(e.j.bas, e.j.haut), h.eur(e.j.alerte)], ['Standard door, evening, night or weekend', h.rng(e.n.bas, e.n.haut), h.eur(e.n.alerte)], ['Standard door, Paris region, daytime', h.rng(e.i.bas, e.i.haut), h.eur(e.i.alerte)], ['Standard door, Paris region, evening, night, weekend', h.rng(e.in.bas, e.in.haut), h.eur(e.in.alerte)], ['Armoured door, daytime', h.rng(e.b.bas, e.b.haut), h.eur(e.b.alerte)], ['Armoured door, evening, night or weekend', h.rng(e.bn.bas, e.bn.haut), h.eur(e.bn.alerte)]], 'Opening a slammed door in France, 2026 estimate incl. VAT', ['l', 'r', 'r'])}
<h2>Why this call-out should never break anything</h2>
<p>The plastic strip beats almost every slammed door. It fails on a door fitted with a metal plate covering the gap between door and frame, or on a lock that locks itself. The locksmith then uses other techniques: drilling is almost never needed. Drilling the cylinder only makes sense when the door is actually locked.</p>
<h2>Extra charges, and the ones that should not appear</h2>
<p>Most published flat rates include the call-out and the labour. Where the call-out is billed separately, Habitatpresto finds 30 to 40 euros outside big cities and 50 to 60 euros in them. No part should appear on the bill for a simple opening, since nothing is replaced. A “materials”, “special tools” or “emergency” line that was not mentioned on the phone or written on the quote is grounds for a dispute.</p>
<h2>Insurance and the price on the phone</h2>
<p>Your home insurance may include locksmith assistance: the page on ${h.a('assurance-serrurier', 'insurance and locksmiths')} explains how to check. Finally, ask for the total price on the phone, call-out included, and have it confirmed in writing on site, as the ${h.src('dgccrfFiche', 'fraud and consumer office (DGCCRF)')} requires.</p>`;
    },
  },
});
