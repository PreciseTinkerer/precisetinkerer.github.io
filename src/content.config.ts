import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';
import { PUBLIC, PUBLIEES } from './data/publication';

// Site public : seulement l'accueil et les pages de PUBLIEES, en anglais et en français
const publiques = ['index.mdx', 'fr/index.mdx', ...PUBLIEES.flatMap((p) => [`${p}.mdx`, `fr/${p}.mdx`])];

export const collections = {
	docs: defineCollection({
		loader: PUBLIC ? glob({ base: './src/content/docs', pattern: publiques }) : docsLoader(),
		schema: docsSchema(),
	}),
};
