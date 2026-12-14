import { defineGuide, type Helpers } from '../../lib/guide-types';


export default defineGuide({
  id: 'devis-serrurier',
  group: 'droits',
  order: 1,
  tool: 'devis',
  related: ['arnaque-serrurier', 'porte-fermee-a-cle', 'serrurier-nuit', 'assurance-serrurier'],
  sources: ['arrete2017', 'dgccrfFiche', 'incDevis', 'signalConso'],
  fr: {
    slug: 'devis-serrurier-obligatoire',
    nav: 'Vérifier le devis (7 points)',
    card: 'Les 7 points à vérifier sur le devis avant que le travail commence.',
    title: 'Vérifier le devis du serrurier : 7 points à contrôler',
    description: 'Devis serrurier obligatoire depuis 2017, quel que soit le montant : les 7 points à vérifier avant les travaux, le paiement sur place et que faire sans devis.',
    h1: 'Vérifier le devis du serrurier : 7 points',
    intro: 'Le serrurier est là ? Vérifiez son devis avant qu’il touche à la porte.',
    resume: (h) => `Le devis obligatoire vient de l’arrêté du 24 janvier 2017 relatif à la publicité des prix des prestations de dépannage, de réparation et d’entretien dans le secteur du bâtiment et de l’équipement de la maison s’applique aux serruriers comme aux plombiers et aux électriciens. Il impose deux choses. D’abord, informer le client de ses prix avant toute intervention, taux horaire, forfaits et frais de déplacement compris. Ensuite, remettre un devis écrit détaillé avant de commencer le travail, quel que soit son montant : le seuil de 150 euros qui existait auparavant a disparu. Le devis doit porter au moins ${h.num(h.P.devis.mentions.length)} mentions, que l’outil ci-dessus permet de cocher une par une. Signer le devis vous engage sur ce prix, et le professionnel aussi : il ne peut pas facturer davantage sans un nouvel accord écrit. Sans devis, vous pouvez refuser l’intervention, et un professionnel qui s’en passe s’expose à une amende administrative.`,
    faqs: (h) => [
      { q: 'Le devis d’un serrurier peut-il être payant ?', a: 'Oui, à condition de l’annoncer avant de l’établir : le caractère gratuit ou payant du devis fait partie des informations à donner au client (c’est une mention obligatoire). Un devis payant facturé sans prévenir, ou intégré au prix de l’intervention sans être mentionné, est contestable.' },
      { q: 'Dois-je payer tout de suite après une ouverture de porte ?', a: `Pour une ouverture de porte urgente que vous avez demandée, vous payez à la fin de l’intervention, mais seulement ce qui était écrit sur le devis. En urgence, vous payez à la fin, le jour même : c’est normal. Tout ajout sur la facture sans votre accord écrit n’est pas dû : refusez-le, payez la somme du devis et gardez une copie des deux papiers.` },
      { q: 'Un devis donné par téléphone ou par SMS suffit-il ?', a: 'Il ne remplace pas le devis écrit remis sur place avant le travail, mais il en vaut la peine : un prix envoyé par SMS ou par courriel laisse une trace datée. Si le devis remis sur place dépasse ce montant sans raison nouvelle, vous pouvez refuser et vous appuyer sur le message en cas de litige.' },
    ],
    body: (h) => `<h2>Les mentions obligatoires du devis serrurier</h2>
<p>Selon la ${h.src('dgccrfFiche', 'fiche de la répression des fraudes (DGCCRF)')} et la ${h.src('incDevis', 'fiche de l’Institut national de la consommation')}, le devis remis avant l’intervention doit comporter au minimum les ${h.num(h.P.devis.mentions.length)} mentions de l’outil en haut de page : cochez-les une à une.</p>
<p>La ligne la plus importante est le détail ligne par ligne. Un devis qui tient en une ligne, « ouverture de porte, 390 euros », ne permet ni de comparer ni de contester. Exigez que la main-d’œuvre, le déplacement et chaque pièce soient séparés, avec leur prix unitaire.</p>
<details class="my-3"><summary class="cursor-pointer font-medium text-accent-700 underline">Le détail juridique : ce que change l’arrêté de 2017 ▾</summary>
<p>Avant 2017, le devis n’était obligatoire qu’au-delà de 150 euros, et beaucoup de dépannages restaient juste en dessous. L’${h.src('arrete2017', 'arrêté du 24 janvier 2017')} a supprimé ce seuil : tout dépannage, même minime, commence par un devis. Il a aussi imposé d’afficher les prix sur le site internet et dans les documents publicitaires du professionnel, et de les annoncer au client avant de se déplacer.</p>
</details>
<h2>Quand et comment payer</h2>
<p><strong>Vous payez une fois la porte ouverte, uniquement le montant écrit sur le devis. Par carte ou chèque, jamais en liquide.</strong></p>
<details class="my-3"><summary class="cursor-pointer font-medium text-accent-700 underline">Le détail juridique ▾</summary>
<p>Pour un contrat conclu à domicile, le Code de la consommation interdit en principe tout paiement avant sept jours et donne quatorze jours pour se rétracter. Les deux règles ont une exception : les travaux d’entretien ou de réparation à réaliser en urgence au domicile du consommateur et expressément sollicités par lui. Ouvrir une porte que vous avez demandé d’ouvrir en fait partie. L’exception ne couvre que ce qui est nécessaire à l’urgence : une serrure neuve proposée en plus, qui peut attendre, reste soumise aux règles ordinaires.</p>
</details>
<h2>Que faire si le serrurier refuse le devis ?</h2>
<p>Ne le laissez pas commencer. Notez son nom, son numéro et l’heure, et appelez quelqu’un d’autre. S’il a déjà commencé sans devis et présente une facture élevée : payez par carte ou chèque, jamais plus que le devis signé s’il y en a un, gardez la facture, puis contestez si le prix vous paraît abusif. Signalez aussi les faits sur ${h.src('signalConso', 'SignalConso')} (le site de l’État pour signaler une entreprise). La page ${h.a('arnaque-serrurier', 'arnaque au serrurier')} détaille les recours.</p>`,
  },
  en: {
    slug: 'locksmith-quote-france',
    nav: 'Check the quote (7 points)',
    card: 'The 7 points to check on the quote before work starts.',
    title: 'Check the locksmith quote: 7 points to check in France',
    description: 'A written locksmith quote is compulsory in France since 2017 whatever the amount: the 7 points to check before work starts, paying on the spot, and no quote.',
    h1: 'Check the locksmith quote: 7 points',
    intro: 'Is the locksmith there? Check their quote before they touch the door.',
    resume: (h) => `The compulsory quote comes from the order of 24 January 2017 on price information for call-out, repair and maintenance services in building and home equipment applies to locksmiths as it does to plumbers and electricians. It requires two things. First, telling the customer the prices before any job, including the hourly rate, flat rates and call-out charge. Second, handing over a detailed written quote before starting work, whatever the amount: the former 150 euro threshold has gone. The quote must carry at least ${h.num(h.P.devis.mentions.length)} items, which the tool above lets you tick one by one. Signing the quote binds you to that price, and binds the locksmith too: they cannot charge more without a new written agreement. With no quote you can refuse the job, and a business that skips it risks an administrative fine.`,
    faqs: (h) => [
      { q: 'Can a locksmith charge for the quote?', a: 'Yes, provided they say so before drawing it up: whether the quote is free or charged is part of what the customer must be told (it is a required item). A charged quote billed without warning, or folded into the job price without being mentioned, can be disputed.' },
      { q: 'Do I have to pay straight away after a door opening?', a: `For an urgent door opening you asked for, you pay at the end of the job, but only what was written on the quote. In an emergency, you pay at the end, the same day: that is normal. Anything added to the bill without your written agreement is not owed: refuse it, pay the amount on the quote and keep a copy of both papers.` },
      { q: 'Is a quote given by phone or text message enough?', a: 'It does not replace the written quote handed over on site before the work, but it is worth having: a price sent by text or email leaves a dated record. If the quote given on site exceeds that amount for no new reason, you can refuse and rely on the message in a dispute.' },
    ],
    body: (h) => `<h2>The compulsory items on a locksmith quote</h2>
<p>According to the ${h.src('dgccrfFiche', 'fraud and consumer office (DGCCRF) guidance')} and the ${h.src('incDevis', 'French National Consumer Institute (INC)')}, the quote given before the job must include at least the ${h.num(h.P.devis.mentions.length)} items in the tool at the top of the page: tick them one by one.</p>
<p>The most important line is the itemised list. A one-line quote, “door opening, 390 euros”, lets you neither compare nor dispute. Insist that labour, call-out and each part are listed separately, with their unit price.</p>
<details class="my-3"><summary class="cursor-pointer font-medium text-accent-700 underline">The legal detail: what the 2017 order changed ▾</summary>
<p>Before 2017, a quote was only compulsory above 150 euros, and many call-outs stayed just below. The ${h.src('arrete2017', 'order of 24 January 2017')} removed the threshold: every call-out, however small, starts with a quote. It also required businesses to display their prices on their website and adverts, and to tell the customer before travelling.</p>
</details>
<h2>Payment and cooling-off in an emergency</h2>
<p><strong>You pay once the door is open, only the amount written on the quote. By card or cheque, never in cash.</strong></p>
<details class="my-3"><summary class="cursor-pointer font-medium text-accent-700 underline">The legal detail ▾</summary>
<p>For a contract concluded at home, the French Consumer Code normally bans any payment for seven days and gives fourteen days to cancel. Both rules have an exception: maintenance or repair work to be done urgently at the consumer’s home and expressly requested by them. Opening a door you asked to have opened falls within it. The exception covers only what the emergency needs: a new lock offered on top, which can wait, stays under the ordinary rules.</p>
</details>
<h2>What if the locksmith refuses to give a quote?</h2>
<p>Do not let them start. Note their name, number and the time, and call someone else. If they have already started without a quote and present a high bill: pay by card or cheque, never more than the signed quote if there is one, keep the invoice, then dispute it if the price seems abusive. Also report it on ${h.src('signalConso', 'SignalConso')}, the government complaints site. The page on ${h.a('arnaque-serrurier', 'locksmith scams')} sets out the remedies.</p>`,
  },
});
