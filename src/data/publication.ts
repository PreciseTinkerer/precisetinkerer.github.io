/**
 * Pages mises en ligne. Première vague le 18/12/2026, tout publié depuis le 19/12/2026.
 * Le site local (npm run build) montre tout ; le site public (sh scripts/construire_public.sh) ne garde que cette liste,
 * et les liens ou cartes vers les autres pages y deviennent du texte ou disparaissent.
 */
export const PUBLIEES = [
	'concepts/systeme',
	'concepts/installation-2026',
	'projets/balances',
	'projets/boite-mesure',
	'projets/support-sondes',
	'projets/tour-autonome',
	'projets/tunnel-2026',
	// Tout publié depuis le 19/12/2026 (vague 2)
	'concepts/plan-cultures-2027',
	'projets/doseur',
	'projets/carte-reservoir',
	'projets/tours',
	'projets/tunnel-v2',
	'projets/boite-vannes',
	'a-propos',
];

export const PUBLIC = process.env.SITE_PUBLIC === '1';

/** Vrai si le lien mène à une page présente dans la version construite (toujours vrai en local). */
export function enLigne(href: string | undefined): boolean {
	if (!PUBLIC || !href) return true;
	if (/^(https?:|mailto:|#)/.test(href)) return true;
	const p = href.split('#')[0].replace(/^\/(fr\/)?/, '').replace(/\/$/, '');
	if (p === '' || p.startsWith('modeles/') || p.startsWith('schemas/')) return true;
	return PUBLIEES.includes(p);
}
