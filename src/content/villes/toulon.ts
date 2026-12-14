import { defineGuide } from '../../lib/guide-types';
import { grilleVille, est } from '../../lib/ville';

export default defineGuide({
  id: 'toulon',
  group: 'villes',
  order: 12,
  tool: 'prix',
  outil: { defaultVille: 'toulon', defaultHoraire: 'hors' },
  related: ['serrurier-nuit', 'marseille', 'nice', 'arnaque-serrurier'],
  sources: ['groupama', 'goodassur', 'habitatpresto'],
  fr: {
    slug: 'serrurier-toulon-prix',
    nav: 'Toulon',
    card: 'Dimanche ou jour férié : ce que vaut vraiment le supplément.',
    title: 'Serrurier Toulon : prix 2026 le soir, le dimanche, férié',
    description: 'Serrurier à Toulon : prix 2026 d’une ouverture de porte ou d’un cylindre, en journée et le soir, le dimanche ou un jour férié, avec le seuil d’un tarif anormal.',
    h1: 'Serrurier à Toulon : prix de jour, de nuit et le dimanche',
    intro: (h) => { const j = est(h, 'claquee_simple', 'province'); return `À Toulon, un serrurier pour une porte claquée coûte en général ${h.rng(j.bas, j.haut)} en journée. Au-delà de ${h.eur(j.alerte)}, refusez.`; },
    resume: (h) => {
      const j = est(h, 'claquee_simple', 'province'), n = est(h, 'claquee_simple', 'province', 'hors'), f = est(h, 'fermee_simple', 'province', 'hors');
      return `Pour un serrurier à Toulon, notre calcul applique les prix nationaux, faute de mesure publique d’un écart propre au Var. La question la plus fréquente porte sur le moment : soir, dimanche, jour férié. Comptez environ +${h.eur(h.M.supplementSoir())} le soir, la nuit et le week-end (déjà compté). Une ouverture de porte simple claquée passe ainsi de ${h.rng(j.bas, j.haut)} en journée à ${h.rng(n.bas, n.haut)} le soir, le dimanche ou un jour férié, et une porte fermée à clé à ${h.rng(f.bas, f.haut)}. La nuit, refusez au-delà de ${h.eur(n.alerte)} pour la porte claquée : la plupart des guides restent en dessous. Même un dimanche de 15 août. Au téléphone, demandez le prix total, déplacement compris, puis exigez un devis écrit avant le moindre travail.`;
    },
    faqs: (h) => [
      { q: 'Le 15 août est-il facturé comme un dimanche ?', a: 'En général oui : les jours fériés suivent le tarif du dimanche chez la plupart des serruriers. Rien ne l’impose toutefois, et chaque professionnel fixe ses plages. Le supplément doit être annoncé avant le déplacement et figurer sur le devis ; sinon, elle ne peut pas être réclamée.' },
      { q: 'Le supplément s’applique-t-il à tout le devis ?', a: 'Pas forcément. Selon les guides, elle porte sur le déplacement et la main-d’œuvre, pas sur les pièces. Un barillet (la pièce où entre la clé) facturé plus cher parce qu’il est posé un dimanche n’a pas de justification : demandez que le devis distingue les pièces de la main-d’œuvre.' },
      { q: 'Un appel le dimanche matin est-il facturé au tarif de nuit ?', a: 'Le plus souvent, oui : la plupart des professionnels appliquent leur supplément à tout le dimanche, quelle que soit l’heure. Certains distinguent le dimanche en journée de la nuit. Seul ce qui a été annoncé avant le déplacement et écrit sur le devis peut être facturé ; posez la question au téléphone.' },
    ],
    body: (h) => {
      const j = est(h, 'claquee_simple', 'province'), n = est(h, 'claquee_simple', 'province', 'hors');
      return `<h2>Prix d’un serrurier à Toulon par intervention</h2>
${grilleVille(h, 'Toulon', 'province')}
<h2>Ce que publient les guides sur le supplément de soir ou de week-end</h2>
<p>${h.src('groupama', 'Groupama')} et ${h.src('goodassur', 'Goodassur')} indiquent qu’un supplément s’applique le soir, la nuit, le week-end et les jours fériés, très variable selon le professionnel. ${h.src('habitatpresto', 'Habitatpresto')} publie directement des prix d’urgence, 150 à 250 euros pour une porte claquée. Notre calcul retient environ +${h.eur(h.M.supplementSoir())} le soir, la nuit et le week-end (déjà compté), pour le prix habituel comme pour le montant au-delà duquel refuser.</p>
<h2>Attendre le lundi ou appeler le dimanche ?</h2>
${h.table(['Choix', 'Prix habituel', 'Écart'], [['Dimanche soir', h.rng(n.bas, n.haut), '–'], ['Lundi matin', h.rng(j.bas, j.haut), `${h.eur(n.haut - j.haut)} de moins sur le haut de fourchette`]], 'Porte simple claquée, estimation, taxes comprises', ['l', 'r', 'l'])}
<p>Si un proche peut vous héberger et que rien ne presse à l’intérieur, attendre fait économiser le supplément. Si un enfant, un animal ou un appareil allumé est à l’intérieur, appelez sans attendre.</p>
<h2>Les heures de bascule</h2>
<p>Aucune règle ne fixe l’heure à laquelle commence le tarif de soirée : chaque professionnel la définit. Demandez-la au téléphone, avec l’heure d’arrivée prévue. Un serrurier qui arrive à 20 h 05 alors que le tarif change à 20 h doit l’avoir annoncé.</p>`;
    },
  },
  en: {
    slug: 'locksmith-toulon-price',
    nav: 'Toulon',
    card: 'Sunday or bank holiday: what the surcharge is really worth.',
    title: 'Locksmith Toulon: 2026 prices evenings, Sundays, holidays',
    description: 'Locksmith in Toulon: 2026 price of a door opening or a cylinder, by day and in the evening, on Sundays or bank holidays, with the threshold of an abnormal rate.',
    h1: 'Locksmith in Toulon: daytime, night and Sunday prices',
    intro: (h) => { const j = est(h, 'claquee_simple', 'province'); return `In Toulon, a locksmith for a slammed door usually costs ${h.rng(j.bas, j.haut)} by day. Above ${h.eur(j.alerte)}, refuse.`; },
    resume: (h) => {
      const j = est(h, 'claquee_simple', 'province'), n = est(h, 'claquee_simple', 'province', 'hors'), f = est(h, 'fermee_simple', 'province', 'hors');
      return `For a locksmith in Toulon, the estimator applies national prices, for lack of a public measure of a gap specific to the Var. The most frequent question is about timing: evening, Sunday, bank holiday. Expect about +${h.eur(h.M.supplementSoir())} in the evening, at night and at weekends (already counted). Opening a standard slammed door thus goes from ${h.rng(j.bas, j.haut)} by day to ${h.rng(n.bas, n.haut)} in the evening, on a Sunday or a bank holiday, and a locked door to ${h.rng(f.bas, f.haut)}. At night, refuse above ${h.eur(n.alerte)} for the slammed door: most guides stay below it. Even on a Sunday 15 August. On the phone, ask for the total price with the call-out included, then insist on a written quote before any work starts.`;
    },
    faqs: (h) => [
      { q: 'Is 15 August charged like a Sunday?', a: 'Usually yes: most locksmiths charge bank holidays at the Sunday rate. Nothing requires it, though, and each firm sets its own bands. The surcharge must be stated before the call-out and appear on the quote; otherwise it cannot be claimed.' },
      { q: 'Does the surcharge apply to the whole quote?', a: 'Not necessarily. According to the guides it applies to the call-out and labour, not to parts. A cylinder (the part the key goes into) billed dearer because it is fitted on a Sunday has no justification: ask for the quote to separate parts from labour.' },
      { q: 'Is a Sunday morning call charged at the night rate?', a: 'Usually yes: most firms apply their surcharge to the whole of Sunday, whatever the time. Some separate Sunday daytime from night. Only what was stated before the call-out and written on the quote can be charged; ask on the phone.' },
    ],
    body: (h) => {
      const j = est(h, 'claquee_simple', 'province'), n = est(h, 'claquee_simple', 'province', 'hors');
      return `<h2>Locksmith prices in Toulon by job</h2>
${grilleVille(h, 'Toulon', 'province')}
<h2>What the guides publish on surcharges</h2>
<p>${h.src('groupama', 'Groupama')} and ${h.src('goodassur', 'Goodassur')} say a surcharge applies in the evening, at night, at weekends and on bank holidays, varying widely by firm. ${h.src('habitatpresto', 'Habitatpresto')} publishes emergency prices directly, 150 to 250 euros for a slammed door. Our calculation uses about +${h.eur(h.M.supplementSoir())} in the evening, at night and at weekends (already counted), for the usual price and for the amount above which to refuse.</p>
<h2>Wait until Monday or call on Sunday?</h2>
${h.table(['Choice', 'Usual price', 'Difference'], [['Sunday evening', h.rng(n.bas, n.haut), '–'], ['Monday morning', h.rng(j.bas, j.haut), `${h.eur(n.haut - j.haut)} less at the top of the range`]], 'Standard slammed door, estimate incl. VAT', ['l', 'r', 'l'])}
<p>If someone can put you up and nothing inside is urgent, waiting saves the surcharge. If a child, a pet or an appliance left on is inside, call straight away.</p>
<h2>When the rate changes</h2>
<p>No rule sets when the evening rate starts: each firm decides. Ask on the phone, with the expected arrival time. A locksmith arriving at 8.05 pm when the rate changes at 8 pm must have said so.</p>`;
    },
  },
});
