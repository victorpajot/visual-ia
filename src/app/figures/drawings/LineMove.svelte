<script lang="ts">
  /** La même frontière, déplacée : un seuil plus haut la décale, d'autres poids la font tourner. */
  import { OR_SAMPLES } from '../../../engine/perceptron';
  import type { Locale } from '../../../lessons/types';
  import Plane from '../Plane.svelte';
  let { locale, alt }: { locale: Locale; ui: Record<string, number | string>; alt: string } = $props();
  const t = $derived((fr: string, en: string) => (locale === 'fr' ? fr : en));
</script>

<Plane
  {locale}
  {alt}
  samples={OR_SAMPLES}
  labels={false}
  lines={[
    { model: { weights: [2, 2], threshold: 1 }, name: t('frontière', 'boundary'), nameAt: [0.1, 0.62] },
    { model: { weights: [2, 2], threshold: 3 }, dash: true, name: t('seuil plus haut', 'higher threshold'), nameAt: [1.22, 0.55] },
    { model: { weights: [2, 0], threshold: 1 }, dash: true, name: t('autres poids', 'other weights'), nameAt: [0.76, 0.38] },
  ]}
  caption={[t('Le seuil décale la frontière, les poids la font tourner.', 'The threshold shifts the boundary, the weights turn it.')]}
/>
