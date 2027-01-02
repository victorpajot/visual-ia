<script lang="ts">
  /**
   * Leçon 3 : un neurone à une seule entrée, sur un graphique. En haut, la somme pondérée (la température
   * multipliée par le poids) est une droite, et le seuil une ligne horizontale. En bas, la sortie : 0 tant que
   * la somme est sous le seuil, 1 dès qu'elle l'atteint. Le lecteur règle la température, le poids et le seuil.
   */
  import { FAN, fires, stepAt } from '../../../engine/neuron';
  import type { Locale } from '../../../lessons/types';
  import Sketch from './Sketch.svelte';
  let { locale, ui, alt }: { locale: Locale; ui: Record<string, number | string>; alt: string } = $props();
  const t = $derived((fr: string, en: string) => (locale === 'fr' ? fr : en));

  const MAX_T = 40;
  const MAX_SUM = 160;
  const X = (temperature: number) => 58 + (temperature / MAX_T) * 280;
  const Y = (sum: number) => 156 - (sum / MAX_SUM) * 128;
  const LOW = 232;
  const HIGH = 200;

  const temperature = $derived(Number(ui.temp ?? FAN.temperature));
  const weight = $derived(Number(ui.slope ?? FAN.weight));
  const threshold = $derived(Number(ui.bar ?? FAN.threshold));
  const sum = $derived(temperature * weight);
  const out = $derived(fires(sum, threshold));
  const cross = $derived(stepAt(weight, threshold));
  const inside = $derived(cross <= MAX_T);
  const shown = (n: number) => (Number.isInteger(n) ? String(n) : n.toFixed(1).replace('.', t(',', '.')));
  /** La droite s'arrête au bord du graphique. */
  const end = $derived(Math.min(MAX_T, MAX_SUM / weight));
  const step = $derived(inside ? `M ${X(0)} ${LOW} H ${X(cross)} V ${HIGH} H ${X(MAX_T)}` : `M ${X(0)} ${LOW} H ${X(MAX_T)}`);
</script>

<Sketch height={300} {alt}>
  <text x="58" y="18" class="strong">{t('somme pondérée', 'weighted sum')} = <tspan class="in">{t('température', 'temperature')}</tspan> × <tspan class="gold">{weight}</tspan></text>
  <path class="line" d={`M ${X(0)} ${Y(MAX_SUM)} V ${Y(0)} H ${X(MAX_T)}`} />
  {#each [0, 50, 100, 150] as v (v)}<text x="50" y={Y(v) + 4} class="end tick">{v}</text>{/each}

  <path class="bar" d={`M ${X(0)} ${Y(threshold)} H ${X(MAX_T)}`} />
  {#if cross >= 10}
    <text x={X(0) + 6} y={Y(threshold) - 6} class="gold">{t('seuil', 'threshold')} {threshold}</text>
  {:else}
    <text x={X(MAX_T)} y={Y(threshold) + 14} class="end gold">{t('seuil', 'threshold')} {threshold}</text>
  {/if}
  <path class="sum" d={`M ${X(0)} ${Y(0)} L ${X(end)} ${Y(end * weight)}`} />

  {#if inside}
    <path class="line dash" d={`M ${X(cross)} ${Y(threshold)} V ${HIGH}`} />
    <circle cx={X(cross)} cy={Y(threshold)} r="4" class="meet" />
  {/if}
  <path class="now" d={`M ${X(temperature)} ${Y(Math.min(sum, MAX_SUM))} V ${out ? HIGH : LOW}`} />
  <circle cx={X(temperature)} cy={Y(Math.min(sum, MAX_SUM))} r="5" class="dot" />
  <text x={X(temperature) + (temperature > 30 ? -9 : 9)} y={Y(Math.min(sum, MAX_SUM)) + (sum > 140 ? 16 : -7)} class={['val', { end: temperature > 30 }]}>{sum}</text>

  <text x="50" y={HIGH + 4} class="end out">1</text>
  <text x="50" y={LOW + 4} class="end tick">0</text>
  <text x="20" y={(LOW + HIGH) / 2} class="mid out" transform={`rotate(-90 20 ${(LOW + HIGH) / 2})`}>{t('sortie', 'output')}</text>
  <path class="step" d={step} />
  <circle cx={X(temperature)} cy={out ? HIGH : LOW} r="5" class={['lamp', { on: out }]} />

  {#each [0, 10, 20, 30, 40] as v (v)}<text x={X(v)} y="252" class="mid tick">{v}</text>{/each}
  <text x={X(MAX_T)} y="270" class="end in">{t('température (°C) →', 'temperature (°C) →')}</text>
  {#if inside}
    <text x={X(0)} y="270" class="gold">{t('marche à', 'step at')} {shown(cross)} °C</text>
  {:else}
    <text x={X(0)} y="270" class="gold">{t('seuil jamais atteint ici', 'threshold never reached here')}</text>
  {/if}
  <text x="180" y="291" class="mid strong">{temperature} °C{t(' : ', ': ')}{sum} {out ? '≥' : '<'} {threshold}, {t('sortie', 'output')} {out} ({out ? t('allumé', 'on') : t('éteint', 'off')})</text>
</Sketch>

<style>
  .sum { fill: none; stroke: var(--texte); stroke-width: 2.5; stroke-linecap: round; }
  .bar { fill: none; stroke: var(--or); stroke-width: 2; stroke-dasharray: 6 5; }
  .step { fill: none; stroke: var(--vert); stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; }
  .now { fill: none; stroke: var(--ciel); stroke-width: 1.5; stroke-dasharray: 2 4; }
  .dot { fill: var(--ciel); }
  .lamp { fill: var(--sourd); }
  .lamp.on { fill: var(--vert); }
  .meet { fill: var(--or); }
  .tick { font-size: 11px; }
  .in { fill: var(--ciel); font-weight: 700; font-size: 12px; }
  .gold { fill: var(--or); font-weight: 700; font-size: 12px; }
  .out { fill: var(--vert); font-weight: 700; font-size: 12px; }
  .val { fill: var(--texte); font-weight: 700; font-size: 12px; }
  tspan.in, tspan.gold { font-size: 13px; }
</style>
