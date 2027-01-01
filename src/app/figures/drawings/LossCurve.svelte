<script lang="ts">
  /**
   * Leçon 7 : la loss pour chaque poids de 1 à 2 (biais à 0), et sous chaque poids le nombre d'erreurs de
   * classement. Le compte reste le même sur de longs paliers ; la loss change à chaque pas.
   */
  import { EXAMPLES, lossOf, rightOf, SWEEP } from '../../../engine/loss';
  import type { Locale } from '../../../lessons/types';
  import Sketch from './Sketch.svelte';
  let { locale, alt }: { locale: Locale; ui: Record<string, number | string>; alt: string } = $props();
  const t = $derived((fr: string, en: string) => (locale === 'fr' ? fr : en));
  const num = (n: number) => String(n).replace('.', locale === 'fr' ? ',' : '.');

  const points = SWEEP.map((model, k) => ({ weight: model.weight, loss: lossOf(model), wrong: EXAMPLES.length - rightOf(model), x: 50 + k * 28 }));
  const lowest = points.reduce((a, b) => (b.loss < a.loss ? b : a));
  const Y = (loss: number) => 132 - ((loss - 0.09) / 0.065) * 100;
  const line = points.map((p, k) => `${k ? 'L' : 'M'} ${p.x} ${Y(p.loss).toFixed(1)}`).join(' ');
</script>

<Sketch height={236} {alt}>
  <text x="14" y="22" class="strong loss">{t('loss', 'loss')}</text>
  <path d={line} class="curve" />
  {#each points as p (p.weight)}<circle cx={p.x} cy={Y(p.loss)} r={p === lowest ? 5 : 3.2} class="point" />{/each}
  <path class="line dash" d={`M ${lowest.x} ${Y(lowest.loss) + 8} V 150`} />
  <text x={lowest.x} y={Y(lowest.loss) - 20} class="mid loss">{t('la plus basse', 'the lowest')}</text>
  <path class="line" d="M 36 150 H 344" />
  {#each points as p, k (p.weight)}
    <path class="line" d={`M ${p.x} 150 v 5`} />
    {#if k % 2 === 0}<text x={p.x} y="170" class="mid tick">{num(p.weight)}</text>{/if}
    <text x={p.x} y="212" class={['mid', 'count', { zero: p.wrong === 0 }]}>{p.wrong}</text>
  {/each}
  <text x="344" y="186" class="end weight">{t('poids →', 'weight →')}</text>
  <text x="14" y="230" class="note">{t('↑ nombre d’erreurs de classement, sur 8 exemples', '↑ number of classification errors, out of 8 examples')}</text>
</Sketch>

<style>
  .curve { fill: none; stroke: var(--rouge); stroke-width: 2.2; stroke-linejoin: round; }
  .point { fill: var(--rouge); }
  .loss { fill: var(--rouge); font-weight: 700; }
  .tick { font-size: 12px; }
  .weight { fill: var(--or); font-weight: 700; font-size: 12px; }
  .count { fill: var(--texte); font: 700 14px var(--font-mono); }
  .count.zero { fill: var(--sourd); }
  .note { font-size: 11px; }
</style>
