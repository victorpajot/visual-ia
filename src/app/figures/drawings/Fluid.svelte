<script lang="ts">
  /** Cattell, 1943 : deux intelligences, la fluide et la cristallisée. */
  import type { Locale } from '../../../lessons/types';
  import Sketch from './Sketch.svelte';
  let { locale, alt }: { locale: Locale; ui: Record<string, number | string>; alt: string } = $props();
  const t = $derived((fr: string, en: string) => (locale === 'fr' ? fr : en));
</script>

<Sketch height={150} {alt}>
  <circle cx="92" cy="50" r="28" fill="var(--ciel)" />
  <circle cx="268" cy="50" r="28" fill="var(--or)" />
  <path class="line" d="M180 22 V132" stroke-opacity="0.5" />
  <text x="92" y="106" class="mid strong">{t('fluide', 'fluid')}</text>
  <text x="92" y="126" class="mid">{t('relations nouvelles', 'new relations')}</text>
  <text x="268" y="106" class="mid strong">{t('cristallisée', 'crystallized')}</text>
  <text x="268" y="126" class="mid">{t('habitudes acquises', 'acquired habits')}</text>
</Sketch>
