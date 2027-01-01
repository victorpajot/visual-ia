<script lang="ts">
  /**
   * Hebb, 1949 : quand un neurone participe de façon répétée à l'activation d'un autre, la connexion entre les
   * deux devient plus efficace. Deux lignes : avant (trait fin), après (trait épais).
   */
  import type { Locale } from '../../../lessons/types';
  import Sketch from './Sketch.svelte';
  let { locale, alt }: { locale: Locale; ui: Record<string, number | string>; alt: string } = $props();
  const t = $derived((fr: string, en: string) => (locale === 'fr' ? fr : en));
  const rows = $derived([
    { when: t('Avant', 'Before'), what: t('connexion faible', 'weak connection'), width: 1.5 },
    { when: t('Après', 'After'), what: t('connexion renforcée', 'stronger connection'), width: 6 },
  ]);
</script>

<Sketch height={190} {alt}>
  {#each rows as row, k (row.when)}
    <g transform={`translate(0 ${k * 80})`}>
      <text x="10" y="24" class="strong">{row.when}</text>
      <rect x="20" y="36" width="88" height="36" rx="9" fill="var(--surface-2)" stroke="var(--pale)" stroke-width="1.4" />
      <text x="64" y="59" class="mid strong">{t('neurone A', 'neuron A')}</text>
      <path d="M 108 54 H 242" fill="none" stroke="var(--or)" stroke-width={row.width} stroke-linecap="round" />
      <path d="M 234 46 l 10 8 l -10 8" fill="none" stroke="var(--or)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
      <text x="176" y="40" class="mid link">{row.what}</text>
      <rect x="252" y="36" width="88" height="36" rx="9" fill="var(--surface-2)" stroke="var(--pale)" stroke-width="1.4" />
      <text x="296" y="59" class="mid strong">{t('neurone B', 'neuron B')}</text>
    </g>
  {/each}
  <text x="180" y="178" class="mid">{t('Entre les deux : A a souvent participé à l’activation de B', 'In between: A often took part in firing B')}</text>
</Sketch>

<style>
  .link { fill: var(--or); font-weight: 700; font-size: 12px; }
</style>
