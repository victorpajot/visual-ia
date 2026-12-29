<script lang="ts">
  /** Un arbre simplifié : de grandes capacités apparues plusieurs fois. */
  import type { Locale } from '../../../lessons/types';
  import Sketch from './Sketch.svelte';
  let { locale, alt }: { locale: Locale; ui: Record<string, number | string>; alt: string } = $props();
  const t = $derived((fr: string, en: string) => (locale === 'fr' ? fr : en));
  const leaves = $derived([
    [36, t('grands singes, humains', 'great apes, humans')],
    [76, t('éléphants', 'elephants')],
    [116, t('baleines, dauphins', 'whales, dolphins')],
    [176, t('poulpes', 'octopuses')],
  ] as [number, string][]);
</script>

<Sketch height={236} {alt}>
  <path class="line" d="M20 126 H50 M50 76 V176 M50 76 H136 M136 36 V116 M136 36 H190 M136 76 H190 M136 116 H190 M50 176 H190" />
  <circle cx="20" cy="126" r="4" fill="var(--pale)" />
  {#each leaves as [y, name] (y)}
    <circle cx="190" cy={y} r="7" fill="var(--or)" /><text x="204" y={y + 4.5} class="strong">{name}</text>
  {/each}
  <text x="56" y="68">{t('vertébrés', 'vertebrates')}</text>
  <text x="56" y="194">{t('mollusques', 'molluscs')}</text>
  <circle cx="22" cy="217" r="6" fill="var(--or)" /><text x="36" y="221.5">{t('de grandes capacités apparues ici', 'great abilities appeared here')}</text>
</Sketch>
