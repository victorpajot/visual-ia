<script lang="ts">
  /** Spearman, 1904 : les résultats dans plusieurs matières varient ensemble, d'où une capacité générale, g. */
  import type { Locale } from '../../../lessons/types';
  import Sketch from './Sketch.svelte';
  let { locale, alt }: { locale: Locale; ui: Record<string, number | string>; alt: string } = $props();
  const t = $derived((fr: string, en: string) => (locale === 'fr' ? fr : en));
  const subjects = $derived([t('lettres classiques', 'classics'), t('français', 'French'), t('anglais', 'English'), t('mathématiques', 'mathematics')]);
</script>

<Sketch height={196} {alt}>
  {#each subjects as name, k (name)}
    <path class="line" d={`M158 ${37 + k * 36} L246 91`} />
    <rect x="14" y={20 + k * 36} width="144" height="34" rx="6" fill="var(--encre-3)" stroke="var(--pale)" stroke-width="1.5" />
    <text x="86" y={41.5 + k * 36} class="mid strong">{name}</text>
  {/each}
  <circle cx="280" cy="91" r="34" fill="var(--ciel)" />
  <text x="280" y="99" class="mid on">g</text>
  <text x="280" y="148" class="mid strong">{t('une capacité', 'one general')}</text>
  <text x="280" y="166" class="mid strong">{t('générale', 'ability')}</text>
  <text x="14" y="184">{t('des résultats qui varient ensemble', 'results that vary together')}</text>
</Sketch>

<style>
  text.on { fill: var(--encre) !important; font: italic 700 24px var(--font) !important; }
</style>
