<script lang="ts">
  /**
   * Leçon 0 : une image à peindre, que deux programmes regardent. Celui à règles (leçon 1) ne change jamais ;
   * celui à exemples apprend deux objets, A et B, que le lecteur lui montre.
   */
  import { differences, nearest, type Example } from '../../engine/examples';
  import { BLACK, CROSS, EMPTY, FRAME, shift, WHITE, type Image } from '../../engine/images';
  import { DEFAULT_THRESHOLD, recognize } from '../../engine/rules';
  import { envOf } from '../../lessons/blocks';
  import { answerName } from '../../lessons/01-rules/names';
  import type { Locale, ParamValues } from '../../lessons/types';
  import PixelGrid from '../figures/PixelGrid.svelte';
  import { typo } from '../typo';

  let { locale }: { locale: Locale; values: ParamValues } = $props();
  const t = $derived(envOf(locale, {}, {}).t);

  type Name = 'A' | 'B';
  const NAMES: Name[] = ['A', 'B'];
  const copy = (source: Image): Image => source.map((row) => [...row]);

  let image = $state<Image>(shift(CROSS, 2, 0));
  let examples = $state<Example<Name>[]>([{ name: 'A', image: CROSS }, { name: 'B', image: FRAME }]);

  const byRules = $derived(recognize(image, DEFAULT_THRESHOLD));
  const byExamples = $derived(nearest(examples, image));
  const distances = $derived(examples.map((e) => differences(e.image, image)));
  const closest = $derived(Math.min(...distances));

  // Le premier pixel d'un trait choisit la couleur : blanc s'il était sombre, noir s'il était clair.
  let brush = WHITE;
  function paint(row: number, column: number, start: boolean) {
    if (start) brush = image[row][column] > WHITE / 2 ? BLACK : WHITE;
    image[row][column] = brush;
  }
  /** Montrer l'image avec son nom ; la même image montrée deux fois garde le dernier nom donné. */
  function teach(name: Name) {
    examples = [...examples.filter((e) => differences(e.image, image) > 0), { name, image: copy(image) }];
  }
</script>

<div class="demo">
  <div class="left">
    <div class="grid"><PixelGrid {image} alt={t('Image à peindre, huit pixels sur huit', 'Image to paint, eight pixels by eight')} onpaint={paint} /></div>
    <div class="group" role="group" aria-label="Image">
      <span>Image</span>
      <button onclick={() => (image = copy(CROSS))}>{t('Croix', 'Cross')}</button>
      <button onclick={() => (image = copy(FRAME))}>{t('Cadre', 'Frame')}</button>
      <button onclick={() => (image = copy(EMPTY))}>{t('Vide', 'Empty')}</button>
      <button onclick={() => (image = shift(image, 1, 0))}>{t('Décaler', 'Shift')}</button>
    </div>
    <div class="group" role="group" aria-label={t('Donner en exemple', 'Give as an example')}>
      <span>{t('Exemple', 'Example')}</span>
      {#each NAMES as name (name)}<button class="teach" onclick={() => teach(name)}>{t(`C'est ${name}`, `This is ${name}`)}</button>{/each}
      <button onclick={() => (examples = [])} disabled={!examples.length}>{t('Tout oublier', 'Forget all')}</button>
    </div>
  </div>

  <div class="right" aria-live="polite">
    <section>
      <h3>{t('Programme à règles', 'Program with rules')}</h3>
      <p class="answer">{typo(t('Réponse :', 'Answer:'))} <strong class={{ none: byRules === 'no answer' }}>{answerName(t, byRules)}</strong></p>
      <p class="note">{typo(t('Il ne connaît que Ball et Crate, quoi que tu lui montres.', 'It only knows Ball and Crate, whatever you show it.'))}</p>
    </section>
    <section>
      <h3>{t('Programme à exemples', 'Program with examples')}</h3>
      <p class="answer">{typo(t('Réponse :', 'Answer:'))} <strong class={{ none: !byExamples }}>{byExamples ?? (examples.length ? t('il hésite', 'it hesitates') : t('aucune réponse', 'no answer'))}</strong></p>
      {#if examples.length}
        <p class="note">{typo(t('Pixels différents, pour chacun de ses exemples :', 'Different pixels, for each of its examples:'))}</p>
        <ul>
          {#each examples as e, n (n)}
            <li class={{ closest: distances[n] === closest }}>
              <PixelGrid image={e.image} alt={t(`Exemple de ${e.name}`, `Example of ${e.name}`)} />
              <span><b>{e.name}</b> {distances[n]}</span>
            </li>
          {/each}
        </ul>
      {:else}
        <p class="note">{typo(t("Il n'a aucun exemple : peins un objet, puis dis-lui son nom.", 'It has no example: paint an object, then tell it its name.'))}</p>
      {/if}
    </section>
  </div>
</div>

<style>
  .demo { display: grid; grid-template-columns: minmax(0, 340px) minmax(0, 1fr); gap: 28px; align-items: start; }
  .left, .right { display: flex; flex-direction: column; gap: 14px; min-width: 0; }
  .grid { width: 100%; max-width: 340px; margin: 0 auto; }
  .group { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; }
  .group span { flex: 0 0 4.4em; color: var(--text-dim); font-size: 0.85rem; }
  button { min-height: 40px; padding: 4px 11px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface-2); color: var(--text); font: 600 0.88rem var(--font); cursor: pointer; }
  button:hover:not(:disabled) { border-color: var(--accent); }
  button:disabled { opacity: 0.45; cursor: default; }
  .teach { color: var(--rose); }
  section { display: flex; flex-direction: column; gap: 8px; }
  h3 { margin: 0; font-size: 0.95rem; color: var(--sourd); }
  .answer { margin: 0; padding: 10px 14px; border-radius: var(--radius); background: var(--surface-2); font-size: 1.05rem; }
  .answer strong { color: var(--vert); font-size: 1.2rem; }
  .answer strong.none { color: var(--sourd); }
  .note { margin: 0; color: var(--sourd); font-size: 0.88rem; }
  ul { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(76px, 1fr)); gap: 8px; }
  li { display: flex; flex-direction: column; gap: 4px; padding: 6px; border: 1px solid var(--border); border-radius: var(--radius); background: var(--surface); text-align: center; font: 600 0.9rem var(--font-mono); }
  li.closest { border-color: var(--vert); }
  li b { color: var(--rose); }
  @media (max-width: 800px) {
    .demo { grid-template-columns: 1fr; gap: 18px; }
    .grid { max-width: 270px; }
  }
</style>
