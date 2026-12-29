<script lang="ts">
  /** Gardner, 1983 : sept intelligences séparées, nommées une par une. */
  import type { Locale } from '../../../lessons/types';
  import Sketch from './Sketch.svelte';
  let { locale, alt }: { locale: Locale; ui: Record<string, number | string>; alt: string } = $props();
  const t = $derived((fr: string, en: string) => (locale === 'fr' ? fr : en));
  const left = $derived([t('linguistique', 'linguistic'), t('logico-mathématique', 'logical-mathematical'), t('corporelle-kinesthésique', 'bodily-kinesthetic'), t('spatiale', 'spatial')]);
  const right = $derived([t('musicale', 'musical'), t('interpersonnelle', 'interpersonal'), t('intrapersonnelle', 'intrapersonal')]);
</script>

<Sketch height={140} {alt}>
  {#each left as name, k (name)}<circle cx="22" cy={28 + k * 28} r="9" fill="var(--ciel)" /><text x="38" y={32.5 + k * 28} class="strong">{name}</text>{/each}
  {#each right as name, k (name)}<circle cx="218" cy={28 + k * 28} r="9" fill="var(--ciel)" /><text x="234" y={32.5 + k * 28} class="strong">{name}</text>{/each}
</Sketch>
