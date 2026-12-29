<script lang="ts">
  /** Une, deux ou sept intelligences, selon les psychologues. */
  import type { Locale } from '../../../lessons/types';
  import Sketch from './Sketch.svelte';
  let { locale, alt }: { locale: Locale; ui: Record<string, number | string>; alt: string } = $props();
  const t = $derived((fr: string, en: string) => (locale === 'fr' ? fr : en));
  const petals = Array.from({ length: 6 }, (_, k) => [300 + 28 * Math.cos((k * Math.PI) / 3), 58 + 28 * Math.sin((k * Math.PI) / 3)]);
</script>

<Sketch height={160} {alt}>
  <circle cx="60" cy="58" r="34" fill="var(--ciel)" />
  <circle cx="160" cy="58" r="19" fill="var(--ciel)" /><circle cx="204" cy="58" r="19" fill="var(--ciel)" />
  <circle cx="300" cy="58" r="11" fill="var(--ciel)" />
  {#each petals as [x, y] (`${x},${y}`)}<circle cx={x} cy={y} r="11" fill="var(--ciel)" />{/each}
  <path class="line" d="M121 24 V140 M241 24 V140" stroke-opacity="0.5" />
  <text x="60" y="120" class="mid strong">{t('une', 'one')}</text><text x="60" y="140" class="mid">Spearman</text>
  <text x="181" y="120" class="mid strong">{t('deux', 'two')}</text><text x="181" y="140" class="mid">Cattell</text>
  <text x="300" y="120" class="mid strong">{t('sept', 'seven')}</text><text x="300" y="140" class="mid">Gardner</text>
</Sketch>
