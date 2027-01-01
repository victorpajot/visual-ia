/**
 * Contrat d'un module de leçon. Une leçon ne contient que du contenu : ses réglages, ses textes, ses
 * schémas déclarés (blocks.ts), ses repères historiques. Le cœur (src/app) ne connaît aucune leçon : il
 * les découvre via le registre (registry.ts).
 *
 * Ajouter une leçon = ajouter un dossier src/lessons/<nn>-<id>/index.ts qui exporte `lesson`.
 */
import type { Block, Env, Line } from './blocks';

export type Locale = 'fr' | 'en';
export const LOCALES: Locale[] = ['fr', 'en'];

/** Les onglets d'une leçon : Histoire, Idée, Formule (si utile), Cas pratiques, Python, puis Quiz (optionnel). */
export type FixedTab = 'concept' | 'formula' | 'practice' | 'code' | 'history' | 'quiz';
/** Une étape de l'Histoire, quand une page la découpe en plusieurs (`history-0`, `history-1`…). */
export type HistoryStepTab = `history-${number}`;
export type Tab = FixedTab | HistoryStepTab;

/**
 * Une étape de l'Histoire d'une page qui la découpe (Victor, 2027-01-01, pour le complément de la leçon 0) : elle
 * prend la place de l'étape Histoire dans le menu « Étape ». Ses repères sont ceux de la période de même rang
 * (`HistoryEntry.period`).
 */
export interface HistoryStep {
  /** Le nom court, dans le menu « Étape » et sur le bouton de l'étape suivante. */
  label: string;
  /** Le titre entier, en tête de l'étape. */
  title: string;
  /** Avant les repères : le problème de départ de cette étape. */
  intro: string;
  /** Après les repères : ce qui reste ouvert. */
  open?: string;
}

interface ParamBase {
  id: string;
  /** Onglets où le réglage est proposé (par défaut : cas pratiques). */
  tabs?: Tab[];
}
export interface RangeParam extends ParamBase {
  kind: 'range';
  min: number;
  max: number;
  step: number;
  default: number;
}
export interface ToggleParam extends ParamBase {
  kind: 'toggle';
  default: boolean;
}
export interface ChoiceParam extends ParamBase {
  kind: 'choice';
  options: string[];
  default: string;
}
export type ParamDef = RangeParam | ToggleParam | ChoiceParam;
export type ParamValues = Record<string, number | boolean | string>;

export interface PracticeCase {
  /** Titre court. */
  title: string;
  /** Une phrase, au plus deux. */
  text?: string;
  /** Le pas à pas chiffré : une entrée de `worked`, ou un schéma de `figures`. */
  worked?: string;
  /** À la place du pas à pas : une démo de `CASE_DEMOS` (src/app/demos), quand le lecteur doit manipuler avant le cas suivant. */
  demo?: string;
}

export interface FormulaSection {
  expr: string;
  read?: string;
  terms: { sym: string; name: string; text: string }[];
}

export interface LessonTexts {
  title: string;
  /** Une ouverture au-dessus des puces de l'idée : la phrase clé en **gras**, puis une précision. */
  ideaIntro?: string;
  /** L'idée : une info par puce. Premier paragraphe en **gras** (la phrase clé), puis deux phrases au plus, sans chiffre. */
  ideas: string[];
  /** Sous les puces de l'idée : ce que la leçon change pour la suite du parcours. */
  ideaOutro?: string;
  cases: PracticeCase[];
  formulaSection?: FormulaSection;
  /** Comment le script Python traduit l'idée : un court paragraphe par étape du script. Absent si la leçon n'a pas de script. */
  code?: string;
  /** La démo, dernier des cas pratiques : le lecteur modifie l'exemple librement. Un complément n'en a pas. */
  demo?: { title: string; text: string };
  /** Ce que raconte un complément, en une phrase : sa ligne en bas du sommaire et le lien depuis sa leçon. */
  teaser?: string;
  /** L'onglet Histoire, le premier : il se comprend sans avoir lu l'Idée. Autour des repères : le problème que l'on cherchait à résoudre, puis ce qui restait bloqué. */
  history: { problem: string; open: string } | { steps: HistoryStep[] };
  /** Libellés des réglages, par id ; `<id>.<option>` pour le libellé d'une option. */
  params: Record<string, string>;
}

/** Un repère historique, montré dans l'onglet Histoire. Chaque fait est vérifié dans la source citée. */
export interface HistoryEntry {
  /** L'année ou la date, telle qu'elle s'affiche. */
  date: string;
  /** La date affichée, quand elle ne s'écrit pas de la même façon dans les deux langues (« IVe s. av. J.-C. », « 4th c. BC »). */
  dateText?: Record<Locale, string>;
  source: { label: string; url: string };
  /** Un dessin sous le texte : une entrée de `figures`. */
  figure?: string;
  /** La période qui commence à ce repère : un intertitre dans la frise, ou le début d'une étape quand la page découpe son Histoire. */
  period?: Record<Locale, string>;
  texts: Record<Locale, { title: string; text: string }>;
}

export interface LessonModule {
  /** Identifiant stable, utilisé dans l'URL. */
  id: string;
  /** Numéro de la leçon dans le parcours (voir plan.ts). Un complément se range après sa leçon : 0.5 pour celui de la leçon 0. */
  order: number;
  /**
   * Un complément : une page hors numérotation, rangée sous la leçon de cet id (Victor, 2026-12-30). Elle se lit
   * à part : l'Histoire, puis le quiz. La leçon y renvoie à la fin de son Histoire ; le sommaire la liste tout en bas, sous « Pour aller plus loin ».
   */
  complementOf?: string;
  params: ParamDef[];
  /** Le schéma de chaque puce de l'idée, dans le même ordre (ids de `figures`). */
  ideaFigures: string[];
  /** Les publications sur lesquelles s'appuie chaque puce de l'idée, dans le même ordre (leçon 0). */
  ideaSources?: { label: string; url: string }[][];
  /** Le schéma de l'onglet Formule, sous sa lecture. */
  formulaFigure?: string;
  /** Les schémas de la leçon, par id. */
  figures: Record<string, (env: Env) => Block[]>;
  /** Les lignes des cas pratiques, par id (`cases[].worked`). */
  worked: Record<string, (env: Env) => Line[]>;
  /** Les réglages que le lecteur change sur place dans ces schémas, avec leur valeur de départ. */
  controls?: Record<string, number | string>;
  /** Le dessin sous le problème de départ, dans l'Histoire. */
  historyFigure?: string;
  /** Les repères historiques, du plus ancien au plus récent, dans chaque période s'il y en a. */
  history: HistoryEntry[];
  /** Le script Python affiché (python/lecons/*.py, exécuté en CI). Il correspond aux réglages par défaut. Sans lui, pas d'onglet Python. */
  python?: { source: string; file: string };
  /** Ce que le script range dans sa variable `results`, calculé par le moteur TypeScript : la CI compare les deux. */
  results?: () => unknown;
  /** Les entrées du lexique que la leçon introduit ou emploie (ids de lexicon.ts). */
  lexicon: string[];
  texts: Record<Locale, LessonTexts>;
}

export function defaultValues(lesson: LessonModule): ParamValues {
  return Object.fromEntries(lesson.params.map((p) => [p.id, p.default]));
}
