<script lang="ts">
  /**
   * Leçon 9 : choisir quand arrêter l'entraînement. Le lecteur choisit un nombre de pas en regardant la loss
   * d'entraînement et la loss de validation, puis passe le test, qui ne sert qu'une fois : le choix se fige.
   */
  import { AT_MARKS, STOP, TEST, VALIDATION } from '../../engine/overfitting';
  import { envOf } from '../../lessons/blocks';
  import type { Locale, ParamValues } from '../../lessons/types';
  import Curves from '../figures/Curves.svelte';
  import Stepper from '../figures/Stepper.svelte';
  import { typo } from '../typo';

  let { locale }: { locale: Locale; values: ParamValues } = $props();
  const t = $derived(envOf(locale, {}, {}).t);

  let index = $state(1);
  let tested = $state(false);
  const mark = $derived(AT_MARKS[index]);
  const best = AT_MARKS.find((m) => m.steps === STOP)!;
  const num = (n: number, digits = 4) => String(Number(n.toFixed(digits))).replace('-', '−').replace('.', locale === 'fr' ? ',' : '.');
  const alt = $derived(t(`Les deux loss selon le nombre de pas, avec un trait au pas ${mark.steps} : entraînement ${num(mark.training)}, validation ${num(mark.validationLoss)}.`, `The two losses against the number of steps, with a line at step ${mark.steps}: training ${num(mark.training)}, validation ${num(mark.validationLoss)}.`));
</script>

<div class="demo">
  <Curves {locale} {alt} step={mark.steps} />

  <div class="controls">
    <div class="group">
      <span>{t('Nombre de pas', 'Number of steps')}</span>
      {#if tested}
        <b class="fixed">{mark.steps}</b>
      {:else}
        <Stepper value={index} min={0} max={AT_MARKS.length - 1} label={t('Nombre de pas, parmi neuf valeurs', 'Number of steps, among nine values')} text={String(mark.steps)} tone="texte" onchange={(v) => (index = v)} />
      {/if}
    </div>
  </div>

  <ul class="counts">
    <li class="loss"><span>{t('Loss d’entraînement', 'Training loss')}</span><b>{num(mark.training)}</b></li>
    <li class="loss"><span>{t('Loss de validation', 'Validation loss')}</span><b>{num(mark.validationLoss)}</b></li>
    <li><span>{t('Validation, photos justes', 'Validation, photos right')}</span><b>{mark.validation} / {VALIDATION.length}</b></li>
    <li class={{ test: tested }}><span>{t('Test, photos justes', 'Test, photos right')}</span><b>{tested ? `${mark.test} / ${TEST.length}` : '?'}</b></li>
  </ul>

  <div class="actions">
    <button onclick={() => (tested = true)} disabled={tested}>{t('Passer le test', 'Take the test')}</button>
    <button onclick={() => (tested = false)} disabled={!tested}>{t('Recommencer', 'Start again')}</button>
  </div>

  <p class={['status', { done: tested && mark.steps === STOP }]} aria-live="polite">
    {#if tested && mark.steps === STOP}
      {typo(t(`Test : ${mark.test} sur ${TEST.length}. C’est le pas où la loss de validation est la plus basse, et le test le confirme sur des photos jamais utilisées.`, `Test: ${mark.test} out of ${TEST.length}. This is the step where the validation loss is lowest, and the test confirms it on photos never used.`))}
    {:else if tested}
      {typo(t(`Test : ${mark.test} sur ${TEST.length}. Arrêté au pas ${STOP}, le modèle aurait eu ${best.test} sur ${TEST.length}. Le test a servi : changer le nombre de pas d’après lui en ferait un second jeu de validation.`, `Test: ${mark.test} out of ${TEST.length}. Stopped at step ${STOP}, the model would have had ${best.test} out of ${TEST.length}. The test has been used: changing the number of steps because of it would turn it into a second validation set.`))}
    {:else if mark.steps === STOP}
      {typo(t('La loss de validation est ici la plus basse des neuf valeurs proposées.', 'The validation loss is here the lowest of the nine values offered.'))}
    {:else if mark.steps < STOP}
      {typo(t('Les deux loss baissent encore : le modèle apprend. Le test reste caché tant que tu n’as pas choisi.', 'Both losses are still going down: the model is learning. The test stays hidden until you have chosen.'))}
    {:else}
      {typo(t('La loss d’entraînement baisse toujours, la loss de validation remonte : le modèle retient ses exemples.', 'The training loss is still going down, the validation loss is going up again: the model is retaining its examples.'))}
    {/if}
  </p>
</div>

<style>
  .demo { display: flex; flex-direction: column; gap: 12px; max-width: 520px; margin: 0 auto; }
  .controls { display: flex; flex-wrap: wrap; gap: 8px 24px; }
  .group { display: flex; align-items: center; gap: 8px; min-height: 42px; }
  .group > span { font-weight: 700; font-size: 0.9rem; }
  .fixed { font-family: var(--font-mono); }
  .actions { display: flex; flex-wrap: wrap; gap: 8px; }
  .actions button { min-height: 42px; padding: 4px 14px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface-2); color: var(--text); font: 600 0.9rem var(--font); cursor: pointer; }
  .actions button:first-child { border-color: var(--accent); color: var(--accent); }
  .actions button:disabled { opacity: 0.4; cursor: default; }
  .counts { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 6px; }
  .counts li { display: flex; justify-content: space-between; gap: 10px; padding: 8px 12px; border: 1px solid var(--border); border-radius: var(--radius); background: var(--surface); font-size: 0.9rem; }
  .counts b { font-family: var(--font-mono); }
  .counts li.loss b { color: var(--rouge); }
  .counts li.test { border-color: var(--accent); }
  .status { margin: 0; padding: 12px 14px; border: 1px solid transparent; border-radius: var(--radius); background: var(--surface-2); min-height: 3.4em; }
  .status.done { border-color: var(--vert); }
</style>
