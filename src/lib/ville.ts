/** Grille de prix commune aux pages villes : seul le coefficient de zone change (Insee), le texte autour est propre à chaque ville. */
import type { Helpers } from './guide-types';
import type { Estimation, InterventionId, Zone } from './engine/prix';

const IDS: InterventionId[] = ['claquee_simple', 'fermee_simple', 'claquee_blindee', 'fermee_blindee', 'cylindre', 'serrure_3pts'];
/** « Serrure bloquée ou clé cassée » : les mots du lecteur, chiffrés comme un changement de barillet. */
/** La serrure bloquée se chiffre comme un barillet changé : une seule ligne (testeurs, manche 7 : deux lignes identiques). */
export const BLOQUEE = { fr: 'Barillet (la pièce où entre la clé) changé, aussi pour une clé bloquée ou cassée', en: 'Cylinder (the part the key goes into) replaced, also for a jammed or broken key' } as const;
const rang = (id: string) => (id.includes('blindee') ? 1 : id.startsWith('claquee') || id.startsWith('fermee') ? 0 : 2);
export const lignes = (h: Helpers, ids: InterventionId[], cols: (id: InterventionId) => string[]) =>
  // Groupé par type de porte (testeurs, manche 9) : portes simples, puis blindées, puis serrures.
  [...ids].sort((a, b) => rang(a) - rang(b)).map((id) => [id === 'cylindre' ? BLOQUEE[h.lang] : h.P.interventions[id].court[h.lang], ...cols(id)]);

/** Une case de grille : le prix habituel, et sous lui le montant au-delà duquel refuser, pour la même combinaison. */
export const cellule = (h: Helpers, e: Estimation) =>
  `${h.rng(e.bas, e.haut)}<br><span class="text-sm font-semibold text-navy-900">${h.lang === 'fr' ? 'refusez au-delà de' : 'refuse above'} ${h.eur(e.alerte)}</span>`;

export const grilleVille = (h: Helpers, nom: string, zone: Zone) =>
  h.table(
    h.lang === 'fr' ? ['Votre problème', 'En journée', 'Soir, nuit, week-end'] : ['Your problem', 'Daytime', 'Evening, night, weekend'],
    lignes(h, IDS, (id) => [cellule(h, h.M.estimer(id, 'jour', zone)), cellule(h, h.M.estimer(id, 'hors', zone))]),
    h.lang === 'fr' ? `Serrurier à ${nom}, prix total à payer, taxes comprises, estimation 2026` : `Locksmith in ${nom}, total to pay incl. VAT, 2026 estimate`,
    ['l', 'r', 'r'],
  );

/** Estimation d'une intervention pour la zone de la ville. */
export const est = (h: Helpers, id: InterventionId, zone: Zone, horaire: 'jour' | 'hors' = 'jour') => h.M.estimer(id, horaire, zone);
