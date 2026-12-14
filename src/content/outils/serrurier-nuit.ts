import { defineGuide, type Helpers, type FAQ } from '../../lib/guide-types';
import type { InterventionId } from '../../lib/engine/prix';

const OUV: InterventionId[] = ['claquee_simple', 'fermee_simple', 'claquee_blindee', 'fermee_blindee'];
const grille = (h: Helpers) => OUV.map((id) => { const j = h.M.estimer(id), n = h.M.estimer(id, 'hors'); return [h.P.interventions[id].court[h.lang], h.rng(j.bas, j.haut), h.rng(n.bas, n.haut), h.eur(n.alerte)]; });
const ex = (h: Helpers) => ({ j: h.M.estimer('claquee_simple'), n: h.M.estimer('claquee_simple', 'hors'), ni: h.M.estimer('claquee_simple', 'hors', 'idf') });

export default defineGuide({
  id: 'serrurier-nuit',
  group: 'ouverture',
  order: 4,
  tool: 'prix',
  outil: { defaultHoraire: 'hors' },
  related: ['porte-claquee', 'porte-fermee-a-cle', 'arnaque-serrurier', 'assurance-serrurier'],
  sources: ['groupama', 'goodassur', 'habitatpresto', 'mesdepanneurs', 'dgccrfArnaques'],
  fr: {
    slug: 'serrurier-urgence-nuit-week-end',
    nav: 'Nuit et week-end',
    card: 'Le supplément courant, et le seuil au-delà duquel refuser.',
    title: 'Serrurier urgence nuit et week-end 2026 : prix et majoration',
    description: 'Serrurier en urgence la nuit, le week-end ou un jour férié : supplément en euros, prix de chaque ouverture de porte en 2026 et seuil d’un tarif anormal.',
    h1: 'Serrurier en urgence la nuit ou le week-end : quel prix ?',
    intro: 'Serrurier en urgence la nuit et le week-end : le même dépannage coûte plus cher. De combien, c’est ce que publient les guides de prix : un supplément, pas un multiple.',
    resume: (h) => {
      const e = ex(h);
      return `Le soir, la nuit, le week-end et les jours fériés, les serruriers ajoutent un supplément de soir ou de week-end. Aucun texte ne fixe ce supplément ; selon Groupama et Goodassur, il porte sur le déplacement et la main-d’œuvre et varie selon le professionnel. Notre calcul compte environ +${h.eur(h.M.supplementSoir())} le soir, la nuit et le week-end (déjà compté) : l’ouverture d’une porte simple claquée, de ${h.rng(e.j.bas, e.j.haut)} en journée, passe à ${h.rng(e.n.bas, e.n.haut)} la nuit, et à ${h.rng(e.ni.bas, e.ni.haut)} à Paris et dans sa région. Le montant au-delà duquel refuser prend le même supplément : ${h.eur(e.n.alerte)} pour la même porte la nuit. Au-delà, même les sites de prix les plus chers ne justifient pas ce prix. Et l’urgence ne supprime pas le devis, toujours dû avant de commencer.`;
    },
    faqs: (h): FAQ[] => [
      { q: 'À partir de quelle heure le tarif de nuit s’applique-t-il ?', a: 'Aucun texte ne le fixe : chaque serrurier définit ses heures de journée et doit les afficher ou les annoncer avant d’intervenir, avec le montant du supplément. Les plages les plus courantes commencent entre 18 et 20 heures. Demandez au téléphone l’heure à laquelle le tarif change : arriver à 19 h 55 ou à 20 h 05 peut changer la facture.' },
      { q: 'Vaut-il mieux attendre le matin ?', a: `Si vous pouvez dormir ailleurs, l’économie est réelle : environ ${h.eur(ex(h).n.haut - ex(h).j.haut)} sur le haut de la fourchette d’une porte simple claquée. Si un enfant, un animal, une plaque de cuisson allumée ou un logement ouvert est en jeu, n’attendez pas : c’est précisément l’urgence pour laquelle le supplément existe.` },
      { q: 'Un serrurier peut-il refuser de venir la nuit ?', a: 'Oui, aucun professionnel n’est tenu d’assurer une permanence. Beaucoup d’artisans indépendants ne travaillent pas la nuit, ce qui laisse le champ aux plateformes. L’assistance de votre assurance habitation, s’il y en a une dans votre contrat, dispose en revanche d’un réseau joignable à toute heure : c’est souvent le premier numéro à composer.' },
    ],
    body: (h) => `<h2>Prix d’un serrurier la nuit ou le week-end, intervention par intervention</h2>
${h.table(['Ouverture', 'En journée', 'Soir, nuit, week-end', 'Refusez au-delà de (nuit)'], grille(h), 'Ouvertures de porte, estimation 2026 hors Paris et sa région, taxes comprises', ['l', 'r', 'r', 'r'])}
<p>Les fourchettes de nuit publiées le confirment. ${h.src('habitatpresto', 'Habitatpresto')} donne 150 à 250 euros en urgence pour une porte simple claquée et 220 à 350 euros pour une porte blindée fermée à clé. ${h.src('mesdepanneurs', 'MesDépanneurs')} relève 180 à 300 euros la nuit ou le week-end à Paris, et 108 à 180 euros à Lille. ${h.src('goodassur', 'Goodassur')} situe l’ouverture d’une porte de nuit autour de 150 euros.</p>
<h2>Le supplément de soir ou de week-end doit être annoncé</h2>
<p>Un tarif de nuit n’est pas un abus en soi. Ce qui en est un, c’est de le découvrir sur la facture. L’arrêté de 2017 impose au professionnel d’informer le client de ses prix, suppléments compris, avant l’intervention, puis de remettre un devis. Au téléphone, demandez trois chiffres : le déplacement, le forfait d’ouverture et le supplément appliqué à l’heure prévue d’arrivée.</p>
<h2>Les numéros d’urgence en tête des recherches</h2>
<p>La nuit, on appelle le premier numéro qui s’affiche. La ${h.src('dgccrfArnaques', 'répression des fraudes (DGCCRF)')} met justement en garde contre les numéros de serrurier qui apparaissent en tête des moteurs de recherche : derrière une adresse locale se cache parfois une plateforme qui envoie un intervenant lointain, payé au pourcentage de la facture. Enregistrez dès aujourd’hui le numéro d’un serrurier de votre quartier, ou celui de l’assistance de votre assurance, dans votre téléphone.</p>
<h2>Les jours fériés</h2>
<p>Les jours fériés suivent en général le tarif du dimanche. Notre calcul les range avec le soir, la nuit et le week-end, sans distinction : les guides ne publient pas de fourchette propre aux jours fériés.</p>`,
  },
  en: {
    slug: 'emergency-locksmith-night-weekend',
    nav: 'Night and weekend',
    card: 'The usual surcharge, and the threshold above which to refuse.',
    title: 'Emergency locksmith at night or weekend: 2026 prices',
    description: 'Emergency locksmith at night, at weekends or on bank holidays in France: the surcharge in euros, 2026 prices for each door opening, when a rate is abnormal.',
    h1: 'Emergency locksmith at night or at the weekend: what price?',
    intro: 'Emergency locksmith at night or weekend in France: the same call-out costs more. How much more is what the price guides publish: a surcharge, not a multiple.',
    resume: (h) => {
      const e = ex(h);
      return `Outside working hours, meaning evenings, nights, weekends and bank holidays, French locksmiths add a surcharge. No text sets it; according to the insurer Groupama and Goodassur it applies to the call-out and labour and varies by firm. Our calculation counts about +${h.eur(h.M.supplementSoir())} in the evening, at night and at weekends (already counted): opening a standard slammed door, ${h.rng(e.j.bas, e.j.haut)} by day, becomes ${h.rng(e.n.bas, e.n.haut)} at night, and ${h.rng(e.ni.bas, e.ni.haut)} in the Paris region. The amount above which to refuse takes the same surcharge: ${h.eur(e.n.alerte)} for the same door at night. Above it, even the dearest price sites do not justify the price. And an emergency does not remove the quote, which is still due before any work.`;
    },
    faqs: (h): FAQ[] => [
      { q: 'From what time does the night rate apply?', a: 'No text sets it: each locksmith defines their working hours and must display or state them before the job, with the size of the surcharge. The most common evening bands start between 6 and 8 pm. Ask on the phone when the rate changes: arriving at 7.55 or 8.05 pm can change the bill.' },
      { q: 'Is it better to wait until morning?', a: `If you can sleep elsewhere, the saving is real: around ${h.eur(ex(h).n.haut - ex(h).j.haut)} on the top of the range for a standard slammed door. If a child, a pet, a hob left on or an open home is involved, do not wait: that is exactly the emergency the surcharge exists for.` },
      { q: 'Can a locksmith refuse to come out at night?', a: 'Yes, no business is obliged to run an out-of-hours service. Many independent locksmiths do not work at night, which leaves the field to platforms. Your home insurance assistance line, if your policy has one, does have a network reachable at any hour: it is often the first number to try.' },
    ],
    body: (h) => `<h2>Locksmith prices at night or at the weekend, job by job</h2>
${h.table(['Opening', 'Daytime', 'Evening, night, weekend', 'Refuse above (night)'], grille(h), 'Door openings in France, 2026 estimate incl. VAT outside the Paris region', ['l', 'r', 'r', 'r'])}
<p>Published night ranges bear this out. ${h.src('habitatpresto', 'Habitatpresto')} gives 150 to 250 euros in an emergency for a standard slammed door and 220 to 350 euros for a locked armoured door. ${h.src('mesdepanneurs', 'MesDépanneurs')} finds 180 to 300 euros at night or at weekends in Paris, and 108 to 180 euros in Lille. ${h.src('goodassur', 'Goodassur')} puts a night-time door opening at around 150 euros.</p>
<h2>The surcharge must be announced</h2>
<p>A night rate is not an abuse in itself. Discovering it on the bill is. The 2017 order requires the business to tell the customer its prices, surcharges included, before the job, then to hand over a quote. On the phone, ask for three figures: the call-out charge, the opening flat rate, and the surcharge at the expected arrival time.</p>
<h2>Emergency numbers at the top of search results</h2>
<p>At night, people call the first number they see. The ${h.src('dgccrfArnaques', 'DGCCRF')}, France’s consumer protection authority, warns precisely against locksmith numbers at the top of search engines: behind a local address there is sometimes a platform sending someone from far away, paid as a percentage of the bill. Save the number of a locksmith near you, or your home insurer’s assistance line, in your phone today.</p>
<h2>Bank holidays</h2>
<p>Bank holidays usually follow the Sunday rate. The estimator groups them with evenings, nights and weekends: the guides publish no separate bank-holiday range.</p>`,
  },
});
