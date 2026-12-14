import { defineGuide, type Helpers } from '../../lib/guide-types';

const ex = (h: Helpers) => ({ t: h.M.estimer('serrure_3pts'), tn: h.M.estimer('serrure_3pts', 'hors'), ti: h.M.estimer('serrure_3pts', 'jour', 'idf'), u: h.M.estimer('serrure_1pt'), c: h.M.estimer('cylindre') });

export default defineGuide({
  id: 'serrure-3-points',
  group: 'serrure',
  order: 2,
  tool: 'prix',
  outil: { defaultIntervention: 'serrure_3pts' },
  related: ['changement-cylindre', 'porte-blindee', 'assurance-serrurier', 'devis-serrurier'],
  sources: ['goodassur', 'mesdepanneursSerrure', 'groupama'],
  fr: {
    slug: 'prix-serrure-3-points',
    nav: 'Serrure 3 points (ferme en 3 endroits)',
    card: 'Fourniture et pose d’une serrure multipoints, comparée au 1 point.',
    title: 'Prix serrure 3 points posée 2026 : fourniture et pose',
    description: 'Prix d’une serrure 3 points posée en 2026 : fourchette de deux guides de prix, comparaison avec la serrure 1 point et le cylindre, ce que dit le devis.',
    h1: 'Serrure 3 points : prix de la fourniture et de la pose',
    intro: 'Après un cambriolage, un emménagement ou pour renforcer une porte d’entrée, la serrure 3 points (ferme en 3 endroits) est le choix le plus courant. Son prix dépend surtout du modèle.',
    resume: (h) => {
      const e = ex(h);
      return `Une serrure 3 points verrouille la porte en trois endroits à la fois, au centre, en haut et en bas, alors qu’une serrure classique ne la tient qu’au centre. Elle rend l’arrachement de la porte au pied-de-biche beaucoup plus difficile. Les deux guides qui publient un prix posé, Goodassur et MesDépanneurs, donnent la même fourchette : 400 à 800 euros, taxes, fourniture et pose comprises, en journée. Notre calcul reprend donc ${h.rng(e.t.bas, e.t.haut)}, à refuser au-delà de ${h.eur(e.t.alerte)}. Une pose le soir ou le week-end, rarement nécessaire, reviendrait à ${h.rng(e.tn.bas, e.tn.haut)}. À comparer avec ${h.rng(e.u.bas, e.u.haut)} pour une serrure 1 point (serrure simple) et ${h.rng(e.c.bas, e.c.haut)} pour un simple changement de barillet (la pièce où entre la clé). L’écart à l’intérieur de la fourchette tient au modèle : serrure en applique ou encastrée, certification A2P, barillet fourni.`;
    },
    faqs: (h) => [
      { q: 'Qu’est-ce que la certification A2P d’une serrure ?', a: 'C’est un label délivré par le CNPP, un organisme de certification de la sécurité, qui classe la résistance à l’effraction en trois niveaux : une, deux ou trois étoiles, pour au moins 5, 10 ou 15 minutes de résistance. Certains assureurs exigent une serrure A2P sur la porte d’entrée ; vérifiez votre contrat avant de choisir le modèle.' },
      { q: 'Faut-il poser une serrure 3 points en urgence ?', a: `Rarement. Après une effraction, le serrurier peut sécuriser la porte provisoirement le soir même, puis poser la serrure définitive en journée, au tarif normal. Sur une pose de ${h.rng(ex(h).t.bas, ex(h).t.haut)}, le supplément de soir ou de week-end coûte plus que le temps gagné. Demandez une fermeture provisoire chiffrée à part.` },
      { q: 'Une serrure 3 points convient-elle à toutes les portes ?', a: 'Non. Il faut une porte assez rigide et un cadre capable de recevoir les points de fermeture du haut et du bas. Sur une porte légère ou un cadre fragile, les points supplémentaires n’apportent guère de résistance. Le serrurier doit vérifier la porte avant de chiffrer et le dire si un renfort ou une autre solution s’impose.' },
    ],
    body: (h) => {
      const e = ex(h);
      return `<h2>Prix d’une serrure 3 points comparé aux autres solutions</h2>
${h.table(['Intervention', 'Prix habituel', 'Refusez au-delà de'], [['Barillet européen standard', h.rng(e.c.bas, e.c.haut), h.eur(e.c.alerte)], ['Serrure 1 point posée', h.rng(e.u.bas, e.u.haut), h.eur(e.u.alerte)], ['Serrure 3 points posée, journée', h.rng(e.t.bas, e.t.haut), h.eur(e.t.alerte)], ['Serrure 3 points posée, Paris et sa région', h.rng(e.ti.bas, e.ti.haut), h.eur(e.ti.alerte)]], 'Fourniture et pose, estimation 2026, taxes comprises', ['l', 'r', 'r'])}
<p>${h.src('goodassur', 'Goodassur')} et ${h.src('mesdepanneursSerrure', 'MesDépanneurs')} publient la même fourchette pour la serrure 3 points, 400 à 800 euros, et pour la serrure 1 point, 250 à 450 euros. Deux sources concordantes ne valent pas une mesure : la fourchette reste une estimation.</p>
<h2>En applique ou encastrée</h2>
<p>La serrure en applique se fixe sur la face intérieure de la porte ; elle se pose vite et convient à la plupart des portes en bois. La serrure encastrée se loge dans l’épaisseur de la porte et demande une porte assez épaisse et un travail de défonçage plus long. Le modèle encastré se situe en général dans le haut de la fourchette, et le serrurier doit dire pourquoi il le propose.</p>
<h2>Ce que le devis doit détailler</h2>
<ul>
<li>La marque, la référence et, s’il y a lieu, le niveau de certification A2P de la serrure.</li>
<li>Le barillet fourni avec la serrure, ou son remplacement par un modèle de sécurité, chiffré à part.</li>
<li>Le nombre de clés et la carte de propriété.</li>
<li>La pose, les gâches à fixer sur le cadre et les éventuels renforts.</li>
<li>Le déplacement, et la validité du devis.</li>
</ul>
<p>Avec un devis détaillé, vous pouvez comparer le prix de la même référence chez un autre professionnel, ce qui est impossible avec une ligne unique « fourniture et pose serrure haute sécurité ».</p>
<h2>Après un cambriolage</h2>
<p>La garantie vol de l’assurance habitation prend en général en charge la remise en état des serrures forcées, selon ${h.src('groupama', 'Groupama')} et la plupart des contrats. Déclarez le sinistre, gardez les pièces abîmées et la facture, et vérifiez avant la pose si l’assureur impose un niveau de sécurité. La page ${h.a('assurance-serrurier', 'assurance et serrurier')} donne le détail.</p>`;
    },
  },
  en: {
    slug: '3-point-lock-price',
    nav: '3-point lock',
    card: 'A multi-point lock supplied and fitted, compared with a 1-point lock.',
    title: '3-point lock price in France 2026: supplied and fitted',
    description: 'What a 3-point lock costs fitted in France in 2026: range from two guides, compared with a 1-point lock and a cylinder, and what the quote must spell out.',
    h1: '3-point lock in France: supply and fitting price',
    intro: 'After a burglary, a move or to strengthen a front door, the 3-point lock (bolting in 3 places) is the most common choice in France. Its price depends mostly on the model.',
    resume: (h) => {
      const e = ex(h);
      return `A 3-point lock (serrure 3 points) bolts the door in three places at once, at the centre, top and bottom, whereas a standard lock holds it only at the centre. It makes levering the door off with a crowbar far harder. The two French guides that publish a fitted price, Goodassur and MesDépanneurs, give the same range: 400 to 800 euros including VAT, supplied and fitted, by day. The estimator therefore uses ${h.rng(e.t.bas, e.t.haut)}, to be refused above ${h.eur(e.t.alerte)}. Fitting in the evening or at a weekend, rarely needed, would come to ${h.rng(e.tn.bas, e.tn.haut)}. Compare with ${h.rng(e.u.bas, e.u.haut)} for a 1-point lock and ${h.rng(e.c.bas, e.c.haut)} for a simple cylinder (the part the key goes into) change. The spread within the range comes from the model: surface-mounted or mortise, A2P certification, cylinder included.`;
    },
    faqs: (h) => [
      { q: 'What is A2P certification on a lock?', a: 'It is a label issued by the CNPP, a French security certification body, which grades burglary resistance at one, two or three stars, for at least 5, 10 or 15 minutes. Some insurers require an A2P lock on the front door; check your policy before choosing a model.' },
      { q: 'Should a 3-point lock be fitted as an emergency?', a: `Rarely. After a break-in, the locksmith can secure the door temporarily that evening, then fit the permanent lock by day at the normal rate. On a job of ${h.rng(ex(h).t.bas, ex(h).t.haut)}, the night surcharge costs more than the time saved. Ask for temporary securing priced separately.` },
      { q: 'Does a 3-point lock suit every door?', a: 'No. It needs a rigid enough door and a frame able to take the top and bottom catches. On a light door or a weak frame, the extra points add little resistance. The locksmith should check the door before pricing and say so if reinforcement or another solution is needed.' },
    ],
    body: (h) => {
      const e = ex(h);
      return `<h2>3-point lock price compared with the alternatives</h2>
${h.table(['Job', 'Usual price', 'Refuse above'], [['Standard euro cylinder', h.rng(e.c.bas, e.c.haut), h.eur(e.c.alerte)], ['1-point lock fitted', h.rng(e.u.bas, e.u.haut), h.eur(e.u.alerte)], ['3-point lock fitted, daytime', h.rng(e.t.bas, e.t.haut), h.eur(e.t.alerte)], ['3-point lock fitted, Paris region', h.rng(e.ti.bas, e.ti.haut), h.eur(e.ti.alerte)]], 'Supplied and fitted in France, 2026 estimate incl. VAT', ['l', 'r', 'r'])}
<p>${h.src('goodassur', 'Goodassur')} and ${h.src('mesdepanneursSerrure', 'MesDépanneurs')} publish the same range for a 3-point lock, 400 to 800 euros, and for a 1-point lock, 250 to 450 euros. Two matching sources are not a measurement: the range remains an estimate.</p>
<h2>Surface-mounted or mortise</h2>
<p>A surface-mounted lock is fixed to the inside face of the door; it is quick to fit and suits most wooden doors. A mortise lock sits inside the thickness of the door and needs a thick enough door and longer routing work. The mortise model is usually at the top of the range, and the locksmith should say why they suggest it.</p>
<h2>What the quote must spell out</h2>
<ul>
<li>The brand, reference and, where relevant, the A2P certification level of the lock.</li>
<li>The cylinder supplied with the lock, or its upgrade to a security model, priced separately.</li>
<li>The number of keys and the ownership card.</li>
<li>Fitting, the strike plates fixed to the frame and any reinforcement.</li>
<li>The call-out charge, and how long the quote is valid.</li>
</ul>
<p>With a detailed quote you can compare the price of the same reference with another locksmith, which is impossible with a single line reading “supply and fit high-security lock”.</p>
<h2>After a burglary</h2>
<p>The theft cover of French home insurance usually pays to restore forced locks, according to ${h.src('groupama', 'Groupama')} and most policies. Report the claim, keep the damaged parts and the invoice, and check before fitting whether the insurer requires a given security level. The page on ${h.a('assurance-serrurier', 'insurance and locksmiths')} has the details.</p>`;
    },
  },
});
