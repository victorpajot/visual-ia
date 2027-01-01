<script lang="ts">
  /** Köhler, 1917 : un fruit hors de portée ; le chimpanzé empile des caisses pour l'atteindre (dessin de principe : le nombre de caisses est un exemple). */
  import type { Locale } from '../../../lessons/types';
  import Sketch from './Sketch.svelte';
  let { locale, alt }: { locale: Locale; ui: Record<string, number | string>; alt: string } = $props();
  const t = $derived((fr: string, en: string) => (locale === 'fr' ? fr : en));
</script>

<Sketch height={204} {alt}>
  <path class="line" d="M20 18 H340 M20 168 H340" />
  <!-- sans caisse : trop haut -->
  <path class="line" d="M90 18 V32" />
  <circle cx="90" cy="40" r="8" fill="var(--or)" />
  <circle cx="90" cy="112" r="9" fill="var(--texte)" />
  <path d="M90 121 V148 M90 148 L80 168 M90 148 L100 168 M90 128 L100 100 M90 128 L78 142" fill="none" stroke="var(--texte)" stroke-width="3" stroke-linecap="round" />
  <path d="M112 62 L124 74 M124 62 L112 74" stroke="var(--rouge)" stroke-width="3" />
  <text x="90" y="190" class="mid">{t('sans caisse : trop haut', 'no box: too high')}</text>
  <!-- des caisses empilées : le fruit est atteint -->
  <path class="line" d="M262 18 V32" />
  <circle cx="262" cy="40" r="8" fill="var(--or)" />
  <rect x="236" y="142" width="52" height="26" fill="var(--encre-3)" stroke="var(--ciel)" stroke-width="2" />
  <rect x="242" y="116" width="46" height="26" fill="var(--encre-3)" stroke="var(--ciel)" stroke-width="2" />
  <rect x="238" y="90" width="46" height="26" fill="var(--encre-3)" stroke="var(--ciel)" stroke-width="2" />
  <circle cx="262" cy="56" r="8" fill="var(--texte)" />
  <path d="M262 64 V78 M262 78 L255 90 M262 78 L269 90 M262 68 L268 46 M262 68 L252 76" fill="none" stroke="var(--texte)" stroke-width="3" stroke-linecap="round" />
  <path d="M296 58 L302 66 L314 50" fill="none" stroke="var(--vert)" stroke-width="3" />
  <text x="262" y="190" class="mid strong">{t('des caisses empilées', 'stacked boxes')}</text>
  <text x="40" y="44" class="mid">fruit</text>
</Sketch>
