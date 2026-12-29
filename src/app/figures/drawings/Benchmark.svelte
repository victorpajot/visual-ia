<script lang="ts">
  /** Une épreuve de l’AI Index 2026 : lire l’heure sur un cadran. */
  import type { Locale } from '../../../lessons/types';
  import Sketch from './Sketch.svelte';
  let { locale, alt }: { locale: Locale; ui: Record<string, number | string>; alt: string } = $props();
  const t = $derived((fr: string, en: string) => (locale === 'fr' ? fr : en));
  const rows = $derived([
    [t('humains', 'humans'), 90.1, 'var(--texte)'],
    [t('meilleure IA', 'best AI'), 50.6, 'var(--ciel)'],
  ] as [string, number, string][]);
  const percent = $derived((v: number) => (locale === 'fr' ? `${String(v).replace('.', ',')} %` : `${v}%`));
</script>

<Sketch height={150} {alt}>
  <circle cx="26" cy="25" r="13" class="line" /><path class="line" d="M26 16 V25 L33 29" />
  <text x="48" y="30" class="strong">{t("Lire l'heure sur un cadran", 'Reading an analog clock')}</text>
  {#each rows as [name, value, color], k (name)}
    <text x="100" y={71 + k * 34} class="end">{name}</text>
    <rect x="110" y={54 + k * 34} width="180" height="24" rx="5" fill="var(--encre-3)" />
    <rect x="110" y={54 + k * 34} width={1.8 * value} height="24" rx="5" fill={color} />
    <text x="346" y={71 + k * 34} class="end strong">{percent(value)}</text>
  {/each}
  <text x="346" y="138" class="end">AI Index 2026</text>
</Sketch>
