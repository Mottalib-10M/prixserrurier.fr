import { defineGuide } from '../../lib/guide-types';
import { grilleVille, est } from '../../lib/ville';

export default defineGuide({
  id: 'nice',
  group: 'villes',
  order: 5,
  tool: 'prix',
  outil: { defaultVille: 'nice' },
  related: ['assurance-serrurier', 'serrurier-nuit', 'porte-claquee', 'toulon'],
  sources: ['groupama', 'maif', 'matmut'],
  fr: {
    slug: 'serrurier-nice-prix',
    nav: 'Nice',
    card: 'Bloqué dehors loin de chez soi : location, assistance, prix.',
    title: 'Serrurier Nice : prix 2026 et clés perdues en vacances',
    description: 'Serrurier à Nice : prix 2026 d’une ouverture de porte, de jour et de nuit, et que faire quand on perd les clés d’une location ou d’un logement de vacances.',
    h1: 'Serrurier à Nice : prix d’une intervention en 2026',
    intro: (h) => { const j = est(h, 'claquee_simple', 'province'); return `À Nice, un serrurier pour une porte claquée coûte en général ${h.rng(j.bas, j.haut)} en journée. Au-delà de ${h.eur(j.alerte)}, refusez.`; },
    resume: (h) => {
      const j = est(h, 'claquee_simple', 'province'), n = est(h, 'claquee_simple', 'province', 'hors');
      return `Pour un serrurier à Nice, notre calcul applique les prix nationaux : aucune source publique ne mesure d’écart propre à la Côte d’Azur pour ce métier. Une ouverture de porte simple claquée coûte couramment ${h.rng(j.bas, j.haut)} en journée et ${h.rng(n.bas, n.haut)} le soir, la nuit ou le week-end. La particularité niçoise tient aux occupants : touristes, locataires saisonniers, propriétaires de résidences secondaires. Pour eux, la première question n’est pas le prix mais le bon interlocuteur. Dans une location de vacances, le propriétaire ou la conciergerie a presque toujours un double : un appel peut éviter le serrurier. Pour une résidence secondaire, l’assistance de l’assurance habitation couvre parfois l’intervention, à condition de l’appeler avant le serrurier.`;
    },
    faqs: (h) => [
      { q: 'J’ai perdu les clés d’une location de vacances : qui paie le serrurier ?', a: 'En principe vous, comme pour les clés perdues d’un logement loué à l’année : la perte est de votre fait. Appelez d’abord le propriétaire ou la conciergerie, qui ont souvent un double. Si un serrurier doit intervenir, le propriétaire peut exiger le changement du barillet (la pièce où entre la clé), à vos frais, si les clés perdues portaient l’adresse.' },
      { q: 'Mon assurance habitation couvre-t-elle une location de vacances ?', a: 'Souvent, au titre de la garantie villégiature, qui étend la responsabilité civile au logement loué pour les vacances. Elle couvre les dommages causés au logement, rarement la simple ouverture de porte. Vérifiez si votre contrat prévoit aussi une assistance serrurerie hors du domicile principal.' },
      { q: 'Le propriétaire d’une location saisonnière peut-il facturer un changement de serrure ?', a: 'Oui, si les clés perdues permettent d’identifier le logement et que le changement est justifié par une facture. Le montant doit correspondre à un remplacement équivalent, pas à une montée en gamme. Il peut être retenu sur le dépôt de garantie ; demandez la facture et comparez-la au prix habituel d’un barillet.' },
    ],
    body: (h) => {
      const j = est(h, 'claquee_simple', 'province');
      return `<h2>Prix d’un serrurier à Nice par intervention</h2>
${grilleVille(h, 'Nice', 'province')}
<h2>Bloqué dehors loin de chez soi : par où commencer</h2>
<ol>
<li><strong>Location courte durée :</strong> contacter l’hôte ou la conciergerie par la messagerie de la plateforme de réservation, qui garde une trace.</li>
<li><strong>Résidence secondaire :</strong> appeler le voisin ou le gardien qui détient un double, puis l’assistance de l’assurance habitation.</li>
<li><strong>En dernier recours :</strong> un serrurier, avec un prix total annoncé au téléphone et un devis signé sur place.</li>
</ol>
<h2>Ce que disent les assureurs</h2>
<p>${h.src('groupama', 'Groupama')}, ${h.src('maif', 'la MAIF')} et ${h.src('matmut', 'la Matmut')} rappellent que la prise en charge d’un serrurier dépend du contrat : garantie vol en cas d’effraction, assistance ou option pour la perte de clés. Pour un visiteur étranger, l’assurance voyage ou la carte bancaire haut de gamme comportent parfois une assistance comparable.</p>
<h2>Visiteurs étrangers : les règles françaises s’appliquent</h2>
<p>Un touriste bénéficie des mêmes protections qu’un résident : prix annoncés avant le déplacement, devis écrit avant le travail, facture détaillée. Payer par carte ou chèque, jamais en liquide, laisse une trace utile en cas de contestation, même après le retour au pays. Au-delà de ${h.eur(j.alerte)} en journée pour une porte simple claquée, le prix dépasse tous les tarifs publiés.</p>
<h2>Avant de partir</h2>
<p>Photographiez la clé et notez le numéro gravé sur la carte de propriété si le barillet en a une : en cas de perte, un double pourra être commandé au lieu de changer le barillet.</p>`;
    },
  },
  en: {
    slug: 'locksmith-nice-price',
    nav: 'Nice',
    card: 'Locked out far from home: rentals, assistance, price.',
    title: 'Locksmith Nice: 2026 prices and keys lost on holiday',
    description: 'Locksmith in Nice: 2026 price of a door opening, by day and at night, and what to do when you lose the keys to a holiday let or second home in France.',
    h1: 'Locksmith in Nice: what a call-out costs in 2026',
    intro: (h) => { const j = est(h, 'claquee_simple', 'province'); return `In Nice, a locksmith for a slammed door usually costs ${h.rng(j.bas, j.haut)} by day. Above ${h.eur(j.alerte)}, refuse.`; },
    resume: (h) => {
      const j = est(h, 'claquee_simple', 'province'), n = est(h, 'claquee_simple', 'province', 'hors');
      return `For a locksmith in Nice, the estimator applies national prices: no public source measures a gap specific to the Riviera for this trade. Opening a standard slammed door usually costs ${h.rng(j.bas, j.haut)} by day and ${h.rng(n.bas, n.haut)} in the evening, at night or at weekends. What sets Nice apart is who calls: tourists, seasonal tenants, second-home owners. For them, the first question is not the price but whom to call. In a holiday let, the owner or the key-holding service almost always has a spare: one call can avoid the locksmith. For a second home, the assistance cover of home insurance sometimes pays for the job, provided you call it before the locksmith. Either way, French consumer rules apply to visitors too.`;
    },
    faqs: (h) => [
      { q: 'I lost the keys to a holiday let: who pays the locksmith?', a: 'In principle you, as with lost keys to a year-round rental: the loss is yours. Call the owner or the key-holding service first, as they often have a spare. If a locksmith has to come, the owner may require the cylinder (the part the key goes into) to be changed at your expense if the lost keys carried the address.' },
      { q: 'Does my home insurance cover a holiday let?', a: 'Often, through holiday cover (villégiature) that extends liability to a home rented for holidays. It covers damage to the property, rarely a simple door opening. Check whether your policy also includes locksmith assistance away from your main home, and keep every receipt.' },
      { q: 'Can a holiday let owner bill me for a lock change?', a: 'Yes, if the lost keys could identify the property and the change is backed by an invoice. The amount should match an equivalent replacement, not an upgrade. It can be taken from the deposit; ask for the invoice and compare it with the usual price of a cylinder.' },
    ],
    body: (h) => {
      const j = est(h, 'claquee_simple', 'province');
      return `<h2>Locksmith prices in Nice by job</h2>
${grilleVille(h, 'Nice', 'province')}
<h2>Locked out far from home: where to start</h2>
<ol>
<li><strong>Short-term rental:</strong> contact the host or key-holding service through the booking platform’s messaging, which keeps a record.</li>
<li><strong>Second home:</strong> call the neighbour or caretaker who holds a spare, then your home insurer’s assistance line.</li>
<li><strong>Last resort:</strong> a locksmith, with a total price stated on the phone and a quote signed on site.</li>
</ol>
<h2>What insurers say</h2>
<p>${h.src('groupama', 'Groupama')}, ${h.src('maif', 'MAIF')} and ${h.src('matmut', 'Matmut')} point out that locksmith cover depends on the policy: theft cover after a break-in, assistance or an add-on for lost keys. For a foreign visitor, travel insurance or a premium bank card sometimes includes similar assistance.</p>
<h2>Foreign visitors: French rules apply</h2>
<p>A tourist gets the same protection as a resident: prices stated before the call-out, a written quote before the work, an itemised invoice. Paying by card or cheque, never in cash, leaves a record that helps with a dispute, even after you have gone home. Above ${h.eur(j.alerte)} by day for a standard slammed door, the price is higher than every published rate.</p>
<h2>Before you travel</h2>
<p>Photograph the key and note the number on the ownership card if the cylinder has one: if the keys are lost, a copy can be ordered instead of changing the cylinder.</p>`;
    },
  },
});
