<script lang="ts">
  /** Apprendre : panne après panne, on trouve la cause plus vite. */
  import type { Locale } from '../../../lessons/types';
  import Sketch from './Sketch.svelte';
  let { locale, alt }: { locale: Locale; ui: Record<string, number | string>; alt: string } = $props();
  const t = $derived((fr: string, en: string) => (locale === 'fr' ? fr : en));
  const bars = [96, 64, 44, 32, 26];
</script>

<Sketch height={184} {alt}>
  <text x="180" y="24" class="mid strong">{t('temps pour trouver la cause', 'time to find the cause')}</text>
  {#each bars as h, k (k)}<rect x={52 + k * 56} y={142 - h} width="36" height={h} rx="4" fill="var(--texte)" opacity={0.55 + k * 0.1} />{/each}
  <path class="line" d="M32 142 H330" />
  <text x="180" y="168" class="mid">{t('panne après panne', 'failure after failure')}</text>
  <path class="line" d="M246 164 H330 M322 158 L330 164 L322 170" />
</Sketch>
