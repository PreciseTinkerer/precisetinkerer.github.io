/**
 * Calendrier des cultures 2027, pour la frise de la page « Plan de cultures 2027 ».
 * Source : plan de cultures 2027, ligne par ligne comme la page du plan,
 * dates des fiches de culture Zollinger Bio et de Jardiner Malin (cresson, pourpier, chou-rave, blette).
 * Dates au format MM-JJ, année 2027.
 *   tour : tour ou circuit de la ligne
 *   fr / en : nom court, affiché dans la frise ; nfr / nen : variété, nombre de plants, remarque
 *   semis : semis en cube à l'intérieur, ou semis direct (racines) ; une paire = une fenêtre, sinon un jour
 *   place : mise en place dehors (pour les racines : le semis direct dans le tube)
 *   recolte : fenêtres de récolte ; la culture reste en place jusqu'à la fin de la dernière.
 *   Récolte non datée dans la source : recolte vide, la culture reste en place jusqu'à la vidange du circuit.
 */
export type Ligne = { tour: string; fr: string; en: string; nfr: string; nen: string; semis: string[][]; place: string; recolte: string[][] };
export type Groupe = { circuit: string; fr: string; en: string; eau: [string, string]; lignes: Ligne[] };

const vague = (n: number, sfr: string, sen: string, semis: string, place: string, r0: string, r1: string): Ligne => ({
	tour: 'A1-A2', fr: `Salades, vague ${n}`, en: `Lettuce, wave ${n}`, nfr: `6 plants, ${sfr}`, nen: `6 plants, ${sen}`,
	semis: [[semis]], place, recolte: [[r0, r1]],
});

export const GROUPES: Groupe[] = [
	{
		circuit: 'A', fr: 'feuillage léger', en: 'light leaves', eau: ['04-19', '11-15'],
		lignes: [
			vague(1, 'printemps', 'spring', '03-22', '04-26', '05-31', '06-14'),
			vague(2, 'printemps', 'spring', '04-05', '05-03', '06-07', '06-28'),
			vague(3, 'printemps', 'spring', '04-19', '05-24', '06-28', '07-12'),
			vague(4, 'printemps', 'spring', '05-03', '05-31', '07-05', '07-26'),
			vague(5, 'été', 'summer', '05-17', '06-14', '07-19', '08-09'),
			vague(6, 'été', 'summer', '05-31', '06-28', '08-02', '08-23'),
			vague(7, 'été', 'summer', '06-14', '07-12', '08-16', '09-06'),
			vague(8, 'automne', 'autumn', '06-28', '07-26', '08-30', '09-06'),
			vague(9, 'automne', 'autumn', '07-12', '08-09', '09-13', '09-20'),
			vague(10, 'automne', 'autumn', '07-26', '08-23', '09-27', '10-04'),
			vague(11, "été, 'Poschiavo'", "summer, 'Poschiavo'", '08-09', '09-06', '10-11', '10-18'),
			{ tour: 'A1-A2', fr: 'Mâche (essai)', en: "Lamb's lettuce (trial)", nfr: "'Duplex', 6, dans les trous de la vague 8", nen: "'Duplex', 6, in the holes of wave 8", semis: [['07-26']], place: '09-06', recolte: [] },
			{ tour: 'A1-A2', fr: 'Salades à couper', en: 'Cut salad', nfr: "Misticanza 4 (resemée jusqu'à mi-septembre), roquette sauvage 6", nen: 'Misticanza 4 (resown until mid-September), wild rocket 6', semis: [['03-22']], place: '04-26', recolte: [['05-10', '11-15']] },
			{ tour: 'A3', fr: 'Aromates', en: 'Herbs', nfr: 'ciboulette 2 (15 mars) ; persil 2, oignon botte 3, aneth 2 (22 mars)', nen: 'chives 2 (15 March); parsley 2, spring onion 3, dill 2 (22 March)', semis: [['03-15'], ['03-22']], place: '04-26', recolte: [['05-15', '11-15']] },
			{ tour: 'A3', fr: 'Coriandre', en: 'Coriander', nfr: '2', nen: '2', semis: [['04-05']], place: '05-03', recolte: [['06-01', '11-15']] },
			{ tour: 'A3', fr: 'Basilic', en: 'Basil', nfr: "'De Gênes', 6, pour le pesto", nen: "'De Gênes', 6, for pesto", semis: [['04-19']], place: '05-24', recolte: [['06-25', '10-15']] },
			{ tour: 'A3', fr: 'Cresson de fontaine (essai)', en: 'Watercress (trial)', nfr: "2 ; fibreux si l'eau dépasse 22 °C", nen: '2; stringy if the water goes above 22 °C', semis: [['03-22']], place: '04-26', recolte: [['06-07', '10-31']] },
			{ tour: 'A3', fr: 'Pourpier', en: 'Purslane', nfr: '2, été (fin de récolte à vérifier)', nen: '2, summer (end of harvest to check)', semis: [['05-03']], place: '05-24', recolte: [['07-03', '09-30']] },
		],
	},
	{
		circuit: 'B', fr: 'choux', en: 'brassicas', eau: ['04-19', '11-15'],
		lignes: [
			{ tour: 'B1', fr: 'Céleri-branche', en: 'Celery', nfr: "'Plein Blanc', 4", nen: "'Plein Blanc', 4", semis: [['03-01']], place: '05-17', recolte: [['07-25', '11-15']] },
			{ tour: 'B1', fr: 'Côte de bette', en: 'Swiss chard', nfr: "'De Genève', 3", nen: "'De Genève', 3", semis: [['04-05']], place: '05-03', recolte: [['07-01', '11-15']] },
			{ tour: 'B1', fr: 'Chou-fleur', en: 'Cauliflower', nfr: "'Goodman', 4, avant le chou rouge 2e série", nen: "'Goodman', 4, before the 2nd round of red cabbage", semis: [['03-01']], place: '04-26', recolte: [['05-25', '06-28']] },
			{ tour: 'B2', fr: 'Chou-fleur', en: 'Cauliflower', nfr: "'Goodman', 2", nen: "'Goodman', 2", semis: [['03-01']], place: '04-26', recolte: [['05-25', '06-30']] },
			{ tour: 'B1', fr: 'Chou rouge, 1re série', en: 'Red cabbage, 1st round', nfr: "'Tête Noire', 3", nen: "'Tête Noire', 3", semis: [['04-05']], place: '05-17', recolte: [['07-05', '11-15']] },
			{ tour: 'B1', fr: 'Chou rouge, 2e série', en: 'Red cabbage, 2nd round', nfr: '4, dans les trous du chou-fleur (plantation tardive, à vérifier)', nen: '4, in the cauliflower holes (late planting, to check)', semis: [['05-17']], place: '06-28', recolte: [['08-15', '11-15']] },
			{ tour: 'B2', fr: 'Chou-rave (essai)', en: 'Kohlrabi (trial)', nfr: '2', nen: '2', semis: [['03-22']], place: '04-26', recolte: [['06-05', '07-31']] },
			{ tour: 'B2', fr: 'Brocoli, 1re série', en: 'Broccoli, 1st round', nfr: "'Coastal', 4", nen: "'Coastal', 4", semis: [['03-22']], place: '05-03', recolte: [['07-02', '10-15']] },
			{ tour: 'B2', fr: 'Brocoli, 2e série', en: 'Broccoli, 2nd round', nfr: '2, dans les trous du chou-fleur', nen: '2, in the cauliflower holes', semis: [['06-03']], place: '07-01', recolte: [['08-01', '11-15']] },
			{ tour: 'B2', fr: 'Brocoli, 3e série', en: 'Broccoli, 3rd round', nfr: '1, dans un trou du chou-rave', nen: '1, in a kohlrabi hole', semis: [['07-05']], place: '08-02', recolte: [['09-01', '11-15']] },
			{ tour: 'B2', fr: 'Fenouil, 1re série', en: 'Fennel, 1st round', nfr: "'Finale', 4", nen: "'Finale', 4", semis: [['03-15']], place: '04-26', recolte: [['06-15', '07-31']] },
			{ tour: 'B2', fr: 'Fenouil, 2e série', en: 'Fennel, 2nd round', nfr: '3, dans 3 des 4 trous de la 1re série', nen: '3, in 3 of the 4 holes of the 1st round', semis: [['07-05']], place: '08-02', recolte: [['09-01', '11-15']] },
			{ tour: 'B2', fr: 'Pak choï', en: 'Pak choi', nfr: '2, dans le 2e trou du chou-rave et le 4e du fenouil', nen: '2, in the 2nd kohlrabi hole and the 4th fennel hole', semis: [['07-05']], place: '08-02', recolte: [['10-01', '11-15']] },
			{ tour: 'B1-B2', fr: 'Pak choï', en: 'Pak choi', nfr: '6, dans des trous libres : 4 en B2, 2 en B1', nen: '6, in free holes: 4 in B2, 2 in B1', semis: [['07-05']], place: '08-02', recolte: [['10-01', '11-15']] },
			{ tour: 'B2', fr: 'Mizuna', en: 'Mizuna', nfr: '3, étage 2 ajouté', nen: '3, added level 2', semis: [['03-22']], place: '04-26', recolte: [['06-25', '08-31']] },
			{ tour: 'B2', fr: 'Tatsoï', en: 'Tatsoi', nfr: "4 : 3 dans les trous du mizuna, 1 à l'étage 1 (plantation à vérifier)", nen: '4: 3 in the mizuna holes, 1 on level 1 (planting to check)', semis: [['08-02']], place: '09-06', recolte: [['09-25', '10-15']] },
			{ tour: 'B1', fr: 'Bette à tondre', en: 'Cutting chard', nfr: "'Rouge', 3, étage 2 ajouté", nen: "'Rouge', 3, added level 2", semis: [['04-26']], place: '05-31', recolte: [['06-15', '11-15']] },
		],
	},
	{
		circuit: 'C', fr: 'légumes fruits', en: 'fruiting crops', eau: ['05-17', '10-31'],
		lignes: [
			{ tour: 'C', fr: 'Tomates Matina, cerises', en: 'Matina, cherry tomatoes', nfr: "'Matina' 2, 'Cherry Rouge' 1, 'Cerise Noire' 1", nen: "'Matina' 2, 'Cherry Rouge' 1, 'Cerise Noire' 1", semis: [['03-29']], place: '05-17', recolte: [['07-15', '10-31']] },
			{ tour: 'C', fr: 'Tomate San Marzano', en: 'San Marzano tomato', nfr: '3, pour la sauce', nen: '3, for sauce', semis: [['03-29']], place: '05-17', recolte: [['07-25', '10-31']] },
			{ tour: 'C', fr: 'Tomate Rose de Berne', en: 'Rose de Berne tomato', nfr: '2', nen: '2', semis: [['03-29']], place: '05-17', recolte: [['08-15', '10-31']] },
			{ tour: 'C', fr: 'Poivron', en: 'Sweet pepper', nfr: "'Rond de Hongrie', 2 plantons", nen: "'Rond de Hongrie', 2 seedlings", semis: [], place: '05-17', recolte: [['07-25', '10-31']] },
			{ tour: 'C', fr: 'Piment, aubergine', en: 'Chilli, aubergine', nfr: "'Cayenne' et 'Black Beauty', 1 planton chacun ; aubergine dès mi-septembre", nen: "'Cayenne' and 'Black Beauty', 1 seedling each; aubergine from mid-September", semis: [], place: '05-17', recolte: [['08-25', '10-31']] },
			{ tour: 'C', fr: 'Concombre, cornichon', en: 'Cucumber, gherkin', nfr: "'Perfection' 1, 'Délicatesse' 1", nen: "'Perfection' 1, 'Délicatesse' 1", semis: [['04-19']], place: '05-24', recolte: [['07-05', '10-05']] },
			{ tour: 'C', fr: 'Courgette', en: 'Courgette', nfr: "'Grey Zucchini', 2", nen: "'Grey Zucchini', 2", semis: [['04-26']], place: '05-31', recolte: [['06-15', '10-31']] },
			{ tour: 'C', fr: 'Pâtisson', en: 'Pattypan squash', nfr: "'Blanc', 1 ; buissonnant, ne grimpe pas", nen: "'Blanc', 1; bushy, does not climb", semis: [['04-26']], place: '05-31', recolte: [['07-05', '10-31']] },
			{ tour: 'C', fr: 'Butternut, potimarron', en: 'Butternut, red kuri', nfr: '2 + 2, courges de garde', nen: '2 + 2, storage squash', semis: [['04-26']], place: '05-31', recolte: [['09-25', '10-31']] },
			{ tour: 'C', fr: 'Haricot à rames', en: 'Pole bean', nfr: "'Reine du Neckar', 2 seaux, 4 plants, 10 à 12 kg", nen: "'Reine du Neckar', 2 buckets, 4 plants, 10 to 12 kg", semis: [['05-17']], place: '05-31', recolte: [['07-25', '10-05']] },
		],
	},
	{
		circuit: 'R', fr: 'racines', en: 'roots', eau: ['04-19', '10-31'],
		lignes: [
			{ tour: 'R', fr: 'Radis', en: 'Radish', nfr: '5 tubes, 3 ou 4 par tube, resemés à chaque récolte', nen: '5 tubes, 3 or 4 per tube, resown at each harvest', semis: [['04-26', '09-30']], place: '04-26', recolte: [['05-25', '10-15']] },
			{ tour: 'R', fr: 'Carottes, 1re série', en: 'Carrots, 1st round', nfr: "'Tip Top', 6 tubes", nen: "'Tip Top', 6 tubes", semis: [['04-26']], place: '04-26', recolte: [['06-25', '07-01']] },
			{ tour: 'R', fr: 'Carottes, 2e série', en: 'Carrots, 2nd round', nfr: "'Tip Top', les 6 tubes de la 1re (récolte à vérifier)", nen: "'Tip Top', the 6 tubes of the 1st round (harvest to check)", semis: [['07-01']], place: '07-01', recolte: [['09-01', '10-15']] },
			{ tour: 'R', fr: 'Carottes avant les navets', en: 'Carrots before turnips', nfr: "'Tip Top', 6 tubes", nen: "'Tip Top', 6 tubes", semis: [['04-26']], place: '04-26', recolte: [['06-25', '07-15']] },
			{ tour: 'R', fr: 'Navets', en: 'Turnips', nfr: "'Schmalz Jaune', les 6 tubes des carottes", nen: "'Schmalz Jaune', the 6 carrot tubes", semis: [['07-19']], place: '07-19', recolte: [['09-15', '10-31']] },
			{ tour: 'R', fr: 'Oignon de garde', en: 'Storage onion', nfr: '12 tubes, bulbilles', nen: '12 tubes, sets', semis: [], place: '04-26', recolte: [['08-01', '09-30']] },
			{ tour: 'R', fr: 'Betterave', en: 'Beetroot', nfr: "'Boule Rouge', 8 tubes", nen: "'Boule Rouge', 8 tubes", semis: [['04-26', '06-05']], place: '04-26', recolte: [['08-25', '10-31']] },
			{ tour: 'R', fr: 'Persil-racine (essai)', en: 'Root parsley (trial)', nfr: '2 tubes', nen: '2 tubes', semis: [['04-26']], place: '04-26', recolte: [['08-25', '10-31']] },
			{ tour: 'R', fr: 'Poireau (essai)', en: 'Leek (trial)', nfr: "'Dubouchet', 2 tubes", nen: "'Dubouchet', 2 tubes", semis: [['03-22']], place: '05-31', recolte: [] },
		],
	},
];

/**
 * Emplacements : une ligne par groupe de trous (seaux, tubes), avec les cultures qui s'y suivent.
 * Source : tableaux étage par étage et règle des 24 trous des salades (la vague n reprend les trous de la vague n-4).
 * Une culture partagée entre deux emplacements (chou-rave, fenouil 1re série, tatsoï, pak choï) y figure deux fois.
 */
export type Rang = { tour: string; n: number; fr: string; en: string; cultures: Ligne[] };
const R_ = (tour: string, n: number, fr: string, en: string, refs: [string, string][]): Rang => ({
	tour, n, fr, en,
	cultures: refs.map(([t, nom]) => {
		const l = GROUPES.flatMap((g) => g.lignes).find((x) => x.tour === t && x.fr === nom);
		if (!l) throw new Error(`culture inconnue : ${t} ${nom}`);
		return l;
	}),
});
export const RANGS: Record<string, Rang[]> = {
	A: [
		R_('A1-A2', 6, 'Salades, vagues 1, 5, 9', 'Lettuce, waves 1, 5, 9', [['A1-A2', 'Salades, vague 1'], ['A1-A2', 'Salades, vague 5'], ['A1-A2', 'Salades, vague 9']]),
		R_('A1-A2', 6, 'Salades, vagues 2, 6, 10', 'Lettuce, waves 2, 6, 10', [['A1-A2', 'Salades, vague 2'], ['A1-A2', 'Salades, vague 6'], ['A1-A2', 'Salades, vague 10']]),
		R_('A1-A2', 6, 'Salades, vagues 3, 7, 11', 'Lettuce, waves 3, 7, 11', [['A1-A2', 'Salades, vague 3'], ['A1-A2', 'Salades, vague 7'], ['A1-A2', 'Salades, vague 11']]),
		R_('A1-A2', 6, 'Salades 4, 8, puis mâche', 'Lettuce 4, 8, then mâche', [['A1-A2', 'Salades, vague 4'], ['A1-A2', 'Salades, vague 8'], ['A1-A2', 'Mâche (essai)']]),
		R_('A1-A2', 10, 'Salades à couper', 'Cut salad', [['A1-A2', 'Salades à couper']]),
		R_('A3', 9, 'Aromates', 'Herbs', [['A3', 'Aromates']]),
		R_('A3', 2, 'Coriandre', 'Coriander', [['A3', 'Coriandre']]),
		R_('A3', 6, 'Basilic', 'Basil', [['A3', 'Basilic']]),
		R_('A3', 2, 'Cresson (essai)', 'Watercress (trial)', [['A3', 'Cresson de fontaine (essai)']]),
		R_('A3', 2, 'Pourpier', 'Purslane', [['A3', 'Pourpier']]),
	],
	B: [
		R_('B1', 4, 'Céleri-branche', 'Celery', [['B1', 'Céleri-branche']]),
		R_('B1', 3, 'Côte de bette', 'Swiss chard', [['B1', 'Côte de bette']]),
		R_('B1', 4, 'Chou-fleur, puis chou rouge', 'Cauliflower, then red cabbage', [['B1', 'Chou-fleur'], ['B1', 'Chou rouge, 2e série']]),
		R_('B1', 3, 'Chou rouge, 1re série', 'Red cabbage, 1st round', [['B1', 'Chou rouge, 1re série']]),
		R_('B1', 3, 'Bette à tondre', 'Cutting chard', [['B1', 'Bette à tondre']]),
		R_('B2', 2, 'Chou-fleur, puis brocoli', 'Cauliflower, then broccoli', [['B2', 'Chou-fleur'], ['B2', 'Brocoli, 2e série']]),
		R_('B2', 4, 'Brocoli, 1re série', 'Broccoli, 1st round', [['B2', 'Brocoli, 1re série']]),
		R_('B2', 1, 'Chou-rave, puis brocoli', 'Kohlrabi, then broccoli', [['B2', 'Chou-rave (essai)'], ['B2', 'Brocoli, 3e série']]),
		R_('B2', 1, 'Chou-rave, puis pak choï', 'Kohlrabi, then pak choi', [['B2', 'Chou-rave (essai)'], ['B2', 'Pak choï']]),
		R_('B2', 3, 'Fenouil, 2 séries', 'Fennel, 2 rounds', [['B2', 'Fenouil, 1re série'], ['B2', 'Fenouil, 2e série']]),
		R_('B2', 1, 'Fenouil, puis pak choï', 'Fennel, then pak choi', [['B2', 'Fenouil, 1re série'], ['B2', 'Pak choï']]),
		R_('B2', 3, 'Mizuna, puis tatsoï', 'Mizuna, then tatsoi', [['B2', 'Mizuna'], ['B2', 'Tatsoï']]),
		R_('B2', 1, 'Tatsoï', 'Tatsoi', [['B2', 'Tatsoï']]),
		R_('B1-B2', 6, 'Pak choï', 'Pak choi', [['B1-B2', 'Pak choï']]),
	],
	C: GROUPES.find((g) => g.circuit === 'C')!.lignes.map((l) => ({
		tour: 'C', fr: l.fr, en: l.en, cultures: [l],
		n: { 'Tomates Matina, cerises': 4, 'Tomate San Marzano': 3, 'Tomate Rose de Berne': 2, Poivron: 2, 'Piment, aubergine': 2, 'Concombre, cornichon': 2, Courgette: 2, Pâtisson: 1, 'Butternut, potimarron': 4, 'Haricot à rames': 2 }[l.fr]!,
	})),
	R: [
		R_('R', 5, 'Radis', 'Radish', [['R', 'Radis']]),
		R_('R', 6, 'Carottes, 2 séries', 'Carrots, 2 rounds', [['R', 'Carottes, 1re série'], ['R', 'Carottes, 2e série']]),
		R_('R', 6, 'Carottes, puis navets', 'Carrots, then turnips', [['R', 'Carottes avant les navets'], ['R', 'Navets']]),
		R_('R', 12, 'Oignon de garde', 'Storage onion', [['R', 'Oignon de garde']]),
		R_('R', 8, 'Betterave', 'Beetroot', [['R', 'Betterave']]),
		R_('R', 2, 'Persil-racine (essai)', 'Root parsley (trial)', [['R', 'Persil-racine (essai)']]),
		R_('R', 2, 'Poireau (essai)', 'Leek (trial)', [['R', 'Poireau (essai)']]),
	],
};
