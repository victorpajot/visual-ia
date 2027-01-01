<script lang="ts">
  /**
   * Un neurone du cerveau, tel que Cajal l'a décrit : des dendrites, un corps cellulaire, un axone, et un sens
   * privilégié pour le signal. Les couleurs sont celles des entrées et de la sortie du neurone artificiel.
   */
  import type { Locale } from '../../../lessons/types';
  import Sketch from './Sketch.svelte';
  let { locale, alt }: { locale: Locale; ui: Record<string, number | string>; alt: string } = $props();
  const t = $derived((fr: string, en: string) => (locale === 'fr' ? fr : en));
</script>

<Sketch height={170} {alt}>
  <!-- Les dendrites : des branches qui arrivent au corps de la cellule. -->
  <g fill="none" stroke="var(--ciel)" stroke-width="2.2" stroke-linecap="round">
    <path d="M 108 86 C 84 74 70 58 44 50 M 70 60 C 62 48 52 40 38 30 M 60 55 C 50 58 40 58 24 60" />
    <path d="M 106 92 C 80 92 62 96 30 92 M 64 94 C 54 100 44 102 28 110" />
    <path d="M 108 98 C 88 110 74 124 50 134 M 74 122 C 66 132 58 138 42 146" />
  </g>
  <!-- Le corps cellulaire. -->
  <path d="M 104 80 C 118 66 146 68 154 84 C 160 96 150 112 132 112 C 116 112 100 102 104 80 Z" fill="var(--surface-2)" stroke="var(--pale)" stroke-width="1.8" />
  <circle cx="130" cy="90" r="7" fill="none" stroke="var(--pale)" stroke-width="1.4" />
  <!-- L'axone et ses terminaisons. -->
  <g fill="none" stroke="var(--vert)" stroke-width="2.4" stroke-linecap="round">
    <path d="M 154 90 C 200 84 250 96 300 90" />
    <path d="M 300 90 C 312 84 322 78 336 72 M 300 90 C 314 90 324 92 340 92 M 300 90 C 312 98 322 104 334 112" />
  </g>
  <text x="34" y="20" class="in">dendrites</text>
  <text x="130" y="56" class="mid strong">{t('corps cellulaire', 'cell body')}</text>
  <text x="240" y="74" class="mid out">{t('axone', 'axon')}</text>
  <path d="M 176 136 h 110 m -8 -5 l 8 5 l -8 5" fill="none" stroke="var(--pale)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
  <text x="231" y="158" class="mid">{t('sens du signal', 'direction of the signal')}</text>
</Sketch>

<style>
  .in { fill: var(--ciel); font-weight: 700; }
  .out { fill: var(--vert); font-weight: 700; }
</style>
