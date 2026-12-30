<script lang="ts">
  /** Stern, 1912, puis Terman, 1916 : l'âge mental divisé par l'âge réel, multiplié par 100. */
  import type { Locale } from '../../../lessons/types';
  import Sketch from './Sketch.svelte';
  let { locale, alt }: { locale: Locale; ui: Record<string, number | string>; alt: string } = $props();
  const t = $derived((fr: string, en: string) => (locale === 'fr' ? fr : en));
</script>

<Sketch height={128} {alt}>
  <text x="98" y="44" class="mid strong">{t('âge mental : 12 ans', 'mental age: 12')}</text>
  <path class="line" d="M22 58 H174" />
  <text x="98" y="84" class="mid strong">{t('âge réel : 10 ans', 'real age: 10')}</text>
  <text x="222" y="63" class="mid strong">× 100 =</text>
  <rect x="268" y="34" width="78" height="48" rx="8" fill="var(--ciel)" />
  <text x="307" y="66" class="mid on">120</text>
  <text x="307" y="104" class="mid strong">{t('QI', 'IQ')}</text>
</Sketch>

<style>
  text.on { fill: var(--encre) !important; font: 700 22px var(--font) !important; }
</style>
