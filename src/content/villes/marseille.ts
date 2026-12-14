import { defineGuide } from '../../lib/guide-types';
import { grilleVille, est } from '../../lib/ville';

export default defineGuide({
  id: 'marseille',
  group: 'villes',
  order: 2,
  tool: 'prix',
  outil: { defaultVille: 'marseille' },
  related: ['arnaque-serrurier', 'devis-serrurier', 'porte-claquee', 'toulon'],
  sources: ['dgccrfArnaques', 'signalConso', 'arrete2017'],
  fr: {
    slug: 'serrurier-marseille-prix',
    nav: 'Marseille',
    card: 'Le prix habituel, et comment trier les numéros affichés en ligne.',
    title: 'Serrurier Marseille : prix 2026 et pièges des faux artisans',
    description: 'Serrurier à Marseille : prix 2026 d’une ouverture de porte ou d’un cylindre, de jour et de nuit, et comment repérer une plateforme qui se dit artisan local.',
    h1: 'Serrurier à Marseille : le juste prix en 2026',
    intro: (h) => { const j = est(h, 'claquee_simple', 'province'); return `À Marseille, un serrurier pour une porte claquée coûte en général ${h.rng(j.bas, j.haut)} en journée. Au-delà de ${h.eur(j.alerte)}, refusez.`; },
    resume: (h) => {
      const j = est(h, 'claquee_simple', 'province'), f = est(h, 'fermee_simple', 'province');
      return `À Marseille, aucun guide ne publie de prix moyen propre à la ville, et l’Insee (l’institut officiel des statistiques) ne mesure pas d’écart de prix spécifique à la région marseillaise : notre calcul applique donc les prix nationaux. Une ouverture de porte simple claquée coûte couramment ${h.rng(j.bas, j.haut)} en journée, une porte fermée à clé ${h.rng(f.bas, f.haut)}. Le vrai risque n’est pas le niveau des prix, mais l’intermédiaire. Une recherche « serrurier Marseille » affiche beaucoup d’annonces et de pages à adresse locale derrière lesquelles se trouve parfois une plateforme nationale, qui transmet l’appel à un intervenant rémunéré au pourcentage. La répression des fraudes (DGCCRF) décrit précisément ce schéma. Le moyen de s’en protéger tient en trois questions au téléphone : qui vient, d’où, et pour quel prix total.`;
    },
    sousOutil: () => `<p class="not-prose rounded-lg bg-navy-50 p-3 text-sm text-navy-900"><strong>Un numéro en 04 garantit-il un serrurier de la région ?</strong> Non. Un numéro géographique se loue n’importe où et peut renvoyer vers un centre d’appels. C’est le nom de l’entreprise, son immatriculation et l’adresse portée sur le devis qui comptent, pas l’indicatif. Un numéro surtaxé, commençant par 08, doit vous alerter davantage encore.</p>`,
    faqs: (h) => [
      { q: 'Un serrurier coûte-t-il plus cher à Marseille qu’ailleurs ?', a: `Aucune source publique ne mesure d’écart propre à Marseille : notre calcul applique donc les prix nationaux, les mêmes qu’à Lyon ou à Toulouse. Une porte simple claquée coûte couramment ${h.rng(h.M.estimer('claquee_simple').bas, h.M.estimer('claquee_simple').haut)} en journée ; au-delà de ${h.eur(h.M.estimer('claquee_simple').alerte)}, refusez. Un prix plus élevé doit s’expliquer par écrit sur le devis : soirée, week-end, porte blindée ou pièce remplacée.` },
      { q: 'Comment savoir si un serrurier marseillais est vraiment local ?', a: 'Demandez le nom de l’entreprise et son numéro SIREN, puis vérifiez-les sur l’annuaire des entreprises de l’État : l’adresse du siège y figure. Une entreprise dont le siège est à l’autre bout de la France, ou un numéro surtaxé, signalent un intermédiaire. Un artisan installé donne son adresse sans hésiter.' },
      { q: 'Peut-on trouver un serrurier marseillais sans passer par Internet ?', a: 'Oui : le bouche-à-oreille, le syndic, le gardien ou une quincaillerie du quartier connaissent souvent un artisan installé. C’est le moyen le plus sûr d’éviter les intermédiaires. Notez son numéro avant d’en avoir besoin, pour ne pas chercher dans l’urgence, seul devant la porte, le soir.' },
    ],
    body: (h) => {
      const j = est(h, 'claquee_simple', 'province');
      return `<h2>Prix d’un serrurier à Marseille par intervention</h2>
${grilleVille(h, 'Marseille', 'province')}
<p>Ces fourchettes sont les prix nationaux, sans supplément régional : nous n’ajoutons un écart de prix que là où une source publique le mesure, ce qui n’est le cas que pour Paris et sa région.</p>
<h2>Plateformes et faux artisans locaux</h2>
<p>La ${h.src('dgccrfArnaques', 'DGCCRF')} décrit des sociétés qui achètent les premières places des moteurs de recherche, publient des pages au nom de quartiers ou de villes, et sous-traitent l’intervention. Le client croit appeler un artisan voisin. L’intervenant, payé au pourcentage, a intérêt à gonfler la facture. Ce modèle n’est pas illégal en soi, mais il devient une pratique commerciale trompeuse quand l’entreprise se fait passer pour locale.</p>
<h2>Trois questions avant de dire oui</h2>
<ol>
<li><strong>Qui vient ?</strong> Le nom de l’entreprise qui interviendra, et non celui du site appelé.</li>
<li><strong>D’où ?</strong> Un délai d’arrivée de plus d’une heure en journée trahit souvent un intervenant lointain, et un déplacement facturé en conséquence.</li>
<li><strong>Pour quel prix total ?</strong> Déplacement, ouverture et supplément éventuel compris. Au-delà de ${h.eur(j.alerte)} pour une porte simple claquée en journée, aucun guide ne justifie le montant.</li>
</ol>
<h2>Si la facture dérape</h2>
<p>L’${h.src('arrete2017', 'arrêté de 2017')} impose le devis avant tout travail. Sans devis, ou au-delà du devis signé, contestez par écrit et signalez l’entreprise sur ${h.src('signalConso', 'SignalConso')} (le site de l’État pour signaler une entreprise) : les signalements sont transmis aux enquêteurs du département des Bouches-du-Rhône.</p>`;
    },
  },
  en: {
    slug: 'locksmith-marseille-price',
    nav: 'Marseille',
    card: 'The usual price, and how to sort the numbers shown online.',
    title: 'Locksmith Marseille: 2026 prices and fake local firms',
    description: 'Locksmith in Marseille: 2026 price of a door opening or a cylinder, by day and at night, and how to spot a call-out platform posing as a local tradesperson.',
    h1: 'Locksmith in Marseille: the fair price in 2026',
    intro: (h) => { const j = est(h, 'claquee_simple', 'province'); return `In Marseille, a locksmith for a slammed door usually costs ${h.rng(j.bas, j.haut)} by day. Above ${h.eur(j.alerte)}, refuse.`; },
    resume: (h) => {
      const j = est(h, 'claquee_simple', 'province'), f = est(h, 'fermee_simple', 'province');
      return `In Marseille, no guide publishes a city-specific average price, and Insee measures no price gap specific to the Marseille area: the estimator therefore applies national prices. Opening a standard slammed door usually costs ${h.rng(j.bas, j.haut)} by day, a locked door ${h.rng(f.bas, f.haut)}. The real risk is not the price level but the middleman. A search for a locksmith in Marseille shows many ads and pages with a local address, sometimes fronting a national platform that passes the call to someone paid on commission. The DGCCRF, France’s consumer authority, describes exactly this pattern. Protecting yourself takes three questions on the phone: who is coming, from where, and for what total price, call-out included. A business that cannot answer all three is best avoided.`;
    },
    sousOutil: () => `<p class="not-prose rounded-lg bg-navy-50 p-3 text-sm text-navy-900"><strong>Does an 04 number guarantee a local locksmith?</strong> No. A geographic number can be rented from anywhere and forwarded to a call centre. What counts is the company name, its registration and the address on the quote, not the dialling code. A premium-rate number starting with 08 should worry you even more.</p>`,
    faqs: (h) => [
      { q: 'Does a locksmith cost more in Marseille than elsewhere?', a: `No public source measures a gap specific to Marseille, so our calculation applies national prices, the same as in Lyon or Toulouse. A standard slammed door usually costs ${h.rng(h.M.estimer('claquee_simple').bas, h.M.estimer('claquee_simple').haut)} by day; above ${h.eur(h.M.estimer('claquee_simple').alerte)}, refuse. A higher price must be explained in writing on the quote: evening, weekend, armoured door or a replaced part.` },
      { q: 'How can I tell if a Marseille locksmith is really local?', a: 'Ask for the company name and its SIREN number, then check them on the French government business directory: the registered address is listed. A head office at the other end of France, or a premium-rate number, points to a middleman. A local tradesperson gives their address without hesitation.' },
      { q: 'Can I find a Marseille locksmith without going online?', a: 'Yes: word of mouth, the managing agent, the caretaker or a local hardware shop often know an established tradesperson. It is the safest way to avoid middlemen. Save their number before you need it, so you are not searching in a hurry, alone outside the door, in the evening.' },
    ],
    body: (h) => {
      const j = est(h, 'claquee_simple', 'province');
      return `<h2>Locksmith prices in Marseille by job</h2>
${grilleVille(h, 'Marseille', 'province')}
<p>These ranges are national prices with no regional uplift: we only apply a factor where a public source measures one, which is the case for the Paris region alone.</p>
<h2>Platforms and fake local firms</h2>
<p>The ${h.src('dgccrfArnaques', 'DGCCRF')} describes companies that buy the top places on search engines, publish pages named after districts or towns, and subcontract the job. The customer thinks they are calling a neighbourhood tradesperson. The person sent, paid on commission, has every reason to inflate the bill. The model is not illegal in itself, but it becomes a misleading commercial practice when the business poses as local.</p>
<h2>Three questions before you say yes</h2>
<ol>
<li><strong>Who is coming?</strong> The name of the business that will do the job, not of the website called.</li>
<li><strong>From where?</strong> An arrival time over an hour by day often gives away someone far off, with a call-out charge to match.</li>
<li><strong>What total price?</strong> Call-out, opening and any surcharge included. Above ${h.eur(j.alerte)} for a standard slammed door by day, no guide supports the amount.</li>
</ol>
<h2>If the bill runs away</h2>
<p>The ${h.src('arrete2017', '2017 order')} requires a quote before any work. With no quote, or above the signed quote, dispute in writing and report the business on ${h.src('signalConso', 'SignalConso')}: reports go to the investigators for the Bouches-du-Rhône département.</p>`;
    },
  },
});
