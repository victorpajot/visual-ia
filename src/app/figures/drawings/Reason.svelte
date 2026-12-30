<script lang="ts">
  /** Descartes, 1637 : une seule raison, « naturellement égale en tous les hommes ». */
  import type { Locale } from '../../../lessons/types';
  import Sketch from './Sketch.svelte';
  let { locale, alt }: { locale: Locale; ui: Record<string, number | string>; alt: string } = $props();
  const t = $derived((fr: string, en: string) => (locale === 'fr' ? fr : en));
</script>

<Sketch height={160} {alt}>
  {#each [80, 180, 280] as x (x)}
    <circle cx={x} cy="26" r="10" fill="var(--trait)" />
    <path d={`M${x - 19} 62 a19 19 0 0 1 38 0 Z`} fill="var(--trait)" />
    <circle cx={x} cy="94" r="17" fill="var(--or)" />
  {/each}
  <text x="180" y="134" class="mid strong">{t('une seule raison', 'a single reason')}</text>
  <text x="180" y="152" class="mid">{t('la même chez chacun', 'the same in everyone')}</text>
</Sketch>
