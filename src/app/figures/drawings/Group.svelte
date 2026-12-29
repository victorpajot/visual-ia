<script lang="ts">
  /** Des estimations dispersées, dont le milieu tombe près de la vraie valeur (dessin de principe). */
  import type { Locale } from '../../../lessons/types';
  import Sketch from './Sketch.svelte';
  let { locale, alt }: { locale: Locale; ui: Record<string, number | string>; alt: string } = $props();
  const t = $derived((fr: string, en: string) => (locale === 'fr' ? fr : en));
  const guesses = [[34, 0], [58, 0], [84, 0], [102, 0], [118, 0], [130, 1], [142, 0], [152, 1], [160, 0], [172, 1], [176, 0], [186, 2], [192, 0], [206, 1], [214, 0], [232, 0], [248, 0], [270, 0], [296, 0], [318, 0], [336, 0]];
</script>

<Sketch height={166} {alt}>
  <path class="line" d="M16 112 H344" />
  {#each guesses as [x, row] (`${x},${row}`)}<circle cx={x} cy={102 - row * 15} r="6" fill={x === 176 ? 'var(--or)' : 'var(--ciel)'} opacity={x === 176 ? 1 : 0.65} />{/each}
  <path d="M168 40 V122" stroke="var(--texte)" stroke-width="2" />
  <text x="168" y="30" class="mid strong">{t('la vraie valeur', 'the true value')}</text>
  <circle cx="22" cy="143" r="6" fill="var(--ciel)" opacity="0.65" /><text x="34" y="147.5">{t('chaque réponse', 'each answer')}</text>
  <circle cx="186" cy="143" r="6" fill="var(--or)" /><text x="198" y="147.5">{t('celle du milieu', 'the middle one')}</text>
</Sketch>
