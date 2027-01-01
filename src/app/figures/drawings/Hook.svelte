<script lang="ts">
  /** Betty (Weir, Chappell, Kacelnik, 2002) : un petit seau au fond d'un tube ; le fil droit ne le remonte pas, le fil plié en crochet le remonte. */
  import type { Locale } from '../../../lessons/types';
  import Sketch from './Sketch.svelte';
  let { locale, alt }: { locale: Locale; ui: Record<string, number | string>; alt: string } = $props();
  const t = $derived((fr: string, en: string) => (locale === 'fr' ? fr : en));
</script>

<Sketch height={204} {alt}>
  <!-- le fil droit -->
  <rect x="68" y="34" width="44" height="120" fill="color-mix(in srgb, var(--ciel) 14%, transparent)" />
  <path d="M68 34 V154 H112 V34" fill="none" stroke="var(--ciel)" stroke-width="2.5" />
  <rect x="80" y="134" width="20" height="16" fill="var(--or)" />
  <path d="M80 134 Q90 116 100 134" fill="none" stroke="var(--or)" stroke-width="2.5" />
  <path d="M90 8 V120" stroke="var(--texte)" stroke-width="2.5" />
  <path d="M124 80 L136 92 M136 80 L124 92" stroke="var(--rouge)" stroke-width="3" />
  <text x="90" y="176" class="mid">{t('fil de fer droit :', 'straight wire:')}</text>
  <text x="90" y="194" class="mid">{t('le seau reste au fond', 'the bucket stays down')}</text>
  <!-- le fil plié en crochet -->
  <rect x="238" y="34" width="44" height="120" fill="color-mix(in srgb, var(--ciel) 14%, transparent)" />
  <path d="M238 34 V154 H282 V34" fill="none" stroke="var(--ciel)" stroke-width="2.5" />
  <rect x="250" y="78" width="20" height="16" fill="var(--or)" />
  <path d="M250 78 Q260 60 270 78" fill="none" stroke="var(--or)" stroke-width="2.5" />
  <path d="M263 8 V72 Q263 80 257 80 Q251 80 251 73" fill="none" stroke="var(--texte)" stroke-width="2.5" />
  <path d="M294 84 L300 92 L312 76" fill="none" stroke="var(--vert)" stroke-width="3" />
  <text x="260" y="176" class="mid strong">{t('fil plié en crochet :', 'wire bent into a hook:')}</text>
  <text x="260" y="194" class="mid">{t('le seau remonte', 'the bucket comes up')}</text>
</Sketch>
