<script lang="ts">
  /**
   * Leçon 9 : la loss d'entraînement et la loss de validation après chaque pas, sur une échelle de pas qui
   * s'étire au début (1, 10, 100, 1 000). La première ne fait que baisser ; la seconde baisse puis remonte.
   * `step` : le nombre de pas choisi par le lecteur, marqué d'un trait.
   */
  import { LONG, RUN, STOP } from '../../engine/overfitting';
  import type { Locale } from '../../lessons/types';
  import Sketch from './drawings/Sketch.svelte';

  let { locale, alt, step }: { locale: Locale; alt: string; step?: number } = $props();
  const t = $derived((fr: string, en: string) => (locale === 'fr' ? fr : en));
  const num = (n: number) => String(n).replace('.', locale === 'fr' ? ',' : '.');

  const TOP = 0.45;
  const X = (s: number) => 44 + (Math.log10(s) / Math.log10(LONG)) * 296;
  const Y = (loss: number) => 190 - (Math.min(loss, TOP) / TOP) * 150;
  /** Des pas de plus en plus espacés : assez de points pour une courbe lisse, sans en tracer deux mille. */
  const steps = [...new Set(Array.from({ length: 140 }, (_, k) => Math.round(LONG ** (k / 139))))];
  const path = (losses: number[]) => steps.map((s, k) => `${k ? 'L' : 'M'} ${X(s).toFixed(1)} ${Y(losses[s - 1]).toFixed(1)}`).join(' ');
  const shown = $derived(step ?? STOP);
</script>

<Sketch height={252} {alt}>
  <text x="14" y="22" class="strong loss">{t('loss', 'loss')}</text>
  <path class="line" d="M 44 34 V 190 H 344" />
  <text x="38" y={Y(0.4) + 4} class="end tick">{num(0.4)}</text>
  <path class="line" d={`M 40 ${Y(0.4)} h 4`} />
  <text x="38" y={Y(0.2) + 4} class="end tick">{num(0.2)}</text>
  <path class="line" d={`M 40 ${Y(0.2)} h 4`} />
  <text x="38" y="194" class="end tick">0</text>
  {#each [1, 10, 100, 1000] as s (s)}
    <path class="line" d={`M ${X(s)} 190 v 5`} />
    <text x={X(s)} y="210" class="mid tick">{s === 1000 ? t('1 000', '1,000') : s}</text>
  {/each}
  <text x="344" y="228" class="end tick">{t('nombre de pas →', 'number of steps →')}</text>

  <path class="line dash" d={`M ${X(shown)} 40 V 190`} />
  <text x={X(shown)} y="36" class={['tick', 'strong', X(shown) > 250 ? 'end' : 'mid']}>{step === undefined ? t('arrêter ici', 'stop here') : t(`${shown} pas`, `${shown} steps`)}</text>

  <path d={path(RUN.trained)} class="curve train" />
  <path d={path(RUN.watched)} class="curve" />
  <circle cx={X(shown)} cy={Y(RUN.watched[shown - 1])} r="4.5" class="dot" />
  <circle cx={X(shown)} cy={Y(RUN.trained[shown - 1])} r="3.5" class="dot train" />

  <text x="340" y={Y(RUN.watched[LONG - 1]) - 9} class="end loss">{t('validation', 'validation')}</text>
  <text x="340" y={Y(RUN.trained[LONG - 1]) - 9} class="end trainlabel">{t('entraînement', 'training')}</text>
  <text x="14" y="246" class="tick">{t('trait épais : validation · trait fin : entraînement', 'thick line: validation · thin line: training')}</text>
</Sketch>

<style>
  .curve { fill: none; stroke: var(--rouge); stroke-width: 2.6; stroke-linejoin: round; stroke-linecap: round; }
  .curve.train { stroke-width: 1.4; opacity: 0.75; }
  .dot { fill: var(--rouge); }
  .dot.train { opacity: 0.75; }
  .loss { fill: var(--rouge); font-weight: 700; }
  .trainlabel { fill: var(--rouge); opacity: 0.8; }
  .tick { font-size: 12px; }
</style>
