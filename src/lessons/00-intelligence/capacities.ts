/**
 * La démo de la leçon 0 : des situations de tous les jours, et la capacité que chacune met surtout en avant.
 * Une situation réelle mêle souvent plusieurs capacités ; la phrase est écrite pour n'en souligner qu'une.
 */
type L = { fr: string; en: string };
export type Capacity = 'comprehend' | 'learn' | 'reason' | 'adapt';

export const CAPACITIES: { id: Capacity; name: L; means: L }[] = [
  { id: 'comprehend', name: { fr: 'Comprendre', en: 'Understanding' }, means: { fr: "relier ce que l'on observe à ce qui l'explique", en: 'linking what we observe to what explains it' } },
  { id: 'learn', name: { fr: 'Apprendre', en: 'Learning' }, means: { fr: "faire mieux grâce à l'expérience", en: 'doing better thanks to experience' } },
  { id: 'reason', name: { fr: 'Raisonner', en: 'Reasoning' }, means: { fr: "tirer une conclusion de ce que l'on sait déjà", en: 'drawing a conclusion from what we already know' } },
  { id: 'adapt', name: { fr: "S'adapter", en: 'Adapting' }, means: { fr: 'trouver une réponse quand la situation change', en: 'finding a response when the situation changes' } },
];

export const SITUATIONS: { is: Capacity; text: L; why: L }[] = [
  { is: 'adapt', text: { fr: "La route habituelle est barrée. Tu trouves un autre chemin pour arriver à l'heure.", en: 'The usual road is closed. You find another way to arrive on time.' }, why: { fr: 'La réponse habituelle ne vaut plus : tu atteins le même but par un autre chemin.', en: 'The usual response no longer holds: you reach the same goal by another path.' } },
  { is: 'comprehend', text: { fr: "Le pain n'a pas levé. Tu vois que la levure était périmée.", en: 'The bread did not rise. You see that the yeast was out of date.' }, why: { fr: "Tu relies ce que tu observes, le pain plat, à ce qui l'explique.", en: 'You link what you observe, the flat bread, to what explains it.' } },
  { is: 'learn', text: { fr: "Tu montes le même meuble en kit pour la troisième fois, bien plus vite qu'au début.", en: 'You assemble the same flat-pack furniture for the third time, much faster than at first.' }, why: { fr: "Rien n'a changé dans la tâche : c'est l'expérience qui te fait aller plus vite.", en: 'Nothing has changed in the task: experience is what makes you faster.' } },
  { is: 'reason', text: { fr: "Tu avais tes clés en rentrant et tu n'es allé que dans la cuisine. Elles y sont donc forcément.", en: 'You had your keys when you came in and you only went into the kitchen. So they must be there.' }, why: { fr: 'Tu ne cherches pas partout : deux faits connus suffisent pour conclure.', en: 'You do not search everywhere: two known facts are enough to conclude.' } },
  { is: 'comprehend', text: { fr: "Une plante jaunit. Tu remarques que l'eau ne s'écoule pas de son pot.", en: 'A plant turns yellow. You notice that water does not drain from its pot.' }, why: { fr: 'Tu trouves la cause parmi toutes les causes possibles.', en: 'You find the cause among all the possible causes.' } },
  { is: 'adapt', text: { fr: "Il manque un œuf pour le gâteau. Tu le remplaces par de la compote.", en: 'One egg is missing for the cake. You replace it with apple sauce.' }, why: { fr: "La recette prévue ne peut plus être suivie : tu cherches une autre réponse pour le même but.", en: 'The planned recipe can no longer be followed: you look for another response to the same goal.' } },
  { is: 'reason', text: { fr: 'Le train part à midi et le trajet jusqu’à la gare dure un quart d’heure. Tu en déduis quand partir.', en: 'The train leaves at noon and the trip to the station takes a quarter of an hour. You work out when to leave.' }, why: { fr: "Tu tires une conclusion nouvelle de ce que tu sais déjà.", en: 'You draw a new conclusion from what you already know.' } },
  { is: 'learn', text: { fr: "À force de cuisiner ce plat, tu sais à quel moment le retirer du feu.", en: 'After cooking this dish many times, you know when to take it off the heat.' }, why: { fr: "Ce que les essais précédents t'ont appris reste disponible cette fois-ci.", en: 'What the earlier tries taught you is still available this time.' } },
];
