<script lang="ts">
  /** L'embaumement égyptien : le cerveau est retiré et jeté, le cœur, siège de l'intelligence, reste dans le corps. */
  import type { Locale } from '../../../lessons/types';
  import Sketch from './Sketch.svelte';
  let { locale, alt }: { locale: Locale; ui: Record<string, number | string>; alt: string } = $props();
  const t = $derived((fr: string, en: string) => (locale === 'fr' ? fr : en));
</script>

<Sketch height={190} {alt}>
  <circle class="line" cx="96" cy="48" r="27" />
  <rect class="line" x="56" y="84" width="80" height="94" rx="20" />
  <!-- le cerveau : retiré -->
  <ellipse class="line dash" cx="96" cy="44" rx="15" ry="10" />
  <path class="line" d="M86 36 L106 52 M106 36 L86 52" />
  <path class="line" d="M124 44 H168" />
  <text x="176" y="40">{t('le cerveau', 'the brain')}</text>
  <text x="176" y="57">{t('retiré et jeté', 'removed, thrown away')}</text>
  <!-- le cœur : gardé -->
  <path d="M104 132 C84 116 91 100 104 110 C117 100 124 116 104 132 Z" fill="var(--or)" />
  <path d="M122 116 H168" stroke="var(--or)" stroke-width="1.5" />
  <text x="176" y="112" class="strong">{t('le cœur', 'the heart')}</text>
  <text x="176" y="129">{t('laissé dans le corps :', 'left in the body:')}</text>
  <text x="176" y="146">{t("siège de l'intelligence", 'seat of intelligence')}</text>
</Sketch>
