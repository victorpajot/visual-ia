<script lang="ts">
  /** Le OU exclusif : les deux label 1 sont sur une diagonale, les deux label 0 sur l'autre. La droite du OU en classe trois sur quatre. */
  import { XOR_SAMPLES } from '../../../engine/limit';
  import type { Locale } from '../../../lessons/types';
  import Plane from '../Plane.svelte';
  let { locale, alt }: { locale: Locale; ui: Record<string, number | string>; alt: string } = $props();
  const t = $derived((fr: string, en: string) => (locale === 'fr' ? fr : en));
</script>

<Plane {locale} {alt} samples={XOR_SAMPLES} lines={[{ model: { weights: [2, 2], threshold: 1 } }]} judge={0} yesAt={[0.55, 0.5]} noAt={[-0.25, 0.14]} caption={[t('Le OU exclusif : cette droite se trompe sur un exemple.', 'The XOR: this line is wrong on one example.'), t('Aucune droite ne classe les quatre.', 'No straight line classifies all four.')]} />
