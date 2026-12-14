import { defineGuide } from '../../lib/guide-types';
import { grilleVille, est } from '../../lib/ville';

export default defineGuide({
  id: 'paris',
  group: 'villes',
  order: 1,
  tool: 'prix',
  outil: { defaultVille: 'paris' },
  related: ['serrurier-nuit', 'arnaque-serrurier', 'porte-claquee', 'devis-serrurier'],
  sources: ['inseePrix', 'goodassur', 'mesdepanneurs', 'habitatpresto'],
  fr: {
    slug: 'serrurier-paris-prix',
    nav: 'Paris',
    card: 'Les prix parisiens, plus élevés : de combien, et pourquoi.',
    title: 'Serrurier Paris : prix 2026 d’une ouverture de porte',
    description: 'Serrurier à Paris : prix 2026 d’une ouverture de porte ou d’un cylindre, de jour et de nuit, avec l’écart des prix parisiens mesuré par l’Insee en 2022.',
    h1: 'Serrurier à Paris : le prix d’une intervention en 2026',
    intro: (h) => { const j = est(h, 'claquee_simple', 'idf'); return `À Paris, un serrurier pour une porte claquée coûte en général ${h.rng(j.bas, j.haut)} en journée. Au-delà de ${h.eur(j.alerte)}, refusez.`; },
    resume: (h) => {
      const j = est(h, 'claquee_simple', 'idf'), n = est(h, 'claquee_simple', 'idf', 'hors'), p = est(h, 'claquee_simple', 'province');
      return `À Paris, une ouverture de porte simple claquée coûte couramment ${h.rng(j.bas, j.haut)} en journée, contre ${h.rng(p.bas, p.haut)} hors Paris et sa région, et ${h.rng(n.bas, n.haut)} le soir, la nuit ou le week-end. Au-delà de ${h.eur(j.alerte)} en journée et de ${h.eur(n.alerte)} la nuit, refusez : la plupart des guides restent en dessous. L’écart avec le reste de la France tient surtout au stationnement, aux temps de trajet et à la concurrence des plateformes nationales, très présentes sur les recherches « serrurier Paris ». Ce sont aussi ces recherches que la répression des fraudes (DGCCRF) signale comme la porte d’entrée des abus. Avant d’accepter, demandez au téléphone le prix total, déplacement et stationnement compris, puis exigez un devis écrit sur place, avant que la porte soit touchée. D’où viennent ces prix, et pourquoi certains sites affichent plus pour Paris : c’est détaillé plus bas.`;
    },
    faqs: (h) => [
      { q: 'Le stationnement peut-il être facturé par un serrurier à Paris ?', a: 'Seulement s’il a été annoncé avant l’intervention et figure sur le devis, comme tout frais annexe. Une ligne « stationnement » ou « frais de zone » découverte sur la facture, sans avoir été mentionnée au téléphone ni écrite sur le devis, se conteste.' },
      { q: 'Certains sites annoncent plus pour Paris : pourquoi notre fourchette est plus basse ?', a: `Parce qu’elles mêlent souvent journée et urgence, et portes simples et blindées, nombreuses dans les immeubles parisiens. Notre calcul sépare ces cas, et ne retient l’écart parisien que dans la mesure où l’Insee le mesure. Pour une porte blindée fermée à clé en journée à Paris, il donne, en journée, ${h.rng(est(h, 'fermee_blindee', 'idf').bas, est(h, 'fermee_blindee', 'idf').haut)}.` },
      { q: 'Un serrurier peut-il venir rapidement partout dans Paris ?', a: 'En journée, la circulation et le stationnement allongent souvent le délai, surtout dans le centre. Un délai annoncé très court par une plateforme ne garantit rien. Demandez l’heure d’arrivée et notez-la : un retard important sans prévenir est un argument si le déplacement est facturé au prix fort.' },
    ],
    body: (h) => `<h2>Prix d’un serrurier à Paris par intervention</h2>
${grilleVille(h, 'Paris', 'idf')}
<h2>L’écart parisien, mesuré plutôt que supposé</h2>
<p>L’${h.src('inseePrix', 'Insee')} (l’institut officiel des statistiques) compare chaque année le niveau des prix entre régions. En 2022, Paris et sa région ressortait 7 % au-dessus du reste de la métropole. Nous appliquons ces 7 % à toutes les interventions, faute de mesure propre à la serrurerie. Les moyennes de ${h.src('goodassur', 'Goodassur')}, 150 euros l’ouverture simple et 300 euros de main-d’œuvre pour un changement de serrure, et de ${h.src('mesdepanneurs', 'MesDépanneurs')}, 180 à 300 euros en urgence, sont montrées à titre de comparaison : certains sites affichent donc jusqu’à 150 euros pour une porte claquée à Paris, sous notre seuil de refus en journée.</p>
<h2>Le déplacement dans une métropole</h2>
<p>Quand il est facturé à part, ${h.src('habitatpresto', 'Habitatpresto')} relève 50 à 60 euros de déplacement dans les grandes métropoles, contre 30 à 40 euros ailleurs. Demandez s’il est inclus dans le forfait annoncé : c’est la première source d’écart entre le prix entendu au téléphone et la facture.</p>
<h2>Immeubles parisiens : digicode, gardien, double porte</h2>
<p>Dans un immeuble, le gardien ou le syndic détient parfois un passe ou un double des clés de la porte de l’immeuble, rarement celles des appartements. Pensez à indiquer au serrurier le digicode et l’étage : une intervention retardée par l’accès peut gonfler la facture si elle est comptée au temps passé.</p>`,
  },
  en: {
    slug: 'locksmith-paris-price',
    nav: 'Paris',
    card: 'Paris prices are higher: by how much, and why.',
    title: 'Locksmith Paris: 2026 price of a door opening and lock',
    description: 'Locksmith in Paris: 2026 price of a door opening or a cylinder, by day and at night, with the Paris price gap measured by Insee, the statistics office.',
    h1: 'Locksmith in Paris: what a call-out costs in 2026',
    intro: (h) => { const j = est(h, 'claquee_simple', 'idf'); return `In Paris, a locksmith for a slammed door usually costs ${h.rng(j.bas, j.haut)} by day. Above ${h.eur(j.alerte)}, refuse.`; },
    resume: (h) => {
      const j = est(h, 'claquee_simple', 'idf'), n = est(h, 'claquee_simple', 'idf', 'hors'), p = est(h, 'claquee_simple', 'province');
      return `In Paris, opening a standard slammed door usually costs ${h.rng(j.bas, j.haut)} by day, against ${h.rng(p.bas, p.haut)} outside the Paris region, and ${h.rng(n.bas, n.haut)} in the evening, at night or at weekends. Above ${h.eur(j.alerte)} by day and ${h.eur(n.alerte)} at night, refuse: most guides stay below it. The gap with the rest of France comes mainly from parking, travel times and competition from national platforms, which dominate searches for a locksmith in Paris. Those same searches are what the French consumer authority (DGCCRF) flags as the way in for abuse. Before agreeing, ask on the phone for the total price, call-out and parking included, then insist on a written quote on site before the door is touched. Where these prices come from, and why some sites show more for Paris, is set out below.`;
    },
    faqs: (h) => [
      { q: 'Can a Paris locksmith charge for parking?', a: 'Only if it was announced before the job and appears on the quote, like any extra cost. A “parking” or “zone” line found on the bill, never mentioned on the phone or written on the quote, can be disputed, in writing.' },
      { q: 'Some sites quote more for Paris: why is our range lower?', a: `Because they often mix daytime and emergency jobs, and standard and armoured doors, which are common in Paris buildings. The estimator separates these cases. For a locked armoured door by day in Paris it gives, as a usual range, ${h.rng(est(h, 'fermee_blindee', 'idf').bas, est(h, 'fermee_blindee', 'idf').haut)}.` },
      { q: 'Can a locksmith get anywhere in Paris quickly?', a: 'By day, traffic and parking often lengthen the wait, especially in the centre. A very short arrival time promised by a platform guarantees nothing. Ask for the arrival time and note it: a long unannounced delay is an argument if the call-out is charged at full price.' },
    ],
    body: (h) => `<h2>Locksmith prices in Paris by job</h2>
${grilleVille(h, 'Paris', 'idf')}
<h2>The Paris gap, measured rather than assumed</h2>
<p>${h.src('inseePrix', 'Insee')} compares price levels between French regions. In 2022 the Paris region came out 7% above the rest of mainland France. We apply that factor to every job, for lack of a measure specific to locksmiths. The averages from ${h.src('goodassur', 'Goodassur')}, 150 euros for a simple opening and 300 euros of labour for a lock change, and from ${h.src('mesdepanneurs', 'MesDépanneurs')}, 180 to 300 euros in an emergency, are shown for comparison: some sites therefore show up to 150 euros for a slammed door in Paris, below our daytime refusal threshold.</p>
<h2>The call-out charge in a big city</h2>
<p>Where it is billed separately, ${h.src('habitatpresto', 'Habitatpresto')} finds 50 to 60 euros for travel in big cities, against 30 to 40 euros elsewhere. Ask whether it is included in the flat rate you are quoted: it is the first source of gaps between the price heard on the phone and the bill.</p>
<h2>Paris buildings: door codes, caretakers, double doors</h2>
<p>In a building, the caretaker (gardien) or managing agent sometimes holds a pass or spare key to the street door, rarely to the flats. Give the locksmith the door code and the floor: a job delayed by access can inflate the bill if it is charged by the time spent.</p>`,
  },
});
