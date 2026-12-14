import { defineGuide, type Helpers } from '../../lib/guide-types';

const ex = (h: Helpers) => ({ c: h.M.estimer('cylindre'), cn: h.M.estimer('cylindre', 'hors'), ci: h.M.estimer('cylindre', 'jour', 'idf'), s1: h.M.estimer('serrure_1pt') });

export default defineGuide({
  id: 'changement-cylindre',
  group: 'serrure',
  order: 1,
  tool: 'prix',
  outil: { defaultIntervention: 'cylindre' },
  related: ['serrure-3-points', 'porte-fermee-a-cle', 'assurance-serrurier', 'devis-serrurier'],
  sources: ['habitatpresto', 'reparationsLocatives', 'maif'],
  fr: {
    slug: 'prix-changement-cylindre',
    nav: 'Changement de barillet (la pièce où entre la clé)',
    card: 'Le barillet seul, fourniture et pose : souvent tout ce qu’il faut.',
    title: 'Prix changement de cylindre 2026 : barillet neuf posé',
    description: 'Prix d’un changement de cylindre (barillet) posé en 2026 : fourchette de jour et de nuit, quand il suffit, qui paie, locataire ou propriétaire, pièges du devis.',
    h1: 'Changement de cylindre de serrure : le prix en 2026',
    intro: 'Prix d’un changement de cylindre, ou barillet (la pièce où entre la clé) : après des clés perdues ou un emménagement, il suffit le plus souvent, pour une fraction du prix d’une serrure neuve.',
    resume: (h) => {
      const e = ex(h);
      return `Le barillet, aussi appelé barillet, est la pièce de la serrure dans laquelle entre la clé. Le changer rend toutes les anciennes clés inutiles sans toucher au reste du mécanisme, ce qui en fait la réponse habituelle à une perte de clés, à un emménagement ou à un barillet détruit lors d’une ouverture. Habitatpresto publie pour le remplacement d’un barillet européen standard, fourniture et pose comprises, une fourchette de 90 à 180 euros, taxes comprises, en journée : c’est la seule source chiffrée que nous ayons pour cette intervention, et notre calcul la reprend telle quelle, soit ${h.rng(e.c.bas, e.c.haut)}. Le soir ou le week-end, comptez ${h.rng(e.cn.bas, e.cn.haut)}. Un barillet de sécurité renforcé, à clé protégée, coûte davantage. Le changement complet d’une serrure 1 point (serrure simple), lui, revient à ${h.rng(e.s1.bas, e.s1.haut)}.`;
    },
    faqs: (h) => [
      { q: 'Peut-on changer soi-même un barillet européen ?', a: 'Oui, si la porte est ouverte et que vous avez une clé qui fonctionne : on retire la vis sur la tranche de la porte, on tourne la clé d’un quart de tour et on fait glisser le barillet. Il faut acheter un modèle aux mêmes cotes, mesurées de part et d’autre de la vis. Porte fermée, ou barillet de sécurité à carte, c’est un travail de serrurier.' },
      { q: 'Le locataire qui perd ses clés doit-il payer le nouveau barillet ?', a: 'Oui : le décret du 26 août 1987 range le remplacement des clés égarées et des petites pièces des serrures parmi les réparations locatives. Si le barillet est usé ou défectueux sans faute du locataire, il est à la charge du propriétaire. Après un vol de clés avec effraction, la garantie vol de l’assurance habitation peut intervenir.' },
      { q: 'Combien de clés doivent être fournies avec un barillet neuf ?', a: 'Le plus souvent trois à cinq, selon le modèle et la marque. Le nombre doit figurer sur le devis : il évite qu’un barillet bon marché livré avec deux clés soit facturé au prix d’un modèle mieux équipé. Pour un barillet de sécurité, vérifiez aussi la remise de la carte de propriété.' },
    ],
    body: (h) => {
      const e = ex(h);
      return `<h2>Prix d’un changement de cylindre selon le moment et la région</h2>
${h.table(['Situation', 'Prix habituel', 'Refusez au-delà de'], [['Journée, hors Paris et sa région', h.rng(e.c.bas, e.c.haut), h.eur(e.c.alerte)], ['Soir, nuit ou week-end', h.rng(e.cn.bas, e.cn.haut), h.eur(e.cn.alerte)], ['Journée, Paris et sa région', h.rng(e.ci.bas, e.ci.haut), h.eur(e.ci.alerte)]], 'Barillet européen standard, fourniture et pose, estimation 2026, taxes comprises', ['l', 'r', 'r'])}
<p>Une seule source, ${h.src('habitatpresto', 'Habitatpresto')}, publie un prix posé pour le barillet standard ; la même page donne jusqu’à 300 euros quand un barillet doit être remplacé après une clé cassée, selon le niveau de sécurité. Avec une seule source, la fourchette est indicative : refusez au-delà du montant affiché par l’outil.</p>
<h2>Barillet standard ou barillet de sécurité</h2>
<p>Un barillet standard résiste mal au crochetage et à l’arrachement. Un barillet de sécurité ajoute des goupilles anti-crochetage, une barre anti-perçage, parfois une protection contre le bumping, et une clé dont la copie exige une carte de propriété. Il coûte plusieurs fois le prix d’un modèle standard. Pour une porte d’entrée exposée, c’est souvent le meilleur rapport entre prix et sécurité, avant même la serrure multipoints.</p>
<h2>Bien lire le devis d’un changement de barillet</h2>
<ul>
<li>La marque, le modèle et les cotes du barillet, avec son prix unitaire.</li>
<li>Le nombre de clés fournies : trois à cinq selon les modèles.</li>
<li>La main-d’œuvre et le déplacement, séparés.</li>
<li>Pour un barillet à carte, la remise de la carte de propriété, indispensable pour faire refaire des clés.</li>
</ul>
<h2>Locataire, propriétaire, assurance</h2>
<p>Le ${h.src('reparationsLocatives', 'décret sur les réparations locatives')} met à la charge du locataire le remplacement des clés égarées et des petites pièces des serrures. Changer le barillet après une perte de clés est donc, en principe, à ses frais. Un barillet grippé par l’âge relève du propriétaire. Certains contrats d’assurance couvrent la perte ou le vol de clés : la ${h.src('maif', 'MAIF')} détaille par exemple ce que couvre sa garantie. La page ${h.a('assurance-serrurier', 'assurance et serrurier')} fait le point.</p>`;
    },
  },
  en: {
    slug: 'cylinder-replacement-price',
    nav: 'New lock barrel (the part the key goes into)',
    card: 'The barrel alone, supplied and fitted: often all you need.',
    title: 'Lock cylinder replacement price in France 2026: fitted',
    description: 'What replacing a lock cylinder costs in France in 2026, fitted: day and night ranges, when it is enough, who pays between tenant and landlord, quote pitfalls.',
    h1: 'Replacing a lock cylinder in France: 2026 price',
    intro: 'Lost keys, moving in, a drilled or stiff cylinder (the part the key goes into): replacing the barrel is enough in most cases, for a fraction of the price of a new lock.',
    resume: (h) => {
      const e = ex(h);
      return `The cylinder, or barrel (cylindre, barillet), is the part of the lock the key goes into. Changing it makes every old key useless without touching the rest of the mechanism, which makes it the usual answer to lost keys, a move or a cylinder destroyed while opening a door. Habitatpresto publishes, for replacing a standard euro cylinder supplied and fitted, a range of 90 to 180 euros including VAT by day: it is the only priced source we have for this job, and the estimator uses it as it is, ${h.rng(e.c.bas, e.c.haut)}. In the evening or at weekends, expect ${h.rng(e.cn.bas, e.cn.haut)}. A reinforced security cylinder with a protected key costs more. Replacing a whole 1-point lock comes to ${h.rng(e.s1.bas, e.s1.haut)}.`;
    },
    faqs: (h) => [
      { q: 'Can I replace a euro cylinder myself?', a: 'Yes, if the door is open and you have a working key: remove the screw on the door edge plate, turn the key to line up the cam and slide the cylinder out. Buy a model with the same dimensions, measured either side of the screw. With the door shut, or a security cylinder with an ownership card, it is a job for a locksmith.' },
      { q: 'Does a tenant who loses the keys pay for the new cylinder?', a: 'Yes: the French decree of 26 August 1987 lists replacing lost keys and small lock parts among tenant repairs. If the cylinder is worn or faulty through no fault of the tenant, it is the landlord’s cost. After keys are stolen in a break-in, the theft cover of home insurance may pay.' },
      { q: 'How many keys should come with a new cylinder?', a: 'Usually three to five, depending on model and brand. The number should be on the quote: it stops a cheap cylinder with two keys being billed at the price of a better-equipped model. For a security cylinder, also check that the ownership card is handed over.' },
    ],
    body: (h) => {
      const e = ex(h);
      return `<h2>Cylinder replacement price by time and area</h2>
${h.table(['Situation', 'Usual price', 'Refuse above'], [['Daytime, outside the Paris region', h.rng(e.c.bas, e.c.haut), h.eur(e.c.alerte)], ['Evening, night or weekend', h.rng(e.cn.bas, e.cn.haut), h.eur(e.cn.alerte)], ['Daytime, Paris region', h.rng(e.ci.bas, e.ci.haut), h.eur(e.ci.alerte)]], 'Standard euro cylinder supplied and fitted, 2026 estimate incl. VAT', ['l', 'r', 'r'])}
<p>Only one source, ${h.src('habitatpresto', 'Habitatpresto')}, publishes a fitted price for a standard cylinder; the same page gives up to 300 euros when a cylinder has to be replaced after a key breaks, depending on the security level. With one source, the range is indicative: refuse above the amount the tool shows.</p>
<h2>Standard or security cylinder</h2>
<p>A standard cylinder does not resist picking or snapping well. A security cylinder adds anti-pick pins, an anti-drill bar, sometimes bump protection, and a key that can only be copied with an ownership card. It costs several times a standard model. For an exposed front door it is often the best balance of price and security, ahead of a multi-point lock.</p>
<h2>Reading a cylinder quote properly</h2>
<ul>
<li>The brand, model and dimensions of the cylinder, with its unit price.</li>
<li>The number of keys supplied: three to five depending on the model.</li>
<li>Labour and call-out charge, listed separately.</li>
<li>For a card-protected cylinder, handover of the ownership card, needed to have keys copied.</li>
</ul>
<h2>Tenant, landlord, insurance</h2>
<p>The French ${h.src('reparationsLocatives', 'decree on tenant repairs')} makes the tenant pay for replacing lost keys and small lock parts. Changing the cylinder after losing keys is therefore, in principle, at the tenant’s expense. A cylinder that has seized with age is the landlord’s cost. Some insurance policies cover lost or stolen keys: ${h.src('maif', 'MAIF')}, for example, explains what its cover includes. The page on ${h.a('assurance-serrurier', 'insurance and locksmiths')} sums it up.</p>`;
    },
  },
});
