<script lang="ts">
  /**
   * Leçon 3 : un neurone à régler. Le lecteur peint les 64 poids (+1, 0 ou −1) et choisit le seuil ; la démo
   * donne la somme pondérée et la sortie sur l'image choisie, puis sur les cinq images du parcours.
   */
  import { BALL, CRATE, CROSS, EMPTY, FRAME, type Image } from '../../engine/images';
  import { BALL_NEURON, blankWeights, CRATE_NEURON, fires, imageSum, type Neuron, type Weights } from '../../engine/neuron';
  import { envOf } from '../../lessons/blocks';
  import type { Locale, ParamValues } from '../../lessons/types';
  import PixelGrid from '../figures/PixelGrid.svelte';
  import Stepper from '../figures/Stepper.svelte';
  import { typo } from '../typo';

  let { locale }: { locale: Locale; values: ParamValues } = $props();
  const t = $derived(envOf(locale, {}, {}).t);

  const copy = (grid: number[][]) => grid.map((row) => [...row]);
  const images = $derived<{ name: string; image: Image }[]>([
    { name: 'Ball', image: BALL },
    { name: 'Crate', image: CRATE },
    { name: t('Vide', 'Empty'), image: EMPTY },
    { name: t('Croix', 'Cross'), image: CROSS },
    { name: t('Cadre', 'Frame'), image: FRAME },
  ]);

  let shown = $state(0);
  let weights = $state<Weights>(copy(BALL_NEURON.weights));
  let threshold = $state(BALL_NEURON.threshold);
  let brush = $state(1);

  const image = $derived(images[shown].image);
  const total = $derived(imageSum(image, weights));
  const out = $derived(fires(total, threshold));
  const num = (n: number) => (n < 0 ? `−${-n}` : String(n));
  const brushes = [1, 0, -1];
  const brushName = (b: number) => (b > 0 ? '+1' : b < 0 ? '−1' : '0');

  function paint(row: number, column: number) {
    weights[row][column] = brush;
  }
  function load(neuron: Neuron) {
    weights = copy(neuron.weights);
    threshold = neuron.threshold;
  }
  const presets = $derived([
    { label: t('Est-ce Ball ?', 'Is it Ball?'), run: () => load(BALL_NEURON) },
    { label: t('Est-ce Crate ?', 'Is it Crate?'), run: () => load(CRATE_NEURON) },
    { label: t('Tout à 0', 'All at 0'), run: () => load({ weights: blankWeights(), threshold: 1 }) },
  ]);
</script>

<div class="demo">
  <div class="grids">
    <figure>
      <PixelGrid {image} alt={t('Les entrées : une image de huit pixels sur huit', 'The inputs: an image of eight pixels by eight')} />
      <figcaption><span class="ciel">{t('entrées', 'inputs')}</span>{typo(t(' : ', ': '))}{images[shown].name}</figcaption>
    </figure>
    <figure>
      <PixelGrid image={weights} signed numbers="all" alt={t('Les poids à peindre, un par pixel', 'The weights to paint, one per pixel')} onpaint={paint} />
      <figcaption><span class="or">{t('poids', 'weights')}</span>{typo(t(' : à peindre', ': paint them'))}</figcaption>
    </figure>
  </div>

  <div class="controls">
    <div class="group" role="group" aria-label={t('Pinceau', 'Brush')}>
      <span>{t('Pinceau', 'Brush')}</span>
      {#each brushes as b (b)}<button class={{ sel: brush === b }} aria-pressed={brush === b} onclick={() => (brush = b)}>{brushName(b)}</button>{/each}
    </div>
    <div class="group" role="group" aria-label={t('Poids tout faits', 'Ready-made weights')}>
      <span>{t('Départ', 'Start')}</span>
      {#each presets as p (p.label)}<button onclick={p.run}>{p.label}</button>{/each}
    </div>
    <div class="group">
      <span class="or">{t('Seuil', 'Threshold')}</span>
      <Stepper value={threshold} min={-40} max={80} label={t('Seuil', 'Threshold')} text={num(threshold)} tone="or" onchange={(v) => (threshold = v)} />
    </div>
  </div>

  <p class="answer" aria-live="polite">
    {typo(t('Somme pondérée :', 'Weighted sum:'))} <b>{num(total)}</b>
    <span class="cmp">{total >= threshold ? '≥' : '<'} <span class="or">{num(threshold)}</span></span>
    <span class="out">{typo(t('sortie :', 'output:'))} <strong class={{ no: !out }}>{out}</strong></span>
  </p>

  <section>
    <h3>{t('Ton neurone, sur cinq images', 'Your neuron, on five images')}</h3>
    <ul>
      {#each images as item, k (item.name)}
        {const sum = $derived(imageSum(item.image, weights))}
        {const yes = $derived(fires(sum, threshold))}
        <li>
          <button class={['pick', { sel: shown === k }]} aria-pressed={shown === k} onclick={() => (shown = k)}>
            <span class="thumb"><PixelGrid image={item.image} alt="" /></span>
            <span class="name">{item.name}</span>
            <span class="sum">{t('somme', 'sum')} {num(sum)}</span>
            <strong class={{ no: !yes }}>{yes}</strong>
          </button>
        </li>
      {/each}
    </ul>
  </section>
</div>

<style>
  .demo { display: flex; flex-direction: column; gap: 14px; max-width: 560px; margin: 0 auto; }
  .grids { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
  figure { margin: 0; display: flex; flex-direction: column; gap: 6px; min-width: 0; }
  figcaption { color: var(--sourd); font-size: 0.86rem; text-align: center; }
  .controls { display: flex; flex-direction: column; gap: 8px; }
  .group { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; }
  .group > span { flex: 0 0 5.6em; color: var(--text-dim); font-size: 0.85rem; }
  .group > span.or { color: var(--or); font-weight: 700; }
  button { min-height: 40px; padding: 4px 12px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface-2); color: var(--text); font: 600 0.88rem var(--font); cursor: pointer; }
  button:hover { border-color: var(--accent); }
  button.sel { border-color: var(--accent); color: var(--accent); }
  .ciel { color: var(--ciel); font-weight: 700; }
  .or { color: var(--or); font-weight: 700; }
  .answer { margin: 0; padding: 12px 14px; display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px 10px; border-radius: var(--radius); background: var(--surface-2); font-size: 1.02rem; }
  .answer b { font: 700 1.15rem var(--font-mono); }
  .cmp { font: 600 1.05rem var(--font-mono); color: var(--sourd); }
  .out { margin-left: auto; }
  strong { color: var(--vert); font: 700 1.25rem var(--font-mono); }
  strong.no { color: var(--sourd); }
  h3 { margin: 0 0 8px; font-size: 0.95rem; color: var(--sourd); }
  ul { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 6px; }
  .pick { width: 100%; display: grid; grid-template-columns: 34px 1fr auto 1.4em; align-items: center; gap: 12px; padding: 6px 12px; text-align: left; background: var(--surface); }
  .thumb { display: block; width: 34px; }
  .name { font-weight: 700; }
  .sum { color: var(--sourd); font: 600 0.86rem var(--font-mono); }
  .pick strong { text-align: right; }
</style>
