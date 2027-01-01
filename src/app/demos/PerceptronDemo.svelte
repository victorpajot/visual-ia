<script lang="ts">
  /**
   * Leçon 4 : entraîner un perceptron. Le lecteur coche les exemples à lui montrer, puis avance d'un exemple
   * ou d'un passage entier ; la démo montre la correction, l'image des poids, et les réponses sur huit images
   * que le perceptron ne voit jamais pendant l'entraînement.
   */
  import { blank, correct, gridOf, predict, sampleOf, TRAINING, UNSEEN, type Model, type Picture } from '../../engine/perceptron';
  import { envOf } from '../../lessons/blocks';
  import type { Locale, ParamValues } from '../../lessons/types';
  import PixelGrid from '../figures/PixelGrid.svelte';
  import { typo } from '../typo';

  let { locale }: { locale: Locale; values: ParamValues } = $props();
  const t = $derived(envOf(locale, {}, {}).t);

  const nameOf = (label: number) => (label ? 'Crate' : 'Ball');
  const num = (n: number) => (n < 0 ? `−${-n}` : String(n));

  let chosen = $state(TRAINING.map(() => true));
  let model = $state<Model>(blank(64));
  /** Le rang, parmi les exemples cochés, du prochain exemple à montrer. */
  let next = $state(0);
  let corrections = $state(0);
  let passes = $state(0);
  /** Erreurs depuis le début du passage en cours, et dernier exemple montré. */
  let errors = 0;
  let clean = $state(false);
  let last = $state<{ item: Picture; output: number } | undefined>();

  const examples = $derived(TRAINING.filter((_, k) => chosen[k]));
  const right = $derived(UNSEEN.filter((item) => predict(model, item.image.flat()) === item.label).length);

  function reset() {
    model = blank(64);
    next = 0;
    corrections = 0;
    passes = 0;
    errors = 0;
    clean = false;
    last = undefined;
  }
  function toggle(k: number) {
    chosen[k] = !chosen[k];
    reset();
  }
  /** Montre un exemple : le perceptron répond, et se corrige s'il se trompe. */
  function show() {
    if (!examples.length) return;
    const item = examples[next];
    const output = predict(model, item.image.flat());
    last = { item, output };
    if (output !== item.label) {
      model = correct(model, sampleOf(item));
      corrections++;
      errors++;
    }
    next++;
    if (next >= examples.length) {
      next = 0;
      passes++;
      clean = errors === 0;
      errors = 0;
    }
  }
  function pass() {
    do show();
    while (next !== 0);
  }
</script>

<div class="demo">
  <section>
    <h3>{t('Les exemples montrés au perceptron', 'The examples shown to the perceptron')}</h3>
    <div class="examples">
      {#each TRAINING as item, k (k)}
        <button class={['example', { off: !chosen[k] }]} aria-pressed={chosen[k]} onclick={() => toggle(k)} aria-label={`${nameOf(item.label)} ${k + 1}`}>
          <PixelGrid image={item.image} alt="" />
          <span class="name"><span class="tick" aria-hidden="true">{chosen[k] ? '✓' : ''}</span><span class="rose">{nameOf(item.label)}</span></span>
        </button>
      {/each}
    </div>
  </section>

  <div class="actions">
    <button onclick={show} disabled={!examples.length}>{t('Exemple suivant', 'Next example')}</button>
    <button onclick={pass} disabled={!examples.length}>{t('Un passage entier', 'A whole pass')}</button>
    <button onclick={reset}>{t('Recommencer', 'Start again')}</button>
  </div>

  <p class="status" aria-live="polite">
    {#if !examples.length}
      {t('Coche au moins un exemple.', 'Tick at least one example.')}
    {:else if !last}
      {typo(t('Poids et seuil à 0 : le perceptron répond Crate à tout.', 'Weights and threshold at 0: the perceptron answers Crate to everything.'))}
    {:else}
      {typo(t('Exemple montré :', 'Example shown:'))} <span class="rose">{nameOf(last.item.label)}</span>{typo(t(' ; réponse : ', '; answer: '))}<strong class={{ wrong: last.output !== last.item.label }}>{nameOf(last.output)}</strong>.
      {last.output === last.item.label ? t('Juste : rien ne change.', 'Right: nothing changes.') : t('Erreur : les poids et le seuil sont corrigés.', 'Error: the weights and the threshold are corrected.')}
    {/if}
  </p>

  <div class="state">
    <figure>
      <PixelGrid image={gridOf(model.weights)} signed numbers="all" alt={t('Les 64 poids du perceptron', 'The 64 weights of the perceptron')} />
      <figcaption><span class="or">{t('poids', 'weights')}</span>{typo(t(' ; ', '; '))}<span class="or">{t('seuil', 'threshold')}</span>{typo(t(' : ', ': '))}{num(model.threshold)}</figcaption>
    </figure>
    <ul class="counts">
      <li><span>{t('Corrections', 'Corrections')}</span><b>{corrections}</b></li>
      <li><span>{t('Passages', 'Passes')}</span><b>{passes}</b></li>
      <li class={{ done: clean }}><span>{t('Dernier passage', 'Last pass')}</span><b>{passes === 0 ? '–' : clean ? t('sans erreur', 'no error') : t('avec erreurs', 'with errors')}</b></li>
    </ul>
  </div>

  <section>
    <h3>{t('Huit images jamais vues', 'Eight images never seen')} <span class="score">{right} / 8</span></h3>
    <div class="examples">
      {#each UNSEEN as item, k (k)}
        {const output = $derived(predict(model, item.image.flat()))}
        <figure class="unseen">
          <PixelGrid image={item.image} alt={nameOf(item.label)} />
          <figcaption><strong class={{ wrong: output !== item.label }}>{nameOf(output)}</strong></figcaption>
        </figure>
      {/each}
    </div>
  </section>
</div>

<style>
  .demo { display: flex; flex-direction: column; gap: 14px; max-width: 560px; margin: 0 auto; }
  h3 { margin: 0 0 8px; font-size: 0.95rem; color: var(--sourd); }
  .score { margin-left: 8px; color: var(--texte); font: 700 1rem var(--font-mono); }
  .examples { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px; }
  .example { display: flex; flex-direction: column; gap: 4px; padding: 6px; border: 1px solid var(--accent); border-radius: 8px; background: var(--surface-2); font: 600 0.8rem var(--font); cursor: pointer; }
  .example.off { border-color: var(--border); border-style: dashed; opacity: 0.4; }
  .name { display: flex; justify-content: center; gap: 4px; }
  .tick { color: var(--accent); font-weight: 700; }
  .rose { color: var(--rose); font-weight: 700; }
  .or { color: var(--or); font-weight: 700; }
  .actions { display: flex; flex-wrap: wrap; gap: 8px; }
  .actions button { min-height: 42px; padding: 4px 14px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface-2); color: var(--text); font: 600 0.9rem var(--font); cursor: pointer; }
  .actions button:first-child { border-color: var(--accent); color: var(--accent); }
  .actions button:disabled { opacity: 0.4; cursor: default; }
  .status { margin: 0; padding: 12px 14px; border-radius: var(--radius); background: var(--surface-2); min-height: 3.4em; }
  strong { color: var(--vert); }
  strong.wrong { color: var(--rouge); }
  .state { display: grid; grid-template-columns: minmax(0, 260px) minmax(0, 1fr); gap: 16px; align-items: start; }
  figure { margin: 0; display: flex; flex-direction: column; gap: 6px; min-width: 0; }
  figcaption { color: var(--sourd); font-size: 0.86rem; text-align: center; }
  .counts { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 6px; }
  .counts li { display: flex; justify-content: space-between; gap: 10px; padding: 8px 12px; border: 1px solid var(--border); border-radius: var(--radius); background: var(--surface); font-size: 0.9rem; }
  .counts li.done { border-color: var(--vert); }
  .counts b { font-family: var(--font-mono); }
  .unseen figcaption { font-size: 0.8rem; }
  @media (max-width: 560px) {
    .state { grid-template-columns: 1fr; }
    .state figure { max-width: 260px; margin: 0 auto; width: 100%; }
  }
</style>
