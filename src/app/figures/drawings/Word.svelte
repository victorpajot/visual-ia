<script lang="ts">
  /** Inter et legere : prendre une chose parmi d’autres. */
  import type { Locale } from '../../../lessons/types';
  import Sketch from './Sketch.svelte';
  let { locale, alt }: { locale: Locale; ui: Record<string, number | string>; alt: string } = $props();
  const t = $derived((fr: string, en: string) => (locale === 'fr' ? fr : en));
</script>

<Sketch height={160} {alt}>
  {#each [60, 100, 140, 180, 220, 260, 300] as x (x)}
    {#if x === 220}
      <circle class="line dash" cx={x} cy="108" r="13" />
      <path class="line" d="M220 92 V62" />
      <circle cx={x} cy="42" r="13" fill="var(--or)" />
    {:else}
      <circle cx={x} cy="108" r="13" fill="var(--trait)" />
    {/if}
  {/each}
  <text x="244" y="38" class="strong">legere</text>
  <text x="244" y="55">{t('choisir', 'to choose')}</text>
  <text x="180" y="146" class="mid"><tspan font-weight="700" fill="var(--texte)">inter</tspan>&nbsp; {t('entre', 'between')}</text>
</Sketch>
