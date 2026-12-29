<script lang="ts">
  /** Les niveaux de Morris et ses collègues, tels que publiés en 2023. */
  import type { Locale } from '../../../lessons/types';
  import Sketch from './Sketch.svelte';
  let { locale, alt }: { locale: Locale; ui: Record<string, number | string>; alt: string } = $props();
  const t = $derived((fr: string, en: string) => (locale === 'fr' ? fr : en));
  const levels = $derived([t('surhumain', 'superhuman'), t('exceptionnel', 'exceptional'), 'expert', t('compétent', 'competent'), t('émergent', 'emerging')]);
</script>

<Sketch height={252} {alt}>
  <text x="161" y="24" class="mid strong">{t('une tâche', 'one task')}</text><text x="284" y="24" class="mid strong">{t('un large éventail', 'a wide range')}</text>
  {#each levels as level, k (level)}
    <text x="90" y={59 + k * 38} class="end">{level}</text>
    <rect x="102" y={38 + k * 38} width="118" height="32" rx="6" fill="var(--ciel)" />
  {/each}
  <rect class="line dash" x="226" y="38" width="118" height="146" rx="6" /><rect x="226" y="190" width="118" height="32" rx="6" fill="var(--ciel)" />
  {#each ['AlphaFold', 'Deep Blue', 'Imagen', 'Siri', 'SHRDLU'] as name, k (name)}<text x="161" y={59 + k * 38} class="mid on">{name}</text>{/each}
  <text x="285" y="211" class="mid on">ChatGPT</text>
  <text x="285" y="116" class="mid">{t('pas encore atteint', 'not reached yet')}</text>
  <text x="344" y="242" class="end">{t('classement publié en 2023', 'ranking published in 2023')}</text>
</Sketch>

<style>
  text.on { fill: var(--encre) !important; font-weight: 700 !important; }
</style>
