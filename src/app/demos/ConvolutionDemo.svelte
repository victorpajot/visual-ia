<script lang="ts">
  /**
   * Leçon 12 : déplacer Ball ou Crate dans l'image 16 × 16. La démo montre la feature map du filtre appris, sa
   * plus forte réponse, et deux sorties : celle du filtre, et celle du réseau de la leçon 10 entraîné sur les
   * mêmes huit images.
   */
  import { FIRST, forward, hiddenOutput, hiddenTrained, LAST, place, shownMap, SPOTS, trained } from '../../engine/convolution';
  import { BALL, CRATE } from '../../engine/images';
  import { HALF } from '../../engine/loss';
  import { envOf } from '../../lessons/blocks';
  import type { Locale, ParamValues } from '../../lessons/types';
  import PixelGrid from '../figures/PixelGrid.svelte';
  import Stepper from '../figures/Stepper.svelte';
  import { typo } from '../typo';

  let { locale }: { locale: Locale; values: ParamValues } = $props();
  const t = $derived(envOf(locale, {}, {}).t);

  let crate = $state(true);
  let right = $state(4);
  let down = $state(4);
  const net = trained().net;
  const hidden = hiddenTrained();
  /** La même échelle de gris pour les deux objets : le blanc est la plus forte réponse à Crate. */
  const top = forward(net, place(CRATE, 4, 4)).value;
  const name = $derived(crate ? 'Crate' : 'Ball');
  const label = $derived(crate ? 1 : 0);
  const image = $derived(place(crate ? CRATE : BALL, right, down));
  const pass = $derived(forward(net, image));
  const other = $derived(hiddenOutput(hidden, image));
  const said = (output: number) => (output >= HALF ? 'Crate' : 'Ball');
  const filterRight = $derived((pass.output >= HALF ? 1 : 0) === label);
  const otherRight = $derived((other >= HALF ? 1 : 0) === label);
  const seen = $derived(SPOTS.some(([r, d]) => r === right && d === down));
  const under = $derived([0, 1, 2].flatMap((i) => [0, 1, 2].map((j): [number, number] => [pass.row + i, pass.column + j])));
  /** Sur les 49 positions, combien le réseau de la leçon 10 en classe pour cet objet. */
  const span = Array.from({ length: LAST - FIRST + 1 }, (_, k) => FIRST + k);
  const otherCount = $derived(span.flatMap((d) => span.map((r) => hiddenOutput(hidden, place(crate ? CRATE : BALL, r, d)))).filter((output) => (output >= HALF ? 1 : 0) === label).length);
  const num = (n: number, digits = 2) => String(Number(n.toFixed(digits))).replace('-', '−').replace('.', locale === 'fr' ? ',' : '.');
</script>

<div class="demo">
  <div class="controls">
    <div class="group" role="group" aria-label={t('Objet', 'Object')}>
      <button class="pick" aria-pressed={!crate} onclick={() => (crate = false)}>Ball</button>
      <button class="pick" aria-pressed={crate} onclick={() => (crate = true)}>Crate</button>
    </div>
    <div class="group">
      <span>{t('Vers la droite', 'To the right')}</span>
      <Stepper value={right} min={FIRST} max={LAST} label={t('Décalage vers la droite, en pixels', 'Shift to the right, in pixels')} text={String(right)} tone="ciel" onchange={(v) => (right = v)} />
    </div>
    <div class="group">
      <span>{t('Vers le bas', 'Down')}</span>
      <Stepper value={down} min={FIRST} max={LAST} label={t('Décalage vers le bas, en pixels', 'Shift down, in pixels')} text={String(down)} tone="ciel" onchange={(v) => (down = v)} />
    </div>
  </div>

  <div class="views">
    <figure>
      <PixelGrid {image} mark={under} alt={t(`${name} dans l’image, décalée de ${right} pixels vers la droite et de ${down} vers le bas. Les neuf pixels de la plus forte réponse sont entourés.`, `${name} in the image, shifted ${right} pixels to the right and ${down} down. The nine pixels of the strongest answer are outlined.`)} />
      <figcaption class="input">{t('l’image', 'the image')}</figcaption>
    </figure>
    <figure>
      <PixelGrid image={shownMap(pass.map, top)} mark={[[pass.row, pass.column]]} alt={t(`La feature map du filtre appris. Sa plus forte réponse, ${num(pass.value)}, est à la ligne ${pass.row + 1}, colonne ${pass.column + 1}.`, `The feature map of the learned filter. Its strongest answer, ${num(pass.value)}, is at row ${pass.row + 1}, column ${pass.column + 1}.`)} />
      <figcaption class="map">{t('la feature map du filtre', 'the feature map of the filter')}</figcaption>
    </figure>
  </div>

  <ul class="counts">
    <li><span>{t('Plus forte réponse', 'Strongest answer')}</span><b class="violet">{num(pass.value)}</b></li>
    <li class={filterRight ? 'ok' : 'ko'}>
      <span>{t('Sortie du filtre appris', 'Output of the learned filter')}</span>
      <b>{num(pass.output)} · {said(pass.output)} {filterRight ? '✓' : '✗'}</b>
    </li>
    <li class={otherRight ? 'ok' : 'ko'}>
      <span>{t('Sortie du réseau de la leçon 10', 'Output of the network of lesson 10')}</span>
      <b>{num(other)} · {said(other)} {otherRight ? '✓' : '✗'}</b>
    </li>
    <li><span>{t(`Leçon 10 : positions justes pour ${name}`, `Lesson 10: positions right for ${name}`)}</span><b>{otherCount} / {span.length * span.length}</b></li>
  </ul>

  <p class="status" aria-live="polite">
    {#if seen}
      {typo(t('Cette position est l’une des quatre de l’entraînement : les deux réseaux répondent juste.', 'This position is one of the four used in training: both networks answer right.'))}
    {:else if !otherRight}
      {typo(t('Le réseau de la leçon 10 n’a jamais vu l’objet ici, et ses poids tiennent à la place des pixels : il se trompe. Le filtre recouvre les mêmes pixels qu’à l’entraînement : sa sortie n’a pas changé.', 'The network of lesson 10 has never seen the object here, and its weights depend on the place of the pixels: it is wrong. The filter covers the same pixels as in training: its output has not changed.'))}
    {:else}
      {typo(t('Ici, le réseau de la leçon 10 tombe juste, mais sa sortie a bougé. Celle du filtre est la même à toutes les positions.', 'Here, the network of lesson 10 gets it right, but its output has moved. That of the filter is the same at all the positions.'))}
    {/if}
  </p>
</div>

<style>
  .demo { display: flex; flex-direction: column; gap: 12px; max-width: 520px; margin: 0 auto; }
  .controls { display: flex; flex-wrap: wrap; gap: 8px 20px; }
  .group { display: flex; align-items: center; gap: 8px; min-height: 42px; }
  .group > span { font-weight: 700; font-size: 0.9rem; }
  .pick { min-height: 42px; padding: 4px 16px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface-2); color: var(--text); font: 600 0.9rem var(--font); cursor: pointer; }
  .pick[aria-pressed='true'] { border-color: var(--accent); color: var(--accent); }
  .views { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
  .views figure { margin: 0; display: flex; flex-direction: column; gap: 4px; }
  .views figcaption { text-align: center; font-size: 0.78rem; font-weight: 700; }
  .views figcaption.input { color: var(--ciel); }
  .views figcaption.map { color: var(--violet); }
  .counts { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 6px; }
  .counts li { display: flex; justify-content: space-between; align-items: center; gap: 10px; padding: 8px 12px; border: 1px solid var(--border); border-radius: var(--radius); background: var(--surface); font-size: 0.9rem; }
  .counts b { font-family: var(--font-mono); text-align: right; }
  .counts b.violet { color: var(--violet); }
  .counts li.ok { border-color: var(--vert); }
  .counts li.ok b { color: var(--vert); }
  .counts li.ko { border-color: var(--rouge); }
  .counts li.ko b { color: var(--rouge); }
  .status { margin: 0; padding: 12px 14px; border-radius: var(--radius); background: var(--surface-2); min-height: 5.6em; }
</style>
