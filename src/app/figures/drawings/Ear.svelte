<script lang="ts">
  /** En akkadien, « uznu » : l'oreille et la sagesse, un même mot (Panayotov, 2026). */
  import type { Locale } from '../../../lessons/types';
  import Sketch from './Sketch.svelte';
  let { locale, alt }: { locale: Locale; ui: Record<string, number | string>; alt: string } = $props();
  const t = $derived((fr: string, en: string) => (locale === 'fr' ? fr : en));
</script>

<Sketch height={196} {alt}>
  <rect x="136" y="14" width="88" height="34" rx="8" fill="var(--encre-3)" stroke="var(--or)" stroke-width="2" />
  <text x="180" y="36" class="mid strong">uznu</text>
  <path class="line" d="M158 48 L98 78" />
  <path class="line" d="M202 48 L262 78" />
  <!-- l'oreille -->
  <path d="M82 128 C66 104 78 84 96 88 C112 92 112 110 102 118 C96 122 98 132 90 134" fill="none" stroke="var(--ciel)" stroke-width="2.5" stroke-linecap="round" />
  <path d="M88 116 C82 106 86 98 94 100" fill="none" stroke="var(--ciel)" stroke-width="2" stroke-linecap="round" />
  <text x="90" y="158" class="mid">{t("l'oreille", 'the ear')}</text>
  <path class="line dash" d="M120 108 H238" />
  <!-- la sagesse -->
  <circle cx="262" cy="108" r="17" fill="var(--or)" />
  <text x="262" y="158" class="mid strong">{t('la sagesse', 'wisdom')}</text>
  <text x="180" y="184" class="mid">{t('« l’oreille large » : intelligent', '“large of ear”: intelligent')}</text>
</Sketch>
