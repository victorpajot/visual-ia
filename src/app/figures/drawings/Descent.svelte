<script lang="ts">
  /**
   * Leçon 8 : la loss après chaque pas de la descente, pour le learning rate choisi par le lecteur (réglage
   * `gradRate`). Le trait en pointillé marque la loss la plus basse que ce modèle peut atteindre.
   */
  import { lossOf } from '../../../engine/loss';
  import { PATHS, RATES } from '../../../engine/gradient';
  import type { Locale } from '../../../lessons/types';
  import Sketch from './Sketch.svelte';
  let { locale, ui, alt }: { locale: Locale; ui: Record<string, number | string>; alt: string } = $props();
  const t = $derived((fr: string, en: string) => (locale === 'fr' ? fr : en));
  const num = (n: number) => String(n).replace('.', locale === 'fr' ? ',' : '.');

  const STEPS = 50;
  const TOP = 0.62;
  const rate = $derived(String(ui.gradRate ?? RATES[2]));
  const losses = $derived((PATHS[rate] ?? PATHS[String(RATES[2])]).slice(0, STEPS + 1).map((m) => lossOf(m)));
  /** La loss la plus basse : celle que la descente atteint avec le learning rate adapté. */
  const floor = lossOf(PATHS[String(RATES[2])][200]);
  const X = (step: number) => 44 + (step / STEPS) * 296;
  const Y = (loss: number) => 182 - (Math.min(loss, TOP) / TOP) * 150;
  /** La courbe s'arrête là où la loss sort du cadre. */
  const shown = $derived(losses.findIndex((l) => l > TOP) < 0 ? losses.length : losses.findIndex((l) => l > TOP));
  const line = $derived(losses.slice(0, shown).map((l, k) => `${k ? 'L' : 'M'} ${X(k).toFixed(1)} ${Y(l).toFixed(1)}`).join(' '));
</script>

<Sketch height={232} {alt}>
  <text x="14" y="22" class="strong loss">{t('loss', 'loss')}</text>
  <text x="346" y="22" class="end strong">learning rate {num(Number(rate))}</text>
  <path class="line" d="M 44 32 V 182 H 344" />
  <text x="38" y={Y(0.5) + 4} class="end tick">{num(0.5)}</text>
  <path class="line" d={`M 40 ${Y(0.5)} h 4`} />
  <text x="38" y="186" class="end tick">0</text>
  <path class="line dash" d={`M 44 ${Y(floor)} H 344`} />
  <text x="340" y={Y(floor) - 6} class="end tick">{t('la plus basse possible', 'the lowest possible')}</text>
  <path d={line} class="curve" />
  {#if shown < losses.length}
    <path d={`M ${X(shown - 1)} ${Y(losses[shown - 1])} L ${X(shown - 0.4)} 34`} class="curve" />
    <text x={X(shown) + 10} y="50" class="loss strong">{t('↑ la loss sort du cadre', '↑ the loss leaves the frame')}</text>
  {/if}
  {#each [0, 10, 20, 30, 40, 50] as s (s)}
    <path class="line" d={`M ${X(s)} 182 v 5`} />
    <text x={X(s)} y="202" class="mid tick">{s}</text>
  {/each}
  <text x="344" y="222" class="end tick">{t('nombre de pas →', 'number of steps →')}</text>
</Sketch>

<style>
  .curve { fill: none; stroke: var(--rouge); stroke-width: 2.4; stroke-linejoin: round; stroke-linecap: round; }
  .loss { fill: var(--rouge); font-weight: 700; }
  .tick { font-size: 12px; }
</style>
