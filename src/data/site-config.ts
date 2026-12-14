/** Configuration centrale du site (générée par new-site.py). */
export const SITE_URL = "https://prixserrurier.fr";
export const SITE_NAMES: Record<string, string> = {"fr": "Prix Serrurier", "en": "Prix Serrurier"};
// Partie du nom affichée en couleur dans l'en-tête (RECETTE §10.3), « » pour aucune.
export const BRAND_ACCENT = "";
export const LANG_TAGS: Record<string, string> = {"fr": "fr-FR", "en": "en-FR"};
export const OG_LOCALES: Record<string, string> = {"fr": "fr_FR", "en": "en_GB"};
export const LOCALE_TAG = 'fr-FR';
export const CURRENCY = 'EUR';
export const YEAR = 2026;
/** Année de création du site — signal d'ancienneté (RECETTE §8.0). */
export const SITE_FOUNDED = '2026-11-23';
export const LAST_UPDATED = '2026-11-23';
export const AUTHOR_NAME = 'Radif Partners';
export const AUTHOR_ROLE: Record<string, string> = {"fr": "Éditeur indépendant : ne vend rien, ne touche aucune commission, n'envoie aucun serrurier", "en": "Independent publisher: sells nothing, takes no commission, sends no locksmith"};
export const AUTHOR_DESC: Record<string, string> = {"fr": "Radif Partners relève les prix publiés pour chaque intervention de serrurerie, les date et les cite, applique le niveau de prix de la ville d'après l'INSEE, et confronte le devis aux obligations de l'arrêté du 24 janvier 2017. Le site ne vend aucune intervention et ne transmet aucun contact.", "en": "Radif Partners collects published prices for each locksmith job, dates and cites them, applies the city's price level from INSEE data, and checks the quote against the French decree of 24 January 2017. The site sells no call-out and passes on no contact details."};
/** Sujets sur lesquels l'editeur est competent (schema.org knowsAbout). Ce sont les
 *  themes reellement traites par le site, pas une liste de mots-cles : un sujet
 *  declare ici sans page qui le couvre est une declaration fausse. */
export const KNOWS_ABOUT: Record<string, string[]> = {"fr": ["Prix d'une ouverture de porte claquée ou fermée à clé", "Prix d'un changement de cylindre ou de serrure 3 points", "Majorations de nuit, de week-end et de jour férié", "Devis obligatoire du dépannage à domicile (arrêté du 24 janvier 2017)", "Arnaques au dépannage relevées par la DGCCRF", "Prise en charge par l'assurance habitation"], "en": ["Price of opening a slammed or locked door in France", "Price of replacing a cylinder or a 3-point lock", "Night, weekend and bank-holiday surcharges", "Mandatory quote for home repairs (decree of 24 January 2017)", "Call-out scams reported by the DGCCRF", "Home insurance cover for locksmith call-outs"]};
export const CONTACT_EMAIL = "contact@prixserrurier.fr";
export const THEME_COLOR = '#8A4B0F';
export const LOGO_SYMBOL = 'PS';
export const BING_VERIFY_CODE = '';
export const GOOGLE_VERIFY_CODE = '';
/** Régime : 'none' pour tous les sites (RECETTE §15.6, décision de l'éditeur du 2026-10-06) :
 *  aucun bandeau ; Clarity chargé en mode sans cookie (consentv2 denied) ; GA4 avec cookies si GA4_ID.
 *  'opt-in' / 'notice' ne servent plus qu'aux sites anciens qui les portent encore. */
export const CONSENT_MODE: 'opt-in' | 'notice' | 'none' = 'none';
/** Propriété Google Analytics 4 (décision de l'éditeur du 2026-10-17, RECETTE §15.6) : GA4 normal,
 *  avec cookies _ga / _ga_<ID> (390 jours), sans bandeau, publicité refusée. Créée par
 *  `seo-platform/scripts/create-ga4.ts accounts/372759688` (RECETTE §15.3, étape 15), puis
 *  pages légales régénérées : `python3 scripts/gen-legal-pages.py .`. Vide = pas de GA4. */
export const GA4_ID = 'G-26D8TDB1KG';
/** Projet Microsoft Clarity (compte amradif), chargé sans cookie. Vide = aucune mesure. */
export const CLARITY_ID = 'zt4a5jmqpm';
export const INDEXNOW_KEY = 'df4d57aa42c92663152d3e18cb3dbcce';

/* ------------------------------------------------------------------------- *
 * IDENTITÉ LÉGALE — À COMPLÉTER AVANT LA MISE EN LIGNE
 * Ces champs alimentent la mention légale du pays, la politique de confidentialité,
 * la page contact et le schema Organization. Un champ vide s'affiche en jaune
 * sur le site. Contrôle : `npm run check:legal`.
 * ------------------------------------------------------------------------- */
export interface LegalHosting { name: string; address: string; phone: string; url: string }
export interface LegalIdentity {
  entityName: string; legalForm: string; street: string; postalCode: string; city: string;
  country: string; phone: string; registerLabel: string; registerNumber: string;
  vatLabel: string; vatNumber: string; jurisdiction: string;
  supervisoryAuthority: string; supervisoryAuthorityUrl: string; hosting: LegalHosting;
}
export const LEGAL: LegalIdentity = {
  entityName: "Radif Partners",  // raison sociale (portefeuille : Radif Partners)
  legalForm: '',             // ex. entreprise individuelle, SASU, GmbH, eenmanszaak
  street: "49 rue du Ressort",
  postalCode: "63000",
  city: "Clermont-Ferrand",
  country: "France",
  phone: '',                 // ligne de contact publiée
  registerLabel: "SIREN",
  registerNumber: '',
  vatLabel: "TVA",
  vatNumber: '',             // laisser vide si non assujetti
  jurisdiction: "France",
  supervisoryAuthority: "Commission nationale de l'informatique et des libertés (CNIL)",
  supervisoryAuthorityUrl: "https://www.cnil.fr",
  hosting: { name: 'GitHub, Inc. (GitHub Pages)', address: '88 Colin P Kelly Jr Street, San Francisco, CA 94107, United States', phone: '', url: 'https://pages.github.com' },
};

/** Champs sans lesquels le site ne doit pas être mis en ligne. */
export const LEGAL_REQUIRED: Array<keyof LegalIdentity> = ['entityName', 'street', 'postalCode', 'city']; // legalForm vide à dessein, convention du portefeuille (2026-11-13)

/** Profils publics de l'auteur (schema.org sameAs). Laisser vide si aucun. */
export const AUTHOR_SAME_AS: string[] = [];

/** Rythme de revue éditoriale annoncé sur le site, en mois. */
export const REVIEW_CYCLE_MONTHS = 12;
