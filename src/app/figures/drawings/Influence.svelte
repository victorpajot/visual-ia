<script lang="ts">
  /** Lorenz, 2011 : après avoir vu les réponses des autres, les estimations se resserrent sans se rapprocher de la vraie valeur (dessin de principe). */
  import type { Locale } from '../../../lessons/types';
  import Sketch from './Sketch.svelte';
  let { locale, alt }: { locale: Locale; ui: Record<string, number | string>; alt: string } = $props();
  const t = $derived((fr: string, en: string) => (locale === 'fr' ? fr : en));
  const MEDIAN = 176;
  /** Empile les points trop proches : [x, niveau]. */
  const stack = (xs: number[]) => {
    const placed: [number, number][] = [];
    for (const x of xs) {
      let level = 0;
      while (placed.some(([px, pl]) => pl === level && Math.abs(px - x) < 13)) level += 1;
      placed.push([x, level]);
    }
    return placed;
  };
  const alone = stack([30, 56, 82, 106, 128, 146, 160, MEDIAN, 192, 208, 228, 252, 280, 310, 338]);
  const seen = stack([120, 128, 136, 144, 152, 160, 168, MEDIAN, 184, 192, 200, 208, 216, 224, 232]);
</script>

<Sketch height={228} {alt}>
  <path d="M168 34 V168" stroke="var(--texte)" stroke-width="2" />
  <text x="168" y="24" class="mid strong">{t('la vraie valeur', 'the true value')}</text>
  {#each [[alone, 82, t('chacun répond seul', 'each one answers alone')], [seen, 162, t('chacun a vu les réponses des autres', 'each one has seen the answers of the others')]] as [dots, base, label] (base)}
    <path class="line" d={`M16 ${base} H344`} />
    {#each dots as [number, number][] as [x, level] (`${x},${level}`)}<circle cx={x} cy={(base as number) - 10 - level * 13} r="6" fill={x === MEDIAN ? 'var(--or)' : 'var(--ciel)'} opacity={x === MEDIAN ? 1 : 0.65} />{/each}
    <text x="16" y={(base as number) + 19}>{label}</text>
  {/each}
  <circle cx="22" cy="209" r="6" fill="var(--ciel)" opacity="0.65" /><text x="34" y="213.5">{t('chaque réponse', 'each answer')}</text>
  <circle cx="186" cy="209" r="6" fill="var(--or)" /><text x="198" y="213.5">{t('la médiane', 'the median')}</text>
</Sketch>
