/**
 * Filaments réellement utilisés : une seule définition, reprise par toutes les vues 3D.
 * Teinte écran = RAL de référence converti en sRGB (approximation : chaque écran l'affiche à sa façon).
 */
export interface Matiere {
	nom: string; // tel que vendu
	ral?: string;
	couleur: string; // sRGB
}

export const MATIERES = {
	// Prusa ne publie pas de RAL ; « Signal White » = nom du RAL 9003 (Signalweiß)
	'asa-signal-white': { nom: 'Prusament ASA Signal White', ral: 'RAL 9003', couleur: '#ECECE8' },
	// Prusa ne publie pas de RAL ; noir profond, proche du RAL 9005 (Tiefschwarz)
	'asa-jet-black': { nom: 'Prusament ASA Jet Black', ral: '≈ RAL 9005', couleur: '#0E0E10' },
} satisfies Record<string, Matiere>;

export type CleMatiere = keyof typeof MATIERES;
