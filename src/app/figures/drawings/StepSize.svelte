<script lang="ts">
  /**
   * Leçon 8 : la même descente avec trois tailles de pas. Trop petit, le poids avance à peine ; adapté, il
   * arrive au creux en quelques pas ; trop grand, chaque pas saute par-dessus le creux et atterrit plus haut.
   */
  import { lossOf } from '../../../engine/loss';
  import { gradientOf } from '../../../engine/gradient';
  import type { Locale } from '../../../lessons/types';
  import Sketch from './Sketch.svelte';
  let { locale, alt }: { locale: Locale; ui: Record<string, number | string>; alt: string } = $props();
  const t = $derived((fr: string, en: string) => (locale === 'fr' ? fr : en));

  const FROM = 0.2;
  const TO = 2.75;
  const at = (weight: number) => lossOf({ weight, bias: 0 });
  /** Cinq pas sur le poids seul, depuis le même départ. */
  const walk = (rate: number) => {
    const path = [0.62];
    for (let k = 0; k < 5; k++) path.push(path[k] - rate * gradientOf({ weight: path[k], bias: 0 }).weight);
    return path;
  };
  const panels = $derived([
    { title: t('trop petit', 'too small'), note: t('la loss baisse à peine', 'the loss hardly goes down'), path: walk(0.35), bad: false },
    { title: t('adapté', 'suitable'), note: t('le creux en quelques pas', 'the hollow in a few steps'), path: walk(1.9), bad: false },
    { title: t('trop grand', 'too large'), note: t('la loss monte', 'the loss goes up'), path: walk(5.7), bad: true },
  ]);
  const TOP = [34, 128, 222];
  const X = (weight: number) => 150 + ((weight - FROM) / (TO - FROM)) * 190;
  const Y = (loss: number, top: number) => top + 66 - ((loss - 0.09) / 0.26) * 60;
  const curve = (top: number) => Array.from({ length: 41 }, (_, k) => FROM + (k * (TO - FROM)) / 40).map((w, k) => `${k ? 'L' : 'M'} ${X(w).toFixed(1)} ${Y(at(w), top).toFixed(1)}`).join(' ');
  const inside = (weight: number) => weight >= FROM && weight <= TO;
</script>

<Sketch height={318} {alt}>
  <text x="14" y="20" class="strong">{t('Learning rate', 'Learning rate')}</text>
  {#each panels as p, k (k)}
    <text x="14" y={TOP[k] + 34} class={['strong', { bad: p.bad }]}>{p.title}</text>
    <text x="14" y={TOP[k] + 52} class="note">{p.note}</text>
    <path d={curve(TOP[k])} class="curve" />
    {#each p.path as w, j (j)}
      {#if j && inside(w) && inside(p.path[j - 1])}<path d={`M ${X(p.path[j - 1])} ${Y(at(p.path[j - 1]), TOP[k])} L ${X(w)} ${Y(at(w), TOP[k])}`} class="hop" />{/if}
    {/each}
    {#each p.path as w, j (j)}
      {#if inside(w)}<circle cx={X(w)} cy={Y(at(w), TOP[k])} r={j ? 3.4 : 4.6} class={['step', { start: !j }]} />{/if}
    {/each}
    {#if k < 2}<path class="line dash" d={`M 14 ${TOP[k] + 84} H 346`} />{/if}
  {/each}
  <text x="346" y="310" class="end note">{t('○ départ · ● après chaque pas', '○ start · ● after each step')}</text>
</Sketch>

<style>
  .curve { fill: none; stroke: var(--rouge); stroke-width: 2; }
  .hop { fill: none; stroke: var(--orange); stroke-width: 1.6; }
  .step { fill: var(--orange); }
  .step.start { fill: var(--surface); stroke: var(--orange); stroke-width: 2; }
  .bad { fill: var(--rouge); }
  .note { font-size: 12px; }
</style>
