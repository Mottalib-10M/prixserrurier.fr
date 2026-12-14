import { defineGuide } from '../../lib/guide-types';
import { grilleVille, est } from '../../lib/ville';

export default defineGuide({
  id: 'montpellier',
  group: 'villes',
  order: 8,
  tool: 'prix',
  outil: { defaultVille: 'montpellier' },
  related: ['porte-claquee', 'assurance-serrurier', 'changement-cylindre', 'nantes'],
  sources: ['reparationsLocatives', 'goodassur', 'mesdepanneurs'],
  fr: {
    slug: 'serrurier-montpellier-prix',
    nav: 'Montpellier',
    card: 'Étudiants et colocations : clés perdues, qui paie quoi.',
    title: 'Serrurier Montpellier : prix 2026, étudiants et colocation',
    description: 'Serrurier à Montpellier : prix 2026 d’une ouverture de porte ou d’un cylindre, de jour et de nuit, et qui paie quand un étudiant ou colocataire perd les clés.',
    h1: 'Serrurier à Montpellier : prix d’une intervention en 2026',
    intro: (h) => { const j = est(h, 'claquee_simple', 'province'); return `À Montpellier, un serrurier pour une porte claquée coûte en général ${h.rng(j.bas, j.haut)} en journée. Au-delà de ${h.eur(j.alerte)}, refusez.`; },
    resume: (h) => {
      const j = est(h, 'claquee_simple', 'province'), n = est(h, 'claquee_simple', 'province', 'hors'), c = est(h, 'cylindre', 'province');
      return `Pour un serrurier à Montpellier, notre calcul applique les prix nationaux, faute de mesure publique d’un écart local. Une ouverture de porte simple claquée coûte couramment ${h.rng(j.bas, j.haut)} en journée et ${h.rng(n.bas, n.haut)} le soir ou le week-end, moment où se produisent beaucoup de pertes de clés. Si les clés sont perdues et non seulement enfermées, le propriétaire peut demander un changement de barillet (la pièce où entre la clé), ${h.rng(c.bas, c.haut)} posé. Ces frais reviennent au locataire, au titre des réparations locatives. En colocation, la règle se complique : le bail est souvent commun, avec une clause de solidarité, et le propriétaire peut réclamer la somme à n’importe quel colocataire. Le partage se règle ensuite entre colocataires, d’où l’intérêt d’une règle écrite.`;
    },
    faqs: (h) => [
      { q: 'En résidence étudiante, qui ouvre la porte ?', a: 'Le gestionnaire de la résidence dispose presque toujours d’un passe ou d’un double, avec une permanence ou un numéro d’astreinte. Appelez-le avant tout serrurier : l’ouverture est parfois gratuite ou facturée un forfait modeste fixé par le règlement intérieur. Gardez son numéro dans votre téléphone dès l’arrivée.' },
      { q: 'Un étudiant peut-il faire jouer l’assurance de ses parents ?', a: 'Parfois : certains contrats habitation couvrent l’enfant étudiant logé ailleurs, d’autres non. L’assurance obligatoire du locataire, souvent souscrite à l’entrée dans le logement, comporte parfois une assistance serrurerie. Vérifiez les deux contrats avant d’appeler, et gardez la facture détaillée pour un éventuel remboursement.' },
      { q: 'Le dépôt de garantie peut-il servir à payer le serrurier ?', a: 'Le propriétaire peut retenir sur le dépôt de garantie le coût justifié d’un barillet changé à cause de clés non rendues ou perdues. Il doit produire une facture. Un forfait fixé sans justificatif, ou le prix d’une serrure entière quand un barillet suffisait, se conteste auprès de la commission départementale de conciliation.' },
    ],
    body: (h) => {
      const j = est(h, 'claquee_simple', 'province');
      return `<h2>Prix d’un serrurier à Montpellier par intervention</h2>
${grilleVille(h, 'Montpellier', 'province')}
<h2>Clés perdues en colocation : le partage des frais</h2>
${h.table(['Situation', 'Qui paie'], [['Clés enfermées, porte claquée', 'Celui qui a claqué la porte, à défaut d’autre accord'], ['Clés perdues, barillet à changer', 'Le colocataire qui les a perdues, ou tous si bail solidaire'], ['Serrure défectueuse', 'Propriétaire'], ['Effraction', 'Assurance habitation, selon contrat']], 'Colocation : qui paie le serrurier', ['l', 'l'])}
<p>Le ${h.src('reparationsLocatives', 'décret sur les réparations locatives')} met le remplacement des clés égarées à la charge du locataire. Avec un bail unique et une clause de solidarité, le propriétaire peut se tourner vers chacun des colocataires pour la totalité.</p>
<h2>Un budget étudiant face à un tarif de nuit</h2>
<p>Un samedi soir, un même dépannage coûte environ ${h.eur(h.M.supplementSoir())} de plus. Si personne n’est en danger et que vous pouvez dormir chez un ami, attendre le lendemain matin fait économiser le supplément. Les guides ${h.src('goodassur', 'Goodassur')} et ${h.src('mesdepanneurs', 'MesDépanneurs')} publient des tarifs de nuit que reprend notre calcul.</p>
<h2>Prévenir</h2>
<ul>
<li>Un double chez un colocataire, un ami ou les parents.</li>
<li>Le numéro du gestionnaire ou de l’agence dans le téléphone.</li>
<li>Une règle écrite entre colocataires pour les frais de serrurier.</li>
</ul>
<p>Au-delà de ${h.eur(j.alerte)} en journée pour une porte simple claquée, le prix dépasse tous les tarifs publiés : refusez avant le début du travail.</p>`;
    },
  },
  en: {
    slug: 'locksmith-montpellier-price',
    nav: 'Montpellier',
    card: 'Students and flatshares: lost keys, who pays what.',
    title: 'Locksmith Montpellier: 2026 prices, students and flatshares',
    description: 'Locksmith in Montpellier: 2026 price of a door opening or a cylinder, by day and at night, and who pays when a student or a flatmate loses the keys in France.',
    h1: 'Locksmith in Montpellier: what a call-out costs in 2026',
    intro: (h) => { const j = est(h, 'claquee_simple', 'province'); return `In Montpellier, a locksmith for a slammed door usually costs ${h.rng(j.bas, j.haut)} by day. Above ${h.eur(j.alerte)}, refuse.`; },
    resume: (h) => {
      const j = est(h, 'claquee_simple', 'province'), n = est(h, 'claquee_simple', 'province', 'hors'), c = est(h, 'cylindre', 'province');
      return `For a locksmith in Montpellier, the estimator applies national prices, for lack of a public measure of a local gap. Opening a standard slammed door usually costs ${h.rng(j.bas, j.haut)} by day and ${h.rng(n.bas, n.haut)} in the evening or at weekends, when many keys get lost. If the keys are lost rather than just locked inside, the landlord may ask for the cylinder (the part the key goes into) to be changed, ${h.rng(c.bas, c.haut)} fitted. Those costs fall on the tenant as a tenant repair. In a flatshare it gets more complicated: the lease is often joint, with a joint-liability clause, and the landlord can claim the sum from any flatmate. The split is then settled between flatmates, hence the value of a written rule.`;
    },
    faqs: (h) => [
      { q: 'In student housing, who opens the door?', a: 'The residence manager almost always has a pass or spare key, with an on-call service or number. Call them before any locksmith: the opening is sometimes free or charged at a modest flat rate set by the house rules. Save their number in your phone as soon as you arrive.' },
      { q: 'Can a student use their parents’ insurance?', a: 'Sometimes: some home policies cover a student child living elsewhere, others do not. The compulsory tenant insurance, often taken out on moving in, sometimes includes locksmith assistance. Check both policies before calling, and keep the itemised invoice for any later refund claim.' },
      { q: 'Can the deposit be used to pay the locksmith?', a: 'The landlord can keep from the deposit the justified cost of a cylinder changed because keys were lost or not returned. They must produce an invoice. A flat charge with no proof, or the price of a whole lock when a cylinder was enough, can be disputed before the local conciliation board.' },
    ],
    body: (h) => {
      const j = est(h, 'claquee_simple', 'province');
      return `<h2>Locksmith prices in Montpellier by job</h2>
${grilleVille(h, 'Montpellier', 'province')}
<h2>Lost keys in a flatshare: splitting the cost</h2>
${h.table(['Situation', 'Who pays'], [['Keys locked in, door slammed', 'Whoever slammed it, unless agreed otherwise'], ['Keys lost, cylinder to change', 'The flatmate who lost them, or all if the lease is joint'], ['Faulty lock', 'Landlord'], ['Break-in', 'Home insurance, depending on policy']], 'Flatshare: who pays the locksmith', ['l', 'l'])}
<p>The French ${h.src('reparationsLocatives', 'decree on tenant repairs')} makes the tenant pay for replacing lost keys. With a single lease and a joint-liability clause, the landlord can turn to any flatmate for the full amount.</p>
<h2>A student budget against a night rate</h2>
<p>On a Saturday night the same call-out costs about ${h.eur(h.M.supplementSoir())} more. If no one is in danger and you can sleep at a friend’s, waiting until morning saves the surcharge. The guides ${h.src('goodassur', 'Goodassur')} and ${h.src('mesdepanneurs', 'MesDépanneurs')} publish the night rates the estimator uses.</p>
<h2>Prevention</h2>
<ul>
<li>A spare key with a flatmate, a friend or your parents.</li>
<li>The manager’s or agency’s number saved in your phone.</li>
<li>A written rule between flatmates for locksmith costs.</li>
</ul>
<p>Above ${h.eur(j.alerte)} by day for a standard slammed door, the price is above every published rate: refuse before the work starts.</p>`;
    },
  },
});
