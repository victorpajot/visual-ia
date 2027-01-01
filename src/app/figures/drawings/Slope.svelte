<script lang="ts">
  /**
   * Leçon 8 : la loss pour chaque poids (biais à 0), et le gradient en deux endroits. À gauche du creux la
   * courbe descend, le gradient est négatif, il faut augmenter le poids ; à droite elle monte, c'est l'inverse.
   */
  import { lossOf } from '../../../engine/loss';
  import { gradientOf } from '../../../engine/gradient';
  import type { Locale } from '../../../lessons/types';
  import Sketch from './Sketch.svelte';
  let { locale, alt }: { locale: Locale; ui: Record<string, number | string>; alt: string } = $props();
  const t = $derived((fr: string, en: string) => (locale === 'fr' ? fr : en));

  const FROM = 0.3;
  const TO = 2.6;
  const X = (weight: number) => 30 + ((weight - FROM) / (TO - FROM)) * 300;
  const Y = (loss: number) => 170 - ((loss - 0.08) / 0.2) * 120;
  const at = (weight: number) => lossOf({ weight, bias: 0 });
  const curve = Array.from({ length: 47 }, (_, k) => FROM + (k * (TO - FROM)) / 46).map((w, k) => `${k ? 'L' : 'M'} ${X(w).toFixed(1)} ${Y(at(w)).toFixed(1)}`).join(' ');
  /** La tangente en un poids : un segment de part et d'autre, de pente égale au gradient. */
  const tangent = (weight: number) => {
    const g = gradientOf({ weight, bias: 0 }).weight;
    const half = 0.32;
    return `M ${X(weight - half)} ${Y(at(weight) - g * half)} L ${X(weight + half)} ${Y(at(weight) + g * half)}`;
  };
  const LEFT = 0.75;
  const RIGHT = 2.2;
</script>

<Sketch height={252} {alt}>
  <text x="346" y="22" class="end loss">{t('loss', 'loss')}</text>
  <path d={curve} class="curve" />
  <path d={tangent(LEFT)} class="tangent" />
  <path d={tangent(RIGHT)} class="tangent" />
  <circle cx={X(LEFT)} cy={Y(at(LEFT))} r="5" class="point" />
  <circle cx={X(RIGHT)} cy={Y(at(RIGHT))} r="5" class="point" />
  <path class="line dash" d={`M ${X(LEFT)} ${Y(at(LEFT)) + 9} V 186`} />
  <path class="line dash" d={`M ${X(RIGHT)} ${Y(at(RIGHT)) + 9} V 186`} />
  <path class="line" d="M 24 186 H 340" />

  <text x="92" y="206" class="mid grad">{t('gradient négatif', 'negative gradient')}</text>
  <text x="92" y="224" class="mid">{t('la courbe descend', 'the curve goes down')}</text>
  <text x="92" y="242" class="mid weight">{t('augmenter le poids →', 'raise the weight →')}</text>

  <text x="268" y="206" class="mid grad">{t('gradient positif', 'positive gradient')}</text>
  <text x="268" y="224" class="mid">{t('la courbe monte', 'the curve goes up')}</text>
  <text x="268" y="242" class="mid weight">{t('← baisser le poids', '← lower the weight')}</text>
</Sketch>

<style>
  .curve { fill: none; stroke: var(--rouge); stroke-width: 2.2; }
  .tangent { fill: none; stroke: var(--orange); stroke-width: 3; stroke-linecap: round; }
  .point { fill: var(--orange); }
  .loss { fill: var(--rouge); font-weight: 700; }
  .grad { fill: var(--orange); font-weight: 700; }
  .weight { fill: var(--or); font-weight: 700; font-size: 12px; }
</style>
