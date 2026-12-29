<script lang="ts">
  /** Deux systèmes arrivent au même niveau, l’un avec peu d’expérience, l’autre avec beaucoup. */
  import type { Locale } from '../../../lessons/types';
  import Sketch from './Sketch.svelte';
  let { locale, alt }: { locale: Locale; ui: Record<string, number | string>; alt: string } = $props();
  const t = $derived((fr: string, en: string) => (locale === 'fr' ? fr : en));
</script>

<Sketch height={212} {alt}>
  <path class="line" d="M40 22 V176 H344" />
  <path class="line dash" d="M40 56 H344" />
  <path d="M40 174 C64 70 76 56 112 56" fill="none" stroke="var(--orange)" stroke-width="4" stroke-linecap="round" />
  <path d="M40 174 C170 166 210 60 318 56" fill="none" stroke="var(--turquoise)" stroke-width="4" stroke-linecap="round" />
  <circle cx="112" cy="56" r="7" fill="var(--orange)" /><circle cx="318" cy="56" r="7" fill="var(--turquoise)" />
  <text x="112" y="40" class="mid strong">{t('peu d’exemples', 'few examples')}</text>
  <text x="344" y="40" class="end strong">{t('beaucoup d’exemples', 'many examples')}</text>
  <text x="192" y="200" class="mid">{t('expérience', 'experience')}</text>
  <text transform="translate(26 100) rotate(-90)" class="mid">{t('niveau atteint', 'level reached')}</text>
</Sketch>
