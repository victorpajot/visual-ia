<script lang="ts">
  /** Mitchell, 2024 : pas une quantité sur une seule échelle ; chez l'humain, le corps, les émotions et la vie avec les autres comptent. */
  import type { Locale } from '../../../lessons/types';
  import Sketch from './Sketch.svelte';
  let { locale, alt }: { locale: Locale; ui: Record<string, number | string>; alt: string } = $props();
  const t = $derived((fr: string, en: string) => (locale === 'fr' ? fr : en));
  const parts = $derived([t('le corps', 'the body'), t('les émotions', 'emotions'), t('les autres', 'other people')]);
</script>

<Sketch height={176} {alt}>
  <text x="180" y="24" class="mid strong">{t('Une seule échelle ?', 'A single scale?')}</text>
  <path class="line" d="M30 50 H330 M322 44 L330 50 L322 56" />
  {#each [0, 1, 2, 3, 4, 5] as k (k)}<path class="line" d={`M${42 + k * 52} 44 V56`} />{/each}
  <text x="30" y="74">{t('moins', 'less')}</text><text x="330" y="74" class="end">{t('plus', 'more')}</text>
  <text x="180" y="104" class="mid">{t("Chez l'humain, elle tient aussi à :", 'In humans, it also relies on:')}</text>
  {#each parts as name, k (name)}
    <circle cx={66 + k * 114} cy="130" r="12" fill="var(--ciel)" /><text x={66 + k * 114} y="164" class="mid strong">{name}</text>
  {/each}
</Sketch>
