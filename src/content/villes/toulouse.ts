import { defineGuide } from '../../lib/guide-types';
import { grilleVille, est } from '../../lib/ville';

export default defineGuide({
  id: 'toulouse',
  group: 'villes',
  order: 4,
  tool: 'prix',
  outil: { defaultVille: 'toulouse' },
  related: ['porte-claquee', 'porte-fermee-a-cle', 'changement-cylindre', 'bordeaux'],
  sources: ['habitatpresto', 'mesdepanneurs', 'goodassur'],
  fr: {
    slug: 'serrurier-toulouse-prix',
    nav: 'Toulouse',
    card: 'Porte claquée ou fermée à clé : le détail qui double le prix.',
    title: 'Serrurier Toulouse : prix 2026, porte claquée ou fermée',
    description: 'Serrurier à Toulouse : prix 2026 d’une ouverture de porte claquée ou fermée à clé, de jour et de nuit, et pourquoi ce simple détail double la facture.',
    h1: 'Serrurier à Toulouse : prix d’une ouverture en 2026',
    intro: (h) => { const j = est(h, 'claquee_simple', 'province'); return `À Toulouse, un serrurier pour une porte claquée coûte en général ${h.rng(j.bas, j.haut)} en journée. Au-delà de ${h.eur(j.alerte)}, refusez.`; },
    resume: (h) => {
      const c = est(h, 'claquee_simple', 'province'), f = est(h, 'fermee_simple', 'province'), cy = est(h, 'cylindre', 'province');
      return `À Toulouse, notre calcul applique les prix nationaux, faute de mesure publique d’un écart local. La distinction qui pèse le plus sur la facture n’est pas la ville mais l’état de la porte. Claquée, c’est-à-dire refermée sans tour de clé, elle s’ouvre sans casse en quelques minutes : ${h.rng(c.bas, c.haut)} en journée. Fermée à clé, le serrurier doit crocheter ou percer le barillet (la pièce où entre la clé) : ${h.rng(f.bas, f.haut)}, et s’il perce, un barillet neuf à ${h.rng(cy.bas, cy.haut)} s’ajoute. Dire « fermée » pour une porte simplement claquée fait monter le devis sans raison ; dire « claquée » pour une porte verrouillée expose à une mauvaise surprise sur place. En cas de doute, décrivez ce que vous avez fait en sortant : avez-vous tourné la clé ?`;
    },
    faqs: (h) => [
      { q: 'Ma serrure se verrouille seule en fermant : porte claquée ou fermée ?', a: 'Fermée. Certaines serrures multipoints automatiques sortent leurs verrous dès que la porte se referme, sans tour de clé. Pour le serrurier, c’est une porte verrouillée, et le prix est celui d’une porte fermée à clé. Signalez-le au téléphone pour obtenir un prix juste dès le départ.' },
      { q: 'Le serrurier peut-il changer de prix une fois sur place ?', a: 'Seulement par un nouveau devis, que vous acceptez ou non, si la situation diffère de ce qui a été décrit au téléphone : une porte annoncée claquée qui s’avère verrouillée, par exemple. Sans erreur de votre part, le prix annoncé doit rester le même.' },
      { q: 'Le serrurier doit-il essayer la méthode sans casse avant de percer ?', a: 'C’est la pratique d’un professionnel sérieux : crochetage ou autre technique non destructive d’abord, perçage seulement en cas d’échec. Rien ne l’impose par écrit, mais un perçage immédiat sur une porte simple, sans explication, est un signal d’alarme. Demandez avant le début du travail quelle méthode sera tentée.' },
    ],
    body: (h) => {
      const c = est(h, 'claquee_simple', 'province'), f = est(h, 'fermee_simple', 'province');
      return `<h2>Prix d’un serrurier à Toulouse par intervention</h2>
${grilleVille(h, 'Toulouse', 'province')}
<h2>Pourquoi une porte verrouillée coûte le double</h2>
<p>Une porte claquée n’est retenue que par le loquet que fait bouger la poignée, qui se repousse avec une fine lame de plastique glissée le long de la porte. Une porte verrouillée est retenue par le verrou que fait sortir la clé. Il faut alors manipuler la serrure pièce par pièce, ou percer le barillet. Le temps passé, le risque d’échec et la pièce à remplacer expliquent l’écart entre ${h.rng(c.bas, c.haut)} et ${h.rng(f.bas, f.haut)}.</p>
<p>Les fourchettes viennent de ${h.src('goodassur', 'Goodassur')}, ${h.src('habitatpresto', 'Habitatpresto')} et ${h.src('mesdepanneurs', 'MesDépanneurs')}, qui distinguent toutes les deux situations.</p>
<h2>Bien décrire la porte au téléphone</h2>
<ul>
<li>Claquée ou verrouillée, et si la serrure se verrouille seule.</li>
<li>Porte simple ou blindée, et le nombre de points de fermeture visibles sur la tranche.</li>
<li>Si une clé est cassée dans la serrure, ce qui change la méthode.</li>
</ul>
<p>Une description exacte permet au serrurier d’annoncer le bon prix, et à vous de le comparer au montant à refuser : au-delà de ${h.eur(f.alerte)} en journée pour une porte simple verrouillée.</p>
<h2>Si la porte est claquée, refusez le perçage</h2>
<p>Un serrurier qui veut percer le barillet d’une porte claquée doit expliquer pourquoi la méthode sans casse ne fonctionne pas. Le perçage d’une porte claquée est l’un des procédés relevés dans les litiges : il transforme une intervention courte en remplacement payant.</p>`;
    },
  },
  en: {
    slug: 'locksmith-toulouse-price',
    nav: 'Toulouse',
    card: 'Slammed or locked: the detail that doubles the price.',
    title: 'Locksmith Toulouse: 2026 prices, slammed or locked door',
    description: 'Locksmith in Toulouse: 2026 price of opening a slammed or locked door, by day and at night, and why that one small detail doubles the final bill in France.',
    h1: 'Locksmith in Toulouse: door opening price in 2026',
    intro: (h) => { const j = est(h, 'claquee_simple', 'province'); return `In Toulouse, a locksmith for a slammed door usually costs ${h.rng(j.bas, j.haut)} by day. Above ${h.eur(j.alerte)}, refuse.`; },
    resume: (h) => {
      const c = est(h, 'claquee_simple', 'province'), f = est(h, 'fermee_simple', 'province'), cy = est(h, 'cylindre', 'province');
      return `In Toulouse, the estimator applies national prices, for lack of a public measure of a local gap. What weighs most on the bill is not the city but the state of the door. Slammed, meaning shut without turning the key, it opens without damage in a few minutes: ${h.rng(c.bas, c.haut)} by day. Locked with a key, the locksmith has to pick or drill the cylinder (the part the key goes into): ${h.rng(f.bas, f.haut)}, and if they drill, a new cylinder at ${h.rng(cy.bas, cy.haut)} comes on top. Saying “locked” for a door that only slammed raises the quote for nothing; saying “slammed” for a locked door sets up a nasty surprise on site. If in doubt, describe what you did on the way out: did you turn the key?`;
    },
    faqs: (h) => [
      { q: 'My lock bolts itself when the door shuts: slammed or locked?', a: 'Locked. Some automatic multi-point locks throw their bolts as soon as the door closes, with no key turned. For the locksmith it is a locked door, and the price is that of a locked door. Say so on the phone to get a fair price from the start.' },
      { q: 'Can the locksmith change the price on arrival?', a: 'Only through a new quote, which you accept or not, if the situation differs from what was described on the phone: a door said to be slammed that turns out to be locked, for instance. If you made no mistake, the price stated must stand.' },
      { q: 'Must the locksmith try a damage-free method before drilling?', a: 'That is what a reputable professional does: picking or another non-destructive technique first, drilling only if it fails. No written rule requires it, but drilling straight away on a standard door, with no explanation, is a warning sign. Ask before the work starts which method will be tried.' },
    ],
    body: (h) => {
      const c = est(h, 'claquee_simple', 'province'), f = est(h, 'fermee_simple', 'province');
      return `<h2>Locksmith prices in Toulouse by job</h2>
${grilleVille(h, 'Toulouse', 'province')}
<h2>Why a locked door costs double</h2>
<p>A slammed door is held only by the catch the handle moves, which is pushed back with a thin plastic strip slid along the door. A locked door is held by the bolt the key moves. The lock must then be worked piece by piece, or its barrel drilled. Time taken, risk of failure and the part to replace explain the gap between ${h.rng(c.bas, c.haut)} and ${h.rng(f.bas, f.haut)}.</p>
<p>The ranges come from ${h.src('goodassur', 'Goodassur')}, ${h.src('habitatpresto', 'Habitatpresto')} and ${h.src('mesdepanneurs', 'MesDépanneurs')}, which all separate the two situations.</p>
<h2>Describing the door properly on the phone</h2>
<ul>
<li>Slammed or locked, and whether the lock bolts itself.</li>
<li>Standard or armoured door, and the number of locking points visible on the door edge.</li>
<li>Whether a key has broken in the lock, which changes the method.</li>
</ul>
<p>An accurate description lets the locksmith quote the right price, and lets you compare it with the amount to refuse: above ${h.eur(f.alerte)} by day for a locked standard door.</p>
<h2>If the door slammed, refuse drilling</h2>
<p>A locksmith who wants to drill the cylinder of a slammed door must explain why the damage-free method will not work. Drilling a slammed door is one of the tactics that come up in disputes: it turns a short job into a paid replacement.</p>`;
    },
  },
});
