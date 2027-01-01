<script lang="ts">
  /**
   * Leçon 7 : chercher la loss la plus basse à la main. Le lecteur règle le poids et le biais ; la droite du
   * modèle bouge, les erreurs se redessinent, et la démo affiche la loss, le classement et la meilleure loss
   * trouvée jusque-là.
   */
  import { BEST, EXAMPLES, GRID, lossOf, rightOf, type Linear } from '../../engine/loss';
  import { envOf } from '../../lessons/blocks';
  import type { Locale, ParamValues } from '../../lessons/types';
  import Fit from '../figures/Fit.svelte';
  import Stepper from '../figures/Stepper.svelte';
  import { typo } from '../typo';

  let { locale }: { locale: Locale; values: ParamValues } = $props();
  const t = $derived(envOf(locale, {}, {}).t);

  /** Les réglages en dixièmes, pour que dix pas de 0,1 fassent exactement 1. */
  let weightTenths = $state(5);
  let biasTenths = $state(5);
  const model = $derived<Linear>({ weight: weightTenths / 10, bias: biasTenths / 10 });
  const loss = $derived(lossOf(model));
  const right = $derived(rightOf(model));
  let lowest = $state(Infinity);
  $effect(() => {
    if (loss < lowest) lowest = loss;
  });
  const found = $derived(Math.abs(loss - BEST.loss) < 1e-9);
  const num = (n: number, digits = 4) => String(Number(n.toFixed(digits))).replace('-', '−').replace('.', locale === 'fr' ? ',' : '.');
  const alt = $derived(t(`Les huit exemples et la droite du modèle pour un poids de ${num(model.weight)} et un biais de ${num(model.bias)}. Loss : ${num(loss)}.`, `The eight examples and the line of the model for a weight of ${num(model.weight)} and a bias of ${num(model.bias)}. Loss: ${num(loss)}.`));
</script>

<div class="demo">
  <Fit {locale} {alt} {model} />

  <div class="controls">
    <div class="group">
      <span class="or">{t('Poids', 'Weight')}</span>
      <Stepper value={weightTenths} min={GRID.weight.min * 10} max={GRID.weight.max * 10} label={t('Poids, en dixièmes', 'Weight, in tenths')} text={num(model.weight)} tone="or" onchange={(v) => (weightTenths = v)} />
    </div>
    <div class="group">
      <span class="or">{t('Biais', 'Bias')}</span>
      <Stepper value={biasTenths} min={GRID.bias.min * 10} max={GRID.bias.max * 10} label={t('Biais, en dixièmes', 'Bias, in tenths')} text={num(model.bias)} tone="or" onchange={(v) => (biasTenths = v)} />
    </div>
  </div>

  <ul class="counts">
    <li class="loss"><span>{t('Loss', 'Loss')}</span><b>{num(loss)}</b></li>
    <li><span>{t('La plus basse trouvée', 'The lowest found')}</span><b>{num(lowest)}</b></li>
    <li><span>{t('Exemples bien classés', 'Examples classified right')}</span><b>{right} / {EXAMPLES.length}</b></li>
  </ul>

  <p class={['status', { done: found }]} aria-live="polite">
    {#if found}
      {typo(t('Aucun réglage de cette grille ne donne une loss plus basse.', 'No setting of this grid gives a lower loss.'))}
    {:else if loss > lowest + 1e-9}
      {typo(t('La loss remonte : ce changement éloigne les sorties des labels.', 'The loss goes up: this change moves the outputs away from the labels.'))}
    {:else}
      {typo(t('Change un réglage d’un pas, et garde le changement si la loss baisse.', 'Change one setting by one step, and keep the change if the loss goes down.'))}
    {/if}
  </p>
</div>

<style>
  .demo { display: flex; flex-direction: column; gap: 12px; max-width: 520px; margin: 0 auto; }
  .controls { display: flex; flex-wrap: wrap; gap: 8px 24px; }
  .group { display: flex; align-items: center; gap: 8px; }
  .group > span { color: var(--or); font-weight: 700; font-size: 0.9rem; }
  .counts { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 6px; }
  .counts li { display: flex; justify-content: space-between; gap: 10px; padding: 8px 12px; border: 1px solid var(--border); border-radius: var(--radius); background: var(--surface); font-size: 0.9rem; }
  .counts b { font-family: var(--font-mono); }
  .counts li.loss { border-color: var(--rouge); }
  .counts li.loss b { color: var(--rouge); }
  .status { margin: 0; padding: 12px 14px; border: 1px solid transparent; border-radius: var(--radius); background: var(--surface-2); min-height: 3.4em; }
  .status.done { border-color: var(--vert); }
</style>
