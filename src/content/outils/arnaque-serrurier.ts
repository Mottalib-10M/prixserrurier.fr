import { defineGuide, type Helpers } from '../../lib/guide-types';

const ex = (h: Helpers) => ({ j: h.M.estimer('claquee_simple'), n: h.M.estimer('claquee_simple', 'hors') });

export default defineGuide({
  id: 'arnaque-serrurier',
  group: 'droits',
  order: 2,
  tool: 'prix',
  outil: { facture: true },
  related: ['devis-serrurier', 'serrurier-nuit', 'porte-claquee', 'assurance-serrurier'],
  sources: ['dgccrfArnaques', 'dgccrfEnquete', 'signalConso', 'arrete2017'],
  fr: {
    slug: 'arnaque-serrurier-recours',
    nav: 'Arnaque et recours',
    card: 'Les signes d’un prix abusif, et quoi faire avant et après la facture.',
    title: 'Arnaque serrurier 2026 : reconnaître un prix abusif, recours',
    description: 'Arnaque au serrurier : reconnaître un prix abusif avant l’intervention, pratiques relevées par la DGCCRF et recours après une facture excessive, jusqu’au juge.',
    h1: 'Arnaque au serrurier : reconnaître un prix abusif',
    raccourcis: [{ label: 'Il est devant moi', href: '#outil' }, { label: 'J’ai déjà payé', href: '#recours' }],
    intro: 'Un serrurier vous demande trop cher, ou vous avez déjà payé ? Voici les signes d’une arnaque et quoi faire.',
    resume: (h) => {
      const e = ex(h);
      return `Une ouverture de porte simple claquée coûte couramment ${h.rng(e.j.bas, e.j.haut)} en journée et ${h.rng(e.n.bas, e.n.haut)} le soir, la nuit ou le week-end, d’après les guides de prix que nous relevons. Une facture de plusieurs centaines d’euros pour cette même intervention n’est pas une question de tarif libre : c’est le signe d’une pratique que la répression des fraudes (DGCCRF) décrit depuis des années. Dans une enquête de 2019, elle a compté ${h.num(h.P.devis.plaintes_serrurerie_2019)} plaintes visant la serrurerie, davantage que la plomberie (${h.num(h.P.devis.plaintes_plomberie_2019)}). Dans une autre de ses enquêtes sur le dépannage à domicile, ${h.pct(h.P.devis.taux_anomalie_2023)} des entreprises contrôlées étaient en anomalie. Les schémas reviennent : numéro trouvé en tête des résultats de recherche, prix non annoncé au téléphone, pas de devis, perçage ou remplacement imposé, paiement immédiat exigé. Le prix seul ne fait pas l’infraction, mais l’absence de devis et l’abus de faiblesse, oui.`;
    },
    faqs: (h) => [
      { q: 'Le serrurier peut-il refuser de partir tant que je n’ai pas payé ?', a: 'Il peut réclamer le paiement de l’intervention réalisée, mais pas vous retenir ni vous menacer. Payez par carte ou chèque, jamais plus que le devis signé s’il y en a un, gardez la facture, puis contestez si le prix vous paraît abusif. En cas de menaces, appelez le 17 : l’intimidation pour obtenir un paiement peut constituer une extorsion.' },
      { q: 'Peut-on faire opposition à un paiement par carte après une arnaque ?', a: 'Non : l’opposition sur carte est réservée à la perte, au vol ou à l’utilisation frauduleuse de la carte, pas à un litige sur le prix. Faire opposition pour un paiement que vous avez autorisé vous expose vous-même. Le recours passe par la réclamation écrite, le conciliateur ou le juge.' },
      { q: 'Que faire si j’ai déjà payé une facture abusive ?', a: 'Rassemblez le devis, la facture, la preuve de paiement et des photos, puis adressez une réclamation écrite à l’entreprise en demandant le remboursement de l’écart avec le prix habituel. Sans réponse, signalez-la sur SignalConso et saisissez un conciliateur de justice. Un paiement par carte ou virement facilite la preuve ; les espèces la compliquent.' },
    ],
    body: (h) => `<h2>Les signes d’une arnaque avant l’intervention</h2>
<ul>
<li><strong>Un prix introuvable au téléphone.</strong> L’arrêté de 2017 oblige le professionnel à annoncer ses prix avant de se déplacer. « On verra sur place » est un signal d’alarme.</li>
<li><strong>Pas de devis écrit.</strong> Il est dû avant tout travail, quel que soit le montant. Voir ${h.a('devis-serrurier', 'les mentions obligatoires du devis')}.</li>
<li><strong>Un perçage annoncé pour une porte claquée.</strong> Une porte non verrouillée s’ouvre presque toujours sans casse.</li>
<li><strong>Un prospectus glissé dans la boîte aux lettres.</strong> La ${h.src('dgccrfArnaques', 'DGCCRF')} cite les faux numéros d’urgence présentés comme ceux de la mairie ou d’un service public.</li>
<li><strong>Un paiement en espèces seulement.</strong> Il prive le client de toute trace.</li>
</ul>
<h2>Ce qu’a relevé la répression des fraudes (DGCCRF)</h2>
<p>La ${h.src('dgccrfEnquete', 'DGCCRF')} contrôle régulièrement le dépannage à domicile. Elle y retrouve des prix non affichés, des devis absents ou incomplets, des tarifs majorés sans annonce, et des pratiques commerciales trompeuses quand une entreprise lointaine se présente comme un artisan du quartier. Elle a mené environ ${h.num(h.P.devis.controles_2023)} contrôles dans ce secteur en 2023 et constaté que les fraudes persistent.</p>
<h2 id="recours">Les recours après une facture abusive</h2>
<ol>
<li><strong>Écrivez-lui.</strong> Une lettre recommandée qui rappelle le devis et le prix habituel.</li>
<li><strong>Signalez-le sur ${h.src('signalConso', 'SignalConso')}, le site de l’État pour signaler une entreprise.</strong></li>
<li><strong>Un conciliateur peut vous aider</strong> : gratuit, nommé par la justice, il aide à trouver un accord.</li>
</ol>
<details class="my-3"><summary class="cursor-pointer font-medium text-accent-700 underline">Le détail des recours ▾</summary>
<ol>
<li><strong>Réclamation écrite</strong> à l’entreprise, en lettre recommandée, en rappelant le devis, le prix habituel et l’absence éventuelle de devis.</li>
<li><strong>Signalement sur ${h.src('signalConso', 'SignalConso')}</strong>, la plateforme de la DGCCRF : l’entreprise est prévenue et les services d’enquête voient les signalements.</li>
<li><strong>Conciliateur de justice</strong>, gratuit, ou médiateur de la consommation dont l’entreprise doit vous donner les coordonnées.</li>
<li><strong>Juge</strong> : pour un litige de moins de 5 000 euros, une simple requête au tribunal judiciaire suffit, après une tentative de conciliation.</li>
<li><strong>Plainte pénale</strong> si vous avez été menacé, ou si votre vulnérabilité a été exploitée pour vous faire payer : l’abus de faiblesse est un délit.</li>
</ol>
</details>
<h2>Prévenir plutôt que contester</h2>
<p>Gardez le numéro d’un serrurier local ou de l’assistance de votre assurance dans votre téléphone, laissez un double des clés chez un proche, et vérifiez le prix avec notre calcul avant d’accepter. Un professionnel honnête n’a aucune difficulté à écrire son prix avant de commencer.</p>`,
  },
  en: {
    slug: 'locksmith-scam-france',
    nav: 'Scams and remedies',
    card: 'The signs of an abusive price, and what to do before and after the bill.',
    title: 'Locksmith scam in France 2026: abusive prices, remedies',
    description: 'Locksmith scams in France: how to spot an abusive price before the job, what the consumer authority found, and remedies after an excessive bill, up to court.',
    h1: 'Locksmith scams in France: spotting an abusive price',
    raccourcis: [{ label: 'They are at my door', href: '#outil' }, { label: 'I have already paid', href: '#recours' }],
    intro: 'A locksmith is charging too much, or you have already paid? Here are the signs of a locksmith scam in France and what to do.',
    resume: (h) => {
      const e = ex(h);
      return `Opening a standard slammed door usually costs ${h.rng(e.j.bas, e.j.haut)} by day and ${h.rng(e.n.bas, e.n.haut)} at night, according to the French price guides we track. A bill of several hundred euros for that same job is not a matter of free pricing: it is the sign of a practice the DGCCRF, France’s consumer protection authority, has described for years. In a 2019 survey it counted ${h.num(h.P.devis.plaintes_serrurerie_2019)} complaints about locksmiths, more than about plumbers (${h.num(h.P.devis.plaintes_plomberie_2019)}). In another of its surveys on home call-outs, ${h.pct(h.P.devis.taux_anomalie_2023)} of the businesses checked had irregularities. The patterns repeat: a number found at the top of search results, no price given on the phone, no quote, drilling or replacement imposed, immediate payment demanded. Price alone is not an offence, but the missing quote and abuse of vulnerability are.`;
    },
    faqs: (h) => [
      { q: 'Can the locksmith refuse to leave until I pay?', a: 'They can ask to be paid for work done, but not hold you or threaten you. Pay by card or cheque, never more than the signed quote if there is one, keep the invoice, then dispute it if the price seems abusive. If threatened, call 17, the French police number: intimidation to obtain payment can amount to extortion.' },
      { q: 'Can I cancel a card payment after a scam?', a: 'No: a card stop in France is for loss, theft or fraudulent use of the card, not for a dispute over the price. Stopping a payment you authorised exposes you yourself. The remedy is a written complaint, a conciliator or the court.' },
      { q: 'What if I have already paid an abusive bill?', a: 'Gather the quote, invoice, proof of payment and photos, then send the business a written complaint asking for the difference with the usual price to be refunded. With no answer, report it on SignalConso and refer it to a court conciliator. Paying by card or transfer makes proof easier; cash makes it harder.' },
    ],
    body: (h) => `<h2>Locksmith scam in France: the signs before the job</h2>
<ul>
<li><strong>No price on the phone.</strong> The 2017 order requires the business to state its prices before travelling. “We’ll see when we get there” is a warning sign.</li>
<li><strong>No written quote.</strong> It is due before any work, whatever the amount. See ${h.a('devis-serrurier', 'the compulsory quote items')}.</li>
<li><strong>Drilling announced for a slammed door.</strong> An unlocked door almost always opens without damage.</li>
<li><strong>A leaflet slipped into the letterbox.</strong> The ${h.src('dgccrfArnaques', 'DGCCRF')} warns about fake emergency numbers passed off as the town hall’s or a public service’s.</li>
<li><strong>Cash only.</strong> It leaves the customer with no record.</li>
</ul>
<h2>What the fraud and consumer office (DGCCRF) has found</h2>
<p>The ${h.src('dgccrfEnquete', 'DGCCRF')} regularly checks home call-out businesses. It finds prices not displayed, missing or incomplete quotes, surcharges added without warning, and misleading practices when a distant firm poses as a local tradesperson. It carried out around ${h.num(h.P.devis.controles_2023)} checks in the sector in 2023 and found that fraud persists.</p>
<h2 id="recours">Remedies after an abusive bill</h2>
<ol>
<li><strong>Write to them.</strong> A recorded letter citing the quote and the usual price.</li>
<li><strong>Report them on ${h.src('signalConso', 'SignalConso')}, the government site for reporting a business.</strong></li>
<li><strong>A court conciliator can help you</strong>: free, appointed by the courts, they help reach an agreement.</li>
</ol>
<details class="my-3"><summary class="cursor-pointer font-medium text-accent-700 underline">Remedies in detail ▾</summary>
<ol>
<li><strong>A written complaint</strong> to the business, by recorded letter, citing the quote, the usual price and any missing quote.</li>
<li><strong>A report on ${h.src('signalConso', 'SignalConso')}</strong>, the DGCCRF’s platform: the business is notified and investigators see the reports.</li>
<li><strong>A court conciliator</strong>, free, or the consumer mediator whose details the business must give you.</li>
<li><strong>The court</strong>: for a dispute under 5,000 euros, a simple application to the judicial court is enough, after an attempt at conciliation.</li>
<li><strong>A criminal complaint</strong> if you were threatened, or if your vulnerability was exploited to make you pay: abuse of weakness is an offence in France.</li>
</ol>
</details>
<h2>Prevent rather than dispute</h2>
<p>Keep the number of a local locksmith or your insurer’s assistance line in your phone, leave a spare key with someone you trust, and check the price with the estimator before agreeing. An honest locksmith has no trouble writing down the price before starting.</p>`,
  },
});
