<script lang="ts">
  /** Mencius : quatre « pousses » mènent à quatre vertus ; la sagesse (zhi) part du sentiment d'approuver ou de désapprouver. */
  import type { Locale } from '../../../lessons/types';
  import Sketch from './Sketch.svelte';
  let { locale, alt }: { locale: Locale; ui: Record<string, number | string>; alt: string } = $props();
  const t = $derived((fr: string, en: string) => (locale === 'fr' ? fr : en));
  const sprouts = $derived([
    { x: 48, name: t('bienveillance', 'benevolence'), word: 'ren' },
    { x: 144, name: t('droiture', 'righteousness'), word: 'yi' },
    { x: 232, name: t('rites', 'propriety'), word: 'li' },
    { x: 310, name: t('sagesse', 'wisdom'), word: 'zhi', main: true },
  ]);
</script>

<Sketch height={194} {alt}>
  <text x="180" y="24" class="mid">{t('quatre pousses, quatre vertus', 'four sprouts, four virtues')}</text>
  <path class="line" d="M24 104 H336" />
  {#each sprouts as s (s.word)}
    {const color = $derived(s.main ? 'var(--or)' : 'var(--ciel)')}
    <path d="M{s.x} 104 V72" fill="none" stroke={color} stroke-width="2.5" stroke-linecap="round" />
    <path d="M{s.x} 84 q-14 -4 -16 -20 q14 2 16 20 Z" fill={color} opacity={s.main ? 1 : 0.7} />
    <path d="M{s.x} 76 q14 -4 16 -20 q-14 2 -16 20 Z" fill={color} opacity={s.main ? 1 : 0.7} />
    <text x={s.x} y="126" class={['mid', s.main && 'strong']}>{s.name}</text>
    <text x={s.x} y="143" class="mid">{s.word}</text>
  {/each}
  <text x="180" y="178" class="mid strong">{t('la sagesse : approuver ou désapprouver', 'wisdom: approving or disapproving')}</text>
</Sketch>
