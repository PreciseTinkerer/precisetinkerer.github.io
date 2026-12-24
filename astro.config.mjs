// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { PUBLIC, PUBLIEES } from './src/data/publication.ts';

/**
 * Menu par actualité : « Système actuel » (ce qui sert ou servira au système en cours) et « Plus d'actualité »
 * (saisons passées). Chaque page du système actuel porte un mot d'état à gauche de son nom (site.css : .etat) :
 * En service (leaf), En cours (copper), Sur plans (water). Choix du 19/12/2026, après essai de pastilles seules
 * (illisibles sans légende) et de sous-groupes par état.
 * Site public : seulement les pages publiées ; un groupe vide disparaît.
 */
const ETATS = {
	service: { variant: 'success', text: { fr: 'En service', en: 'In use' } },
	cours: { variant: 'caution', text: { fr: 'En cours', en: 'In progress' } },
	plans: { variant: 'note', text: { fr: 'Sur plans', en: 'Planned' } },
};
function menu() {
	const page = (slug, etat, label, fr) => ({
		slug,
		...(label ? { label, translations: { fr } } : {}),
		...(etat ? { badge: { ...ETATS[etat], class: 'etat' } } : {}),
	});
	const garder = (items) => items.filter((i) => !PUBLIC || PUBLIEES.includes(i.slug));
	return [
		{ label: 'Current system', translations: { fr: 'Système actuel' }, items: garder([
			page('concepts/systeme', 'cours', 'The 2027 system', 'Le système 2027'),
			page('concepts/plan-cultures-2027', 'plans'),
			page('projets/balances', 'service'),
			page('projets/boite-mesure', 'service'),
			page('projets/support-sondes', 'service'),
			page('projets/doseur', 'service'),
			page('projets/carte-reservoir', 'cours'),
			page('projets/tours', 'plans', 'Towers v2', 'Tours v2'),
			page('projets/tunnel-v2', 'plans'),
			page('projets/boite-vannes', 'plans'),
		]) },
		{ label: 'No longer current', translations: { fr: "Plus d'actualité" }, items: garder([
			page('concepts/installation-2026'),
			page('projets/tunnel-2026'),
			page('projets/tour-autonome', null, 'Standalone tower (towers v1)', 'Tour autonome (tours v1)'),
		]) },
		page('a-propos', null, 'About', 'À propos'),
	].filter((g) => !g.items || g.items.length > 0);
}

export default defineConfig({
	site: 'https://precisetinkerer.com',
	// Anglais en premier depuis le 19/12/2026 : l'anglais à la racine, le français sous /fr/. Les anciennes adresses
	// /en/… (anglais) mènent à la nouvelle. Les anciennes adresses françaises à la racine sont devenues les pages anglaises.
	redirects: Object.fromEntries([['/en', '/'], ...PUBLIEES.map((s) => [`/en/${s}`, `/${s}/`])]),
	outDir: process.env.SITE_PUBLIC === '1' ? './dist-public' : './dist',
	integrations: [
		starlight({
			title: 'Precise Tinkerer',
			logo: { src: './src/assets/logo.svg', alt: '' },
			description: 'DIY hydroponics: printed parts, electronics, firmware and diagrams.',
			defaultLocale: 'root',
			locales: {
				root: { label: 'English', lang: 'en' },
				fr: { label: 'Français', lang: 'fr' },
			},
			social: [
				{ icon: 'github', label: 'GitHub', href: 'https://github.com/PreciseTinkerer' },
				{ icon: 'external', label: 'Printables', href: 'https://www.printables.com/@PreciseTinkerer_4917' },
			],
			// Image de partage (WhatsApp, Discord, réseaux) : une seule, la photo de l'accueil recadrée en 1200 × 630
			head: [
				{ tag: 'meta', attrs: { property: 'og:image', content: 'https://precisetinkerer.com/partage.jpg' } },
				{ tag: 'meta', attrs: { property: 'og:image:width', content: '1200' } },
				{ tag: 'meta', attrs: { property: 'og:image:height', content: '630' } },
				{ tag: 'meta', attrs: { property: 'og:image:alt', content: 'A courgette and its flowers next to a Dutch bucket' } },
				{ tag: 'meta', attrs: { name: 'twitter:image', content: 'https://precisetinkerer.com/partage.jpg' } },
				// Statistiques de visites, privées (tableau de bord GoatCounter de Precise Tinkerer, sans cookie) : version
				// publique seulement, et seulement sur l'adresse publique (les aperçus locaux ne comptent pas).
				...(process.env.SITE_PUBLIC === '1' ? [{
					tag: 'script',
					content: `if (['precisetinkerer.com', 'www.precisetinkerer.com'].includes(location.hostname)) {
	const s = document.createElement('script');
	s.async = true; s.src = 'https://gc.zgo.at/count.js';
	s.dataset.goatcounter = 'https://precisetinkerer.goatcounter.com/count';
	document.head.append(s);
}`,
				}] : []),
				// Accessibilité (passe axe-core du 19/12/2026) : le bouton Rechercher prend son texte visible
				// (« Rechercher Ctrl K ») comme nom accessible ; un tableau qui déborde se parcourt au clavier (Tab).
				{
					tag: 'script',
					content: `addEventListener('load', () => {
	for (const b of document.querySelectorAll('button[data-open-modal]')) {
		const k = b.querySelector(':scope > kbd');
		if (!k || getComputedStyle(k).display === 'none') continue;
		const ks = k.querySelectorAll('kbd');
		k.before(' '); for (const e of [...ks].slice(1)) e.before(' ');   // texte visible « Rechercher Ctrl K », pas « RechercherCtrlK »
		b.setAttribute('aria-label', b.getAttribute('aria-label') + ' ' + [...ks].map((e) => e.textContent).join(' '));
	}
	const defile = () => {
		for (const t of document.querySelectorAll('.sl-markdown-content table, .defile')) {
			if (t.scrollWidth > t.clientWidth + 1) t.setAttribute('tabindex', '0'); else t.removeAttribute('tabindex');
		}
	};
	defile(); addEventListener('resize', defile);
});`,
				},
			],
			customCss: [
				'@fontsource-variable/ibm-plex-sans/wght.css',
				'@fontsource/ibm-plex-mono/latin-400.css',
				'@fontsource/ibm-plex-mono/latin-500.css',
				'./src/styles/tokens.css',
				'./src/styles/composants.css',
				'./src/styles/site.css',
			],
			components: {
				ThemeProvider: './src/components/ThemeSombre.astro',
				ThemeSelect: './src/components/Vide.astro',
				Hero: './src/components/Accueil.astro',
				Footer: './src/components/Pied.astro',
			},
			sidebar: menu(),
		}),
	],
});
