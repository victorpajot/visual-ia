<script lang="ts">
  /**
   * Leçon 6 : deux perceptrons, entraînés sur les mêmes seize exemples. Le premier reçoit la valeur de chaque
   * pixel, le second l'écart de chaque pixel avec le fond. Le lecteur compose une image (objet, inversée,
   * assombrie, décalée, coin faux) et compare ce que chacun reçoit et répond.
   */
  import { BALL, CRATE, darken, invert, shift, WHITE, type Image } from '../../engine/images';
  import { answer, gapImage, WITH_GAP, WITH_PIXELS, type Learned } from '../../engine/representation';
  import { envOf } from '../../lessons/blocks';
  import type { Locale, ParamValues } from '../../lessons/types';
  import PixelGrid from '../figures/PixelGrid.svelte';
  import { typo } from '../typo';

  let { locale }: { locale: Locale; values: ParamValues } = $props();
  const t = $derived(envOf(locale, {}, {}).t);

  const nameOf = (label: number) => (label ? 'Crate' : 'Ball');

  let object = $state<'ball' | 'crate'>('ball');
  let inverted = $state(true);
  let dark = $state(false);
  let shifted = $state(false);
  let corner = $state(false);

  const label = $derived(object === 'crate' ? 1 : 0);
  /** L'image composée : l'objet, décalé, assombri, inversé, puis le pixel du coin remplacé par son inverse. */
  const image = $derived.by<Image>(() => {
    let out = object === 'crate' ? CRATE : BALL;
    if (shifted) out = shift(out, 1, 1);
    if (dark) out = darken(out);
    if (inverted) out = invert(out);
    if (corner) out = out.map((row, r) => row.map((v, c) => (r === 0 && c === 0 ? WHITE - v : v)));
    return out;
  });
  const options = $derived([
    { on: inverted, flip: () => (inverted = !inverted), name: t('inversée', 'inverted') },
    { on: dark, flip: () => (dark = !dark), name: t('assombrie', 'darkened') },
    { on: shifted, flip: () => (shifted = !shifted), name: t('décalée', 'shifted') },
    { on: corner, flip: () => (corner = !corner), name: t('un pixel faux dans le coin', 'a wrong pixel in the corner') },
  ]);
  const sides = $derived<{ learned: Learned; title: string; seen: Image; alt: string; output: number }[]>([
    { learned: WITH_PIXELS, title: t('Il reçoit la valeur de chaque pixel', 'It receives the value of each pixel'), seen: image, alt: t('L’image, pixel par pixel', 'The image, pixel by pixel'), output: answer(WITH_PIXELS, image) },
    { learned: WITH_GAP, title: t('Il reçoit l’écart avec le fond', 'It receives the gap to the background'), seen: gapImage(image), alt: t('L’écart de chaque pixel avec le fond', 'The gap between each pixel and the background'), output: answer(WITH_GAP, image) },
  ]);
  const second = $derived(sides[1].output === label);
</script>

<div class="demo">
  <div class="group" role="group" aria-label={t('Objet', 'Object')}>
    <span>{t('Objet', 'Object')}</span>
    <button class={{ sel: object === 'ball' }} aria-pressed={object === 'ball'} onclick={() => (object = 'ball')}>Ball</button>
    <button class={{ sel: object === 'crate' }} aria-pressed={object === 'crate'} onclick={() => (object = 'crate')}>Crate</button>
  </div>
  <div class="group" role="group" aria-label={t('Image', 'Image')}>
    <span>{t('Image', 'Image')}</span>
    {#each options as option (option.name)}
      <button class={{ sel: option.on }} aria-pressed={option.on} onclick={option.flip}><span class="tick" aria-hidden="true">{option.on ? '✓' : ''}</span>{option.name}</button>
    {/each}
  </div>

  <div class="sides">
    {#each sides as side, k (k)}
      <figure>
        <figcaption class="title">{typo(side.title)}</figcaption>
        <PixelGrid image={side.seen} alt={side.alt} numbers="all" />
        <figcaption>
          {typo(t('Réponse : ', 'Answer: '))}<strong class={{ wrong: side.output !== label }}>{nameOf(side.output)} {side.output === label ? '✓' : '✗'}</strong>
        </figcaption>
      </figure>
    {/each}
  </div>

  <p class={['status', { done: second }]} aria-live="polite">
    {typo(t('Le label de cette image : ', 'The label of this image: '))}<span class="rose">{nameOf(label)}</span>.
    {#if second}
      {typo(t('Le second perceptron répond juste.', 'The second perceptron answers right.'))}
    {:else}
      {typo(t('Le second perceptron se trompe : le fond, lu sur le pixel du coin, est faux.', 'The second perceptron is wrong: the background, read on the corner pixel, is wrong.'))}
    {/if}
  </p>
</div>

<style>
  .demo { display: flex; flex-direction: column; gap: 12px; max-width: 560px; margin: 0 auto; }
  .group { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; }
  .group > span { flex: 0 0 3.6em; color: var(--text-dim); font-size: 0.85rem; }
  button { min-height: 40px; padding: 4px 12px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface-2); color: var(--text); font: 600 0.88rem var(--font); cursor: pointer; }
  button:hover { border-color: var(--accent); }
  button.sel { border-color: var(--accent); color: var(--accent); }
  .tick { display: inline-block; width: 1em; font-weight: 700; }
  .sides { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
  figure { margin: 0; display: flex; flex-direction: column; gap: 6px; min-width: 0; }
  figcaption { color: var(--sourd); font-size: 0.9rem; text-align: center; }
  figcaption.title { min-height: 2.6em; color: var(--ciel); font-weight: 700; font-size: 0.86rem; }
  strong { color: var(--vert); font-weight: 700; }
  strong.wrong { color: var(--rouge); }
  .status { margin: 0; padding: 12px 14px; border: 1px solid transparent; border-radius: var(--radius); background: var(--surface-2); min-height: 3.4em; }
  .status.done { border-color: var(--vert); }
  .rose { color: var(--rose); font-weight: 700; }
</style>
