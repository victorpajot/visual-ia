<script lang="ts">
  /**
   * Le descripteur HOG de Dalal et Triggs (2005) : la photo est découpée en cases, et chaque case est décrite
   * par l'orientation de ses contours. Un classifieur linéaire reçoit cette description.
   */
  import type { Locale } from '../../../lessons/types';
  import Sketch from './Sketch.svelte';
  let { locale, alt }: { locale: Locale; ui: Record<string, number | string>; alt: string } = $props();
  const t = $derived((fr: string, en: string) => (locale === 'fr' ? fr : en));
  const CELL = 18;
  /** L'orientation du contour dans chaque case, en degrés ; rien là où la photo n'a pas de contour. */
  const angles: (number | null)[][] = [
    [null, null, null, null, null],
    [null, 45, 0, -45, null],
    [null, 0, null, 0, null],
    [null, 90, null, 90, null],
    [null, 90, null, 90, null],
    [null, 90, 0, 90, null],
    [null, 100, 90, 80, null],
    [null, 100, 90, 80, null],
  ];
  const cells = angles.flatMap((row, r) => row.map((angle, c) => ({ x: c * CELL, y: r * CELL, angle })));
</script>

{#snippet person()}
  <circle cx="45" cy="28" r="9" />
  <rect x="33" y="40" width="24" height="52" rx="6" />
  <path d="M 39 92 L 34 140 M 51 92 L 56 140" stroke-width="9" stroke-linecap="round" />
{/snippet}

<Sketch height={204} {alt}>
  <g transform="translate(14 14)">
    <rect width="90" height="144" rx="6" fill="var(--surface-2)" stroke="var(--border)" />
    <g fill="var(--pale)" stroke="var(--pale)" stroke-width="0">{@render person()}</g>
  </g>
  <text x="59" y="178" class="mid">{t('une photo', 'a photo')}</text>
  <path class="line" d="M 110 86 h 18 m -7 -5 l 7 5 l -7 5" stroke-linecap="round" stroke-linejoin="round" />
  <g transform="translate(134 14)">
    <rect width="90" height="144" fill="var(--surface-2)" stroke="var(--border)" />
    {#each cells as cell, k (k)}
      <rect x={cell.x} y={cell.y} width={CELL} height={CELL} fill="none" stroke="var(--border)" stroke-width="0.6" />
      {#if cell.angle === null}
        <circle cx={cell.x + CELL / 2} cy={cell.y + CELL / 2} r="1.2" fill="var(--sourd)" opacity="0.6" />
      {:else}
        <path d="M -6 0 H 6" transform={`translate(${cell.x + CELL / 2} ${cell.y + CELL / 2}) rotate(${-cell.angle})`} stroke="var(--ciel)" stroke-width="2.4" stroke-linecap="round" />
      {/if}
    {/each}
  </g>
  <text x="179" y="178" class="mid feature">{t('dans chaque case,', 'in each cell,')}</text>
  <text x="179" y="195" class="mid feature">{t('l’orientation du contour', 'the orientation of the contour')}</text>
  <path class="line" d="M 230 86 h 18 m -7 -5 l 7 5 l -7 5" stroke-linecap="round" stroke-linejoin="round" />
  <rect x="254" y="56" width="94" height="60" rx="10" fill="var(--surface-2)" stroke="var(--or)" stroke-width="1.5" />
  <text x="301" y="82" class="mid weights">{t('classifieur', 'linear')}</text>
  <text x="301" y="100" class="mid weights">{t('linéaire', 'classifier')}</text>
  <path class="line" d="M 301 122 v 16 m -5 -7 l 5 7 l 5 -7" stroke-linecap="round" stroke-linejoin="round" />
  <text x="301" y="158" class="mid strong out">{t('piéton ou non', 'pedestrian or not')}</text>
</Sketch>

<style>
  .feature { fill: var(--ciel); font-weight: 700; }
  .weights { fill: var(--or); font-weight: 700; }
  .out { fill: var(--vert); }
</style>
