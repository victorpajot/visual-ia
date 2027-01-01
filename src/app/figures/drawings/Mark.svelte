<script lang="ts">
  /**
   * Le Mark I Perceptron, présenté en public le 23 juin 1960 : une grille de 20 × 20 cellules photoélectriques,
   * des poids gardés dans des potentiomètres que tournent des moteurs électriques, puis la réponse.
   */
  import type { Locale } from '../../../lessons/types';
  import Sketch from './Sketch.svelte';
  let { locale, alt }: { locale: Locale; ui: Record<string, number | string>; alt: string } = $props();
  const t = $derived((fr: string, en: string) => (locale === 'fr' ? fr : en));
  const cells = Array.from({ length: 400 }, (_, k) => ({ x: (k % 20) * 4.6, y: Math.floor(k / 20) * 4.6 }));
  const knobs = [0, 1, 2];
</script>

<Sketch height={196} {alt}>
  <g transform="translate(14 22)">
    {#each cells as cell, k (k)}<rect x={cell.x} y={cell.y} width="3.8" height="3.8" fill="var(--ciel)" opacity="0.8" />{/each}
  </g>
  <text x="60" y="134" class="mid eye">{t('400 cellules', '400 photocells')}</text>
  <text x="60" y="152" class="mid">{t('photoélectriques', 'in a grid')}</text>
  <text x="60" y="170" class="mid">{t('grille de 20 × 20', 'of 20 × 20')}</text>
  <path class="line" d="M 116 68 h 30 m -8 -5 l 8 5 l -8 5" stroke-linecap="round" stroke-linejoin="round" />
  <rect x="152" y="22" width="112" height="92" rx="10" fill="var(--surface-2)" stroke="var(--or)" stroke-width="1.5" />
  {#each knobs as k (k)}
    <g transform={`translate(${176 + k * 32} 68)`}>
      <circle r="11" fill="none" stroke="var(--or)" stroke-width="1.8" />
      <path d={`M 0 0 L ${[-6, 2, 7][k]} ${[-7, -9, -5][k]}`} stroke="var(--or)" stroke-width="2" stroke-linecap="round" />
    </g>
  {/each}
  <text x="208" y="134" class="mid knob">{t('poids', 'weights')}</text>
  <text x="208" y="152" class="mid">{t('des potentiomètres,', 'potentiometers,')}</text>
  <text x="208" y="170" class="mid">{t('tournés par des moteurs', 'turned by motors')}</text>
  <path class="line" d="M 270 68 h 30 m -8 -5 l 8 5 l -8 5" stroke-linecap="round" stroke-linejoin="round" />
  <text x="328" y="74" class="mid strong out">{t('réponse', 'answer')}</text>
</Sketch>

<style>
  .eye { fill: var(--ciel); font-weight: 700; }
  .knob { fill: var(--or); font-weight: 700; }
  .out { fill: var(--vert); }
</style>
