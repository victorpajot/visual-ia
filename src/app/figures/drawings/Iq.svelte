<script lang="ts">
  /** La répartition du QI : moyenne 100, écart-type 15. */
  import type { Locale } from '../../../lessons/types';
  import Sketch from './Sketch.svelte';
  let { locale, alt }: { locale: Locale; ui: Record<string, number | string>; alt: string } = $props();
  const t = $derived((fr: string, en: string) => (locale === 'fr' ? fr : en));
  // Une unité d'écart-type fait 48 unités de dessin, autour de x = 180.
  const y = (z: number) => 146 - 106 * Math.exp((-z * z) / 2);
  const curve = (from: number, to: number) => Array.from({ length: 41 }, (_, k) => from + ((to - from) * k) / 40).map((z) => `${(180 + 48 * z).toFixed(1)} ${y(z).toFixed(1)}`).join(' L');
</script>

<Sketch height={184} {alt}>
  <path d={`M84 146 L${curve(-2, 2)} L276 146 Z`} fill="var(--ciel)" opacity="0.35" />
  <path d={`M${curve(-3.4, 3.4)}`} fill="none" stroke="var(--ciel)" stroke-width="3" />
  <path class="line" d="M16 146 H344 M180 40 V146" />
  <text x="180" y="28" class="mid strong">{t('la moyenne', 'the average')}</text>
  <text x="180" y="118" class="mid strong bg">{t('95 % des gens', '95% of people')}</text>
  {#each [[84, 70], [180, 100], [276, 130]] as [x, iq] (iq)}<text {x} y="168" class="mid strong">{iq}</text>{/each}
  <text x="344" y="168" class="end">{t('QI', 'IQ')}</text>
</Sketch>

<style>
  .bg { paint-order: stroke; stroke: var(--encre-2); stroke-width: 5px; }
</style>
