<script lang="ts">
  /** Le test du miroir (Gallup, 1970) : une marque rouge, visible seulement dans le miroir ; le chimpanzé y porte la main, sur son propre visage. */
  import type { Locale } from '../../../lessons/types';
  import Sketch from './Sketch.svelte';
  let { locale, alt }: { locale: Locale; ui: Record<string, number | string>; alt: string } = $props();
  const t = $derived((fr: string, en: string) => (locale === 'fr' ? fr : en));
</script>

<Sketch height={206} {alt}>
  <text x="92" y="22" class="mid">{t('le chimpanzé', 'the chimpanzee')}</text>
  <text x="270" y="22" class="mid">{t('le miroir', 'the mirror')}</text>
  <!-- le chimpanzé, de face -->
  <circle class="line" cx="58" cy="88" r="9" /><circle class="line" cx="126" cy="88" r="9" />
  <circle cx="92" cy="92" r="34" fill="var(--encre-3)" stroke="var(--pale)" stroke-width="1.5" />
  <circle cx="81" cy="88" r="3" fill="var(--texte)" /><circle cx="103" cy="88" r="3" fill="var(--texte)" />
  <path class="line" d="M82 108 Q92 114 102 108" />
  <ellipse cx="105" cy="74" rx="8" ry="4.5" fill="var(--rouge)" />
  <!-- la main qui va à la marque -->
  <path d="M150 150 C150 110 132 84 116 77 M124 74 L115 77 L121 85" fill="none" stroke="var(--vert)" stroke-width="3" />
  <!-- le miroir et le reflet -->
  <rect x="218" y="34" width="104" height="118" rx="6" fill="color-mix(in srgb, var(--ciel) 14%, transparent)" stroke="var(--ciel)" stroke-width="2" />
  <circle cx="270" cy="94" r="28" fill="none" stroke="var(--pale)" stroke-width="1.5" />
  <circle cx="261" cy="90" r="2.5" fill="var(--texte)" /><circle cx="279" cy="90" r="2.5" fill="var(--texte)" />
  <ellipse cx="259" cy="79" rx="7" ry="4" fill="var(--rouge)" />
  <text x="180" y="178" class="mid strong">{t('il porte la main à la marque, sur son visage', 'it brings its hand to the mark, on its face')}</text>
  <text x="180" y="196" class="mid">{t('la marque ne se voit que dans le miroir', 'the mark can be seen in the mirror only')}</text>
</Sketch>
