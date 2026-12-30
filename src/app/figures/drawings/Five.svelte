<script lang="ts">
  /** Aristote, Éthique à Nicomaque, livre VI : cinq dispositions distinctes qui mènent au vrai. */
  import type { Locale } from '../../../lessons/types';
  import Sketch from './Sketch.svelte';
  let { locale, alt }: { locale: Locale; ui: Record<string, number | string>; alt: string } = $props();
  const t = $derived((fr: string, en: string) => (locale === 'fr' ? fr : en));
  const tiles = $derived([
    [10, 12, 108, 'technè', t('savoir-faire', 'craft')],
    [126, 12, 108, 'epistèmè', t('science', 'knowledge')],
    [242, 12, 108, 'sophia', t('sagesse', 'wisdom')],
    [10, 78, 166, 'phronèsis', t('sagesse pratique', 'practical wisdom')],
    [184, 78, 166, 'noûs', t('saisie des principes', 'grasp of principles')],
  ] as [number, number, number, string, string][]);
</script>

<Sketch height={144} {alt}>
  {#each tiles as [x, y, w, greek, name] (greek)}
    <rect {x} {y} width={w} height="56" rx="6" fill="var(--encre-3)" stroke="var(--pale)" stroke-width="1.5" />
    <text x={x + w / 2} y={y + 24} class="mid greek">{greek}</text>
    <text x={x + w / 2} y={y + 44} class="mid strong">{name}</text>
  {/each}
</Sketch>

<style>
  text.greek { font-style: italic; }
</style>
