<script lang="ts">
  /** ARC-AGI-3 en 2026 : les humains le réussissent en entier, les meilleures IA moins de 1 % à la sortie, un modèle plus de 60 % en septembre. */
  import type { Locale } from '../../../lessons/types';
  import Sketch from './Sketch.svelte';
  let { locale, alt }: { locale: Locale; ui: Record<string, number | string>; alt: string } = $props();
  const t = $derived((fr: string, en: string) => (locale === 'fr' ? fr : en));
  const rows = $derived([
    [t('humains', 'humans'), 100, t('100 %', '100%'), 'var(--texte)'],
    [t('meilleures IA, en mars', 'best AIs, in March'), 1, t('moins de 1 %', 'less than 1%'), 'var(--ciel)'],
    [t('un modèle, en septembre', 'one model, in September'), 60, t('plus de 60 %', 'more than 60%'), 'var(--ciel)'],
  ] as [string, number, string, string][]);
</script>

<Sketch height={196} {alt}>
  <text x="14" y="26" class="strong">ARC-AGI-3, 2026</text>
  {#each rows as [name, value, label, color], k (name)}
    <text x="14" y={54 + k * 48}>{name}</text><text x="346" y={54 + k * 48} class="end strong">{label}</text>
    <rect x="14" y={62 + k * 48} width="332" height="16" rx="4" fill="var(--encre-3)" />
    <rect x="14" y={62 + k * 48} width={Math.max(3.32 * value, 4)} height="16" rx="4" fill={color} />
  {/each}
</Sketch>
