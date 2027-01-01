<script lang="ts">
  /** Le OU sur le graphique à deux entrées : une droite met les trois label 1 d'un côté, le label 0 de l'autre. */
  import { OR_SAMPLES } from '../../../engine/perceptron';
  import type { Locale } from '../../../lessons/types';
  import Plane from '../Plane.svelte';
  let { locale, alt }: { locale: Locale; ui: Record<string, number | string>; alt: string } = $props();
  const t = $derived((fr: string, en: string) => (locale === 'fr' ? fr : en));
</script>

<Plane {locale} {alt} samples={OR_SAMPLES} lines={[{ model: { weights: [2, 2], threshold: 1 } }]} judge={0} yesAt={[0.55, 0.5]} noAt={[-0.25, 0.14]} caption={[t('Le OU : une droite suffit à séparer', 'The OR: one straight line is enough'), t('les label 1 du label 0.', 'to separate the label 1 from the label 0.')]} />
