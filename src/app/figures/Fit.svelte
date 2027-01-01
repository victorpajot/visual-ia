<script lang="ts">
  /**
   * Le graphique à une feature des leçons 7 et 8 : la feature vers la droite, la sortie vers le haut. Chaque
   * exemple est posé à la hauteur de son label ; le modèle est une droite, et l'erreur de chaque exemple le
   * segment rouge entre la droite et le label.
   */
  import { EXAMPLES, HALF, outputOf, type Example, type Linear } from '../../engine/loss';
  import type { Locale } from '../../lessons/types';
  import Sketch from './drawings/Sketch.svelte';

  let { locale, alt, model, examples = EXAMPLES, caption = [] }: { locale: Locale; alt: string; /** Sans modèle : les exemples seuls. */ model?: Linear; examples?: Example[]; caption?: string[] } = $props();
  const t = $derived((fr: string, en: string) => (locale === 'fr' ? fr : en));

  const LOW = -0.45;
  const HIGH = 1.75;
  const X = (feature: number) => 70 + feature * 258;
  const Y = (output: number) => 238 - ((output - LOW) / (HIGH - LOW)) * 218;
  /** Les exemples posés au même endroit, réunis : leur nombre s'écrit à côté du point. */
  const spots = $derived.by(() => {
    const out: { feature: number; label: number; count: number }[] = [];
    for (const e of examples) {
      const spot = out.find((s) => s.feature === e.feature && s.label === e.label);
      if (spot) spot.count++;
      else out.push({ feature: e.feature, label: e.label, count: 1 });
    }
    return out;
  });
</script>

<Sketch height={278 + caption.length * 18 + (caption.length ? 6 : 0)} {alt}>
  <defs><clipPath id="fit-frame"><rect x="44" y="14" width="304" height="230" /></clipPath></defs>
  <rect x="44" y="14" width="304" height="230" rx="8" class="frame" />
  <path d={`M 44 ${Y(1)} H 348`} class="level" />
  <path d={`M 44 ${Y(0)} H 348`} class="level" />
  <path d={`M 44 ${Y(HALF)} H 348`} class="half" />
  <text x="40" y={Y(1) + 4} class="end lab">1</text>
  <text x="40" y={Y(0) + 4} class="end lab">0</text>
  <text x="40" y={Y(HALF) + 4} class="end axis">{t('0,5', '0.5')}</text>
  <text x="52" y={Y(1) - 7} class="lab">{t('label 1 : Crate', 'label 1: Crate')}</text>
  <text x="343" y={Y(0) + 16} class="end lab">{t('label 0 : Ball', 'label 0: Ball')}</text>
  {#if model}
    <g clip-path="url(#fit-frame)">
      <path d={`M ${X(-0.2)} ${Y(outputOf(model, -0.2))} L ${X(1.2)} ${Y(outputOf(model, 1.2))}`} class="model" />
      {#each spots as s, k (k)}<path d={`M ${X(s.feature)} ${Y(outputOf(model, s.feature))} V ${Y(s.label)}`} class="error" />{/each}
      {#each spots as s, k (k)}<circle cx={X(s.feature)} cy={Y(outputOf(model, s.feature))} r="3.2" class="out" />{/each}
    </g>
  {/if}
  {#each spots as s, k (k)}
    <circle cx={X(s.feature)} cy={Y(s.label)} r="5" class="dot" />
    {#if s.count > 1}<text x={X(s.feature)} y={s.label ? Y(1) - 10 : Y(0) + 18} class="mid count">× {s.count}</text>{/if}
  {/each}
  <text x={X(0)} y="260" class="mid axis">0</text>
  <text x={X(0.5)} y="260" class="mid axis">{t('0,5', '0.5')}</text>
  <text x={X(1)} y="260" class="mid axis">1</text>
  <text x="196" y="274" class="mid axis in">{t('clarté des coins →', 'brightness of the corners →')}</text>
  <text x="14" y="130" class="mid axis outname" transform="rotate(-90 14 130)">{t('sortie →', 'output →')}</text>
  {#each caption as line, k (k)}<text x="180" y={296 + k * 18} class="mid">{line}</text>{/each}
</Sketch>

<style>
  .frame { fill: none; stroke: var(--border); stroke-width: 1; }
  .level { stroke: var(--rose); stroke-width: 1; stroke-dasharray: 2 5; opacity: 0.7; }
  .half { stroke: var(--sourd); stroke-width: 1; stroke-dasharray: 5 5; opacity: 0.6; }
  .model { fill: none; stroke: var(--or); stroke-width: 2.5; stroke-linecap: round; }
  .error { stroke: var(--rouge); stroke-width: 2.5; }
  .out { fill: var(--vert); }
  .dot { fill: var(--rose); }
  .lab { fill: var(--rose); font-weight: 700; font-size: 12px; }
  .count { fill: var(--rose); font-size: 11px; }
  .axis { font-size: 11px; }
  .in { fill: var(--ciel); font-weight: 700; }
  .outname { fill: var(--vert); font-weight: 700; }
</style>
