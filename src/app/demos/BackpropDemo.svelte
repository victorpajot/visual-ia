<script lang="ts">
  /**
   * Leçon 11 : les deux passes du plus petit réseau, en direct. Le lecteur change l'entrée et les deux poids,
   * lit le signal d'erreur et le gradient de chaque réglage, puis applique des pas de la descente.
   */
  import { backwardChain, forwardChain, HAND, HAND_RATE, LABEL, stepChain, X, type Chain } from '../../engine/backprop';
  import { envOf } from '../../lessons/blocks';
  import type { Locale, ParamValues } from '../../lessons/types';
  import ChainPass from '../figures/ChainPass.svelte';
  import Stepper from '../figures/Stepper.svelte';
  import { typo } from '../typo';

  let { locale }: { locale: Locale; values: ParamValues } = $props();
  const t = $derived(envOf(locale, {}, {}).t);

  let x = $state(X);
  let settings = $state<Chain>(HAND);
  let steps = $state(0);
  const pass = $derived(forwardChain(x, LABEL, settings));
  const back = $derived(backwardChain(x, LABEL, settings));
  const cut = $derived(pass.sum <= 0);
  const done = $derived(pass.loss < 0.001);
  const KEYS = ['w', 'b', 'v', 'c'] as const;
  const names = $derived({
    w: t('w, poids du neurone caché', 'w, weight of the hidden neuron'),
    b: t('b, biais du neurone caché', 'b, bias of the hidden neuron'),
    v: t('v, poids de la sortie', 'v, weight of the output'),
    c: t('c, biais de la sortie', 'c, bias of the output'),
  });

  function set(key: 'w' | 'v', tenths: number) {
    settings = { ...settings, [key]: tenths / 10 };
  }
  function step() {
    settings = stepChain(settings, back.gradients, HAND_RATE);
    steps++;
  }
  function reset() {
    x = X;
    settings = HAND;
    steps = 0;
  }
  const num = (n: number, digits = 3) => String(Number(n.toFixed(digits))).replace('-', '−').replace('.', locale === 'fr' ? ',' : '.');
  /** Un poids affiché au dixième près pour son Stepper, sans sortir de sa plage. */
  const tenths = (n: number) => Math.max(-10, Math.min(10, Math.round(n * 10)));
  const alt = $derived(
    t(
      `Le réseau avec l’entrée ${num(x)} : somme ${num(pass.sum)}, neurone caché ${num(pass.hidden)}, sortie ${num(pass.output)}, loss ${num(pass.loss)}. Passe arrière : δ de la sortie ${num(back.deltaOutput)}, δ du neurone caché ${num(back.deltaHidden)}, gradient de v ${num(back.gradients.v)}, gradient de w ${num(back.gradients.w)}.`,
      `The network with the input ${num(x)}: sum ${num(pass.sum)}, hidden neuron ${num(pass.hidden)}, output ${num(pass.output)}, loss ${num(pass.loss)}. Backward pass: δ of the output ${num(back.deltaOutput)}, δ of the hidden neuron ${num(back.deltaHidden)}, gradient of v ${num(back.gradients.v)}, gradient of w ${num(back.gradients.w)}.`,
    ),
  );
</script>

<div class="demo">
  <ChainPass {locale} {alt} {x} label={LABEL} {settings} />

  <div class="controls">
    <div class="group">
      <span>{t('Entrée', 'Input')}</span>
      <Stepper value={x} min={-2} max={2} label={t('Entrée', 'Input')} text={num(x)} tone="ciel" onchange={(v) => (x = v)} />
    </div>
    <div class="group">
      <span>{t('Poids w', 'Weight w')}</span>
      <Stepper value={tenths(settings.w)} min={-10} max={10} label={t('Poids w, en dixièmes', 'Weight w, in tenths')} text={num(settings.w, 2)} tone="or" onchange={(v) => set('w', v)} />
    </div>
    <div class="group">
      <span>{t('Poids v', 'Weight v')}</span>
      <Stepper value={tenths(settings.v)} min={-10} max={10} label={t('Poids v, en dixièmes', 'Weight v, in tenths')} text={num(settings.v, 2)} tone="or" onchange={(v) => set('v', v)} />
    </div>
  </div>

  <table>
    <thead>
      <tr><th>{t('Réglage', 'Setting')}</th><th>{t('Valeur', 'Value')}</th><th>{t('Gradient', 'Gradient')}</th></tr>
    </thead>
    <tbody>
      {#each KEYS as key (key)}
        <tr class={{ still: back.gradients[key] === 0 }}>
          <td>{names[key]}</td>
          <td class="value">{num(settings[key])}</td>
          <td class="gradient">{num(back.gradients[key])}</td>
        </tr>
      {/each}
    </tbody>
  </table>

  <div class="actions">
    <button onclick={step}>{t(`Un pas, learning rate ${num(HAND_RATE)}`, `One step, learning rate ${num(HAND_RATE)}`)}</button>
    <button onclick={reset}>{t('Revenir au départ', 'Back to the start')}</button>
  </div>

  <p class={['status', { done }]} aria-live="polite">
    <b>{t(`${steps} pas · loss ${num(pass.loss, 4)}`, `${steps} ${steps === 1 ? 'step' : 'steps'} · loss ${num(pass.loss, 4)}`)}</b>
    {#if done}
      {typo(t('La sortie atteint presque le label : l’erreur est presque nulle, le signal qui remonte aussi. Il ne reste rien à corriger.', 'The output almost reaches the label: the error is almost zero, and so is the signal that goes back. Nothing is left to correct.'))}
    {:else if cut}
      {typo(t('ReLU coupe le neurone caché : son δ vaut 0, w et b ne reçoivent aucune correction. Le poids v non plus, puisqu’il multiplie un 0. Seul le biais c bouge à chaque pas.', 'ReLU cuts the hidden neuron: its δ is 0, w and b get no correction. Neither does the weight v, since it multiplies a 0. Only the bias c moves at each step.'))}
    {:else if settings.v === 0}
      {typo(t('Le poids v vaut 0 : le neurone caché n’agit pas sur la sortie, aucun signal ne remonte jusqu’à lui. Fais un pas : v change, et le signal passe au pas suivant.', 'The weight v is 0: the hidden neuron does not act on the output, no signal goes back to it. Take a step: v changes, and the signal gets through at the next step.'))}
    {:else}
      {typo(t('Les quatre réglages reçoivent un gradient. Fais des pas, puis passe l’entrée en négatif pour voir ce qui ne remonte plus.', 'The four settings get a gradient. Take steps, then make the input negative to see what no longer goes back.'))}
    {/if}
  </p>
</div>

<style>
  .demo { display: flex; flex-direction: column; gap: 12px; max-width: 520px; margin: 0 auto; }
  .controls { display: flex; flex-wrap: wrap; gap: 8px 20px; }
  .group { display: flex; align-items: center; gap: 8px; min-height: 42px; }
  .group > span { font-weight: 700; font-size: 0.9rem; }
  table { width: 100%; border-collapse: collapse; font-size: 0.88rem; }
  th, td { padding: 7px 8px; border-bottom: 1px solid var(--border); text-align: right; }
  th:first-child, td:first-child { text-align: left; }
  th { color: var(--text-dim); font-weight: 700; font-size: 0.78rem; }
  td.value { font-family: var(--font-mono); color: var(--or); }
  td.gradient { font-family: var(--font-mono); color: var(--orange); }
  tr.still td.gradient { color: var(--text-dim); }
  .actions { display: flex; flex-wrap: wrap; gap: 8px; }
  .actions button { min-height: 42px; padding: 4px 14px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface-2); color: var(--text); font: 600 0.9rem var(--font); cursor: pointer; }
  .actions button:first-child { border-color: var(--accent); color: var(--accent); }
  .status { margin: 0; padding: 12px 14px; border: 1px solid transparent; border-radius: var(--radius); background: var(--surface-2); min-height: 6em; }
  .status b { display: block; font-family: var(--font-mono); font-size: 0.85rem; margin-bottom: 4px; }
  .status.done { border-color: var(--vert); }
</style>
