<script lang="ts">
  /** Le test du cylindre (MacLean et al., 2014), vu de dessus. */
  import type { Locale } from '../../../lessons/types';
  import Sketch from './Sketch.svelte';
  let { locale, alt }: { locale: Locale; ui: Record<string, number | string>; alt: string } = $props();
  const t = $derived((fr: string, en: string) => (locale === 'fr' ? fr : en));
</script>

<Sketch height={196} {alt}>
  <rect x="150" y="36" width="70" height="118" rx="4" fill="color-mix(in srgb, var(--ciel) 14%, transparent)" />
  <path d="M150 36 V154 M220 36 V154" stroke="var(--ciel)" stroke-width="3" />
  <circle cx="185" cy="95" r="9" fill="var(--or)" />
  <text x="234" y="90" class="strong">{t('nourriture', 'food')}</text><text x="234" y="107">{t('visible à travers', 'seen through')}</text>
  <circle cx="34" cy="95" r="12" fill="var(--texte)" />
  <path d="M52 95 H138 M130 89 L138 95 L130 101" fill="none" stroke="var(--rouge)" stroke-width="3" />
  <path d="M42 80 C70 10 185 -14 185 74 M179 66 L185 74 L191 66" fill="none" stroke="var(--vert)" stroke-width="3" />
  <text x="94" y="118" class="mid">{t('tout droit', 'straight')}</text>
  <text x="196" y="24">{t('par le côté ouvert', 'by the open side')}</text>
  <text x="34" y="124" class="mid">animal</text>
  <text x="185" y="180" class="mid">{t('cylindre transparent, vu de dessus', 'transparent cylinder, seen from above')}</text>
</Sketch>
