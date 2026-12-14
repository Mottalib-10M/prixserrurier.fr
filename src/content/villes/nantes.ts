import { defineGuide } from '../../lib/guide-types';
import { grilleVille, est } from '../../lib/ville';

export default defineGuide({
  id: 'nantes',
  group: 'villes',
  order: 6,
  tool: 'prix',
  outil: { defaultVille: 'nantes' },
  related: ['changement-cylindre', 'assurance-serrurier', 'rennes', 'devis-serrurier'],
  sources: ['reparationsLocatives', 'habitatpresto'],
  fr: {
    slug: 'serrurier-nantes-prix',
    nav: 'Nantes',
    card: 'Changer le barillet en emménageant : prix et qui paie.',
    title: 'Serrurier Nantes : prix 2026, cylindre après emménagement',
    description: 'Serrurier à Nantes : prix 2026 d’une ouverture de porte ou d’un cylindre, de jour et de nuit, et faut-il changer le cylindre en emménageant, aux frais de qui.',
    h1: 'Serrurier à Nantes : prix d’une intervention en 2026',
    intro: (h) => { const j = est(h, 'claquee_simple', 'province'); return `À Nantes, un serrurier pour une porte claquée coûte en général ${h.rng(j.bas, j.haut)} en journée. Au-delà de ${h.eur(j.alerte)}, refusez.`; },
    resume: (h) => {
      const c = est(h, 'cylindre', 'province'), j = est(h, 'claquee_simple', 'province');
      return `À Nantes, notre calcul applique les prix nationaux, faute de mesure publique d’un écart local. Un changement de barillet européen standard, fourniture et pose comprises, coûte couramment ${h.rng(c.bas, c.haut)} en journée, selon la seule source qui le chiffre, Habitatpresto ; une ouverture de porte simple claquée ${h.rng(j.bas, j.haut)}. En emménageant, on ignore qui détient encore une clé : ancien locataire, agence, artisan, voisin. Changer le barillet rend toutes ces clés inutiles, sans toucher à la serrure. La question du payeur dépend du statut. Un propriétaire occupant paie lui-même. Un locataire qui change le barillet par précaution le paie aussi, mais doit garder l’ancien et le remettre en place, ou laisser le nouveau avec toutes ses clés, en partant.`;
    },
    faqs: (h) => [
      { q: 'Un locataire peut-il changer le barillet sans l’accord du propriétaire ?', a: 'Oui, changer un barillet n’est pas une transformation du logement : c’est un aménagement que le locataire peut faire. Il doit simplement rendre le logement avec un barillet en état et toutes les clés correspondantes. Le plus simple est de conserver l’ancien barillet et de le remonter au départ.' },
      { q: 'Le propriétaire doit-il fournir des clés qui fonctionnent ?', a: 'Oui : il doit délivrer un logement en bon état d’usage, serrure comprise, avec les clés nécessaires. Une serrure défectueuse à l’entrée dans les lieux, ou un barillet usé, reste à sa charge. Faites noter le nombre de clés remises et l’état de la serrure dans l’état des lieux d’entrée.' },
      { q: 'Le propriétaire peut-il garder un double des clés ?', a: 'Il peut en conserver un, mais pas entrer dans le logement sans l’accord du locataire, sauf urgence avérée. Si vous changez le barillet, rien ne vous oblige à lui remettre une clé pendant le bail. En partant, rendez le logement avec un barillet et toutes ses clés, comme indiqué dans l’état des lieux.' },
    ],
    body: (h) => {
      const c = est(h, 'cylindre', 'province');
      return `<h2>Prix d’un serrurier à Nantes par intervention</h2>
${grilleVille(h, 'Nantes', 'province')}
<h2>Changer le barillet en emménageant : le calcul</h2>
<p>${h.src('habitatpresto', 'Habitatpresto')} publie ${h.rng(90, 180)} pour un barillet européen standard posé. Un barillet de sécurité, avec carte de propriété, coûte davantage mais empêche la copie des clés sans la carte. Pour un appartement en immeuble, le standard suffit souvent ; pour une maison ou un rez-de-chaussée exposé, le modèle de sécurité se justifie. Un bricoleur peut aussi poser lui-même un barillet acheté en magasin, porte ouverte : il suffit de relever les cotes de l’ancien.</p>
<h2>Locataire ou propriétaire : qui paie quoi</h2>
${h.table(['Situation', 'Qui paie'], [['Barillet usé ou défectueux à l’entrée', 'Propriétaire'], ['Changement par précaution du locataire', 'Locataire'], ['Clés perdues par le locataire', 'Locataire'], ['Serrure forcée lors d’un cambriolage', 'Assurance, selon contrat']], 'Changement de barillet : répartition des frais', ['l', 'l'])}
<p>Le ${h.src('reparationsLocatives', 'décret sur les réparations locatives')} met à la charge du locataire le menu entretien des serrures et le remplacement des clés égarées. L’usure normale reste au propriétaire.</p>
<h2>Bien rédiger l’état des lieux</h2>
<p>Notez le nombre de clés de chaque porte, de la boîte aux lettres et des badges, et l’état de la serrure. C’est ce document qui tranchera, au départ, si un barillet doit être payé. Au-delà de ${h.eur(c.alerte)} en journée pour un barillet standard posé, le prix dépasse la fourchette publiée.</p>`;
    },
  },
  en: {
    slug: 'locksmith-nantes-price',
    nav: 'Nantes',
    card: 'Changing the cylinder when you move in: price and who pays.',
    title: 'Locksmith Nantes: 2026 prices, new cylinder on moving in',
    description: 'Locksmith in Nantes: 2026 price of a door opening or a cylinder, by day and at night, and whether to change the cylinder when you move in, and at whose expense.',
    h1: 'Locksmith in Nantes: what a call-out costs in 2026',
    intro: (h) => { const j = est(h, 'claquee_simple', 'province'); return `In Nantes, a locksmith for a slammed door usually costs ${h.rng(j.bas, j.haut)} by day. Above ${h.eur(j.alerte)}, refuse.`; },
    resume: (h) => {
      const c = est(h, 'cylindre', 'province'), j = est(h, 'claquee_simple', 'province');
      return `In Nantes, the estimator applies national prices, for lack of a public measure of a local gap. Replacing a standard euro cylinder, supplied and fitted, usually costs ${h.rng(c.bas, c.haut)} by day, according to the only source that prices it, Habitatpresto; opening a standard slammed door ${h.rng(j.bas, j.haut)}. On moving in, you do not know who still has a key: the previous tenant, the agency, a tradesperson, a neighbour. Changing the cylinder makes all those keys useless without touching the lock. Who pays depends on your status. An owner-occupier pays. A tenant who changes the cylinder as a precaution pays too, but must keep the old one and refit it, or leave the new one with all its keys, on moving out.`;
    },
    faqs: (h) => [
      { q: 'Can a tenant change the cylinder without the landlord’s consent?', a: 'Yes, changing a cylinder is not an alteration of the home: it is a fitting the tenant may make. They simply have to hand back the home with a working cylinder and all its keys. The easiest way is to keep the old cylinder and refit it on leaving.' },
      { q: 'Must the landlord provide working keys?', a: 'Yes: they must hand over a home in good working order, lock included, with the keys needed. A faulty lock on moving in, or a worn cylinder, remains their cost. Have the number of keys handed over and the state of the lock noted in the check-in inventory.' },
      { q: 'Can the landlord keep a spare key?', a: 'They may keep one, but cannot enter the home without the tenant’s consent, except in a genuine emergency. If you change the cylinder, nothing obliges you to give them a key during the lease. On leaving, hand back the home with a cylinder and all its keys, as stated in the inventory.' },
    ],
    body: (h) => {
      const c = est(h, 'cylindre', 'province');
      return `<h2>Locksmith prices in Nantes by job</h2>
${grilleVille(h, 'Nantes', 'province')}
<h2>Changing the cylinder on moving in: the sums</h2>
<p>${h.src('habitatpresto', 'Habitatpresto')} publishes ${h.rng(90, 180)} for a standard euro cylinder fitted. A security cylinder with an ownership card costs more but stops keys being copied without the card. For a flat in a building, a standard one is often enough; for a house or an exposed ground-floor flat, the security model is worth it. A handy person can also fit a shop-bought cylinder themselves with the door open: just measure the old one.</p>
<h2>Tenant or landlord: who pays what</h2>
${h.table(['Situation', 'Who pays'], [['Cylinder worn or faulty on moving in', 'Landlord'], ['Tenant’s precautionary change', 'Tenant'], ['Keys lost by the tenant', 'Tenant'], ['Lock forced in a burglary', 'Insurance, depending on policy']], 'Cylinder change: who bears the cost', ['l', 'l'])}
<p>The French ${h.src('reparationsLocatives', 'decree on tenant repairs')} makes the tenant responsible for minor lock upkeep and replacing lost keys. Normal wear stays with the landlord.</p>
<h2>Writing the inventory properly</h2>
<p>Note the number of keys for each door, the letterbox and any fobs, and the state of the lock. That document decides, on moving out, whether a cylinder must be paid for. Above ${h.eur(c.alerte)} by day for a standard cylinder fitted, the price is above the published range.</p>`;
    },
  },
});
