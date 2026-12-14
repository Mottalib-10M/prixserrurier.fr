import { defineGuide } from '../../lib/guide-types';
import { grilleVille, est } from '../../lib/ville';

export default defineGuide({
  id: 'bordeaux',
  group: 'villes',
  order: 9,
  tool: 'prix',
  outil: { defaultVille: 'bordeaux' },
  related: ['serrure-3-points', 'assurance-serrurier', 'changement-cylindre', 'toulouse'],
  sources: ['goodassur', 'mesdepanneursSerrure', 'groupama'],
  fr: {
    slug: 'serrurier-bordeaux-prix',
    nav: 'Bordeaux',
    card: 'Après un cambriolage : sécuriser, puis remplacer la serrure.',
    title: 'Serrurier Bordeaux : prix 2026, serrure après cambriolage',
    description: 'Serrurier à Bordeaux : prix 2026 d’une ouverture de porte ou d’une serrure 3 points, de jour et de nuit, et les étapes après un cambriolage, assurance comprise.',
    h1: 'Serrurier à Bordeaux : prix d’une intervention en 2026',
    intro: (h) => { const j = est(h, 'claquee_simple', 'province'); return `À Bordeaux, un serrurier pour une porte claquée coûte en général ${h.rng(j.bas, j.haut)} en journée. Au-delà de ${h.eur(j.alerte)}, refusez.`; },
    resume: (h) => {
      const t = est(h, 'serrure_3pts', 'province'), u = est(h, 'serrure_1pt', 'province'), cy = est(h, 'cylindre', 'province');
      return `Pour un serrurier à Bordeaux, notre calcul applique les prix nationaux, faute de mesure publique d’un écart local. Après un cambriolage, l’intervention se fait souvent en deux temps. Le soir même, une mise en sécurité : fermeture provisoire, remplacement rapide du barillet (la pièce où entre la clé) forcé, ${h.rng(cy.bas, cy.haut)} pour un barillet standard posé en journée. Puis, à tête reposée et au tarif de jour, le remplacement de la serrure : ${h.rng(u.bas, u.haut)} pour une serrure 1 point (serrure simple), ${h.rng(t.bas, t.haut)} pour une serrure 3 points (ferme en 3 endroits), fourniture et pose comprises, selon Goodassur et MesDépanneurs. La garantie vol de l’assurance habitation prend en général en charge la remise en état, après dépôt de plainte et déclaration dans le délai du contrat. Mieux vaut obtenir son accord avant de poser un modèle très supérieur à l’ancien.`;
    },
    faqs: (h) => [
      { q: 'Faut-il attendre l’expert de l’assurance avant d’appeler un serrurier ?', a: 'Non pour la mise en sécurité : vous devez refermer le logement pour éviter un nouveau vol, et l’assureur l’attend de vous. Photographiez d’abord la porte et la serrure forcées, gardez les pièces, puis faites intervenir le serrurier. Le remplacement définitif peut attendre l’accord de l’assureur.' },
      { q: 'L’assureur peut-il imposer une serrure certifiée ?', a: 'Certains contrats exigent des moyens de protection précis, comme une serrure multipoints ou certifiée A2P sur la porte d’entrée. Si ces moyens n’étaient pas en place lors du vol, l’indemnisation peut être réduite. Relisez la clause « mesures de prévention » de votre contrat avant de choisir la nouvelle serrure.' },
      { q: 'Faut-il changer toutes les serrures après un cambriolage ?', a: 'Seulement celles qui ont été forcées ou dont les clés ont pu être volées. Si les cambrioleurs ont emporté un trousseau, changez les barillets de toutes les portes qu’il ouvre, boîte aux lettres comprise. Pour les autres, une simple vérification par le serrurier suffit, sans remplacement systématique.' },
    ],
    body: (h) => {
      const t = est(h, 'serrure_3pts', 'province'), tn = est(h, 'serrure_3pts', 'province', 'hors');
      return `<h2>Prix d’un serrurier à Bordeaux par intervention</h2>
${grilleVille(h, 'Bordeaux', 'province')}
<h2>Après un cambriolage, étape par étape</h2>
<ol>
<li>Appeler le 17 si les cambrioleurs pourraient être encore là, ne rien toucher, puis photographier les dégâts.</li>
<li>Porter plainte, au commissariat ou par pré-plainte en ligne.</li>
<li>Faire sécuriser la porte le jour même, avec un devis, en gardant les pièces abîmées.</li>
<li>Déclarer le sinistre à l’assureur dans le délai prévu au contrat, avec la plainte et les factures.</li>
<li>Faire poser la serrure définitive en journée, une fois l’accord de l’assureur obtenu.</li>
</ol>
<h2>Serrure 3 points : le prix posé</h2>
<p>${h.src('goodassur', 'Goodassur')} et ${h.src('mesdepanneursSerrure', 'MesDépanneurs')} publient la même fourchette : 400 à 800 euros posée. Faite de nuit, la même pose reviendrait à ${h.rng(tn.bas, tn.haut)} : rien ne justifie de la faire en urgence une fois la porte sécurisée. Au-delà de ${h.eur(t.alerte)} en journée, le prix dépasse les fourchettes publiées.</p>
<h2>Ce que couvre l’assurance</h2>
<p>Selon ${h.src('groupama', 'Groupama')}, la garantie vol couvre en général la remise en état des portes et serrures endommagées par une effraction. La franchise reste à votre charge. L’assureur indemnise une remise en état équivalente : la montée en gamme, d’une serrure 1 point vers une 3 points certifiée, peut rester en partie à vos frais.</p>`;
    },
  },
  en: {
    slug: 'locksmith-bordeaux-price',
    nav: 'Bordeaux',
    card: 'After a burglary: secure the door, then replace the lock.',
    title: 'Locksmith Bordeaux: 2026 prices, new lock after a burglary',
    description: 'Locksmith in Bordeaux: 2026 price of a door opening or a 3-point lock, by day and at night, and the steps to take after a burglary, insurance included.',
    h1: 'Locksmith in Bordeaux: what a call-out costs in 2026',
    intro: (h) => { const j = est(h, 'claquee_simple', 'province'); return `In Bordeaux, a locksmith for a slammed door usually costs ${h.rng(j.bas, j.haut)} by day. Above ${h.eur(j.alerte)}, refuse.`; },
    resume: (h) => {
      const t = est(h, 'serrure_3pts', 'province'), u = est(h, 'serrure_1pt', 'province'), cy = est(h, 'cylindre', 'province');
      return `For a locksmith in Bordeaux, the estimator applies national prices, for lack of a public measure of a local gap. After a burglary the work often comes in two stages. That evening, making the home secure: temporary closure or a quick replacement of the forced cylinder (the part the key goes into), ${h.rng(cy.bas, cy.haut)} for a standard cylinder fitted by day. Then, calmly and at the daytime rate, replacing the lock: ${h.rng(u.bas, u.haut)} for a 1-point lock, ${h.rng(t.bas, t.haut)} for a 3-point lock (bolting in 3 places), supplied and fitted, according to Goodassur and MesDépanneurs. The theft cover of French home insurance usually pays for the repair, after a police report and a claim within the policy deadline. Best to get the insurer’s agreement before fitting a model far above the old one.`;
    },
    faqs: (h) => [
      { q: 'Should I wait for the insurer’s assessor before calling a locksmith?', a: 'Not for securing the door: you must close up the home to prevent another theft, and the insurer expects you to. Photograph the forced door and lock first, keep the parts, then have the locksmith come. The permanent replacement can wait for the insurer’s agreement.' },
      { q: 'Can the insurer require a certified lock?', a: 'Some policies require specific protection, such as a multi-point or A2P-certified lock on the front door. If it was not in place at the time of the theft, compensation may be reduced. Reread the “prevention measures” clause of your policy before choosing the new lock.' },
      { q: 'Should every lock be changed after a burglary?', a: 'Only those that were forced or whose keys may have been stolen. If the burglars took a set of keys, change the cylinders of every door it opens, letterbox included. For the others, a simple check by the locksmith is enough, with no blanket replacement.' },
    ],
    body: (h) => {
      const t = est(h, 'serrure_3pts', 'province'), tn = est(h, 'serrure_3pts', 'province', 'hors');
      return `<h2>Locksmith prices in Bordeaux by job</h2>
${grilleVille(h, 'Bordeaux', 'province')}
<h2>After a burglary, step by step</h2>
<ol>
<li>Call 17, the police, if the burglars could still be there, touch nothing, then photograph the damage.</li>
<li>File a police report, at the station or by online pre-complaint.</li>
<li>Have the door secured the same day, with a quote, keeping the damaged parts.</li>
<li>Notify the insurer within the policy deadline, with the report and invoices.</li>
<li>Have the permanent lock fitted by day, once the insurer agrees.</li>
</ol>
<h2>3-point lock: the fitted price</h2>
<p>${h.src('goodassur', 'Goodassur')} and ${h.src('mesdepanneursSerrure', 'MesDépanneurs')} publish the same range: 400 to 800 euros fitted. Done at night, the same fitting would come to ${h.rng(tn.bas, tn.haut)}: nothing justifies an emergency fitting once the door is secure. Above ${h.eur(t.alerte)} by day, the price exceeds the published ranges.</p>
<h2>What insurance covers</h2>
<p>According to ${h.src('groupama', 'Groupama')}, theft cover usually pays to restore doors and locks damaged in a break-in. The excess stays with you. The insurer pays for equivalent restoration: upgrading from a 1-point lock to a certified 3-point one may partly remain at your cost.</p>`;
    },
  },
});
