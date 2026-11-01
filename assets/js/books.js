/* ==========================================================================
   SPANISH WORD SEARCH — series data
   --------------------------------------------------------------------------
   The only file to edit when:
   - a volume goes live on Amazon   -> set `amazon` (empty = "Coming soon")
   - a cover changes                -> `cover` (file in assets/img/covers/)
   - a new volume is added          -> copy an object and change the values
   ========================================================================== */

window.LS_BOOKS = [
  {
    id: 'vol1',
    volume: 1,
    level: 'Beginner',
    cefr: 'A1–A2',
    title: 'Learn Spanish Vocabulary',
    tagline: 'Everyday words, each with its article and English meaning.',
    description:
      'Every page is one everyday topic — the family, the kitchen, the weather, the airport. Under each grid you get the list of words with their English meaning: la madre · mother. Find it, circle it, say it out loud.',
    features: ['87 themed puzzles', '1,431 words with translations', 'Articles on every noun (el / la)', 'Accents and ñ kept in the grid'],
    stats: { puzzles: 87, words: '1,431', label: 'words' },
    color: '#c9b6e4', ink: '#4f3480', accent: '#9b7fd0',
    cover: 'assets/img/covers/Vol1_Beginner.webp',
    samples: 'assets/img/samples/Vol1_Beginner/',
    amazon: 'https://www.amazon.com/dp/B0HPFZ2WB2',
  },
  {
    id: 'vol2',
    volume: 2,
    level: 'Intermediate',
    cefr: 'A2–B1',
    title: 'Learn More Spanish Words',
    tagline: 'New words for real life — work, health, travel and more.',
    description:
      'Under each grid you get the list of words, each with its article and English meaning: el éxito · success. Find it, circle it, say it out loud. When the page is done, cover the Spanish and test yourself — that small effort is what makes a word stick.',
    features: ['84 themed puzzles', '1,461 new words, none from Vol. 1', 'Articles and English meaning for every word', 'False friends and look-alikes'],
    stats: { puzzles: 84, words: '1,461', label: 'new words' },
    color: '#a9d5f1', ink: '#1d4a73', accent: '#4f8fc4',
    cover: 'assets/img/covers/Vol2_Intermediate.webp',
    samples: 'assets/img/samples/Vol2_Intermediate/',
    amazon: 'https://www.amazon.com/dp/B0HPZQS224',
  },
  {
    id: 'vol3',
    volume: 3,
    level: 'Verbs',
    cefr: 'A2–B1',
    title: 'Learn Spanish Verbs',
    tagline: 'Conjugation that comes automatically.',
    description:
      'The clue gives the meaning and the verb — we live (vivir) — and the grid hides the form, VIVIMOS. The puzzles go tense by tense, so you work the form out from the rule, with a one-page grammar table at the start of every part.',
    features: ['78 puzzles, 1,256 verb forms', 'Present, past, future, conditional, commands', 'Grammar table for every tense', 'Words in all 8 directions'],
    stats: { puzzles: 78, words: '1,256', label: 'verb forms' },
    color: '#f8d36a', ink: '#7a3b0e', accent: '#e0a12a',
    cover: 'assets/img/covers/Vol3_Verbs.webp',
    samples: 'assets/img/samples/Vol3_Verbs/',
    sampleLabels: ['Grammar', 'Puzzle', 'Solutions'],
    amazon: 'https://www.amazon.com/dp/B0HPZVMWZ6',
  },
];
