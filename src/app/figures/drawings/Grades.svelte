<script lang="ts">
  /** Galton, 1869 : l'aptitude répartie autour d'une moyenne, comme la taille, et découpée en niveaux. */
  import type { Locale } from '../../../lessons/types';
  import Sketch from './Sketch.svelte';
  let { locale, alt }: { locale: Locale; ui: Record<string, number | string>; alt: string } = $props();
  const t = $derived((fr: string, en: string) => (locale === 'fr' ? fr : en));
  // Une unité d'écart fait 48 unités de dessin, autour de x = 180.
  const y = (z: number) => 124 - 96 * Math.exp((-z * z) / 2);
  const curve = (from: number, to: number) => Array.from({ length: 41 }, (_, k) => from + ((to - from) * k) / 40).map((z) => `${(180 + 48 * z).toFixed(1)} ${y(z).toFixed(1)}`).join(' L');
</script>

<Sketch height={184} {alt}>
  <path d={`M${curve(-3.4, 3.4)}`} fill="none" stroke="var(--ciel)" stroke-width="3" />
  {#each [-2, -1, 0, 1, 2] as z (z)}<path class="line" d={`M${180 + 48 * z} 124 V${y(z).toFixed(1)}`} stroke-opacity="0.6" />{/each}
  <path class="line" d="M16 124 H344" />
  <text x="180" y="146" class="mid strong">{t('la plupart des gens', 'most people')}</text>
  <text x="16" y="146">{t('peu', 'few')}</text>
  <text x="344" y="146" class="end">{t('peu', 'few')}</text>
  <path class="line" d="M92 168 H262 M254 162 L262 168 L254 174" />
  <text x="16" y="173">{t('aptitude', 'ability')}</text>
  <text x="344" y="173" class="end">{t('plus haute', 'higher')}</text>
</Sketch>
