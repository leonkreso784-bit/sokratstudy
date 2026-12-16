// Public decks bundled with the app: one course per JSON file (exams are per course).
// Only public Sokrat JSON from the sokratstudy fork may be listed here.
export type BundledDeck = { id: string; name: string; institution: string; json: unknown };

export const BUNDLED_DECKS: BundledDeck[] = [
  {
    id: 'fmtu-pi-m1',
    name: 'Poslovna informatika, 1. kolokvij',
    institution: 'FMTU',
    json: require('./business-informatics-hr/businessInformaticsHrM1.json'),
  },
  {
    id: 'fmtu-pi-m2',
    name: 'Poslovna informatika, 2. kolokvij',
    institution: 'FMTU',
    json: require('./business-informatics-hr/businessInformaticsHrM2.json'),
  },
  {
    id: 'fmtu-pi-final',
    name: 'Poslovna informatika, završni ispit',
    institution: 'FMTU',
    json: require('./business-informatics-hr/businessInformaticsHrFinal.json'),
  },
];
