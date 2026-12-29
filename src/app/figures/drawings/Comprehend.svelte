<script lang="ts">
  /** Comprendre : parmi les éléments de la scène, celui qui explique le rendu trop long. */
  import type { Locale } from '../../../lessons/types';
  import Sketch from './Sketch.svelte';
  let { locale, alt }: { locale: Locale; ui: Record<string, number | string>; alt: string } = $props();
  const t = $derived((fr: string, en: string) => (locale === 'fr' ? fr : en));
  const others = [[34, 46], [78, 30], [120, 52], [50, 92], [96, 104], [30, 132], [136, 128], [84, 146]];
</script>

<Sketch height={196} {alt}>
  {#each others as [x, y] (`${x},${y}`)}<circle cx={x} cy={y} r="10" fill="var(--trait)" />{/each}
  <path class="line" d="M104 78 H214" />
  <circle cx="92" cy="78" r="12" fill="var(--or)" />
  <rect x="214" y="56" width="132" height="44" rx="8" fill="var(--encre-3)" stroke="var(--pale)" stroke-width="1.5" />
  <text x="280" y="83" class="mid strong">{t('rendu trop long', 'render too slow')}</text>
  <text x="84" y="182" class="mid">{t('les éléments de la scène', 'the elements of the scene')}</text>
  <circle cx="222" cy="130" r="6" fill="var(--or)" /><text x="234" y="134.5">{t('la cause', 'the cause')}</text>
</Sketch>
