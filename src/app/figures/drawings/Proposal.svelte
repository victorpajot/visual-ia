<script lang="ts">
  /** La proposition de Dartmouth, datée du 31 août 1955 : le premier texte à employer « artificial intelligence ». */
  import type { Locale } from '../../../lessons/types';
  import Sketch from './Sketch.svelte';
  let { locale, alt }: { locale: Locale; ui: Record<string, number | string>; alt: string } = $props();
  const t = $derived((fr: string, en: string) => (locale === 'fr' ? fr : en));
</script>

<Sketch height={186} {alt}>
  <rect x="70" y="12" width="220" height="138" rx="6" fill="var(--encre-3)" stroke="var(--pale)" stroke-width="1.5" />
  <text x="180" y="36" class="mid">{t('31 août 1955', '31 August 1955')}</text>
  <rect x="92" y="48" width="176" height="30" rx="5" fill="color-mix(in srgb, var(--or) 18%, transparent)" stroke="var(--or)" stroke-width="1.5" />
  <text x="180" y="68" class="mid strong">artificial intelligence</text>
  <path class="line" d="M92 92 H268" />
  <text x="180" y="114" class="mid">McCarthy · Minsky</text>
  <text x="180" y="134" class="mid">Rochester · Shannon</text>
  <text x="180" y="174" class="mid strong">{t("un atelier pour l'été 1956, à Dartmouth", 'a workshop for the summer of 1956, at Dartmouth')}</text>
</Sketch>
