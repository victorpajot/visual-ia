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
  {
    id: 'threshold',
    color: 'or',
    api: "image[row, column] > THRESHOLD",
    texts: {
      fr: { term: "seuil", what: "Le nombre auquel une valeur est comparée : au-dessus, le résultat est « oui », sinon « non ».", prod: "Le réglage d'un key : au-dessus d'une luminance donnée, le pixel est gardé." },
      en: { term: "threshold", what: "The number a value is compared with: above it, the result is “yes”, otherwise “no”.", prod: "The setting of a luma key: above a given luminance, the pixel is kept." },
    },
  },
  {
    id: 'symbolic-ai',
    texts: {
      fr: { term: "IA symbolique", what: "Une intelligence artificielle faite de règles écrites par des humains, sur des symboles (des mots, des faits). Elle vise des tâches qui semblent demander l'intelligence d'un humain.", prod: "Un outil qui diagnostique un rendu bruité avec les règles d'un superviseur. Un contrôle de nommage, lui, reste un logiciel classique." },
      en: { term: "symbolic AI", what: "Artificial intelligence made of rules written by humans, about symbols (words, facts). It aims at tasks that seem to require human intelligence.", prod: "A tool that diagnoses a noisy render with the rules of a supervisor. A naming check remains ordinary software." },
    },
  },
  {
    id: 'rule',
    api: "({\"object\", \"corner is dark\"}, \"ball\")",
    texts: {
      fr: { term: "règle", what: "Des conditions et une conclusion : si toutes les conditions sont des faits connus, la conclusion devient un fait.", prod: "« Si la passe s'appelle depth, alors l'écrire en 32 bits. »" },
      en: { term: "rule", what: "Conditions and a conclusion: if all the conditions are known facts, the conclusion becomes a fact.", prod: "“If the pass is named depth, then write it in 32 bits.”" },
    },
  },
  {
    id: 'fact',
    api: "facts.add(conclusion)",
    texts: {
      fr: { term: "fait", what: "Ce que le programme tient pour vrai : il l'a lu dans l'image, ou une règle l'a conclu.", prod: "Une information du shot, comme « la frame range est 1001-1050 », lue ou déduite." },
      en: { term: "fact", what: "What the program holds as true: it read it in the image, or a rule concluded it.", prod: "A piece of information about the shot, such as “the frame range is 1001-1050”, read or deduced." },
    },
  },
  {
    id: 'inference-engine',
    api: "infer(facts)",
    texts: {
      fr: { term: "moteur d'inférence", what: "La partie du programme qui applique les règles aux faits, jusqu'à ce qu'aucun fait nouveau n'apparaisse.", prod: "Le code qui lance les vérifications, séparé des vérifications elles-mêmes." },
      en: { term: "inference engine", what: "The part of the program that applies the rules to the facts, until no new fact appears.", prod: "The code that runs the checks, separate from the checks themselves." },
    },
  },
  {
    id: 'expert-system',
    texts: {
      fr: { term: "système expert", what: "Un programme qui répond dans un domaine précis, avec les règles recueillies auprès d'un spécialiste.", prod: "Un outil qui choisit les réglages de rendu avec les règles dictées par un lead lighting." },
      en: { term: "expert system", what: "A program that answers in a specific field, with the rules gathered from a specialist.", prod: "A tool that picks the render settings with the rules dictated by a lighting lead." },
    },
  },
];

export function findEntry(id: string): LexiconEntry | undefined {
  return lexicon.find((e) => e.id === id);
}
