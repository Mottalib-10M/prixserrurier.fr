import { defineGuide, type Helpers } from '../../lib/guide-types';

const ex = (h: Helpers) => ({ c: h.M.estimer('claquee_simple'), cy: h.M.estimer('cylindre'), t: h.M.estimer('serrure_3pts') });

export default defineGuide({
  id: 'assurance-serrurier',
  group: 'droits',
  order: 3,
  tool: 'prix',
  outil: {},
  related: ['changement-cylindre', 'serrure-3-points', 'devis-serrurier', 'porte-fermee-a-cle'],
  sources: ['groupama', 'maif', 'matmut', 'reparationsLocatives'],
  fr: {
    slug: 'serrurier-assurance-habitation',
    nav: 'Assurance et locataire',
    card: 'Qui paie le serrurier : assureur, propriétaire ou locataire.',
    title: 'Serrurier et assurance habitation 2026 : qui paie quoi ?',
    description: 'Serrurier et assurance habitation : quand l’assureur rembourse, ce que paient locataire et propriétaire, et les prix habituels à comparer avant de déclarer.',
    h1: 'Serrurier : assurance, propriétaire ou locataire, qui paie ?',
    intro: 'Serrurier et assurance habitation : clés perdues, porte claquée, serrure forcée, selon la cause, la facture revient à l’assureur, au propriétaire ou à vous. Le prix habituel sert aussi à décider s’il vaut la peine de déclarer.',
    resume: (h) => {
      const e = ex(h);
      return `Trois situations se distinguent. Après une effraction ou une tentative, la garantie vol de l’assurance habitation prend en charge en général la remise en état des serrures et des portes forcées, sous réserve de la franchise et d’un dépôt de plainte. Après une perte de clés ou une porte claquée, c’est l’assistance qui compte : certains contrats, ou une option, couvrent l’intervention d’un serrurier, souvent avec un plafond ; beaucoup ne couvrent rien. Enfin, entre locataire et propriétaire, le décret de 1987 sur les réparations locatives met à la charge du locataire le remplacement des clés égarées et des petites pièces des serrures, tandis que l’usure et la vétusté restent au propriétaire. Avant de déclarer, comparez la franchise au prix habituel : ${h.rng(e.c.bas, e.c.haut)} pour une porte claquée, ${h.rng(e.cy.bas, e.cy.haut)} pour un barillet (la pièce où entre la clé), ${h.rng(e.t.bas, e.t.haut)} pour une serrure 3 points (ferme en 3 endroits).`;
    },
    faqs: (h) => [
      { q: 'L’assurance rembourse-t-elle un serrurier pour une porte claquée ?', a: 'Seulement si votre contrat comporte une assistance serrurerie, de base ou en option. La garantie vol ne joue pas : il n’y a pas d’effraction. Appelez l’assistance de votre assurance avant le serrurier : la plupart n’indemnisent que l’intervention qu’ils ont eux-mêmes organisée, ou exigent leur accord préalable.' },
      { q: 'Le propriétaire peut-il retenir le changement de serrure sur le dépôt de garantie ?', a: 'Oui, si les clés n’ont pas toutes été rendues ou si la serrure a été abîmée par le locataire, justificatif à l’appui. Une serrure usée par le temps ne peut pas être imputée au locataire. Rendez toutes les clés reçues à l’entrée, et faites-le noter sur l’état des lieux de sortie.' },
      { q: 'L’assurance carte bancaire couvre-t-elle un serrurier ?', a: 'Certaines cartes haut de gamme incluent une assistance ou une garantie perte et vol de clés, souvent limitée aux clés perdues en même temps que la carte ou les papiers. Les conditions sont strictes et les plafonds bas. Relisez la notice de votre carte avant d’engager des frais, et gardez tous les justificatifs.' },
    ],
    body: (h) => {
      const e = ex(h);
      return `<h2>Ce que couvre l’assurance habitation, cause par cause</h2>
${h.table(['Cause', 'Garantie en jeu', 'Prix habituel à comparer'], [['Effraction ou tentative', 'Vol et vandalisme, après plainte', h.rng(e.t.bas, e.t.haut)], ['Clés volées avec l’adresse', 'Selon contrat : vol ou option perte de clés', h.rng(e.cy.bas, e.cy.haut)], ['Clés perdues', 'Option perte de clés ou assistance, si souscrite', h.rng(e.cy.bas, e.cy.haut)], ['Porte claquée', 'Assistance serrurerie, si souscrite', h.rng(e.c.bas, e.c.haut)]], 'Prix habituel de jour, estimation 2026, taxes comprises', ['l', 'l', 'r'])}
<p>Les assureurs présentent leurs garanties de façon proche : ${h.src('groupama', 'Groupama')}, ${h.src('maif', 'la MAIF')} et ${h.src('matmut', 'la Matmut')} publient chacun une page sur le serrurier et l’assurance. Les plafonds, franchises et conditions varient d’un contrat à l’autre : seules vos conditions générales et particulières font foi.</p>
<h2>Locataire ou propriétaire</h2>
<p>Le ${h.src('reparationsLocatives', 'décret n° 87-712 du 26 août 1987')} liste les réparations locatives. Il y range le graissage des serrures et le remplacement des petites pièces, ainsi que celui des clés égarées ou détériorées. Le locataire paie donc le changement de barillet après une perte de clés, et l’ouverture d’une porte qu’il a claquée. Le propriétaire paie le remplacement d’une serrure hors d’usage par vétusté, ou d’une porte défectueuse.</p>
<h2>Bien déclarer</h2>
<ol>
<li>En cas d’effraction, porter plainte et déclarer le sinistre dans le délai du contrat, souvent deux jours ouvrés pour un vol.</li>
<li>Appeler l’assistance avant le serrurier si le contrat en prévoit une.</li>
<li>Garder le devis, la facture détaillée et les pièces remplacées.</li>
<li>Ne pas laisser poser un modèle très au-dessus de l’existant sans accord de l’assureur : l’indemnisation porte sur une remise en état équivalente.</li>
</ol>
<h2>Déclarer ou payer soi-même ?</h2>
<p>Si la franchise dépasse le prix de l’intervention, déclarer ne rapporte rien. Pour une porte claquée ouverte à ${h.rng(e.c.bas, e.c.haut)}, c’est souvent le cas avec une franchise de 150 euros ou plus. Au-delà, notamment après une effraction, la déclaration se justifie presque toujours.</p>`;
    },
  },
  en: {
    slug: 'locksmith-home-insurance-france',
    nav: 'Insurance and tenants',
    card: 'Who pays the locksmith: insurer, landlord or tenant.',
    title: 'Locksmith and home insurance in France 2026: who pays?',
    description: 'Locksmiths and French home insurance: when the insurer pays, what tenant and landlord each pay, and the usual prices to compare before you make a claim.',
    h1: 'Locksmith in France: insurer, landlord or tenant, who pays?',
    intro: 'Locksmith and home insurance in France: lost keys, a slammed door, a forced lock: the bill goes to the insurer, the landlord or you. The usual price also tells you whether a claim is worth it.',
    resume: (h) => {
      const e = ex(h);
      return `Three situations differ. After a break-in or attempt, the theft cover of French home insurance usually pays to restore forced locks and doors, subject to the excess and a police report. After lost keys or a slammed door, what matters is assistance: some policies, or an add-on, cover a locksmith call-out, often with a cap; many cover nothing. Between tenant and landlord, the 1987 decree on tenant repairs makes the tenant pay for replacing lost keys and small lock parts, while wear and age stay with the landlord. Before claiming, compare the excess with the usual price: ${h.rng(e.c.bas, e.c.haut)} for a slammed door, ${h.rng(e.cy.bas, e.cy.haut)} for a cylinder (the part the key goes into), ${h.rng(e.t.bas, e.t.haut)} for a 3-point lock (bolting in 3 places). Whatever the cause, keep the quote and the itemised invoice: the insurer, the landlord or a court will ask for them.`;
    },
    faqs: (h) => [
      { q: 'Does insurance pay a locksmith for a slammed door?', a: 'Only if your policy includes locksmith assistance, as standard or as an add-on. Theft cover does not apply: there was no break-in. Call the assistance line before the locksmith: most only pay for a call-out they arranged themselves, or need their prior agreement.' },
      { q: 'Can the landlord deduct a lock change from the deposit?', a: 'Yes, if not all keys were returned or the tenant damaged the lock, with proof. A lock worn out by age cannot be charged to the tenant. Return every key you received at check-in, and have it noted on the check-out inventory.' },
      { q: 'Does bank card insurance cover a locksmith?', a: 'Some premium cards include assistance or lost and stolen key cover, often limited to keys lost along with the card or ID papers. Conditions are strict and caps low. Read your card’s terms before running up costs, and keep every receipt.' },
    ],
    body: (h) => {
      const e = ex(h);
      return `<h2>Locksmith and home insurance in France, cause by cause</h2>
${h.table(['Cause', 'Cover involved', 'Usual price to compare'], [['Break-in or attempt', 'Theft and vandalism, after a police report', h.rng(e.t.bas, e.t.haut)], ['Keys stolen with the address', 'Depends on policy: theft or lost-keys add-on', h.rng(e.cy.bas, e.cy.haut)], ['Keys lost', 'Lost-keys add-on or assistance, if taken', h.rng(e.cy.bas, e.cy.haut)], ['Slammed door', 'Locksmith assistance, if taken', h.rng(e.c.bas, e.c.haut)]], 'Usual daytime price in France, 2026 estimate incl. VAT', ['l', 'l', 'r'])}
<p>Insurers present their cover in similar terms: ${h.src('groupama', 'Groupama')}, ${h.src('maif', 'MAIF')} and ${h.src('matmut', 'Matmut')} each publish a page on locksmiths and insurance. Caps, excesses and conditions vary between policies: only your own policy terms count.</p>
<h2>Tenant or landlord</h2>
<p>French ${h.src('reparationsLocatives', 'decree no. 87-712 of 26 August 1987')} lists tenant repairs. It includes greasing locks and replacing small parts, and replacing lost or damaged keys. The tenant therefore pays for a cylinder change after losing keys, and for opening a door they slammed. The landlord pays to replace a lock worn out by age, or a faulty door.</p>
<h2>Making a claim properly</h2>
<ol>
<li>After a break-in, file a police report and notify the claim within the policy deadline, often two working days for theft.</li>
<li>Call the assistance line before the locksmith if the policy has one.</li>
<li>Keep the quote, the itemised invoice and the parts replaced.</li>
<li>Do not let a model far above the existing one be fitted without the insurer’s agreement: compensation covers equivalent restoration.</li>
</ol>
<h2>Claim or pay yourself?</h2>
<p>If the excess is higher than the job, claiming gains nothing. For a slammed door opened for ${h.rng(e.c.bas, e.c.haut)}, that is often the case with an excess of 150 euros or more. Above that, especially after a break-in, a claim is almost always worth it.</p>`;
    },
  },
});
