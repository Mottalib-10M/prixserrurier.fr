import { defineGuide, type Helpers } from '../../lib/guide-types';

const ex = (h: Helpers) => ({ c: h.M.estimer('claquee_blindee'), f: h.M.estimer('fermee_blindee'), cn: h.M.estimer('claquee_blindee', 'hors'), fn: h.M.estimer('fermee_blindee', 'hors'), s: h.M.estimer('claquee_simple') });

export default defineGuide({
  id: 'porte-blindee',
  group: 'ouverture',
  order: 3,
  tool: 'prix',
  outil: { defaultIntervention: 'fermee_blindee' },
  related: ['porte-fermee-a-cle', 'serrure-3-points', 'serrurier-nuit', 'arnaque-serrurier'],
  sources: ['goodassur', 'obat', 'habitatpresto', 'mesdepanneurs'],
  fr: {
    slug: 'prix-ouverture-porte-blindee',
    nav: 'Porte blindée claquée ou fermée à clé',
    card: 'Claquée ou verrouillée : deux prix très différents.',
    title: 'Prix ouverture porte blindée 2026 : claquée ou verrouillée',
    description: 'Prix d’une ouverture de porte blindée en 2026 : claquée ou fermée à clé, de jour ou de nuit, fourchettes de quatre guides de prix et seuil d’alerte à connaître.',
    h1: 'Ouverture d’une porte blindée : quel prix en 2026 ?',
    intro: 'Prix ouverture porte blindée : elle s’ouvre plus lentement. Mais tout dépend d’un détail : était-elle claquée, ou verrouillée ?',
    resume: (h) => {
      const e = ex(h);
      return `Une porte blindée associe un ouvrant renforcé, souvent une tôle d’acier, à une serrure multipoints et parfois à des plaques métalliques qui empêchent de glisser un outil le long du cadre. Si elle est seulement claquée, son ouverture reste un travail de technique et non de force : la médiane des quatre guides relevés donne ${h.rng(e.c.bas, e.c.haut)}, taxes comprises, en journée, contre ${h.rng(e.s.bas, e.s.haut)} pour une porte simple. Si elle est fermée à clé, le serrurier doit venir à bout d’un barillet (la pièce où entre la clé) de sécurité, et le prix habituel monte à ${h.rng(e.f.bas, e.f.haut)}, selon Habitatpresto et MesDépanneurs. Le soir, la nuit ou le week-end, comptez ${h.rng(e.cn.bas, e.cn.haut)} pour une porte blindée claquée et ${h.rng(e.fn.bas, e.fn.haut)} pour une porte verrouillée. Au-delà de ${h.eur(e.f.alerte)} de jour pour une porte verrouillée, aucun guide ne justifie le montant.`;
    },
    faqs: (h) => [
      { q: 'Une porte blindée peut-elle s’ouvrir sans dégât ?', a: 'Oui quand elle est seulement claquée : le loquet de la poignée se repousse comme sur une porte simple, avec plus de difficulté si des plaques métalliques couvrent le bord. Verrouillée, elle s’ouvre souvent par crochetage du barillet de sécurité ; le perçage reste le dernier recours, et le barillet de remplacement d’une porte blindée coûte plus cher qu’un barillet standard.' },
      { q: 'Pourquoi le prix d’une porte blindée varie-t-il autant d’un guide à l’autre ?', a: 'Parce que le terme couvre des portes très différentes, de la porte bois renforcée d’une simple tôle à la porte certifiée à serrure haute sécurité. Goodassur publie 65 à 100 euros pour une porte blindée claquée, MesDépanneurs 150 à 200 euros. Notre calcul prend la médiane, mais une porte certifiée haut de gamme peut légitimement sortir de la fourchette.' },
      { q: 'Le serrurier peut-il abîmer une porte blindée en l’ouvrant ?', a: 'Il ne devrait pas, sauf perçage du barillet, qui détruit la pièce mais pas la porte. Une ouverture qui laisse des traces de pince sur le cadre ou tord une plaque métallique signale une méthode brutale. Photographiez la porte avant et après l’intervention ; un dommage non annoncé sur le devis se conteste.' },
    ],
    body: (h) => {
      const e = ex(h);
      return `<h2>Prix d’ouverture d’une porte blindée : le tableau</h2>
${h.table(['Situation', 'Journée', 'Soir, nuit, week-end', 'Refusez au-delà de (jour)'], [['Porte blindée claquée', h.rng(e.c.bas, e.c.haut), h.rng(e.cn.bas, e.cn.haut), h.eur(e.c.alerte)], ['Porte blindée fermée à clé', h.rng(e.f.bas, e.f.haut), h.rng(e.fn.bas, e.fn.haut), h.eur(e.f.alerte)]], 'Ouverture d’une porte blindée, estimation 2026 hors Paris et sa région, taxes comprises', ['l', 'r', 'r', 'r'])}
<p>Pour la porte claquée, quatre guides publient un prix : ${h.src('goodassur', 'Goodassur')} 65 à 100 euros, ${h.src('obat', 'Obat')} 100 à 150 euros, ${h.src('habitatpresto', 'Habitatpresto')} 110 à 180 euros et ${h.src('mesdepanneurs', 'MesDépanneurs')} 150 à 200 euros. Pour la porte verrouillée, seuls les deux derniers chiffrent : 150 à 260 euros et 180 à 250 euros.</p>
<h2>Ce qui fait monter le prix d’une porte blindée</h2>
<p>Trois éléments allongent l’intervention : les plaques métalliques qui couvrent le bord de la porte, qui obligent à travailler autrement que par le jeu de la porte ; le barillet de sécurité, conçu pour résister au crochetage ; et les points de verrouillage multiples, haut et bas, qu’il faut tous libérer. Une porte certifiée, avec une serrure haute sécurité, sort souvent des fourchettes publiées, qui visent les portes blindées courantes.</p>
<h2>Si le barillet doit être remplacé</h2>
<p>Un barillet de porte blindée est un modèle de sécurité, souvent à clé protégée par une carte de propriété. Son prix dépasse celui d’un barillet standard. Exigez le modèle exact et son prix sur le devis avant le perçage, et vérifiez qu’il correspond à la marque de votre serrure : certaines serrures n’acceptent que leur propre barillet. Pour aller plus loin en sécurité, la page ${h.a('serrure-3-points', 'serrure 3 points')} compare les prix des serrures multipoints.</p>
<h2>À vérifier avant d’appeler</h2>
<p>Retrouvez, si vous pouvez, la marque de la serrure et la carte de propriété du barillet : un serrurier agréé par le fabricant peut parfois reproduire la clé ou fournir le bon barillet sans tâtonner, ce qui raccourcit l’intervention et évite qu’on vous vende un modèle inadapté.</p>`;
    },
  },
  en: {
    slug: 'armoured-door-opening-price',
    nav: 'Armoured door, slammed or locked',
    card: 'Slammed or locked: two very different prices.',
    title: 'Armoured door opening price France 2026: slammed or locked',
    description: 'What opening an armoured door costs in France in 2026: slammed or locked, day or night, ranges from four price guides and a warning threshold before you agree.',
    h1: 'Opening an armoured door in France: what price in 2026?',
    intro: 'An armoured door resists by design, so opening it takes longer. But everything turns on one detail: had it only slammed, or was it locked?',
    resume: (h) => {
      const e = ex(h);
      return `An armoured door (porte blindée) combines a reinforced leaf, often a steel sheet, with a multi-point lock and sometimes metal plates that stop a tool sliding along the frame. If it has only slammed, opening it is still a matter of technique rather than force: the median of the four French guides we checked gives ${h.rng(e.c.bas, e.c.haut)} including VAT by day, against ${h.rng(e.s.bas, e.s.haut)} for a standard door. If it is locked with a key, the locksmith has to beat a security cylinder (the part the key goes into) and the usual price rises to ${h.rng(e.f.bas, e.f.haut)}, according to Habitatpresto and MesDépanneurs. In the evening, at night or at weekends, expect ${h.rng(e.cn.bas, e.cn.haut)} for a slammed armoured door and ${h.rng(e.fn.bas, e.fn.haut)} for a locked one. Above ${h.eur(e.f.alerte)} by day for a locked door, no guide supports the amount.`;
    },
    faqs: (h) => [
      { q: 'Can an armoured door be opened without damage?', a: 'Yes when it has only slammed: the catch is pushed back as on a standard door, with more difficulty if metal plates cover the edge. When locked, it is often opened by picking the security cylinder; drilling is the last resort, and a replacement cylinder for an armoured door costs more than a standard one.' },
      { q: 'Why do armoured door prices vary so much between guides?', a: 'Because the term covers very different doors, from a wooden door reinforced with a single steel sheet to a certified door with a high-security lock. Goodassur publishes 65 to 100 euros for a slammed armoured door, MesDépanneurs 150 to 200 euros. The estimator takes the median, but a certified top-end door may legitimately fall outside the range.' },
      { q: 'Can a locksmith damage an armoured door when opening it?', a: 'They should not, except by drilling the cylinder, which destroys the part but not the door. An opening that leaves crowbar marks on the frame or bends a metal plate points to a brutal method. Photograph the door before and after the job; damage not announced on the quote can be disputed.' },
    ],
    body: (h) => {
      const e = ex(h);
      return `<h2>Armoured door opening price: the table</h2>
${h.table(['Situation', 'Daytime', 'Evening, night, weekend', 'Refuse above (day)'], [['Armoured door, slammed', h.rng(e.c.bas, e.c.haut), h.rng(e.cn.bas, e.cn.haut), h.eur(e.c.alerte)], ['Armoured door, locked', h.rng(e.f.bas, e.f.haut), h.rng(e.fn.bas, e.fn.haut), h.eur(e.f.alerte)]], 'Opening an armoured door in France, 2026 estimate incl. VAT outside the Paris region', ['l', 'r', 'r', 'r'])}
<p>For a slammed door, four guides publish a price: ${h.src('goodassur', 'Goodassur')} 65 to 100 euros, ${h.src('obat', 'Obat')} 100 to 150 euros, ${h.src('habitatpresto', 'Habitatpresto')} 110 to 180 euros and ${h.src('mesdepanneurs', 'MesDépanneurs')} 150 to 200 euros. For a locked one, only the last two give figures: 150 to 260 euros and 180 to 250 euros.</p>
<h2>What pushes up the price of an armoured door</h2>
<p>Three things lengthen the job: metal plates covering the door edge, which mean working other than through the gap around the door; the security cylinder, built to resist picking; and multiple locking points, top and bottom, all of which must be freed. A certified door with a high-security lock often falls outside the published ranges, which cover everyday armoured doors.</p>
<h2>If the cylinder has to be replaced</h2>
<p>An armoured door cylinder is a security model, often with a key protected by an ownership card. It costs more than a standard cylinder. Insist on the exact model and its price on the quote before any drilling, and check it matches your lock’s brand: some locks only take their own cylinder. For more security, the page on the ${h.a('serrure-3-points', '3-point lock')} compares multi-point lock prices.</p>
<h2>Check before you call</h2>
<p>Find, if you can, the lock’s brand and the cylinder’s ownership card: a locksmith approved by the maker can sometimes copy the key or supply the right cylinder without guesswork, which shortens the job and avoids being sold an unsuitable model.</p>`;
    },
  },
});
