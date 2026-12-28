/**
 * Le lexique : la source unique des définitions. Une entrée par mot du parcours, dans l'ordre où les leçons
 * les introduisent ; les leçons citent leurs entrées par id (`lexicon`).
 */
import type { Tone } from './blocks';
import type { Locale } from './types';

export interface LexiconEntry {
  id: string;
  /** La couleur de la notion, si elle en a une (voir theme.css). */
  color?: Tone;
  /** Comment le mot s'écrit dans un script Python. */
  api?: string;
  texts: Record<Locale, { term: string; what: string; /** Ce qui lui correspond en production. */ prod: string }>;
}

export const lexicon: LexiconEntry[] = [
  {
    id: 'pixel',
    color: 'ciel',
    api: 'image[row, column]',
    texts: {
      fr: { term: 'pixel', what: "Une case de l'image, et le nombre qu'elle contient. Dans les premières leçons, il va de 0 (noir) à 9 (blanc).", prod: 'La valeur que donne la pipette du viewer de Nuke, sur un seul canal.' },
      en: { term: 'pixel', what: 'One cell of the image, and the number it holds. In the first lessons, it goes from 0 (black) to 9 (white).', prod: 'The value the colour picker of the Nuke viewer reads, on a single channel.' },
    },
  },
];

export function findEntry(id: string): LexiconEntry | undefined {
  return lexicon.find((e) => e.id === id);
}
