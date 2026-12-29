<script lang="ts">
  /** S'adapter : quand le chemin habituel est fermé, en trouver un autre vers le même but. */
  import type { Locale } from '../../../lessons/types';
  import Sketch from './Sketch.svelte';
  let { locale, alt }: { locale: Locale; ui: Record<string, number | string>; alt: string } = $props();
  const t = $derived((fr: string, en: string) => (locale === 'fr' ? fr : en));
</script>

<Sketch height={196} {alt}>
  <text x="16" y="26" class="strong">{t('situation connue', 'known situation')}</text>
  <circle cx="40" cy="58" r="11" fill="var(--texte)" />
  <path d="M58 58 H280 M272 52 L280 58 L272 64" fill="none" stroke="var(--texte)" stroke-width="3" />
  <circle cx="302" cy="58" r="12" fill="var(--or)" />
  <path class="line" d="M16 86 H344" stroke-opacity="0.4" />
  <text x="16" y="110" class="strong">{t('situation nouvelle', 'new situation')}</text>
  <circle cx="40" cy="160" r="11" fill="var(--texte)" />
  <path class="line dash" d="M58 160 H156" />
  <rect x="162" y="134" width="14" height="52" rx="3" fill="var(--pale)" />
  <path d="M56 152 C100 152 118 120 169 120 C220 120 238 160 280 160 M272 154 L280 160 L272 166" fill="none" stroke="var(--texte)" stroke-width="3" />
  <circle cx="302" cy="160" r="12" fill="var(--or)" />
  <text x="302" y="190" class="mid">{t('le but', 'the goal')}</text>
</Sketch>
