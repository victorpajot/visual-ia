<script lang="ts">
  /**
   * Legg et Hutter, 2007 : atteindre des buts dans un large éventail d'environnements. Deux agents, les mêmes
   * quatre environnements : Deep Blue ne réussit qu'aux échecs, l'agent que vise la définition réussit dans beaucoup.
   */
  import type { Locale } from '../../../lessons/types';
  import Sketch from './Sketch.svelte';
  let { locale, alt }: { locale: Locale; ui: Record<string, number | string>; alt: string } = $props();
  const t = $derived((fr: string, en: string) => (locale === 'fr' ? fr : en));
  const places = $derived([t('échecs', 'chess'), t('dames', 'checkers'), t('labyrinthe', 'maze'), t('dialogue', 'dialogue')]);
  const agents = $derived([
    { name: 'Deep Blue', what: t(' : réussit dans un seul environnement', ': succeeds in a single environment'), reached: [true, false, false, false] },
    { name: t('Un agent intelligent', 'An intelligent agent'), what: t(' : réussit dans beaucoup', ': succeeds in many'), reached: [true, true, true, true] },
  ]);
</script>

<Sketch height={212} {alt}>
  {#each agents as agent, r (agent.name)}
    <text x="10" y={26 + r * 102}><tspan class="who">{agent.name}</tspan>{agent.what}</text>
    {#each places as place, k (place)}
      <g transform={`translate(${8 + k * 88} ${38 + r * 102})`}>
        {#if agent.reached[k]}
          <rect width="80" height="50" rx="8" fill="none" stroke="var(--vert)" stroke-width="1.5" />
          <text x="40" y="20" class="mid strong">{place}</text>
          <path d="M 33 36 l 5 5 l 9 -10" fill="none" stroke="var(--vert)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
        {:else}
          <rect class="line dash" width="80" height="50" rx="8" />
          <text x="40" y="20" class="mid">{place}</text>
          <path d="M 35 31 l 10 10 m 0 -10 l -10 10" fill="none" stroke="var(--rouge)" stroke-width="2.2" stroke-linecap="round" />
        {/if}
      </g>
    {/each}
  {/each}
</Sketch>

<style>
  .who { fill: var(--texte); font-weight: 700; }
</style>
