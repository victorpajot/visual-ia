<script lang="ts">
  /**
   * Leçon 8 : la descente de gradient pas à pas, sur le modèle à une feature. Le lecteur choisit le learning
   * rate et avance d'un pas ou de dix ; la droite bouge, la loss et les deux gradients s'affichent.
   */
  import { gradientOf, START, stepOf } from '../../engine/gradient';
  import { EXAMPLES, lossOf, rightOf, type Linear } from '../../engine/loss';
  import { envOf } from '../../lessons/blocks';
  import type { Locale, ParamValues } from '../../lessons/types';
  import Fit from '../figures/Fit.svelte';
  import Stepper from '../figures/Stepper.svelte';
  import { typo } from '../typo';

  let { locale }: { locale: Locale; values: ParamValues } = $props();
  const t = $derived(envOf(locale, {}, {}).t);

  /** Le learning rate en dixièmes, de 0,1 à 1,2. */
  let rateTenths = $state(5);
  const rate = $derived(rateTenths / 10);
  let model = $state<Linear>(START);
  let steps = $state(0);
  let before = $state<number | null>(null);
  const loss = $derived(lossOf(model));
  const gradient = $derived(gradientOf(model));
  const right = $derived(rightOf(model));
  /** Au-delà, la loss ne se lit plus : la démo s'arrête et propose de repartir. */
  const lost = $derived(loss > 1000);
  const flat = $derived(steps > 0 && Math.abs(gradient.weight) < 0.001 && Math.abs(gradient.bias) < 0.001);
  const rising = $derived(before !== null && loss > before + 1e-12);

  function advance(count: number) {
    for (let k = 0; k < count && lossOf(model) <= 1000; k++) {
      before = lossOf(model);
      model = stepOf(model, rate);
      steps++;
    }
  }
  function reset() {
    model = START;
    steps = 0;
    before = null;
  }
  const num = (n: number, digits = 4) => String(Number(n.toFixed(digits))).replace('-', '−').replace('.', locale === 'fr' ? ',' : '.');
  const alt = $derived(t(`Les huit exemples et la droite du modèle après ${steps} pas : poids ${num(model.weight)}, biais ${num(model.bias)}, loss ${num(loss)}.`, `The eight examples and the line of the model after ${steps} steps: weight ${num(model.weight)}, bias ${num(model.bias)}, loss ${num(loss)}.`));
</script>

<div class="demo">
  <Fit {locale} {alt} {model} />

  <div class="controls">
    <div class="group">
      <span>{t('Learning rate', 'Learning rate')}</span>
      <Stepper value={rateTenths} min={1} max={12} label={t('Learning rate, en dixièmes', 'Learning rate, in tenths')} text={num(rate)} tone="texte" onchange={(v) => (rateTenths = v)} />
    </div>
  </div>
  <div class="actions">
    <button onclick={() => advance(1)} disabled={lost}>{t('Un pas', 'One step')}</button>
    <button onclick={() => advance(10)} disabled={lost}>{t('Dix pas', 'Ten steps')}</button>
    <button onclick={reset}>{t('Repartir de zéro', 'Start from zero')}</button>
  </div>

  <ul class="counts">
    <li><span>{t('Pas faits', 'Steps taken')}</span><b>{steps}</b></li>
    <li class="setting"><span>{t('Poids', 'Weight')} <b class="or">{lost ? '…' : num(model.weight)}</b></span><span>{t('gradient', 'gradient')} <b class="orange">{lost ? '…' : num(gradient.weight)}</b></span></li>
    <li class="setting"><span>{t('Biais', 'Bias')} <b class="or">{lost ? '…' : num(model.bias)}</b></span><span>{t('gradient', 'gradient')} <b class="orange">{lost ? '…' : num(gradient.bias)}</b></span></li>
    <li class="loss"><span>{t('Loss', 'Loss')}</span><b>{lost ? t('plus de 1 000', 'more than 1,000') : num(loss)}</b></li>
    <li><span>{t('Exemples bien classés', 'Examples classified right')}</span><b>{right} / {EXAMPLES.length}</b></li>
  </ul>

  <p class={['status', { done: flat, bad: rising || lost }]} aria-live="polite">
    {#if lost}
      {typo(t('La loss a dépassé 1 000 : ce learning rate est trop grand. Baisse-le et repars de zéro.', 'The loss has gone past 1,000: this learning rate is too large. Lower it and start from zero.'))}
    {:else if rising}
      {typo(t('La loss monte : le pas saute par-dessus le creux. Baisse le learning rate et repars de zéro.', 'The loss goes up: the step jumps over the hollow. Lower the learning rate and start from zero.'))}
    {:else if flat}
      {typo(t(`Les deux gradients sont presque nuls : la descente est arrivée au creux, en ${steps} pas.`, `Both gradients are almost zero: the descent has reached the hollow, in ${steps} steps.`))}
    {:else if steps}
      {typo(t('La loss baisse. Les gradients rétrécissent à mesure que le creux approche.', 'The loss goes down. The gradients shrink as the hollow gets closer.'))}
    {:else}
      {typo(t('Poids et biais partent de 0. Choisis un learning rate, puis avance.', 'Weight and bias start from 0. Choose a learning rate, then move.'))}
    {/if}
  </p>
</div>

<style>
  .demo { display: flex; flex-direction: column; gap: 12px; max-width: 520px; margin: 0 auto; }
  .controls { display: flex; flex-wrap: wrap; gap: 8px 24px; }
  .group { display: flex; align-items: center; gap: 8px; }
  .group > span { font-weight: 700; font-size: 0.9rem; }
  .actions { display: flex; flex-wrap: wrap; gap: 8px; }
  .actions button { min-height: 42px; padding: 4px 14px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface-2); color: var(--text); font: 600 0.9rem var(--font); cursor: pointer; }
  .actions button:first-child { border-color: var(--accent); color: var(--accent); }
  .actions button:disabled { opacity: 0.4; cursor: default; }
  .counts { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 6px; }
  .counts li { display: flex; justify-content: space-between; gap: 10px; padding: 8px 12px; border: 1px solid var(--border); border-radius: var(--radius); background: var(--surface); font-size: 0.9rem; }
  .counts b { font-family: var(--font-mono); }
  .counts b.or { color: var(--or); }
  .counts b.orange { color: var(--orange); }
  .counts li.loss { border-color: var(--rouge); }
  .counts li.loss b { color: var(--rouge); }
  .status { margin: 0; padding: 12px 14px; border: 1px solid transparent; border-radius: var(--radius); background: var(--surface-2); min-height: 3.4em; }
  .status.done { border-color: var(--vert); }
  .status.bad { border-color: var(--rouge); }
</style>
