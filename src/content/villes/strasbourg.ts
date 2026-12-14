import { defineGuide } from '../../lib/guide-types';
import { grilleVille, est } from '../../lib/ville';

export default defineGuide({
  id: 'strasbourg',
  group: 'villes',
  order: 7,
  tool: 'prix',
  outil: { defaultVille: 'strasbourg' },
  related: ['porte-blindee', 'serrure-3-points', 'porte-fermee-a-cle', 'lille'],
  sources: ['goodassur', 'obat', 'habitatpresto', 'mesdepanneurs'],
  fr: {
    slug: 'serrurier-strasbourg-prix',
    nav: 'Strasbourg',
    card: 'Porte blindée : le prix d’une ouverture, claquée ou verrouillée.',
    title: 'Serrurier Strasbourg : prix 2026, porte blindée comprise',
    description: 'Serrurier à Strasbourg : prix 2026 d’une ouverture de porte simple ou blindée, de jour et de nuit, et ce qui rend une porte blindée plus chère à ouvrir.',
    h1: 'Serrurier à Strasbourg : prix d’une intervention en 2026',
    intro: (h) => { const j = est(h, 'claquee_simple', 'province'); return `À Strasbourg, un serrurier pour une porte claquée coûte en général ${h.rng(j.bas, j.haut)} en journée. Au-delà de ${h.eur(j.alerte)}, refusez.`; },
    resume: (h) => {
      const s = est(h, 'claquee_simple', 'province'), b = est(h, 'claquee_blindee', 'province'), f = est(h, 'fermee_blindee', 'province');
      return `Pour un serrurier à Strasbourg, notre calcul applique les prix nationaux, faute de mesure publique d’un écart propre à l’Alsace. Le facteur qui pèse le plus, après l’heure, est le type de porte. Une porte simple claquée s’ouvre couramment pour ${h.rng(s.bas, s.haut)} en journée. Une porte blindée claquée, protégée par des plaques métalliques le long du cadre et une serrure à plusieurs points, demande plus de temps : ${h.rng(b.bas, b.haut)}. Verrouillée, la même porte blindée oblige à vaincre un barillet (la pièce où entre la clé) de sécurité : ${h.rng(f.bas, f.haut)}. Ces écarts viennent de quatre guides de prix pour la porte claquée et de deux pour la porte verrouillée. Un serrurier qui annonce un tarif « porte blindée » doit pouvoir dire ce qui, sur votre porte, justifie ce tarif : plaques métalliques, nombre de points, barillet.`;
    },
    faqs: (h) => [
      { q: 'Comment savoir si ma porte est vraiment blindée ?', a: 'Regardez la tranche de la porte ouverte : une porte blindée montre plusieurs verrous, en haut, au milieu et en bas, et souvent une tôle d’acier sous le parement. Sur le cadre, des plaques métalliques couvrent l’espace autour de la porte. Une porte en bois avec une seule serrure n’est pas blindée, même épaisse.' },
      { q: 'Faut-il un serrurier agréé pour une porte blindée ?', a: 'Pas pour l’ouvrir, mais pour reproduire une clé protégée ou fournir un barillet de la même marque, il faut souvent un revendeur agréé par le fabricant, avec la carte de propriété. Sans carte, le barillet doit généralement être remplacé, à vos frais.' },
      { q: 'Une porte blindée mérite-t-elle un barillet haute sécurité ?', a: 'Oui, c’est même souvent son point faible : une porte renforcée équipée d’un barillet standard se crochète ou s’arrache comme une porte ordinaire. Un barillet de sécurité, avec protection anti-arrachement et clé protégée, coûte plus cher mais aligne le niveau de résistance de la serrure sur celui de la porte.' },
    ],
    body: (h) => {
      const b = est(h, 'claquee_blindee', 'province'), f = est(h, 'fermee_blindee', 'province');
      return `<h2>Prix d’un serrurier à Strasbourg par intervention</h2>
${grilleVille(h, 'Strasbourg', 'province')}
<h2>Porte blindée : ce que publient les guides</h2>
${h.table(['Source', 'Porte blindée claquée', 'Porte blindée verrouillée'], [['Goodassur', h.rng(65, 100), '–'], ['Obat', h.rng(100, 150), '–'], ['Habitatpresto', h.rng(110, 180), h.rng(150, 260)], ['MesDépanneurs', h.rng(150, 200), h.rng(180, 250)], ['Estimation (médianes)', h.rng(b.bas, b.haut), h.rng(f.bas, f.haut)]], 'Ouverture d’une porte blindée en journée, taxes comprises', ['l', 'r', 'r'])}
<p>Sources : ${h.src('goodassur', 'Goodassur')}, ${h.src('obat', 'Obat')}, ${h.src('habitatpresto', 'Habitatpresto')}, ${h.src('mesdepanneurs', 'MesDépanneurs')}. L’écart entre guides reflète la diversité des portes dites blindées.</p>
<h2>Ce qui justifie un prix plus haut</h2>
<p>Trois éléments allongent réellement le travail : des plaques métalliques qui couvrent l’espace entre la porte et le cadre, contre les pieds-de-biche, un barillet de sécurité résistant au crochetage, et des points de verrouillage multiples. Si aucun n’est présent, le tarif d’une porte simple s’applique, quel que soit l’aspect de la porte.</p>
<h2>Le barillet de remplacement</h2>
<p>Sur une porte blindée fermée à clé, le perçage détruit un barillet de sécurité dont le prix dépasse celui d’un barillet standard. Exigez la marque et la référence sur le devis avant tout perçage. Au-delà de ${h.eur(f.alerte)} en journée pour l’ouverture seule, aucun guide ne justifie le montant.</p>`;
    },
  },
  en: {
    slug: 'locksmith-strasbourg-price',
    nav: 'Strasbourg',
    card: 'Armoured door: the price of an opening, slammed or locked.',
    title: 'Locksmith Strasbourg: 2026 prices, armoured doors included',
    description: 'Locksmith in Strasbourg: 2026 price of opening a standard or armoured door, by day and at night, and what makes an armoured door dearer to open in France.',
    h1: 'Locksmith in Strasbourg: what a call-out costs in 2026',
    intro: (h) => { const j = est(h, 'claquee_simple', 'province'); return `In Strasbourg, a locksmith for a slammed door usually costs ${h.rng(j.bas, j.haut)} by day. Above ${h.eur(j.alerte)}, refuse.`; },
    resume: (h) => {
      const s = est(h, 'claquee_simple', 'province'), b = est(h, 'claquee_blindee', 'province'), f = est(h, 'fermee_blindee', 'province');
      return `For a locksmith in Strasbourg, the estimator applies national prices, for lack of a public measure of a gap specific to Alsace. After the time of day, the factor that weighs most is the type of door. A standard slammed door usually opens for ${h.rng(s.bas, s.haut)} by day. A slammed armoured door, protected by metal plates along the frame and a multi-point lock, takes longer: ${h.rng(b.bas, b.haut)}. Locked, the same armoured door means beating a security cylinder (the part the key goes into): ${h.rng(f.bas, f.haut)}. These gaps come from four price guides for the slammed door and two for the locked one. A locksmith quoting an “armoured door” rate should be able to say what on your door justifies it: metal plates, number of locking points, cylinder.`;
    },
    faqs: (h) => [
      { q: 'How do I know if my door is really armoured?', a: 'Look at the edge of the open door: an armoured door shows several bolts, at the top, middle and bottom, and often a steel sheet under the facing. On the frame, metal plates cover the gap around the door. A wooden door with a single lock is not armoured, however thick.' },
      { q: 'Do I need an approved locksmith for an armoured door?', a: 'Not to open it, but to copy a protected key or supply a cylinder of the same brand you often need a dealer approved by the maker, with the ownership card. Without the card, the cylinder usually has to be replaced.' },
      { q: 'Does an armoured door deserve a high-security cylinder?', a: 'Yes, it is often the weak point: a reinforced door fitted with a standard cylinder can be picked or snapped like an ordinary one. A security cylinder, with anti-snap protection and a protected key, costs more but brings the lock’s resistance up to the level of the door.' },
    ],
    body: (h) => {
      const b = est(h, 'claquee_blindee', 'province'), f = est(h, 'fermee_blindee', 'province');
      return `<h2>Locksmith prices in Strasbourg by job</h2>
${grilleVille(h, 'Strasbourg', 'province')}
<h2>Armoured door: what the guides publish</h2>
${h.table(['Source', 'Armoured door, slammed', 'Armoured door, locked'], [['Goodassur', h.rng(65, 100), '–'], ['Obat', h.rng(100, 150), '–'], ['Habitatpresto', h.rng(110, 180), h.rng(150, 260)], ['MesDépanneurs', h.rng(150, 200), h.rng(180, 250)], ['Estimate (medians)', h.rng(b.bas, b.haut), h.rng(f.bas, f.haut)]], 'Opening an armoured door by day, incl. VAT', ['l', 'r', 'r'])}
<p>Sources: ${h.src('goodassur', 'Goodassur')}, ${h.src('obat', 'Obat')}, ${h.src('habitatpresto', 'Habitatpresto')}, ${h.src('mesdepanneurs', 'MesDépanneurs')}. The spread between guides reflects how varied so-called armoured doors are.</p>
<h2>What justifies a higher price</h2>
<p>Three things really lengthen the job: metal plates closing the gap between door and frame, a pick-resistant security cylinder, and multiple locking points. If none is present, the standard door rate applies, whatever the door looks like.</p>
<h2>The replacement cylinder</h2>
<p>On a locked armoured door, drilling destroys a security cylinder that costs more than a standard one. Insist on the brand and reference on the quote before any drilling. Above ${h.eur(f.alerte)} by day for the opening alone, no guide supports the amount.</p>`;
    },
  },
});
