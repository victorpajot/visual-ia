<script lang="ts">
  /**
   * Trois neurones de McCulloch et Pitts qui font chacun une fonction logique : ET (seuil 2), OU (seuil 1),
   * NON (seuil 0 et une entrée inhibitrice). Reliés entre eux, ils donnent toutes les autres.
   */
  import type { Locale } from '../../../lessons/types';
  import Sketch from './Sketch.svelte';
  let { locale, alt }: { locale: Locale; ui: Record<string, number | string>; alt: string } = $props();
  const t = $derived((fr: string, en: string) => (locale === 'fr' ? fr : en));
  const and = $derived(t('et', 'and'));
  const gates = $derived([
    { name: t('ET', 'AND'), how: t('seuil : 2', 'threshold: 2'), cases: [`1 ${and} 1 → 1`, `1 ${and} 0 → 0`] },
    { name: t('OU', 'OR'), how: t('seuil : 1', 'threshold: 1'), cases: [`1 ${and} 0 → 1`, `0 ${and} 0 → 0`] },
    { name: t('NON', 'NOT'), how: t('entrée inhibitrice', 'inhibitory input'), cases: ['1 → 0', '0 → 1'] },
  ]);
</script>

<Sketch height={142} {alt}>
  {#each gates as gate, k (gate.name)}
    <g transform={`translate(${8 + k * 117} 10)`}>
      <rect width="110" height="122" rx="10" fill="var(--surface-2)" stroke="var(--pale)" stroke-width="1.4" />
      <text x="55" y="26" class="mid strong name">{gate.name}</text>
      <text x="55" y="50" class="mid how">{gate.how}</text>
      <path class="line" d="M 14 62 h 82" />
      {#each gate.cases as line, n (line)}
        <text x="55" y={84 + n * 22} class="mid case">{line}</text>
      {/each}
    </g>
  {/each}
</Sketch>

<style>
  .name { font-size: 15px; }
  .how { fill: var(--or); font-weight: 700; font-size: 12px; }
  .case { fill: var(--texte); font: 600 13px var(--font-mono); }
</style>
