<script lang="ts">
  /** Woolley, 2010 : à QI égal, le groupe où la parole est partagée réussit mieux les épreuves (dessin de principe). */
  import type { Locale } from '../../../lessons/types';
  import Sketch from './Sketch.svelte';
  let { locale, alt }: { locale: Locale; ui: Record<string, number | string>; alt: string } = $props();
  const t = $derived((fr: string, en: string) => (locale === 'fr' ? fr : en));
  const groups = [[31, [58, 8, 8, 8]], [211, [20, 20, 20, 20]]] as [number, number[]][];
</script>

<Sketch height={160} {alt}>
  <text x="180" y="24" class="mid">{t('temps de parole de chaque membre', 'speaking time of each member')}</text>
  <path class="line" d="M180 38 V146" stroke-opacity="0.5" />
  {#each groups as [x, bars] (x)}
    <path class="line" d={`M${x - 11} 104 H${x + 129}`} />
    {#each bars as h, k (k)}<rect x={x + k * 32} y={104 - h} width="22" height={h} rx="3" fill="var(--ciel)" />{/each}
  {/each}
  <text x="90" y="126" class="mid">{t('une personne parle', 'one person talks')}</text>
  <text x="270" y="126" class="mid">{t('la parole est partagée', 'speaking time is shared')}</text>
  <text x="270" y="146" class="mid strong">{t('le groupe réussit mieux', 'the group does better')}</text>
</Sketch>
