<script lang="ts">
  /**
   * Les moindres carrés (Legendre, 1805) : quelques observations imprécises, et la courbe retenue, celle qui
   * rend la plus petite la somme des carrés des écarts aux observations.
   */
  import type { Locale } from '../../../lessons/types';
  import Sketch from './Sketch.svelte';
  let { locale, alt }: { locale: Locale; ui: Record<string, number | string>; alt: string } = $props();
  const t = $derived((fr: string, en: string) => (locale === 'fr' ? fr : en));
  /** La courbe : un arc de parabole ; les observations s'en écartent un peu, d'un côté ou de l'autre. */
  const curve = (x: number) => 168 - 0.005 * (x - 30) * (330 - x);
  const gaps = [16, -22, 12, -14, 24, -17, 15];
  const seen = gaps.map((gap, k) => ({ x: 52 + k * 42, y: curve(52 + k * 42) + gap, on: curve(52 + k * 42) }));
  const path = Array.from({ length: 31 }, (_, k) => 30 + k * 10).map((x, k) => `${k ? 'L' : 'M'} ${x} ${curve(x).toFixed(1)}`).join(' ');
</script>

<Sketch height={226} {alt}>
  <path d={path} class="orbit" />
  {#each seen as p, k (k)}
    <path d={`M ${p.x} ${p.y} V ${p.on}`} class="gap" />
    <circle cx={p.x} cy={p.y} r="4.5" class="seen" />
  {/each}
  <text x="14" y="24" class="strong obs">{t('● observations', '● observations')}</text>
  <text x="346" y="24" class="end strong curve">{t('courbe retenue', 'curve chosen')}</text>
  <text x="180" y="198" class="mid gaptext">{t('en rouge, l’écart de chaque observation à la courbe', 'in red, the gap between each observation and the curve')}</text>
  <text x="180" y="216" class="mid small">{t('la somme des carrés de ces écarts est la plus petite possible', 'the sum of the squares of these gaps is as small as possible')}</text>
</Sketch>

<style>
  .orbit { fill: none; stroke: var(--or); stroke-width: 2.5; stroke-linecap: round; }
  .gap { stroke: var(--rouge); stroke-width: 2.5; }
  .seen { fill: var(--ciel); }
  .obs { fill: var(--ciel); }
  .curve { fill: var(--or); }
  .gaptext { fill: var(--rouge); font-weight: 700; font-size: 12px; }
  .small { font-size: 11.5px; }
</style>
