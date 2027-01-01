<script lang="ts">
  /**
   * Le neurone de McCulloch et Pitts, 1943 : des entrées qui valent 0 ou 1, un seuil, une sortie qui vaut 0 ou 1.
   * Ici deux entrées sur trois sont actives et le seuil vaut 2 : la sortie vaut 1.
   */
  import type { Locale } from '../../../lessons/types';
  import Sketch from './Sketch.svelte';
  let { locale, alt }: { locale: Locale; ui: Record<string, number | string>; alt: string } = $props();
  const t = $derived((fr: string, en: string) => (locale === 'fr' ? fr : en));
  const inputs = [1, 1, 0];
</script>

<Sketch height={186} {alt}>
  {#each inputs as value, k (k)}
    <text x="10" y={40 + k * 40}>{t('entrée', 'input')} {k + 1}</text>
    <text x="92" y={40 + k * 40} class="bit in">{value}</text>
    <path class={['line', { dash: !value }]} d={`M 108 ${35 + k * 40} L 168 ${62 + k * 13}`} />
  {/each}
  <rect x="168" y="42" width="104" height="66" rx="10" fill="var(--surface-2)" stroke="var(--or)" stroke-width="1.6" />
  <text x="220" y="68" class="mid strong">{t('neurone', 'neuron')}</text>
  <text x="220" y="92" class="mid thr">{t('seuil : 2', 'threshold: 2')}</text>
  <path class="line" d="M 272 75 h 36 m -8 -5 l 8 5 l -8 5" stroke-linecap="round" stroke-linejoin="round" />
  <text x="330" y="82" class="mid bit out">1</text>
  <text x="330" y="104" class="mid">{t('sortie', 'output')}</text>
  <text x="180" y="150" class="mid">{t('2 entrées actives, le seuil vaut 2 :', '2 active inputs, the threshold is 2:')}</text>
  <text x="180" y="170" class="mid strong">{t('le seuil est atteint, la sortie vaut 1', 'the threshold is reached, the output is 1')}</text>
</Sketch>

<style>
  .bit { font: 700 20px var(--font-mono); }
  .in { fill: var(--ciel); }
  .out { fill: var(--vert); }
  .thr { fill: var(--or); font-weight: 700; }
</style>
