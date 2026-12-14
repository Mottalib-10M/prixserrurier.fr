import { describe, it, expect } from 'vitest';
import { estimer, juger, arrondi, mentionsManquantes, INTERVENTIONS, publies } from './prix';
import { P } from './params';

describe('estimer : médiane des prix publiés, de jour, en province', () => {
  it('porte simple claquée : 55/70/90/130 → 80 ; 85/90/150/180 → 120 ; refus 180 + 10 % = 200', () => {
    const e = estimer('claquee_simple');
    expect([e.bas, e.haut, e.alerte, e.nbSources]).toEqual([80, 120, 200, 4]);
  });
  it('porte blindée claquée : bas 105, haut 165, refus 220', () => {
    const e = estimer('claquee_blindee');
    expect([e.bas, e.haut, e.alerte]).toEqual([105, 165, 220]);
  });
  it('porte simple fermée à clé : 135 → 200, refus 220', () => {
    const e = estimer('fermee_simple');
    expect([e.bas, e.haut, e.alerte]).toEqual([135, 200, 220]);
  });
  it('serrure 3 points : 400 → 800, refus 880', () => {
    const e = estimer('serrure_3pts');
    expect([e.bas, e.haut, e.alerte]).toEqual([400, 800, 880]);
  });
});

describe('horaire et zone', () => {
  it('hors heures ouvrables : courant ET refus +30 %', () => {
    const e = estimer('claquee_simple', 'hors');
    expect([e.bas, e.haut, e.alerte]).toEqual([arrondi(80 * 1.3), arrondi(120 * 1.3), 260]);
    expect(e.haut).toBe(155);
  });
  it('Île-de-France : × 1,07', () => {
    const e = estimer('claquee_simple', 'jour', 'idf');
    expect([e.bas, e.haut]).toEqual([arrondi(80 * 1.07), arrondi(120 * 1.07)]);
    expect(e.haut).toBe(130);
  });
  it('toute intervention : bas ≤ haut < refus, multiples de 5, et la nuit coûte plus', () => {
    for (const id of INTERVENTIONS) for (const z of ['idf', 'province'] as const) {
      const j = estimer(id, 'jour', z), h = estimer(id, 'hors', z);
      expect(j.bas).toBeLessThanOrEqual(j.haut);
      expect(j.haut).toBeLessThan(j.alerte);
      expect(h.haut).toBeLessThan(h.alerte);
      for (const v of [j.bas, j.haut, j.alerte, h.bas, h.haut, h.alerte]) expect(v % P.arrondi_eur).toBe(0);
      expect(h.haut).toBeGreaterThan(j.haut);
      expect(h.alerte).toBeGreaterThan(j.alerte);
    }
  });
  it('chaque prix publié cite une source déclarée', () => {
    for (const id of INTERVENTIONS) for (const p of publies(id)) {
      expect(P.sources).toHaveProperty(p.src);
      expect(p.min).toBeLessThanOrEqual(p.max);
    }
  });
});

describe('règle unique du seuil', () => {
  it('pour chaque intervention × jour/nuit × zone : prix courant max < refusez au-delà de', () => {
    for (const id of INTERVENTIONS) for (const h of ['jour', 'hors'] as const) for (const z of ['idf', 'province'] as const) {
      const e = estimer(id, h, z);
      expect(e.haut, `${id} ${h} ${z}`).toBeLessThan(e.alerte);
    }
  });
  it('Île-de-France : le seuil prend aussi × 1,07 (200 → 215 pour la porte claquée)', () => {
    expect(estimer('claquee_simple', 'jour', 'idf').alerte).toBe(215);
  });
});

describe('juger un prix annoncé', () => {
  const e = estimer('claquee_simple');
  it('aux bornes', () => {
    expect(juger(79, e)).toBe('bas');
    expect(juger(80, e)).toBe('juste');
    expect(juger(120, e)).toBe('juste');
    expect(juger(121, e)).toBe('eleve');
    expect(juger(200, e)).toBe('eleve');
    expect(juger(201, e)).toBe('anormal');
  });
  it('un prix de nuit qui serait anormal de jour reste « élevé » la nuit', () => {
    expect(juger(250, e)).toBe('anormal');
    expect(juger(250, estimer('claquee_simple', 'hors'))).toBe('eleve');
  });
});

describe('devis', () => {
  it('liste les mentions absentes dans l’ordre', () => {
    expect(mentionsManquantes(['identite', 'date', 'detail', 'total'])).toEqual(['deplacement', 'gratuit', 'validite']);
    expect(mentionsManquantes(P.devis.mentions.map((m) => m.id))).toEqual([]);
  });
});

describe('trois zones du verdict (porte simple claquée, journée, hors Paris)', () => {
  const e = estimer('claquee_simple');
  it('100 € : prix habituel', () => expect(juger(100, e)).toBe('juste'));
  it('160 € : cher mais possible', () => expect(juger(160, e)).toBe('eleve'));
  it('380 € : à refuser', () => expect(juger(380, e)).toBe('anormal'));
});

describe('zone « cher » : bornes justes pour chaque cas', () => {
  for (const id of INTERVENTIONS) for (const h of ['jour', 'hors'] as const) for (const z of ['idf', 'province'] as const) {
    const e = estimer(id, h, z);
    it(`${id} ${h} ${z} : ${e.haut} prix habituel, ${e.haut + 1} et ${e.alerte} cher, ${e.alerte + 1} à refuser`, () => {
      expect(juger(e.haut, e)).toBe('juste'); expect(juger(e.haut + 1, e)).toBe('eleve');
      expect(juger(e.alerte, e)).toBe('eleve'); expect(juger(e.alerte + 1, e)).toBe('anormal');
    });
  }
});

describe('supplément du soir en euros (testeurs : « +X € », jamais « 30 % »)', () => {
  it('écart des milieux de fourchette, arrondi au 5, positif partout', async () => {
    const { supplementSoir, estimer, INTERVENTIONS } = await import('./prix');
    const j = estimer('claquee_simple'), n = estimer('claquee_simple', 'hors');
    expect(supplementSoir()).toBe(Math.round(((n.bas + n.haut) / 2 - (j.bas + j.haut) / 2) / 5) * 5);
    for (const id of INTERVENTIONS) expect(supplementSoir(id) % 5 === 0 && supplementSoir(id) > 0).toBe(true);
  });
});

describe('seuil étape par étape (page méthode)', () => {
  it('les étapes affichées s’additionnent et, arrondies au 5 supérieur, donnent le seuil de l’outil', async () => {
    const { etapesSeuil } = await import('./prix');
    for (const id of INTERVENTIONS) for (const h of ['jour', 'hors'] as const) for (const z of ['province', 'idf'] as const) {
      const s = etapesSeuil(id, h, z);
      expect(Math.round((s.max + s.marge + s.soir + s.paris) * 100) / 100).toBe(s.brut);
      expect(Math.ceil(s.brut / 5) * 5).toBe(s.seuil);
      expect(s.seuil).toBe(estimer(id, h, z).alerte);
    }
    expect(etapesSeuil('claquee_simple', 'hors')).toMatchObject({ max: 180, marge: 18, soir: 59.4, brut: 257.4, seuil: 260 });
  });
});
