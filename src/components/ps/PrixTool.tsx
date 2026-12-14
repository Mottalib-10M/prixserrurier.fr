/**
 * Estimateur du prix juste d'un serrurier : problème × moment × lieu, et verdict sur un prix annoncé.
 * Moteur : lib/engine/prix.ts (médiane des prix publiés, « refusez au-delà de », majoration, Paris et sa région).
 * Testeurs naïfs 2026-11-23 (4 manches) : aucun prix avant que le lecteur ait dit son problème, sinon il lit
 * le prix d'un cas qui n'est pas le sien ; « Quand ? » se règle sur son heure.
 */
import { useEffect, useState } from 'react';
import SelectField from '../ui/SelectField';
import Toggle from '../ui/Toggle';
import NumberField from '../ui/NumberField';
import { Shell, Note } from '../calc/kit';
import { estimer, juger, type InterventionId, type Horaire } from '../../lib/engine/prix';
import { P } from '../../lib/engine/params';
import { creneau, maintenant } from '../../lib/creneau';
import { villeById } from '../../data/villes';
import { formatMoney } from '../../lib/format';
import { readParams, updateURL } from '../../lib/url-state';

type L = 'fr' | 'en';
const T = <A,>(l: L, fr: A, en: A) => (l === 'en' ? en : fr);
const eur = (x: number, l: L) => formatMoney(x, 0, l);
type Lieu = 'idf' | 'autre';
/** Règle de paiement unique du site (devis signé ou pas) : même phrase dans l'outil et les pages. */
export const PAIEMENT = {
  fr: 'Payez par carte ou chèque, jamais plus que le devis signé s’il y en a un, gardez la facture, puis contestez si le prix vous paraît abusif.',
  en: 'Pay by card or cheque, never more than the signed quote if there is one, keep the invoice, then dispute it if the price seems abusive.',
};
const lieu = (v?: string | null): Lieu => (v === 'paris' || v === 'idf' || villeById(v ?? '')?.zone === 'idf' ? 'idf' : 'autre');

/** Le problème dit par le lecteur, puis la précision qui fixe l'intervention chiffrée. */
type Probleme = 'claquee' | 'fermee' | 'bloquee' | 'changer';
type Porte = 'simple' | 'blindee';
type Serrure = 'cylindre' | 'serrure_1pt' | 'serrure_3pts';
const PROBLEMES: Probleme[] = ['claquee', 'fermee', 'bloquee', 'changer'];
export const intervention = (p: Probleme, porte: Porte, serrure: Serrure): InterventionId =>
  p === 'claquee' ? (porte === 'blindee' ? 'claquee_blindee' : 'claquee_simple')
    : p === 'fermee' ? (porte === 'blindee' ? 'fermee_blindee' : 'fermee_simple')
      : p === 'bloquee' ? 'cylindre' : serrure;
/** Une intervention (props des pages, ancien paramètre d'URL) → le problème et sa précision. */
const depuis = (id?: string): { p: Probleme | null; porte: Porte; serrure: Serrure } => {
  const porte: Porte = id?.includes('blindee') ? 'blindee' : 'simple';
  if (id?.startsWith('claquee')) return { p: 'claquee', porte, serrure: 'cylindre' };
  if (id?.startsWith('fermee')) return { p: 'fermee', porte, serrure: 'cylindre' };
  if (id === 'bloquee') return { p: 'bloquee', porte, serrure: 'cylindre' };
  if (id === 'cylindre' || id === 'serrure_1pt' || id === 'serrure_3pts') return { p: 'changer', porte, serrure: id };
  return { p: null, porte, serrure: 'cylindre' };
};

interface Props {
  lang: L; id?: string; methodHref?: string; devisHref?: string;
  /** Lien vers les recours (page arnaque), proposé quand le serrurier a déjà commencé. */
  recoursHref?: string;
  /** Accueil : liens d'urgence sous les boutons (serrurier déjà là, déjà payé). */
  urgence?: boolean;
  /** Problème déjà connu par la page (ex. porte claquée) ; absent = le lecteur choisit d'abord. */
  defaultIntervention?: InterventionId | 'bloquee';
  /** Moment imposé par la page ; absent = l'heure du visiteur. */
  defaultHoraire?: Horaire;
  /** Identifiant de ville (src/data/villes.ts) ou 'idf' / 'autre'. */
  defaultVille?: string;
  defaultPrix?: number;
  /** Page arnaque : le montant à juger peut être celui de la facture. */
  facture?: boolean;
}

export default function PrixTool({ lang: l, id = 'prix', methodHref, devisHref, recoursHref, urgence = false, defaultIntervention, defaultHoraire, defaultVille, defaultPrix = 0, facture = false }: Props) {
  const d0 = depuis(defaultIntervention);
  const [prob, setProb] = useState<Probleme | null>(d0.p);
  const [porte, setPorte] = useState<Porte>(d0.porte);
  const [serrure, setSerrure] = useState<Serrure>(d0.serrure);
  const [horaire, setHoraire] = useState<Horaire>(defaultHoraire ?? 'jour');
  const [auto, setAuto] = useState<string | null>(null);
  const [ville, setVille] = useState<Lieu>(lieu(defaultVille));
  const [prix, setPrix] = useState(defaultPrix);
  const [voirQuand, setVoirQuand] = useState(false);
  useEffect(() => {
    const sp = readParams(window.location.search);
    const i = sp.get('i');
    if (i) { const x = depuis(i); if (x.p) { setProb(x.p); setPorte(x.porte); setSerrure(x.serrure); } }
    const h = sp.get('h');
    if (h === 'jour' || h === 'hors') setHoraire(h);
    else if (!defaultHoraire) { const now = new Date(); setHoraire(creneau(now)); setAuto(maintenant(now, l)); }
    const v = sp.get('v'); if (v) setVille(lieu(v));
    const p = Number(sp.get('p')); if (p > 0) setPrix(Math.min(p, 5000));
  }, []);
  const inter = prob ? intervention(prob, porte, serrure) : null;
  useEffect(() => { updateURL({ i: prob === 'bloquee' ? 'bloquee' : inter ?? undefined, h: auto ? undefined : horaire, v: ville, p: prix || undefined }); }, [prob, inter, horaire, auto, ville, prix]);

  const nomVille = villeById(defaultVille ?? '')?.nom;
  const villeIdf = villeById(defaultVille ?? '')?.zone === 'idf';
  const zone = ville === 'idf' ? 'idf' : 'province';
  const NOM_PROB: Record<Probleme, string> = {
    claquee: T(l, 'Porte claquée', 'Door slammed shut'), fermee: T(l, 'Porte fermée à clé', 'Door locked'),
    bloquee: T(l, 'Clé bloquée ou cassée', 'Key jammed or broken'), changer: T(l, 'Changer la serrure', 'Replace the lock'),
  };
  const quoi = !prob ? '' : prob === 'bloquee' ? T(l, 'clé bloquée ou cassée', 'key jammed or broken') : P.interventions[inter!].court[l].replace(/ \(.*\)$/, '').toLowerCase();
  const QUAND = { jour: T(l, 'en journée, en semaine', 'daytime, on a weekday'), hors: T(l, 'soir, nuit ou week-end', 'evening, night or weekend') };
  const OU = ville === 'idf' ? T(l, 'Paris et sa région', 'Paris and its region') : nomVille && !villeIdf ? nomVille : T(l, 'hors Paris et sa région', 'outside Paris and its region');
  // L'heure seule (« lundi 10 h ») ne dit pas quel tarif s'applique : on le précise.
  const QUAND_COURT = auto ? `${auto} (${horaire === 'hors' ? T(l, 'tarif soir, nuit et week-end', 'evening, night and weekend rate') : T(l, 'tarif de jour', 'daytime rate')})` : QUAND[horaire];
  /** Pastille « … ✎ » : ouvre ou montre la case correspondante, sur place (testeurs, manche 10 : plus de « ( modifier) » orphelin). */
  const changerHeure = (
    <button type="button" className="min-h-9 whitespace-nowrap font-semibold text-accent-700 underline"
      onClick={() => { setVoirQuand(true); setTimeout(() => document.getElementById(`${id}-h`)?.focus(), 0); }}>
      {T(l, 'Changer l’heure', 'Change the time')}
    </button>
  );
  const choixLieu = (
    <div role="group" aria-labelledby={`${id}-v-label`}>
      <span id={`${id}-v-label`} className="mb-1 block text-sm font-medium text-navy-700">{T(l, 'Où êtes-vous ?', 'Where are you?')}</span>
      <div className="grid grid-cols-2 gap-2">
        {(['idf', 'autre'] as Lieu[]).map((k) => (
          <div key={k} className="flex">
            <button type="button" aria-pressed={ville === k} onClick={() => setVille(k)}
              className={`flex min-h-12 w-full items-center justify-center rounded-lg border-2 px-3 py-2 text-center text-sm font-semibold leading-snug ${ville === k ? 'border-accent-600 bg-accent-600 text-white' : 'border-navy-400 bg-white text-navy-900 hover:bg-navy-50'}`}>
              {ville === k ? '✓ ' : ''}{k === 'idf' ? T(l, 'Paris / Île-de-France', 'Paris / Île-de-France') : T(l, 'Reste de la France (Marseille, Lyon…)', 'Rest of France (Marseille, Lyon…)')}
            </button>
          </div>
        ))}
      </div>
    </div>
  );

  /** Après un choix : le lieu, le prix et « Et maintenant ? » d'un seul écran, sans défiler (coordinateur, manche 10). */
  const montrer = () => setTimeout(() => {
    const fin = document.getElementById(`${id}-bref`);
    if (fin && fin.getBoundingClientRect().bottom > window.innerHeight) fin.scrollIntoView({ block: 'end', behavior: 'smooth' });
  }, 50);
  const choixProbleme = (
    <div role="group" aria-labelledby={`${id}-pb-label`}>
      <span id={`${id}-pb-label`} className="mb-1 block text-sm font-medium text-navy-700">{T(l, 'Touchez votre problème : le prix s’affiche aussitôt.', 'Tap your problem: the price shows straight away.')}</span>
      <div className="grid grid-cols-2 gap-2">
        {PROBLEMES.map((k) => (
          // Chaque bouton dans son propre cadre : check-layout mesure une bascule sur le parent du premier bouton.
          <div key={k} className="flex">
            <button type="button" aria-pressed={prob === k} onClick={() => { setProb(k); montrer(); }}
              className={`flex min-h-14 w-full items-center justify-between gap-2 rounded-lg border-2 px-4 py-2 text-left text-base font-semibold leading-snug shadow-sm ${prob === k ? 'border-accent-600 bg-accent-600 text-white' : 'border-navy-400 bg-white text-navy-900 hover:bg-navy-50'}`}>
              <span>{prob === k ? `✓ ${NOM_PROB[k]}` : NOM_PROB[k]}
                {k === 'bloquee' && <span className={`block text-xs font-normal ${prob === k ? 'text-white' : 'text-navy-700'}`}>{T(l, 'la clé ne tourne plus, reste coincée ou s’est cassée', 'the key no longer turns, is stuck or has broken')}</span>}
              </span><span aria-hidden="true" className="text-xl">›</span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );

  /** Le seul résultat : prix, paliers et « Calculé pour » avec ses liens « modifier » (testeurs, manche 9). */
  const carte = inter && (() => {
    const e = estimer(inter, horaire, zone);
    const bloq = prob === 'bloquee';
    const bas = bloq ? Math.min(P.deblocage.min, e.bas) : e.bas, haut = bloq ? Math.max(P.deblocage.max, e.haut) : e.haut;
    return (
      <div id={`${id}-carte`} data-ligne-prix className="-mt-2 scroll-mt-24 space-y-2 rounded-lg bg-accent-50 px-3 py-3 text-navy-900">
        <p className="text-lg font-bold">{eur(bas, l)} – {eur(haut, l)} · {T(l, 'refusez au-delà de', 'refuse above')} {eur(e.alerte, l)}</p>
        {bloq ? (
          <div className="space-y-1 text-base font-semibold" data-bloquee>
            <p>{T(l, `Il débloque sans rien changer : ${eur(P.deblocage.min, l)} à ${eur(P.deblocage.max, l)}`, `They free it without replacing anything: ${eur(P.deblocage.min, l)} to ${eur(P.deblocage.max, l)}`)}</p>
            <p>{T(l, `Il change le barillet (la pièce où entre la clé) : ${eur(e.bas, l)} à ${eur(e.haut, l)}`, `They replace the cylinder (the part the key goes into): ${eur(e.bas, l)} to ${eur(e.haut, l)}`)}</p>
            <p className="pt-1 text-sm font-normal">{T(l, 'Au téléphone, demandez : « Faudra-t-il changer le barillet, la pièce où entre la clé ? »', 'On the phone, ask: “Will the cylinder, the part the key goes into, need replacing?”')}</p>
          </div>
        ) : (
          <p className="text-sm font-semibold" data-paliers>{T(l, `Jusqu’à ${eur(e.haut, l)} : normal · ${eur(e.haut, l)} à ${eur(e.alerte, l)} : demandez pourquoi, par écrit · plus de ${eur(e.alerte, l)} : refusez.`, `Up to ${eur(e.haut, l)}: normal · ${eur(e.haut, l)} to ${eur(e.alerte, l)}: ask why, in writing · over ${eur(e.alerte, l)}: refuse.`)}</p>
        )}
        <p className="text-sm" data-calcule-pour>
          {auto ? T(l, `Prix pour maintenant (${auto})`, `Price for now (${auto})`) : T(l, `Prix pour : ${QUAND[horaire].toLowerCase()}`, `Price for: ${QUAND[horaire].toLowerCase()}`)} {changerHeure}
        </p>
        <p className="text-sm">{horaire === 'hors' ? T(l, 'Tarif soir, nuit et week-end, déjà compté. ', 'Evening, night and weekend rate, already counted. ') : ''}{T(l, 'Prix total, taxes comprises.', 'Total price including VAT.')}</p>
      </div>
    );
  })();

  const champPrix = prob && <NumberField id={`${id}-p`} label={T(l, 'On vous a donné un prix ? Tapez-le', 'Been given a price? Type it')} value={prix} onChange={setPrix} unit="€" max={5000}
    placeholder={T(l, 'Tapez le prix annoncé', 'Type the price quoted')}
    help={<Verdict />} />;
  const form = (
    <>
      {choixProbleme}
      {!prob && <p className="-mt-2 text-sm text-navy-700" data-attente>{T(l, 'On vous a annoncé un prix ? Touchez d’abord votre problème : une case apparaîtra pour taper le prix.', 'Been quoted a price? First tap your problem: a box will appear to type the price.')}</p>}
      {prob === 'claquee' && <p className="-mt-2 text-sm text-navy-900">{T(l, 'Claquée = fermée sans tour de clé.', 'Slammed = shut without turning the key.')}</p>}
      {prob === 'bloquee' && (() => { const c = estimer('cylindre', horaire, zone); return <p className="-mt-2 text-sm font-semibold text-navy-900" data-barillet>{T(l, `Clé qui ne tourne plus : souvent, il faut changer le barillet (la pièce où entre la clé) : ${eur(c.bas, l)} à ${eur(c.haut, l)}.`, `Key that no longer turns: often the cylinder (the part the key goes into) needs replacing: ${eur(c.bas, l)} to ${eur(c.haut, l)}.`)}</p>; })()}
      {prob === 'bloquee' && <p className="-mt-2 text-sm text-navy-900">{T(l, 'La clé entre mais ne tourne pas ? C’est le bon choix, même si vous êtes dehors. Plus de clé du tout ? Choisissez « Porte fermée à clé ».', 'The key goes in but will not turn? This is the right choice, even if you are outside. No key at all? Choose “Door locked”.')}</p>}
      {urgence && (
        <p className="-mt-2 space-y-1 text-sm" data-urgence>
          {devisHref && <a href={devisHref} className="block font-semibold text-accent-700 underline">{T(l, 'Le serrurier est déjà chez vous ? Vérifiez son devis (7 points)', 'Locksmith already there? Check their quote (7 points)')}</a>}
          {recoursHref && <a href={recoursHref} className="block font-semibold text-accent-700 underline">{T(l, 'Déjà payé trop cher ? Les recours', 'Already overpaid? Your remedies')}</a>}
        </p>
      )}
      {prob && choixLieu}
      {carte}
      {prob && !(prix > 0) && (
        <div id={`${id}-bref`} className="-mt-2 scroll-mb-4 text-sm text-navy-900" data-bref>
          <p className="font-semibold">{T(l, 'Et maintenant ?', 'What now?')}</p>
          <ol className="list-decimal pl-5">
            <li>{T(l, 'Appelez votre assurance habitation.', 'Call your home insurer.')}</li>
            <li>{T(l, 'Sinon, un serrurier avec une vraie adresse.', 'Otherwise, a locksmith with a real address.')}</li>
            <li>{T(l, 'Payez par carte.', 'Pay by card.')}</li>
          </ol>
        </div>
      )}
      {prob && (voirQuand || !auto) && (
        <SelectField id={`${id}-h`} label={T(l, 'Quand ?', 'When?')} value={horaire} onChange={(x) => { setHoraire(x as Horaire); setAuto(null); }}
          options={[{ value: 'jour', label: T(l, 'En journée, en semaine', 'Daytime, on a weekday') }, { value: 'hors', label: T(l, 'Soir, nuit, week-end', 'Evening, night, weekend') }]} />
      )}
      {(prob === 'claquee' || prob === 'fermee') && (
        <div>
          <Toggle id={`${id}-porte`} label={T(l, 'Votre porte :', 'Your door:')} value={porte} onChange={(x) => setPorte(x as Porte)}
            options={[{ value: 'simple', label: T(l, 'Simple', 'Standard') }, { value: 'blindee', label: T(l, 'Blindée', 'Armoured') }]} />
          <p className="mt-1 text-sm text-navy-700">{T(l, 'Blindée : lourde, plusieurs verrous. Pas sûr ? Choisissez blindée.', 'Armoured: heavy, several bolts. Not sure? Choose armoured.')}</p>
        </div>
      )}
      {prob === 'changer' && (
        <SelectField id={`${id}-serrure`} label={T(l, 'Que faut-il changer ?', 'What needs replacing?')} value={serrure} onChange={(x) => setSerrure(x as Serrure)}
          options={(['cylindre', 'serrure_1pt', 'serrure_3pts'] as Serrure[]).map((k) => ({ value: k, label: P.interventions[k].court[l] }))} />
      )}
      {champPrix}
    </>
  );

  function Verdict() {
    if (!inter) return null;
    const e = estimer(inter, horaire, zone);
    const v = prix > 0 ? juger(prix, e) : null;
    if (!v) return <>{facture ? T(l, 'Le prix annoncé, ou le montant de votre facture : on vous dit s’il est normal ou s’il faut refuser.', 'The price quoted, or the amount on your bill: we tell you whether it is normal or should be refused.') : T(l, 'On vous dit s’il est normal ou s’il faut refuser.', 'We tell you whether it is normal or should be refused.')}</>;
    const b$ = eur(e.bas, l), h$ = eur(e.haut, l), r$ = eur(e.alerte, l), p$ = eur(prix, l);
    const TXT = {
      bas: T(l, 'bas. Sous les prix publiés : demandez si le déplacement et tout le travail sont compris.', 'low. Below published prices: ask whether the call-out and all the work are included.'),
      juste: T(l, 'prix habituel. Exigez quand même le devis écrit avant qu’il commence.', 'usual price. Still insist on the written quote before work starts.'),
      eleve: prob === 'claquee'
        ? T(l, 'au-dessus du prix habituel. Demandez-lui par écrit ce qui justifie l’écart. Pour une porte claquée, rien ne doit être remplacé ; « c’est l’urgence » n’est pas une raison.', 'above the usual price. Ask them in writing what justifies the gap. For a slammed door, nothing should be replaced; “it is an emergency” is not a reason.')
        : T(l, 'au-dessus du prix habituel. Demandez-lui par écrit ce qui justifie l’écart ; « c’est l’urgence » n’est pas une raison.', 'above the usual price. Ask them in writing what justifies the gap; “it is an emergency” is not a reason.'),
      anormal: T(l, `anormal (refusez au-delà de ${r$}). Refusez avant qu’il commence.`, `abnormal (refuse above ${r$}). Refuse before work starts.`),
    } as const;
    const COULEUR = { anormal: 'bg-red-50 text-red-800', eleve: 'bg-amber-50 text-amber-900', juste: 'bg-green-50 text-green-900', bas: 'bg-navy-50 text-navy-900' } as const;
    const fort = v === 'eleve' || v === 'anormal';
    const TITRE = { juste: T(l, 'Prix normal.', 'Normal price.'), eleve: T(l, 'Un peu cher : demandez pourquoi.', 'A bit expensive: ask why.'), anormal: T(l, 'Trop cher : refusez.', 'Too expensive: refuse.'), bas: T(l, 'Prix bas : vérifiez ce qui est inclus.', 'Low price: check what is included.') } as const;
    const etapes = fort
      ? [v === 'anormal' ? T(l, 'Au téléphone : refusez et appelez quelqu’un d’autre.', 'On the phone: refuse and call someone else.') : T(l, 'Au téléphone : demandez-lui la raison avant qu’il se déplace, et qu’il l’écrive sur le devis.', 'On the phone: ask them for the reason before they travel, and have them write it on the quote.'), T(l, 'Sur place : lisez-lui la phrase ci-dessus avant qu’il commence.', 'On site: read them the sentence above before they start.')]
      : [T(l, 'Lisez-lui la phrase ci-dessus.', 'Read them the sentence above.')];
    etapes.push(T(l, 'Devis écrit et signé avant qu’il touche la porte.', 'A written, signed quote before they touch the door.'), T(l, 'Par carte ou chèque, jamais en liquide.', 'By card or cheque, never in cash.'));
    return (
      <span data-verdict={v} className={`mt-1 block rounded-lg px-3 py-2 text-sm ${COULEUR[v]}`}>
        {TITRE[v] && <strong className="mb-1 block text-base" data-verdict-titre>{TITRE[v]}</strong>}
        <strong>{T(l, `${p$} pour ${quoi}, ${QUAND_COURT}, ${OU} : `, `${p$} for ${quoi}, ${QUAND_COURT}, ${OU}: `)}{TXT[v]}</strong>
        {v === 'juste' && <span className="mt-2 block font-normal">{T(l, `Dites-lui : « D’accord pour ce prix, avec un devis écrit, total taxes comprises, avant que vous commenciez. »`, `Tell them: “Agreed on this price, with a written quote, total including VAT, before you start.”`)}</span>}
        {v === 'bas' && <span className="mt-2 block font-normal">{T(l, `Dites-lui : « Ce prix comprend-il le déplacement et tout le travail ? Pouvez-vous l’écrire sur le devis ? »`, `Tell them: “Does this price include the call-out and all the work? Can you write it on the quote?”`)}</span>}
        {v === 'eleve' && <span className="mt-2 block font-normal">{T(l, `Dites-lui : « C’est au-dessus du prix habituel de ${b$} à ${h$}. Pouvez-vous me détailler votre prix par écrit ? »`, `Tell them: “That is above the usual price of ${b$} to ${h$}. Can you break your price down in writing?”`)}</span>}
        {v === 'anormal' && (
          <span className="mt-2 block font-normal">
            {T(l, `Dites-lui : « Le prix habituel est de ${b$} à ${h$}. Je veux un devis écrit, total taxes comprises, déplacement compris, avant que vous commenciez. »`, `Tell them: “The usual price is ${b$} to ${h$}. I want a written quote, total including VAT and call-out, before you start.”`)}
            {devisHref && <> <a href={devisHref} className="font-semibold underline">{T(l, 'Vérifier le devis (7 points)', 'Check the quote (7 points)')}</a></>}
            <span className="mt-2 block">{T(l, 'Il a déjà commencé sans devis ? Ne payez pas en liquide. Payez par carte, demandez une facture détaillée, notez le nom de l’entreprise et son SIRET, puis voyez ', 'Already started without a quote? Do not pay cash. Pay by card, ask for an itemised invoice, note the company name and its SIRET number, then see ')}
              {recoursHref ? <a href={recoursHref} className="font-semibold underline">{T(l, 'les recours', 'the remedies')}</a> : T(l, 'les recours', 'the remedies')}.</span>
          </span>
        )}
        <span className="mt-3 block border-t border-current/20 pt-2 font-normal" data-maintenant-prix>
          <strong className="block">{T(l, 'Et maintenant ?', 'What now?')}</strong>
          {etapes.map((x, i) => <span key={x} className="block">{i + 1}. {x}</span>)}
        </span>
      </span>
    );
  }

  /** « Avant d'appeler » (selon le problème), puis « Et maintenant ? » : même ordre et ouverts partout. */
  const conseils = () => {
    const avant = prob === 'bloquee'
      ? [T(l, 'Essayez le double de la clé : une clé usée peut ne plus tourner. Ne forcez pas, elle pourrait casser dans la serrure.', 'Try the spare key: a worn key may no longer turn. Do not force it, it could break in the lock.')]
      : prob === 'changer' ? []
        : [T(l, 'Une fenêtre ou une autre porte ouverte ? Un double chez un proche ?', 'An open window or another door? A spare key with someone nearby?'),
          T(l, 'Le gardien, l’agence ou le propriétaire ont parfois une clé.', 'The caretaker, the letting agency or the landlord sometimes has a key.'),
          T(l, 'Votre assurance habitation peut inclure un serrurier.', 'Your home insurance may include a locksmith.')];
    return (
      <div className="space-y-3 text-sm text-navy-800" data-maintenant>
        {avant.length > 0 && (
          <div>
            <p className="font-semibold text-navy-900">{T(l, `Avant d’appeler : ${avant.length} vérification${avant.length > 1 ? 's' : ''}`, `Before you call: ${avant.length} check${avant.length > 1 ? 's' : ''}`)}</p>
            <ul className="mt-1 list-disc space-y-1 pl-5">{avant.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
        )}
        <div>
          <p className="font-semibold text-navy-900">{T(l, 'Qui appeler, en détail', 'Who to call, in detail')}</p>
          <ol className="mt-1 list-decimal space-y-1 pl-5">
            <li className="font-semibold text-navy-900">{T(l, 'Appelez d’abord l’assistance de votre assurance habitation : le numéro est dans l’appli ou l’espace client de votre assureur, sur votre carte d’assurance, ou sur vos papiers. Elle peut envoyer un serrurier.', 'First call your home insurance assistance line: the number is in your insurer’s app or online account, on your insurance card, or on your papers. It can send a locksmith.')}</li>
            <li>{T(l, 'Sinon, dans une application de cartes, cherchez « serrurier », ouvrez une fiche avec une vraie adresse et des avis, et appelez. Méfiez-vous des annonces marquées « Sponsorisé ».', 'Otherwise, in a maps app, search for “locksmith”, open a listing with a real address and reviews, and call. Beware of listings marked “Sponsored”.')}</li>
            <li>{T(l, 'Demandez-lui le prix total au téléphone, puis un devis écrit avant qu’il commence.', 'Ask for the total price on the phone, then a written quote before they start.')}</li>
          </ol>
        </div>
      </div>
    );
  };

  let result;
  if (!inter) {
    result = null;
  } else {
    const e = estimer(inter, horaire, zone);
    const v = prix > 0 ? juger(prix, e) : null;
    result = (
      <>
        {prob === 'bloquee' && <p className="mb-3 text-sm text-navy-800">{T(l, 'Vous êtes locataire et la serrure est usée ? L’usure est à la charge du propriétaire : prévenez-le avant d’appeler.', 'Renting, and the lock is worn out? Wear and tear is the landlord’s cost: tell them before you call.')}</p>}
        {!v && conseils()}
        <Note>{T(l, `Nous ne sommes pas serruriers et ne vous envoyons personne. ${PAIEMENT.fr} Ces prix sont une estimation tirée de prix publiés, pas un tarif officiel.`, `We are not locksmiths and send no one. ${PAIEMENT.en} These prices are an estimate drawn from published prices, not an official rate.`)}</Note>
        <p className="mt-3 text-sm text-navy-800" data-nb-guides>
          {e.nbSources > 1 ? T(l, `Nos prix sont le milieu de ceux publiés par ${e.nbSources} guides de prix pour ce problème.`, `Our prices are the middle of those published by ${e.nbSources} price guides for this problem.`)
            : T(l, 'Peu de sources pour ce cas : exigez surtout un devis écrit détaillé avant qu’il commence.', 'Few sources for this case: above all, insist on a detailed written quote before they start.')}
          {methodHref && <> <a href={methodHref} className="font-medium text-accent-700 underline">{T(l, 'D’où viennent ces prix', 'Where these prices come from')}</a></>}
        </p>
      </>
    );
  }
  return <Shell id={id} form={form} result={result} rappel={false} />;
}
