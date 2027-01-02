<script lang="ts">
  /**
   * Leçon 3 : un neurone à deux entrées, vu de dessus. La température vers la droite, l'humidité vers le haut ;
   * il faudrait un troisième axe pour la sortie, donc la couleur de la zone la donne. La droite passe là où la
   * somme pondérée vaut exactement le seuil. Le lecteur règle la température et l'humidité.
   */
  import { FAN, FAN_PAIR, fires, weightedSum } from '../../../engine/neuron';
  import type { Locale } from '../../../lessons/types';
  import Sketch from './Sketch.svelte';
  let { locale, ui, alt }: { locale: Locale; ui: Record<string, number | string>; alt: string } = $props();
  const t = $derived((fr: string, en: string) => (locale === 'fr' ? fr : en));

  const MAX_T = 40;
  const MAX_H = 100;
  const X = (temperature: number) => 62 + (temperature / MAX_T) * 276;
  const Y = (humidity: number) => 222 - (humidity / MAX_H) * 200;
  const [w1, w2] = FAN_PAIR.weights;
  /** L'humidité où la somme vaut le seuil, pour une température donnée. */
  const edge = (temperature: number) => (FAN_PAIR.threshold - w1 * temperature) / w2;

  const temperature = $derived(Number(ui.temp ?? FAN.temperature));
  const humidity = $derived(Number(ui.humid ?? FAN_PAIR.humidity));
  const sum = $derived(weightedSum([temperature, humidity], FAN_PAIR.weights));
  const out = $derived(fires(sum, FAN_PAIR.threshold));
</script>

<Sketch height={296} {alt}>
  <path class="yes" d={`M ${X(0)} ${Y(edge(0))} L ${X(MAX_T)} ${Y(edge(MAX_T))} V ${Y(MAX_H)} Z`} />
  <path class="line" d={`M ${X(0)} ${Y(MAX_H)} V ${Y(0)} H ${X(MAX_T)}`} />
  <path class="edge" d={`M ${X(0)} ${Y(edge(0))} L ${X(MAX_T)} ${Y(edge(MAX_T))}`} />
  <text x={X(39)} y={Y(94)} class="end out1">{t('sortie 1 : allumé', 'output 1: on')}</text>
  <text x={X(1.5)} y={Y(5)} class="out0">{t('sortie 0 : éteint', 'output 0: off')}</text>

  {#each [0, 10, 20, 30, 40] as v (v)}<text x={X(v)} y="240" class="mid tick">{v}</text>{/each}
  {#each [0, 50, 100] as v (v)}<text x="54" y={Y(v) + 4} class="end tick">{v}</text>{/each}
  <text x={X(MAX_T)} y="257" class="end in">{t('température (°C) →', 'temperature (°C) →')}</text>
  <text x="22" y="122" class="mid in" transform="rotate(-90 22 122)">{t('humidité (%) →', 'humidity (%) →')}</text>

  <path class="now" d={`M ${X(temperature)} ${Y(0)} V ${Y(humidity)} H ${X(0)}`} />
  <circle cx={X(temperature)} cy={Y(humidity)} r="6" class="dot" />

  <text x="180" y="276" class="mid strong">{temperature} × {w1} + {humidity} × {w2} = {sum} {out ? '≥' : '<'} {FAN_PAIR.threshold}, {t('sortie', 'output')} {out}</text>
  <text x="180" y="291" class="mid small">{t('Sur la droite, la somme vaut exactement le seuil.', 'On the line, the sum is exactly the threshold.')}</text>
</Sketch>

<style>
  .yes { fill: color-mix(in srgb, var(--vert) 16%, transparent); stroke: none; }
  .edge { fill: none; stroke: var(--or); stroke-width: 2.5; stroke-linecap: round; }
  .dot { fill: var(--ciel); stroke: var(--encre-2, #151a30); stroke-width: 2; }
  .tick { font-size: 11px; }
  .in { fill: var(--ciel); font-weight: 700; font-size: 12px; }
  .out1 { fill: var(--vert); font-weight: 700; }
  .out0 { fill: var(--sourd); font-weight: 700; stroke: var(--surface); stroke-width: 5px; paint-order: stroke; }
  .now { fill: none; stroke: var(--ciel); stroke-width: 1.5; stroke-dasharray: 2 4; }
  .small { font-size: 11.5px; }
</style>
