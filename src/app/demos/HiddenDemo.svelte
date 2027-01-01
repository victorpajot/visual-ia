<script lang="ts">
  /**
   * Leçon 10 : choisir le nombre de neurones cachés et le tirage de départ. Le réseau s'entraîne aussitôt sur
   * les seize images du cas pratique ; la démo montre la loss, les images bien classées à l'entraînement, les
   * photos bien classées du jeu de validation, et les poids de chaque neurone caché.
   */
  import { lossOf, rightOf, settingsOf, STEPS, train, TRAINING, VALIDATION } from '../../engine/hidden';
  import { gridOf } from '../../engine/perceptron';
  import { envOf } from '../../lessons/blocks';
  import type { Locale, ParamValues } from '../../lessons/types';
  import PixelGrid from '../figures/PixelGrid.svelte';
  import Stepper from '../figures/Stepper.svelte';
  import { typo } from '../typo';

  let { locale }: { locale: Locale; values: ParamValues } = $props();
  const t = $derived(envOf(locale, {}, {}).t);

  const MAX_NEURONS = 4;
  const DRAWS = 20;
  let neurons = $state(2);
  let draw = $state(1);
  const network = $derived(train(neurons, draw).network);
  const loss = $derived(lossOf(network, TRAINING));
  const right = $derived(rightOf(network, TRAINING));
  const validation = $derived(rightOf(network, VALIDATION));
  const done = $derived(right === TRAINING.length);
  const num = (n: number, digits = 4) => String(Number(n.toFixed(digits))).replace('-', '−').replace('.', locale === 'fr' ? ',' : '.');
  const grid = (weights: number[]) => {
    const top = Math.max(...weights.map(Math.abs));
    return gridOf(weights.map((w) => Math.round((w / top) * 9)));
  };
</script>

<div class="demo">
  <div class="controls">
    <div class="group">
      <span>{t('Neurones cachés', 'Hidden neurons')}</span>
      <Stepper value={neurons} min={1} max={MAX_NEURONS} label={t('Nombre de neurones cachés', 'Number of hidden neurons')} text={String(neurons)} tone="violet" onchange={(v) => (neurons = v)} />
    </div>
    <div class="group">
      <span>{t('Tirage de départ', 'Starting draw')}</span>
      <Stepper value={draw} min={1} max={DRAWS} label={t('Numéro du tirage de départ', 'Number of the starting draw')} text={String(draw)} tone="texte" onchange={(v) => (draw = v)} />
    </div>
  </div>

  <ul class="counts">
    <li><span>{t('Réglages', 'Settings')}</span><b>{settingsOf(neurons)}</b></li>
    <li class="loss"><span>{t(`Loss après ${STEPS} pas`, `Loss after ${STEPS} steps`)}</span><b>{num(loss)}</b></li>
    <li class={{ all: done }}><span>{t('Entraînement, images justes', 'Training, images right')}</span><b>{right} / {TRAINING.length}</b></li>
    <li><span>{t('Validation, photos justes', 'Validation, photos right')}</span><b>{validation} / {VALIDATION.length}</b></li>
  </ul>

  <div class="grids">
    {#each network.hiddenWeights as weights, j (j)}
      <figure>
        <PixelGrid image={grid(weights)} signed alt={t(`Les 64 poids du neurone caché ${j + 1}, rangés comme l’image.`, `The 64 weights of hidden neuron ${j + 1}, laid out like the image.`)} />
        <figcaption>{t(`neurone caché ${j + 1}`, `hidden neuron ${j + 1}`)}</figcaption>
      </figure>
    {/each}
  </div>

  <p class={['status', { done }]} aria-live="polite">
    {#if done}
      {typo(t(`Ce tirage classe les ${TRAINING.length} images d’entraînement. Les ${VALIDATION.length} photos de validation, jamais utilisées pour entraîner, disent si ce qu’il a appris tient ailleurs.`, `This draw classifies the ${TRAINING.length} training images. The ${VALIDATION.length} validation photos, never used for training, say whether what it learned holds elsewhere.`))}
    {:else if neurons === 1}
      {typo(t('Un seul neurone caché ne peut pas répondre à la fois à Crate et à Crate inversée : ce qui allume l’une éteint l’autre. Aucun tirage n’y arrive.', 'A single hidden neuron cannot respond to both Crate and inverted Crate: what lights up one puts out the other. No draw gets there.'))}
    {:else}
      {typo(t('Avec ce tirage, la descente s’arrête avant d’avoir tout classé. Essaie un autre tirage, ou un neurone caché de plus.', 'With this draw, the descent stops before it has classified everything. Try another draw, or one more hidden neuron.'))}
    {/if}
  </p>
</div>

<style>
  .demo { display: flex; flex-direction: column; gap: 12px; max-width: 520px; margin: 0 auto; }
  .controls { display: flex; flex-wrap: wrap; gap: 8px 24px; }
  .group { display: flex; align-items: center; gap: 8px; min-height: 42px; }
  .group > span { font-weight: 700; font-size: 0.9rem; }
  .counts { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 6px; }
  .counts li { display: flex; justify-content: space-between; gap: 10px; padding: 8px 12px; border: 1px solid var(--border); border-radius: var(--radius); background: var(--surface); font-size: 0.9rem; }
  .counts b { font-family: var(--font-mono); }
  .counts li.loss b { color: var(--rouge); }
  .counts li.all { border-color: var(--vert); }
  .grids { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px; }
  .grids figure { margin: 0; display: flex; flex-direction: column; gap: 4px; }
  .grids figcaption { text-align: center; font-size: 0.72rem; color: var(--violet); font-weight: 700; }
  .status { margin: 0; padding: 12px 14px; border: 1px solid transparent; border-radius: var(--radius); background: var(--surface-2); min-height: 4.6em; }
  .status.done { border-color: var(--vert); }
</style>
