<script lang="ts">
  /** Cattell, 1943 : deux intelligences, la fluide et la cristallisée. */
  import type { Locale } from '../../../lessons/types';
  import Sketch from './Sketch.svelte';
  let { locale, alt }: { locale: Locale; ui: Record<string, number | string>; alt: string } = $props();
  const t = $derived((fr: string, en: string) => (locale === 'fr' ? fr : en));
</script>

<Sketch height={150} {alt}>
  <!-- Fluide : une vague. -->
  <path d="M50 80 C50 46 70 20 100 20 C116 20 128 32 128 50 C123 40 112 36 104 42 C96 48 97 60 106 66 C114 71 124 73 134 73 V80 Z" fill="var(--ciel)" />
  <!-- Cristallisée : des cristaux à facettes. -->
  <path d="M268 12 L252 34 L254 80 H262 L261 38 Z" fill="var(--or)" fill-opacity="0.6" />
  <path d="M268 12 L261 38 L262 80 H276 L277 38 Z" fill="var(--or)" />
  <path d="M268 12 L284 34 L282 80 H276 L277 38 Z" fill="var(--or)" fill-opacity="0.8" />
  <path d="M240 48 L230 62 L232 80 H240 Z" fill="var(--or)" fill-opacity="0.6" />
  <path d="M240 48 L248 62 L247 80 H240 Z" fill="var(--or)" />
  <path d="M296 40 L288 54 L289 80 H296 Z" fill="var(--or)" />
  <path d="M296 40 L305 56 L304 80 H296 Z" fill="var(--or)" fill-opacity="0.75" />
  <path class="line" d="M180 22 V132" stroke-opacity="0.5" />
  <text x="92" y="106" class="mid strong">{t('fluide', 'fluid')}</text>
  <text x="92" y="126" class="mid">{t('relations nouvelles', 'new relations')}</text>
  <text x="268" y="106" class="mid strong">{t('cristallisée', 'crystallized')}</text>
  <text x="268" y="126" class="mid">{t('habitudes acquises', 'acquired habits')}</text>
</Sketch>
