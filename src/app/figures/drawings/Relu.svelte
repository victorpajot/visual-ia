<script lang="ts">
  /**
   * Leçon 10 : ReLU. Vers la droite, la somme pondérée d'un neurone caché ; vers le haut, ce qu'il envoie à la
   * couche suivante. Une somme négative donne 0, une somme positive passe telle quelle.
   */
  import type { Locale } from '../../../lessons/types';
  import Sketch from './Sketch.svelte';
  let { locale, alt }: { locale: Locale; ui: Record<string, number | string>; alt: string } = $props();
  const t = $derived((fr: string, en: string) => (locale === 'fr' ? fr : en));
  const X = (v: number) => 180 + v * 46;
  const Y = (v: number) => 150 - v * 46;
  const points = [-2, 2];
</script>

<Sketch height={236} {alt}>
  <path class="line" d={`M 24 ${Y(0)} H 340`} />
  <path class="line" d={`M ${X(0)} 18 V 172`} />
  <path class="line dash" d={`M ${X(-0.45)} ${Y(-0.45)} L ${X(0)} ${Y(0)}`} />
  <path class="relu" d={`M ${X(-3.3)} ${Y(0)} L ${X(0)} ${Y(0)} L ${X(2.8)} ${Y(2.8)}`} />
  {#each points as v (v)}
    <circle cx={X(v)} cy={Y(Math.max(v, 0))} r="5" class="point" />
  {/each}
  <text x={X(-2)} y={Y(0) - 12} class="mid strong">−2 → 0</text>
  <text x={X(2) - 14} y={Y(2) - 2} class="end strong">2 → 2</text>
  <text x="338" y={Y(0) + 18} class="end sum">{t('somme pondérée + biais →', 'weighted sum + bias →')}</text>
  <text x={X(0) - 8} y="28" class="end hid">{t('↑ sortie du neurone', '↑ output of the neuron')}</text>
  <text x="96" y="200" class="mid">{t('somme négative', 'negative sum')}</text>
  <text x="96" y="218" class="mid strong">{t('remplacée par 0', 'replaced by 0')}</text>
  <text x="266" y="200" class="mid">{t('somme positive', 'positive sum')}</text>
  <text x="266" y="218" class="mid strong">{t('gardée telle quelle', 'kept as it is')}</text>
</Sketch>

<style>
  .relu { fill: none; stroke: var(--violet); stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; }
  .point { fill: var(--violet); }
  .sum { font-size: 12px; }
  .hid { fill: var(--violet); font-weight: 700; font-size: 12px; }
</style>
