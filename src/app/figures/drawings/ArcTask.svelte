<script lang="ts">
  /** Une tâche dans l'esprit d'ARC (Chollet, 2019), inventée pour cette leçon : deux exemples montrent une règle, la troisième grille est à compléter. */
  import type { Locale } from '../../../lessons/types';
  import Sketch from './Sketch.svelte';
  let { locale, alt }: { locale: Locale; ui: Record<string, number | string>; alt: string } = $props();
  const t = $derived((fr: string, en: string) => (locale === 'fr' ? fr : en));
  type Grid = number[][];
  const fill = (row: number, from: number): Grid => [0, 1, 2].map((r) => [0, 1, 2].map((c) => (r === row && c >= from ? 1 : 0)));
  const one = (row: number, col: number): Grid => [0, 1, 2].map((r) => [0, 1, 2].map((c) => (r === row && c === col ? 1 : 0)));
  const rows = $derived([
    [t('exemple', 'example'), one(0, 0), fill(0, 0)],
    [t('exemple', 'example'), one(2, 1), fill(2, 1)],
    [t('à toi', 'your turn'), one(1, 0), null],
  ] as [string, Grid, Grid | null][]);
</script>

{#snippet grid(cells: Grid | null, x: number, y: number)}
  {#each [0, 1, 2] as r (r)}{#each [0, 1, 2] as c (c)}
    <rect x={x + c * 16} y={y + r * 16} width="15" height="15" rx="2" fill={cells?.[r][c] ? 'var(--ciel)' : 'var(--encre-3)'} stroke="var(--trait)" stroke-width="1" />
  {/each}{/each}
{/snippet}

<Sketch height={232} {alt}>
  <text x="142" y="22" class="mid">{t('avant', 'before')}</text><text x="252" y="22" class="mid">{t('après', 'after')}</text>
  {#each rows as [label, before, after], k (k)}
    <text x="100" y={59 + k * 62} class={['end', { strong: !after }]}>{label}</text>
    {@render grid(before, 118, 32 + k * 62)}
    <path class="line" d={`M178 ${55 + k * 62} H212 M205 ${49 + k * 62} L212 ${55 + k * 62} L205 ${61 + k * 62}`} />
    {@render grid(after, 228, 32 + k * 62)}
    {#if !after}<text x="252" y={61 + k * 62} class="mid strong">?</text>{/if}
  {/each}
  <text x="180" y="220" class="mid">{t('Trouver la règle, puis l’appliquer.', 'Find the rule, then apply it.')}</text>
</Sketch>
