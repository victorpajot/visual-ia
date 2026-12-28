<script lang="ts">
  /**
   * Leçon 1 : une image à modifier ou à peindre, les deux faits que le programme y lit, les règles qui
   * s'appliquent, la réponse. Tant que l'image vient d'un exemple, la réponse attendue est connue.
   */
  import { BALL, BLACK, CRATE, darken, EMPTY, invert, shift, WHITE, type Image } from '../../engine/images';
  import { CENTER, CORNER, infer, readFacts, recognize, RULES, type Answer } from '../../engine/rules';
  import { envOf } from '../../lessons/blocks';
  import { answerName, conditionsText, factName } from '../../lessons/01-rules/names';
  import type { Locale, ParamValues } from '../../lessons/types';
  import PixelGrid from '../figures/PixelGrid.svelte';
  import { typo } from '../typo';

  let { locale, values }: { locale: Locale; values: ParamValues } = $props();
  const t = $derived(envOf(locale, {}, {}).t);
  const threshold = $derived(Number(values.threshold));

  let image = $state<Image>(CRATE.map((row) => [...row]));
  const facts = $derived(readFacts(image, threshold));
  const all = $derived(infer(facts));
  const answer = $derived(recognize(image, threshold));

  /** La réponse attendue ; inconnue dès que le lecteur peint. */
  let expected = $state<Answer | undefined>('crate');
  /** Ce que vient de faire le dernier bouton « Modifier ». */
  let done = $state('');

  interface Action { label: string; make: () => Image; expected?: Answer; note?: string }
  const examples = $derived<Action[]>([
    { label: 'Ball', make: () => BALL, expected: 'ball' },
    { label: 'Crate', make: () => CRATE, expected: 'crate' },
    { label: t('Vide', 'Empty'), make: () => EMPTY, expected: 'no answer' },
  ]);
  const changes = $derived<Action[]>([
    { label: t('Décaler', 'Shift'), make: () => shift(image, 1, 1), note: t("L'image avance d'un pixel vers la droite et vers le bas.", 'The image moves one pixel right and down.') },
    { label: t('Inverser', 'Invert'), make: () => invert(image), note: t('Chaque pixel devient 9 − sa valeur, comme avec le node Invert de Nuke.', 'Each pixel becomes 9 − its value, as with the Invert node in Nuke.') },
    { label: t('Assombrir', 'Darken'), make: () => darken(image), note: t("Un stop de moins : chaque valeur est divisée par 2, arrondie à l'entier inférieur.", 'One stop down: each value is divided by 2, rounded down.') },
  ]);

  // Le premier pixel d'un trait choisit la couleur : blanc s'il était sombre, noir s'il était clair.
  let brush = WHITE;
  function paint(row: number, column: number, start: boolean) {
    if (start) brush = image[row][column] > WHITE / 2 ? BLACK : WHITE;
    image[row][column] = brush;
    expected = undefined;
    done = '';
  }
  function run(action: Action) {
    image = action.make().map((row) => [...row]);
    if (action.expected) expected = action.expected;
    done = action.note ?? '';
  }
</script>

{#snippet buttons(label: string, list: Action[])}
  <div class="group" role="group" aria-label={label}>
    <span>{label}</span>
    {#each list as b (b.label)}<button onclick={() => run(b)}>{b.label}</button>{/each}
  </div>
{/snippet}

<div class="demo">
  <div class="left">
    <div class="grid"><PixelGrid {image} alt={t('Image à peindre, huit pixels sur huit', 'Image to paint, eight pixels by eight')} mark={[CORNER, CENTER]} numbers="marked" onpaint={paint} /></div>
    <p class="answer" aria-live="polite">{typo(t('Réponse :', 'Answer:'))} <strong class={{ wrong: expected && answer !== expected, none: !expected && answer === 'no answer' }}>{answerName(t, answer)}</strong>
      {#if expected}<span class="expected">{typo(t('attendue :', 'expected:'))} <b>{answerName(t, expected)}</b></span>{/if}
    </p>
    {@render buttons(t('Exemples', 'Examples'), examples)}
    {@render buttons(t('Modifier', 'Change'), changes)}
    {#if done}<p class="done">{typo(done)}</p>{/if}
  </div>

  <div class="right">
    <section>
      <h3>{t('Faits lus', 'Facts read')}</h3>
      <ul>
        {#each [CORNER, CENTER] as [r, c], n (n)}
          <li class="fact"><code><span class="ciel">{image[r][c]}</span> {image[r][c] > threshold ? '>' : '≤'} <span class="or">{threshold}</span></code><span>{factName(t, facts[n])}</span></li>
        {/each}
      </ul>
    </section>
    <section>
      <h3>{t('Règles', 'Rules')}</h3>
      <ul>
        {#each RULES as rule, n (n)}
          {const applies = $derived(all.includes(rule.conclusion))}
          <li class={['rule', { applies }]}>
            <span class="if">{t('SI', 'IF')}</span> {conditionsText(t, rule.conditions)}
            <span class="then">{t('ALORS', 'THEN')} <b>{factName(t, rule.conclusion)}</b></span>
            <span class="state">{applies ? t("s'applique", 'applies') : '–'}</span>
          </li>
        {/each}
      </ul>
    </section>
  </div>
</div>

<style>
  .demo { display: grid; grid-template-columns: minmax(0, 340px) minmax(0, 1fr); gap: 28px; align-items: start; }
  .left, .right { display: flex; flex-direction: column; gap: 14px; min-width: 0; }
  .grid { width: 100%; max-width: 340px; margin: 0 auto; }
  .group { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; }
  .group span { flex: 0 0 5.2em; color: var(--text-dim); font-size: 0.85rem; }
  button { min-height: 40px; padding: 4px 12px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface-2); color: var(--text); font: 600 0.88rem var(--font); cursor: pointer; }
  button:hover { border-color: var(--accent); }
  h3 { margin: 0 0 8px; font-size: 0.95rem; color: var(--sourd); }
  ul { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 6px; }
  li { padding: 8px 12px; border: 1px solid var(--border); border-radius: var(--radius); background: var(--surface); }
  .fact { display: flex; gap: 14px; align-items: center; }
  .fact code { background: none; padding: 0; font: 600 1rem var(--font-mono); min-width: 4em; }
  .ciel { color: var(--ciel); }
  .or { color: var(--or); }
  .rule { display: flex; flex-wrap: wrap; align-items: center; gap: 2px 8px; opacity: 0.5; border-style: dashed; }
  .rule.applies { opacity: 1; border-style: solid; border-color: var(--sourd); }
  .if, .then { font-size: 0.92rem; }
  .if { color: var(--text-dim); }
  .state { margin-left: auto; color: var(--sourd); font-size: 0.8rem; }
  .answer { margin: 0; padding: 12px 14px; border-radius: var(--radius); background: var(--surface-2); font-size: 1.1rem; }
  .answer strong { color: var(--vert); font-size: 1.25rem; }
  .answer strong.wrong { color: var(--rouge); }
  .expected { float: right; padding-top: 4px; color: var(--sourd); font-size: 0.92rem; }
  .expected b { color: var(--rose); }
  .done { margin: 0; color: var(--sourd); font-size: 0.88rem; }
  .answer strong.none { color: var(--sourd); }
  @media (max-width: 800px) {
    .demo { grid-template-columns: 1fr; gap: 18px; }
    .grid { max-width: 270px; }
  }
</style>
