/**
 * Les schémas déclarés par une leçon : une liste de blocs (des images en pixels, un tableau, un
 * enchaînement, un réglage) que le composant `Blocks` dessine. Une leçon décrit ainsi ses schémas et ses
 * cas pratiques dans son module, sans composant à elle : `figures` pour l'Idée, `worked` pour les lignes
 * des cas pratiques, recalculés quand le lecteur change un réglage.
 */
import type { Image } from '../engine/images';
import type { Locale, ParamValues } from './types';

/** Une couleur de notion (voir src/app/theme.css). */
export type Tone = 'or' | 'ciel' | 'turquoise' | 'vert' | 'violet' | 'orange' | 'rose' | 'rouge' | 'lime';

/** Une ligne d'un tableau : à gauche ce qu'on lit, à droite ce qu'on obtient, puis une étiquette. */
export interface Row {
  left: string;
  right?: string;
  tag?: string;
  tone?: Tone;
  /** La ligne dont parle le texte. */
  on?: boolean;
  /** Une ligne en retrait : elle ne compte pas dans le résultat. */
  dim?: boolean;
}

/** Une image et sa légende. */
export interface Picture {
  image: Image;
  /** Ce que montre l'image, pour les lecteurs d'écran. */
  alt: string;
  caption?: string;
  /** Les pixels entourés : [ligne, colonne]. */
  mark?: [number, number][];
  /** Écrit la valeur de chaque pixel, ou seulement celle des pixels entourés. */
  numbers?: 'all' | 'marked';
  /** Des poids, pas des pixels : or au-dessus de zéro, gris-bleu en dessous, valeurs non nulles écrites avec leur signe. */
  signed?: boolean;
}

/** Une case d'un enchaînement, reliée à la suivante par une flèche. */
export interface FlowStep {
  label: string;
  sub?: string;
  tone?: Tone;
  /** Ce que dit la flèche qui mène à la case suivante. */
  arrow?: string;
  /** La case n'a pas joué dans ce cas. */
  dim?: boolean;
}

export type Block =
  | { kind: 'pictures'; items: Picture[]; /** Une grande image seule. */ large?: boolean; /** Une série d'images de même taille, quatre par ligne. */ even?: boolean }
  | { kind: 'rows'; rows: Row[]; title?: string }
  | { kind: 'flow'; steps: FlowStep[]; vertical?: boolean }
  | { kind: 'stepper'; id: string; label: string; min: number; max: number; step?: number; /** La couleur de la notion réglée ; rose par défaut. */ tone?: Tone }
  | { kind: 'choice'; id: string; label: string; options: { value: string; label: string }[] }
  | { kind: 'drawing'; /** Un dessin de src/app/figures/drawings/index.ts. */ name: string; /** Ce que montre le dessin, pour les lecteurs d'écran. */ alt: string }
  | { kind: 'text'; text: string };

/** Une ligne d'un cas pratique : le nom de la valeur, la valeur, une remarque, et son dessin. */
export interface Line {
  name: string;
  value: string;
  note?: string;
  blocks: Block[];
}

/** Ce qu'une leçon reçoit pour décrire ses schémas. */
export interface Env {
  locale: Locale;
  /** Le texte dans la langue du lecteur. */
  t: <T>(fr: T, en: T) => T;
  /** Les réglages que le lecteur change sur place (`controls`), par id. */
  ui: Record<string, number | string>;
  /** Les réglages du panneau (`params`), par id. */
  values: ParamValues;
}

export function envOf(locale: Locale, ui: Record<string, number | string>, values: ParamValues): Env {
  return { locale, ui, values, t: (fr, en) => (locale === 'fr' ? fr : en) };
}
