<script lang="ts">
  /** Le vote d'un groupe à une question de test : la réponse la plus choisie est la bonne, sauf si un piège attire la plupart des gens (dessin de principe). */
  import type { Locale } from '../../../lessons/types';
  import Sketch from './Sketch.svelte';
  let { locale, alt }: { locale: Locale; ui: Record<string, number | string>; alt: string } = $props();
  const t = $derived((fr: string, en: string) => (locale === 'fr' ? fr : en));
  // Pour chaque question : la hauteur des barres, et le rang de la bonne réponse.
  const questions = [[31, [14, 52, 18, 10], 1], [211, [12, 30, 56, 8], 1]] as [number, number[], number][];
</script>

<Sketch height={178} {alt}>
  <rect x="78" y="13" width="12" height="12" rx="2" fill="var(--or)" />
  <text x="96" y="24">{t('la bonne réponse', 'the right answer')}</text>
  <path class="line" d="M180 38 V164" stroke-opacity="0.5" />
  {#each questions as [x, bars, right] (x)}
    <path class="line" d={`M${x - 11} 112 H${x + 129}`} />
    {#each bars as h, k (k)}<rect x={x + k * 32} y={112 - h} width="22" height={h} rx="3" fill={k === right ? 'var(--or)' : 'var(--pale)'} />{/each}
  {/each}
  <text x="90" y="134" class="mid">{t('une question ordinaire', 'an ordinary question')}</text>
  <text x="90" y="154" class="mid strong">{t('le vote a raison', 'the vote is right')}</text>
  <text x="270" y="134" class="mid">{t('une question piège', 'a trick question')}</text>
  <text x="270" y="154" class="mid strong">{t('le vote se trompe', 'the vote is wrong')}</text>
</Sketch>
