<script lang="ts">
  /** Le jeu de Turing, 1950 : un interrogateur, deux interlocuteurs qu'il ne voit pas, des échanges écrits. */
  import type { Locale } from '../../../lessons/types';
  import Sketch from './Sketch.svelte';
  let { locale, alt }: { locale: Locale; ui: Record<string, number | string>; alt: string } = $props();
  const t = $derived((fr: string, en: string) => (locale === 'fr' ? fr : en));
</script>

<Sketch height={196} {alt}>
  <circle cx="64" cy="58" r="13" fill="var(--texte)" /><path d="M42 106 C42 70 86 70 86 106 Z" fill="var(--texte)" />
  <text x="64" y="128" class="mid strong">{t("l'interrogateur", 'the interrogator')}</text>
  <path class="line dash" d="M150 16 V140" />
  <text x="64" y="148" class="mid">{t('ne voit personne', 'sees nobody')}</text>
  {#each ['A', 'B'] as name, k (name)}
    <path class="line" d={`M92 ${68 + k * 16} L222 ${47 + k * 60}`} />
    <rect x="177" y={46 + k * 49} width="22" height="14" rx="2" fill="var(--encre-2)" stroke="var(--pale)" stroke-width="1.5" /><path class="line" d={`M181 ${51 + k * 49} H195 M181 ${55 + k * 49} H191`} />
    <rect x="228" y={22 + k * 60} width="118" height="50" rx="8" fill="var(--encre-3)" stroke="var(--pale)" stroke-width="1.5" />
    <text x="250" y={53 + k * 60} class="strong">{name}</text><text x="322" y={53 + k * 60} class="end">?</text>
  {/each}
  <text x="188" y="84" class="mid">{t('par écrit', 'in writing')}</text>
  <text x="344" y="156" class="end">{t('un humain, une machine', 'a human, a machine')}</text>
  <text x="180" y="184" class="mid strong">{t('Lequel des deux est la machine ?', 'Which of the two is the machine?')}</text>
</Sketch>
