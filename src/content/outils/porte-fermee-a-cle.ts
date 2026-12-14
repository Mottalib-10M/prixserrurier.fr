import { defineGuide, type Helpers } from '../../lib/guide-types';

const ex = (h: Helpers) => ({ j: h.M.estimer('fermee_simple'), n: h.M.estimer('fermee_simple', 'hors'), i: h.M.estimer('fermee_simple', 'jour', 'idf'), c: h.M.estimer('cylindre'), cs: h.M.estimer('claquee_simple') });

export default defineGuide({
  id: 'porte-fermee-a-cle',
  group: 'ouverture',
  order: 2,
  tool: 'prix',
  outil: { defaultIntervention: 'fermee_simple' },
  related: ['porte-claquee', 'changement-cylindre', 'porte-blindee', 'devis-serrurier'],
  sources: ['habitatpresto', 'mesdepanneurs', 'goodassur', 'arrete2017'],
  fr: {
    slug: 'prix-ouverture-porte-fermee-a-cle',
    nav: 'Porte fermée à clé',
    card: 'Crochetage ou perçage : le prix, et le barillet qui s’y ajoute.',
    title: 'Prix ouverture porte fermée à clé 2026 : perçage compris',
    description: 'Prix d’une ouverture de porte fermée à clé en 2026 : crochetage ou perçage, fourchette de jour et de nuit, cylindre à remplacer et seuil au-delà duquel refuser.',
    h1: 'Ouverture d’une porte fermée à clé : le prix en 2026',
    intro: 'Clés perdues ou volées, porte verrouillée de l’extérieur : le serrurier doit ouvrir le verrou que commande la clé. Le prix dépend de la méthode, et parfois d’un barillet (la pièce où entre la clé) neuf.',
    resume: (h) => {
      const e = ex(h);
      return `Quand une porte est fermée à clé, ce n’est plus le loquet de la poignée mais le verrou, que fait sortir la clé, qui la tient. La fine lame de plastique ne sert plus à rien : il faut crocheter le barillet, ce qui réussit sur les modèles simples, ou le percer, ce qui le détruit. Deux guides publient un prix pour cette intervention sur une porte simple, de 120 à 200 euros pour Habitatpresto et de 150 à 200 euros pour MesDépanneurs. Notre calcul en tire un prix habituel de ${h.rng(e.j.bas, e.j.haut)}, taxes comprises, en journée, et de ${h.rng(e.n.bas, e.n.haut)} le soir, la nuit ou le week-end. Si le barillet est percé, son remplacement s’ajoute : ${h.rng(e.c.bas, e.c.haut)} pour un barillet européen standard posé, selon Habitatpresto. C’est donc deux fois le prix d’une porte seulement claquée, qui s’ouvre de ${h.rng(e.cs.bas, e.cs.haut)}.`;
    },
    faqs: (h) => [
      { q: 'Le serrurier est-il obligé de percer une porte fermée à clé ?', a: 'Non. Un barillet ordinaire se crochète souvent sans dommage ; le perçage n’est nécessaire que si le crochetage échoue ou si le barillet est de haute sécurité. Demandez quelle méthode est prévue et faites écrire sur le devis, avant de commencer, le prix du barillet de remplacement si le perçage est envisagé.' },
      { q: 'Faut-il prouver qu’on habite le logement ?', a: 'Un serrurier sérieux demande un justificatif de domicile ou une pièce d’identité à l’adresse avant ou juste après l’ouverture, pour ne pas ouvrir la porte d’un tiers. Gardez-en une copie numérique sur votre téléphone, ou demandez à un voisin de confirmer que vous êtes l’occupant.' },
      { q: 'Une clé cassée dans la serrure change-t-elle le prix ?', a: 'Souvent un peu. Le serrurier doit extraire le morceau resté dans le barillet avant d’ouvrir, avec un extracteur ; si l’extraction échoue ou que le barillet est abîmé, il faut le remplacer. Demandez que l’extraction et le barillet éventuel figurent sur des lignes séparées du devis, avec leur prix.' },
    ],
    body: (h) => {
      const e = ex(h);
      return `<h2>Prix d’une ouverture de porte fermée à clé, de jour et de nuit</h2>
${h.table(['Situation', 'Prix habituel', 'Refusez au-delà de'], [['Journée, hors Paris et sa région', h.rng(e.j.bas, e.j.haut), h.eur(e.j.alerte)], ['Soir, nuit ou week-end', h.rng(e.n.bas, e.n.haut), h.eur(e.n.alerte)], ['Journée, Paris et sa région', h.rng(e.i.bas, e.i.haut), h.eur(e.i.alerte)], ['Barillet standard à remplacer si percé', h.rng(e.c.bas, e.c.haut), h.eur(e.c.alerte)]], 'Porte simple fermée à clé, estimation 2026, taxes comprises', ['l', 'r', 'r'])}
<p>Seuls deux guides chiffrent cette situation à part : ${h.src('habitatpresto', 'Habitatpresto')} et ${h.src('mesdepanneurs', 'MesDépanneurs')}. ${h.src('goodassur', 'Goodassur')} se contente de noter qu’une porte verrouillée pousse le coût vers le haut de sa fourchette. Avec deux sources, la fourchette est plus fragile que pour une porte claquée : notre calcul le signale en affichant le nombre de sources.</p>
<h2>Crochetage ou perçage : ce qui change sur la facture</h2>
<p>Le crochetage manipule les goupilles du barillet jusqu’à pouvoir le tourner. Il ne laisse aucune trace et ne demande aucune pièce. Le perçage détruit le barillet : il faut le remplacer, et c’est souvent là que la facture dérape, quand un modèle haut de gamme est posé sans que vous l’ayez choisi. Exigez que le modèle et son prix figurent sur le devis, et comparez-les à la fourchette du ${h.a('changement-cylindre', 'changement de barillet')}.</p>
<h2>Clés perdues ou volées : changer le barillet ou pas ?</h2>
<p>Si les clés sont simplement perdues chez vous, rien ne presse. Si elles ont été volées avec un papier portant votre adresse, changez le barillet : c’est la seule façon de rendre la clé volée inutile. Dans ce cas, la garantie vol de votre assurance habitation peut prendre en charge le remplacement ; la page ${h.a('assurance-serrurier', 'assurance et serrurier')} détaille les conditions. Le locataire qui perd ses clés paie lui-même, au titre des réparations locatives.</p>
<h2>Le devis d’abord, même pour une porte verrouillée</h2>
<p>L’urgence ne dispense pas du devis : depuis l’${h.src('arrete2017', 'arrêté du 24 janvier 2017')}, il est dû avant tout dépannage, quel que soit le montant. Il doit distinguer l’ouverture, le déplacement et, s’il y a lieu, le barillet de remplacement avec son prix unitaire.</p>`;
    },
  },
  en: {
    slug: 'locked-door-opening-price',
    nav: 'Locked door',
    card: 'Picking or drilling: the price, and the cylinder that may come on top.',
    title: 'Locked door opening price in France 2026: drilling incl.',
    description: 'What opening a locked door costs in France in 2026: picking or drilling, day and night ranges, the cylinder to replace and the threshold above which to refuse.',
    h1: 'Opening a door locked with a key in France: 2026 price',
    intro: 'Keys lost or stolen, door locked from outside: the locksmith has to open the bolt the key controls. The price depends on the method, and sometimes on a new cylinder (the part the key goes into).',
    resume: (h) => {
      const e = ex(h);
      return `When a door is locked with a key, it is no longer the catch moved by the handle but the bolt moved by the key that holds it. A plastic strip is no use: the cylinder has to be picked, which works on simple models, or drilled, which destroys it. Two French price guides publish a price for this job on a standard door, 120 to 200 euros for Habitatpresto and 150 to 200 euros for MesDépanneurs. The estimator derives a usual price of ${h.rng(e.j.bas, e.j.haut)} including VAT by day, and ${h.rng(e.n.bas, e.n.haut)} in the evening, at night or at weekends. If the cylinder is drilled, replacing it comes on top: ${h.rng(e.c.bas, e.c.haut)} for a standard euro cylinder fitted, according to Habitatpresto. That is twice the price of a door that only slammed, which opens for ${h.rng(e.cs.bas, e.cs.haut)}.`;
    },
    faqs: (h) => [
      { q: 'Does a locksmith have to drill a locked door?', a: 'No. An ordinary cylinder can often be picked without damage; drilling is only needed if picking fails or the cylinder is high-security. Ask which method is planned and have the price of the replacement cylinder written on the quote before starting, if drilling is on the cards.' },
      { q: 'Do I need to prove I live there?', a: 'A reputable locksmith asks for proof of address or ID at that address before or just after opening, so as not to open someone else’s door. Keep a digital copy on your phone, or ask a neighbour to confirm you live there.' },
      { q: 'Does a key broken in the lock change the price?', a: 'Often a little. The locksmith has to pull the broken piece out of the cylinder before opening, with an extractor; if that fails or the cylinder is damaged, it has to be replaced. Ask for the extraction and any cylinder to appear on separate lines of the quote, each with its price.' },
    ],
    body: (h) => {
      const e = ex(h);
      return `<h2>Locked door opening price, by day and at night</h2>
${h.table(['Situation', 'Usual price', 'Refuse above'], [['Daytime, outside the Paris region', h.rng(e.j.bas, e.j.haut), h.eur(e.j.alerte)], ['Evening, night or weekend', h.rng(e.n.bas, e.n.haut), h.eur(e.n.alerte)], ['Daytime, Paris region', h.rng(e.i.bas, e.i.haut), h.eur(e.i.alerte)], ['Standard cylinder to replace if drilled', h.rng(e.c.bas, e.c.haut), h.eur(e.c.alerte)]], 'Standard door locked with a key, 2026 estimate incl. VAT', ['l', 'r', 'r'])}
<p>Only two guides price this situation separately: ${h.src('habitatpresto', 'Habitatpresto')} and ${h.src('mesdepanneurs', 'MesDépanneurs')}. ${h.src('goodassur', 'Goodassur')} only notes that a locked door pushes the cost to the top of its range. With two sources the range is less robust than for a slammed door: the estimator says so by showing the number of sources.</p>
<h2>Picking or drilling: what changes on the bill</h2>
<p>Picking moves the cylinder’s pins until it can turn. It leaves no trace and needs no part. Drilling destroys the cylinder: it has to be replaced, and that is often where the bill runs away, when a top-end model is fitted without you choosing it. Insist that the model and its price appear on the quote, and compare them with the range for ${h.a('changement-cylindre', 'cylinder replacement')}.</p>
<h2>Lost or stolen keys: change the cylinder or not?</h2>
<p>If the keys are simply lost at home, there is no rush. If they were stolen along with something showing your address, change the cylinder: it is the only way to make the stolen key useless. In that case the theft cover of your home insurance may pay for the replacement; the page on ${h.a('assurance-serrurier', 'insurance and locksmiths')} gives the conditions. A tenant who loses the keys pays, as a tenant repair under French rules.</p>
<h2>Quote first, even for a locked door</h2>
<p>An emergency does not remove the need for a quote: since the ${h.src('arrete2017', 'order of 24 January 2017')} it is due before any call-out, whatever the amount. It must separate the opening, the call-out charge and, where relevant, the replacement cylinder with its unit price.</p>`;
    },
  },
});
