/**
 * Accueil des deux langues (page pilier, RECETTE §5) : titre, chapeau, bloc citable, FAQ et texte.
 * Tous les prix sont calculés par lib/engine/prix.ts à partir de params-2026.json, jamais écrits en dur.
 */
import type { PageText, Helpers } from '../lib/guide-types';
import type { InterventionId } from '../lib/engine/prix';
import { cellule, lignes } from '../lib/ville';
type Home = Omit<PageText, 'slug' | 'card' | 'nav'>;

/** Grille principale : chaque intervention, de jour et hors heures ouvrables, province et Paris et sa région. */
const grille = (h: Helpers) => lignes(h, h.M.INTERVENTIONS, (id: InterventionId) => {
  const c = (hr: 'jour' | 'hors', z: 'idf' | 'province') => cellule(h, h.M.estimer(id, hr, z));
  return [c('jour', 'province'), c('hors', 'province'), c('jour', 'idf'), c('hors', 'idf')];
});
/** Ce que chaque guide de prix publie, intervention par intervention : l'actif de données, montré tel quel. */
const releves = (h: Helpers) => h.M.INTERVENTIONS.flatMap((id: InterventionId) =>
  h.M.publies(id).map((p) => [h.P.interventions[id].court[h.lang], h.src(p.src as keyof typeof h.P.sources, h.P.sources[p.src as keyof typeof h.P.sources].label[h.lang].split(' — ')[0]), h.rng(p.min, p.max)]));

const ex = (h: Helpers) => ({ cs: h.M.estimer('claquee_simple'), csn: h.M.estimer('claquee_simple', 'hors'), fs: h.M.estimer('fermee_simple'), fb: h.M.estimer('fermee_blindee'), cyl: h.M.estimer('cylindre'), s3: h.M.estimer('serrure_3pts'), csi: h.M.estimer('claquee_simple', 'jour', 'idf'), sup: h.M.supplementSoir() });

export const HOME: Record<'fr' | 'en', Home> = {
  fr: {
    title: 'Prix serrurier 2026 : ouverture de porte, serrure, nuit',
    description: 'Prix d’un serrurier en 2026 : ouverture de porte claquée ou fermée à clé, cylindre, serrure 3 points, nuit, par ville. Fourchette sourcée et seuil d’alerte.',
    h1: 'Prix d’un serrurier en 2026 : le juste prix avant d’appeler',
    intro: 'Dites-nous ce qui vous arrive : vous voyez le prix habituel d’un serrurier et le montant au-delà duquel refuser.',
    resume: (h) => {
      const e = ex(h);
      return `Le prix d’un serrurier n’est fixé par aucun barème : en France, les tarifs sont libres, et chaque professionnel fixe le sien. Les guides de prix publiés permettent pourtant de dire ce qui est courant. Pour l’ouverture d’une porte simple claquée en journée, le prix habituel d’après les guides publiés va de ${h.rng(e.cs.bas, e.cs.haut)}, prix total à payer, taxes comprises ; refusez au-delà de ${h.eur(e.cs.alerte)} : même les sites de prix les plus chers ne le justifient pas. Une porte fermée à clé demande souvent de percer le barillet (la pièce où entre la clé) et coûte de ${h.rng(e.fs.bas, e.fs.haut)}. Le soir, la nuit, le week-end ou un jour férié, comptez environ +${h.eur(e.sup)} (déjà compté) : l’ouverture simple passe à ${h.rng(e.csn.bas, e.csn.haut)}. À Paris et dans sa région, où l’Insee (l’institut officiel des statistiques) mesure des prix supérieurs de 7 % à ceux de la province, comptez ${h.rng(e.csi.bas, e.csi.haut)} de jour. Depuis le 1er avril 2017, le serrurier doit vous remettre un devis écrit avant toute intervention, quel que soit le montant : un prix qui n’apparaît qu’une fois la porte ouverte est le premier signe d’un abus.`;
    },
    faqs: (h) => {
      const e = ex(h);
      return [
        { q: 'Combien coûte un serrurier pour une porte claquée ?', a: `En journée, le prix habituel d’après les guides publiés va de ${h.rng(e.cs.bas, e.cs.haut)}, taxes comprises, pour une porte simple, déplacement généralement compris. Le soir, la nuit ou le week-end, comptez ${h.rng(e.csn.bas, e.csn.haut)}. Une porte claquée s’ouvre sans casse, avec une fine lame de plastique glissée le long de la porte : un serrurier qui veut percer ou changer la serrure pour une porte seulement claquée doit l’expliquer et le chiffrer avant.` },
        { q: 'À partir de quel prix faut-il refuser ?', a: `Au-delà du montant « refusez au-delà de » que donne notre calcul : même les sites de prix les plus chers ne justifient pas un tel prix. Le calcul détaillé est sur la page méthode. Soit ${h.eur(e.cs.alerte)} pour une porte simple claquée en journée, ${h.eur(e.csn.alerte)} la nuit. Un prix plus élevé n’est pas forcément illégal, puisque les prix sont libres, mais aucun relevé ne le justifie : demandez le devis détaillé et refusez s’il ne suit pas.` },
        { q: 'Le serrurier peut-il exiger d’être payé tout de suite ?', a: 'Pour une ouverture de porte urgente que vous avez demandée, vous payez à la fin de l’intervention, mais seulement ce qui était écrit sur le devis. En urgence, vous payez à la fin, le jour même : c’est normal. Une ligne ajoutée sur la facture sans votre accord écrit n’est pas due : faites écrire le prix avant que le serrurier commence.' },
        { q: 'Mon assurance habitation paie-t-elle le serrurier ?', a: 'Seulement si votre contrat comporte une garantie ou une assistance qui le prévoit, souvent avec un plafond annuel de quelques centaines d’euros. Après un cambriolage, la garantie vol couvre en général la réparation de la serrure forcée. La porte simplement claquée est souvent exclue. Appelez l’assistance de votre assurance avant le serrurier : certains envoient un professionnel partenaire et règlent directement.' },
        { q: 'Pourquoi les prix d’un serrurier varient-ils autant d’un site à l’autre ?', a: 'Parce que chaque guide publie des prix construits différemment : moyennes constatées, tarifs de son propre réseau, journée et urgence mêlées. Les fourchettes vont ainsi de 55 à 180 euros pour la même porte simple claquée. Notre calcul prend le milieu de ces prix (la médiane) pour lisser les écarts, et indique combien de sources il utilise.' },
        { q: 'Le prix affiché est-il un tarif officiel ?', a: 'Non. Il n’existe aucun tarif officiel : les prix des serruriers sont libres en France. Le site donne une estimation tirée de prix publiés, et un montant au-delà duquel refuser. Seul le devis écrit remis par le professionnel avant le travail fixe le prix que vous paierez.' },
      ];
    },
    body: (h) => {
      const e = ex(h);
      return `<ul class="not-prose my-4 space-y-2 text-base font-semibold text-navy-900"><li>⚠ Exigez un devis écrit avant qu’il commence.</li><li>⚠ Porte claquée : un perçage n’est presque jamais nécessaire.</li><li>⚠ Par carte ou chèque, jamais en liquide.</li></ul>
<h2>Trois questions avant de dire oui</h2>
<ol>
<li><strong>Quelle entreprise vient ?</strong> Son nom et son numéro SIRET (le numéro officiel de l’entreprise), pas seulement le nom du site ou du numéro que vous avez appelé.</li>
<li><strong>Dans combien de temps ?</strong> En journée, plus d’une heure d’attente annonce souvent un serrurier venu de loin, qui facturera son trajet.</li>
<li><strong>Combien au total, taxes comprises ?</strong> Déplacement et supplément compris, écrit sur un devis. Pour une porte simple claquée en journée, hors Paris et sa région, refusez au-delà de ${h.eur(e.cs.alerte)}.</li>
</ol>
<h2>Les signes d’un serrurier à éviter</h2>
<ul>
<li><strong>Un prix d’appel</strong> très bas annoncé au téléphone ou en ligne, 30 ou 40 euros, qui ne couvre jamais une intervention réelle : la facture finale le multiplie.</li>
<li><strong>Pas de devis</strong> avant de commencer, ou un devis présenté à signer une fois la porte ouverte.</li>
<li><strong>Un perçage systématique</strong> pour une porte seulement claquée, suivi du remplacement d’un barillet haut de gamme que vous n’avez pas choisi.</li>
<li><strong>Une adresse introuvable</strong> : le numéro mis en avant dans les premiers résultats d’un moteur de recherche renvoie parfois à une plateforme qui sous-traite à n’importe qui, loin de chez vous.</li>
<li><strong>La pression</strong> pour payer sur-le-champ en espèces, ou la menace de laisser la porte ouverte.</li>
</ul>
<p>Le guide ${h.a('arnaque-serrurier', 'arnaque au serrurier')} détaille la marche à suivre si la facture dépasse ce qui était convenu, jusqu’au signalement sur ${h.src('signalConso', 'SignalConso')} (le site de l’État pour signaler une entreprise).</p>
<h2>Prix d’un serrurier : la grille 2026 par intervention</h2>
<p>Le tableau suivant reprend, pour chaque intervention, la fourchette de prix habituel que nous calculons, en journée puis le soir, la nuit et le week-end, hors de Paris et sa région, puis à Paris et dans sa région, avec sous chaque prix le montant au-delà duquel refuser. Les montants sont le prix total à payer, taxes comprises, arrondis aux 5 euros. Ils ne viennent pas d’une moyenne inventée : c’est le milieu des prix que publient plusieurs guides de prix, relues le ${h.date(h.P.retrieved_at)} et citées en bas de page.</p>
<details class="my-4"><summary class="cursor-pointer font-medium text-accent-700 underline">Voir tous les prix ▾</summary>
${h.table(['Intervention', 'Journée', 'Soir, nuit, week-end', 'Paris et sa région, journée', 'Paris et sa région, soir, nuit, week-end'], grille(h), 'Prix habituel d’un serrurier en 2026, taxes comprises (estimation)', ['l', 'r', 'r', 'r', 'r'])}
<p><strong>À retenir :</strong> le soir coûte environ ${h.eur(e.sup)} de plus. Une porte fermée à clé coûte bien plus qu’une porte claquée, car il faut parfois percer.</p>
</details>
<details class="my-6"><summary class="cursor-pointer text-lg font-semibold text-accent-700 underline">En savoir plus ▾</summary>
<h2>Le devis est obligatoire, avant tout travail</h2>
<p>Depuis le 1er avril 2017, l’${h.src('arrete2017', 'arrêté du 24 janvier 2017')} oblige tout professionnel du dépannage, de la réparation et de l’entretien dans le bâtiment, serrurerie comprise, à informer le client de ses prix avant d’intervenir et à lui remettre un devis détaillé, quel que soit le montant. Ce devis précise notamment le décompte de chaque prestation et de chaque pièce, les frais de déplacement et le total hors taxes et toutes taxes comprises. La ${h.src('dgccrfFiche', 'fiche pratique de la répression des fraudes (DGCCRF)')} et la page de l’${h.src('incDevis', 'INC')} détaillent la liste. Notre ${h.a('devis-serrurier', 'contrôle de devis')} la reprend point par point.</p>
<p>Le contexte explique cette règle. Lors de son enquête de 2019, la DGCCRF a recensé ${h.num(h.P.devis.plaintes_serrurerie_2019)} plaintes visant la serrurerie, devant la plomberie (${h.num(h.P.devis.plaintes_plomberie_2019)}). En 2023, ses agents ont encore contrôlé près de ${h.num(h.P.devis.controles_2023)} professionnels du dépannage à domicile et constaté que les pratiques frauduleuses persistaient, surtout dans les grandes villes ; une autre de ses enquêtes relevait des anomalies chez ${h.pct(h.P.devis.taux_anomalie_2023, 0)} des entreprises contrôlées, le défaut d’information sur les prix étant le plus fréquent. Ses conseils sont résumés dans la page ${h.src('dgccrfArnaques', 'Dépannage à domicile : gare aux arnaques')}.</p>
<h2>D’où viennent ces prix : les guides relevés, un par un</h2>
<p>Aucun texte ne fixe le prix d’une ouverture de porte. Pour éviter d’en inventer un, nous avons relevé ce que publient les guides de prix les plus consultés, chacun avec sa propre méthode : moyennes constatées, tarifs d’un réseau de dépanneurs, estimations de rédaction. Les écarts entre eux sont la meilleure preuve qu’un chiffre isolé ne suffit pas.</p>
<details class="my-4"><summary class="cursor-pointer font-medium text-accent-700 underline">Voir les 4 sites de prix que nous avons comparés ▾</summary>
${h.table(['Intervention', 'Site de prix', 'Prix publié (jour, taxes comprises)'], releves(h), 'Prix publiés relevés pour chaque intervention', ['l', 'l', 'r'])}
</details>
<p>Pour l’ouverture d’une porte simple claquée, les quatre guides vont de 55 à 180 euros selon la source : le plus bas annonce des moyennes de marché, le plus haut les prix d’un réseau qui garantit l’intervention. Plutôt que de choisir l’un d’eux, notre calcul prend le milieu des prix bas et le milieu des prix hauts. Un site extrême ne déplace donc pas le résultat. Pour refuser, retenez le montant affiché : au-delà, même les sites de prix les plus chers ne le justifient pas. Le calcul détaillé, étape par étape, est sur la ${h.a('method', 'page méthode')}.</p>
<h2>Pourquoi un même dépannage peut coûter du simple au triple</h2>
<p>Quatre facteurs font varier la facture, et notre calcul les prend tous en compte sauf le dernier.</p>
<h3>L’état de la porte</h3>
<p>Une porte claquée n’est pas verrouillée : seul le loquet que fait bouger la poignée la retient. Un serrurier l’ouvre en quelques minutes avec une fine lame de plastique glissée entre la porte et son cadre, sans rien abîmer. Une porte fermée à clé est retenue par le verrou que commande la clé : il faut manipuler la serrure, ce qui ne réussit pas toujours, ou percer le barillet, ce qui oblige à le remplacer. D’où l’écart de prix : ${h.rng(e.cs.bas, e.cs.haut)} pour une porte simple claquée, ${h.rng(e.fs.bas, e.fs.haut)} pour la même porte fermée à clé, et ${h.rng(e.fb.bas, e.fb.haut)} pour une porte blindée fermée à clé.</p>
<h3>Le moment</h3>
<p>Le soir, la nuit, le week-end ou un jour férié, les serruriers appliquent un supplément de soir ou de week-end. ${h.src('groupama', 'Groupama')} et ${h.src('goodassur', 'Goodassur')} l’expriment en part du prix, très variable selon le professionnel. Notre calcul l’applique au prix habituel et au montant au-delà duquel refuser : environ +${h.eur(e.sup)} le soir, la nuit et le week-end (déjà compté) pour une porte simple claquée.</p>
<h3>La ville</h3>
<p>Le niveau général des prix n’est pas le même partout. L’${h.src('inseePrix', 'Insee')} a mesuré en 2022 des prix à la consommation supérieurs de 7 % à Paris et dans sa région par rapport à la province, l’écart venant surtout des services, où pèsent le coût du foncier et les salaires. Notre calcul compte donc 7 % plus cher à Paris et dans sa région. Les guides publient aussi des moyennes par ville, plus élevées encore pour Paris : 150 euros pour une ouverture de porte simple selon Goodassur, contre 90 euros à Lille. Elles figurent sur les pages des villes, pour comparaison.</p>
<h3>L’entreprise</h3>
<p>Un artisan seul, un réseau franchisé et une plateforme d’intervention n’ont pas les mêmes coûts. C’est la part de l’écart qu’aucun calcul ne peut prédire, et la raison pour laquelle notre calcul donne une fourchette et non un prix unique.</p>
<h2>Changer de serrure ou de barillet : quand c’est utile</h2>
<p>Après une perte de clés, un emménagement ou une tentative d’effraction, remplacer le barillet suffit le plus souvent : c’est la pièce qui reçoit la clé, et la changer rend les anciennes clés inutiles. Le prix habituel d’un barillet européen standard posé va de ${h.rng(e.cyl.bas, e.cyl.haut)}. Le changement complet de la serrure ne s’impose que si le mécanisme est abîmé ou si vous voulez monter en sécurité, par exemple avec une serrure 3 points, de ${h.rng(e.s3.bas, e.s3.haut)} fourniture et pose comprises. Les pages ${h.a('changement-cylindre', 'changement de barillet')} et ${h.a('serrure-3-points', 'serrure 3 points')} détaillent ces choix.</p>
<h2>Locataire ou propriétaire : qui paie ?</h2>
<p>Le ${h.src('reparationsLocatives', 'décret n° 87-712 du 26 août 1987')} range parmi les réparations locatives le graissage des serrures, le remplacement des petites pièces et celui des clés égarées ou détériorées. Le locataire qui perd ses clés paie donc le serrurier et, s’il faut changer le barillet pour cette raison, le barillet. Une serrure usée par le temps ou défectueuse relève en revanche du propriétaire.</p>
<h2>Ce que fait notre calcul, et ce qu’il ne fait pas</h2>
<p>Il calcule, sans rien vous demander, une fourchette de prix habituel, le montant au-delà duquel refuser et un verdict sur le prix qu’on vous annonce. Il ne vous met en relation avec aucun serrurier et ne touche aucune commission. Il ne remplace pas le devis, qui seul engage le professionnel. La ${h.a('method', 'méthode')} décrit chaque calcul et chaque source.</p>
</details>`;
    },
  },
  en: {
    title: 'Locksmith prices in France 2026: door opening and locks',
    description: 'What a locksmith costs in France in 2026: slammed or locked door, cylinder, 3-point lock, night rates by city. A sourced range and a warning threshold.',
    h1: 'Locksmith prices in France 2026: the fair price before you call',
    intro: 'Tell us what happened: you see the usual locksmith price in France and the amount above which to say no.',
    resume: (h) => {
      const e = ex(h);
      return `No official scale sets what a locksmith may charge in France: prices are free and each business sets its own. Published price guides still show what is usual. To open a standard door that has slammed shut, during the day, the usual price from published guides runs from ${h.rng(e.cs.bas, e.cs.haut)}, total to pay including VAT; refuse above ${h.eur(e.cs.alerte)}: even the dearest price sites do not justify it. A door locked with a key often means drilling the cylinder (the part the key goes into) and costs ${h.rng(e.fs.bas, e.fs.haut)}. In the evening, at night, at weekends or on a bank holiday, expect about +${h.eur(e.sup)} (already counted), which puts a standard opening at ${h.rng(e.csn.bas, e.csn.haut)}. In the Paris region, where the national statistics office Insee measures prices 7% above the rest of France, expect ${h.rng(e.csi.bas, e.csi.haut)} by day. Since 1 April 2017 a locksmith must give you a written quote before any work, whatever the amount: a price that only appears once the door is open is the first sign of abuse.`;
    },
    faqs: (h) => {
      const e = ex(h);
      return [
        { q: 'How much does a locksmith charge for a slammed door in France?', a: `During the day, the usual price from published guides runs from ${h.rng(e.cs.bas, e.cs.haut)} including VAT for a standard door, usually with the call-out included. In the evening, at night or at weekends, expect ${h.rng(e.csn.bas, e.csn.haut)}. A slammed door opens without damage, with a thin plastic strip slid along the door: a locksmith who wants to drill or replace the lock on a door that is only slammed must explain and price it first.` },
        { q: 'What price should make me refuse?', a: `Anything above the “refuse above” amount our calculation shows: even the dearest price sites do not justify such a price. The detailed calculation is on the method page. That is ${h.eur(e.cs.alerte)} for a standard slammed door by day, ${h.eur(e.csn.alerte)} at night. A higher price is not necessarily illegal, since prices are free, but nothing published supports it: ask for the itemised quote and refuse if it does not follow.` },
        { q: 'Can the locksmith demand payment on the spot?', a: 'For an urgent door opening you asked for, you pay at the end of the job, but only what was written on the quote. In an emergency, you pay at the end, the same day: that is normal. A line added to the bill without your written agreement is not owed: have the price written down before the locksmith starts.' },
        { q: 'Does French home insurance pay for the locksmith?', a: 'Only if your policy includes a cover or an assistance service that says so, often capped at a few hundred euros a year. After a burglary, the theft cover usually pays to repair a forced lock. A door that simply slammed is often excluded. Call your insurer’s assistance line before a locksmith: some send a partner and pay directly.' },
        { q: 'Why do locksmith prices vary so much from one site to another?', a: 'Because each guide builds its prices differently: observed averages, its own network’s rates, daytime and emergency mixed together. Ranges therefore run from 55 to 180 euros for the same standard slammed door. The estimator takes the middle of those prices (the median) to smooth the gaps, and shows how many sources it uses.' },
        { q: 'Is the price shown an official rate?', a: 'No. There is no official rate: locksmith prices are free in France. The site gives an estimate drawn from published prices, and an amount above which to refuse. Only the written quote given by the locksmith before the work sets the price you will pay.' },
      ];
    },
    body: (h) => {
      const e = ex(h);
      return `<ul class="not-prose my-4 space-y-2 text-base font-semibold text-navy-900"><li>⚠ Insist on a written quote before work starts.</li><li>⚠ Slammed door: drilling is almost never needed.</li><li>⚠ By card or cheque, never in cash.</li></ul>
<h2>Three questions before you say yes</h2>
<ol>
<li><strong>Which firm is coming?</strong> Its name and SIRET number, not just the name of the site or number you called.</li>
<li><strong>How soon?</strong> By day, a wait of more than an hour often means a locksmith from far away, who will bill the journey.</li>
<li><strong>How much in total, including VAT?</strong> Call-out and surcharge included, written on a quote. For a standard slammed door by day, outside Paris and its region, refuse above ${h.eur(e.cs.alerte)}.</li>
</ol>
<h2>Signs of a locksmith to avoid</h2>
<ul>
<li><strong>A teaser price</strong> of 30 or 40 euros given by phone or online, which never covers a real job: the final bill multiplies it.</li>
<li><strong>No quote</strong> before starting, or a quote produced for signature once the door is open.</li>
<li><strong>Drilling by default</strong> on a door that was only slammed, followed by a high-end cylinder you did not choose.</li>
<li><strong>No real address</strong>: the number pushed at the top of search results sometimes leads to a platform that subcontracts to anyone, far from you.</li>
<li><strong>Pressure</strong> to pay on the spot in cash, or a threat to leave the door open.</li>
</ul>
<p>The guide to ${h.a('arnaque-serrurier', 'locksmith scams')} explains what to do if the bill goes beyond what was agreed, up to reporting it on ${h.src('signalConso', 'SignalConso')}, the government’s complaints site.</p>
<h2>Locksmith prices in France: the 2026 grid by job</h2>
<p>The table below gives, for each job, the usual price range the estimator works out, during the day and outside working hours, outside the Paris region and inside it, with under each price the amount above which to refuse. Amounts are the total to pay including VAT, rounded to the nearest 5 euros. They are not a made-up average: they are the middle of the prices several price guides publish, reread on ${h.date(h.P.retrieved_at)} and cited at the bottom of the page.</p>
<details class="my-4"><summary class="cursor-pointer font-medium text-accent-700 underline">See all prices ▾</summary>
${h.table(['Job', 'Daytime', 'Evening, night, weekend', 'Paris region, daytime', 'Paris region, evening, night, weekend'], grille(h), 'Usual locksmith prices in France in 2026, estimate incl. VAT', ['l', 'r', 'r', 'r', 'r'])}
<p><strong>Remember:</strong> the evening costs about ${h.eur(e.sup)} more. A door locked with a key costs much more than a slammed door, because it sometimes has to be drilled.</p>
</details>
<details class="my-6"><summary class="cursor-pointer text-lg font-semibold text-accent-700 underline">Find out more ▾</summary>
<h2>A quote is compulsory, before any work</h2>
<p>Since 1 April 2017, the ${h.src('arrete2017', 'order of 24 January 2017')} requires every call-out, repair and maintenance business in housing, locksmiths included, to tell customers its prices before starting and to hand over an itemised quote, whatever the amount. The quote lists each task and each part, the call-out charge and the total before and after VAT. The ${h.src('dgccrfFiche', 'guidance from the fraud and consumer office (DGCCRF)')} and the ${h.src('incDevis', 'INC')} page give the full list. Our ${h.a('devis-serrurier', 'quote checker')} goes through it point by point.</p>
<p>The background explains the rule. In its 2019 survey the DGCCRF counted ${h.num(h.P.devis.plaintes_serrurerie_2019)} complaints about locksmiths, ahead of plumbers (${h.num(h.P.devis.plaintes_plomberie_2019)}). In 2023 its officers checked close to ${h.num(h.P.devis.controles_2023)} home call-out businesses and found that fraudulent practices persisted, especially in large cities; another of its surveys found irregularities at ${h.pct(h.P.devis.taux_anomalie_2023, 0)} of the businesses checked, missing price information being the most frequent. Its advice is summed up on the page ${h.src('dgccrfArnaques', 'Dépannage à domicile : gare aux arnaques')}.</p>
<h2>Where these prices come from: the guides, one by one</h2>
<p>No French text sets the price of opening a door. Rather than invent one, we collected what the most read French price guides publish, each with its own method: observed averages, a call-out network’s prices, editorial estimates. The gaps between them are the best evidence that a single figure is not enough.</p>
<details class="my-4"><summary class="cursor-pointer font-medium text-accent-700 underline">See the 4 price sites we compared ▾</summary>
${h.table(['Job', 'Price site', 'Published price (day, incl. VAT)'], releves(h), 'Published prices collected for each job', ['l', 'l', 'r'])}
</details>
<p>For a standard slammed door, the four guides run from 55 to 180 euros depending on the source: the lowest gives market averages, the highest the prices of a network that guarantees the call-out. Instead of picking one, the estimator takes the middle of the low prices and the middle of the high prices. One extreme site therefore does not move the result. To refuse, remember the amount shown: above it, even the dearest price sites do not justify it. The detailed calculation, step by step, is on the ${h.a('method', 'method page')}.</p>
<h2>Why the same call-out can cost one, two or three times as much</h2>
<p>Four factors move the bill, and the estimator handles all but the last.</p>
<h3>The state of the door</h3>
<p>A slammed door is not locked: only the catch moved by the handle holds it. A locksmith opens it in minutes with a thin plastic strip slid between door and frame, without damaging anything. A door locked with a key is held by the bolt the key moves: the lock has to be picked, which does not always work, or its barrel drilled, which means replacing it. Hence the price gap: ${h.rng(e.cs.bas, e.cs.haut)} for a standard slammed door, ${h.rng(e.fs.bas, e.fs.haut)} for the same door locked, and ${h.rng(e.fb.bas, e.fb.haut)} for a locked armoured door.</p>
<h3>The time of day</h3>
<p>Outside working hours, meaning evenings, nights, weekends and bank holidays, French locksmiths add a surcharge. The insurer ${h.src('groupama', 'Groupama')} and ${h.src('goodassur', 'Goodassur')} express it as a share of the price, varying widely by firm. Our calculation applies it to the usual price and to the amount above which to refuse: about +${h.eur(e.sup)} in the evening, at night and at weekends (already counted) for a standard slammed door.</p>
<h3>The city</h3>
<p>Prices are not the same everywhere. ${h.src('inseePrix', 'Insee')} measured consumer prices 7% higher in the Paris region than in the rest of France in 2022, the gap coming mostly from services, driven by property costs and wages. The estimator applies that 1.07 factor to towns in the Paris region (Île-de-France). Guides also publish averages by city, higher still for Paris: 150 euros to open a standard door according to Goodassur, against 90 euros in Lille. They appear on the city pages, for comparison.</p>
<h3>The business</h3>
<p>A self-employed locksmith, a franchise network and a call-out platform do not have the same costs. That is the part of the gap no calculation can predict, and the reason the estimator gives a range rather than a single price.</p>
<h2>New lock or new barrel: when it is worth it</h2>
<p>After losing keys, moving in or an attempted break-in, replacing the cylinder is usually enough: it is the part the key goes into, and changing it makes the old keys useless. The usual price of a standard euro cylinder, fitted, is ${h.rng(e.cyl.bas, e.cyl.haut)}. A complete new lock is only needed if the mechanism is damaged or you want more security, for example a 3-point lock at ${h.rng(e.s3.bas, e.s3.haut)} supplied and fitted. The pages on ${h.a('changement-cylindre', 'cylinder replacement')} and the ${h.a('serrure-3-points', '3-point lock')} go into these choices.</p>
<h2>Tenant or landlord: who pays?</h2>
<p>French ${h.src('reparationsLocatives', 'decree 87-712 of 26 August 1987')} lists, among the repairs a tenant pays for, greasing locks, replacing small parts and replacing lost or damaged keys. A tenant who loses the keys therefore pays the locksmith and, if the cylinder must be changed for that reason, the cylinder. A lock worn out by age or faulty is the landlord’s cost.</p>
<h2>What this estimator does and does not do</h2>
<p>It works out, without asking you for anything, a usual price range, the amount above which to refuse and a verdict on the price you are quoted. It puts you in touch with no locksmith and takes no commission. It does not replace the quote, which alone binds the locksmith. The ${h.a('method', 'method')} page describes every calculation and source.</p>
</details>`;
    },
  },
};
