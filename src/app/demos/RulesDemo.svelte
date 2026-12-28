<script lang="ts">
  /** Leçon 1 : une image à peindre, les deux faits que le programme y lit, les règles qui s'appliquent, la réponse. */
  import { BALL, BLACK, CRATE, darken, EMPTY, invert, shift, WHITE, type Image } from '../../engine/images';
  import { CENTER, CORNER, infer, readFacts, recognize, RULES } from '../../engine/rules';
  import { envOf } from '../../lessons/blocks';
  import { answerName, conditionsText, factName } from '../../lessons/01-rules/names';
  import type { Locale, ParamValues } from '../../lessons/types';
  import PixelGrid from '../figures/PixelGrid.svelte';
  import { typo } from '../typo';

  let { locale, values }: { locale: Locale; values: ParamValues } = $props();
  const t = $derived(envOf(locale, {}, {}).t);
  const threshold = $derived(Number(values.threshold));

  let image = $state<Image>(BALL.map((row) => [...row]));
  const facts = $derived(readFacts(image, threshold));
  const all = $derived(infer(facts));
  const answer = $derived(recognize(image, threshold));

  const examples = $derived<{ label: string; make: () => Image }[]>([
    { label: 'Ball', make: () => BALL },
    { label: 'Crate', make: () => CRATE },
    { label: t('Vide', 'Empty'), make: () => EMPTY },
  ]);
  const changes = $derived<{ label: string; make: () => Image }[]>([
    { label: t('Décaler', 'Shift'), make: () => shift(image, 1, 1) },
    { label: t('Inverser', 'Invert'), make: () => invert(image) },
    { label: t('Assombrir', 'Darken'), make: () => darken(image) },
  ]);

  // Le premier pixel d'un trait choisit la couleur : blanc s'il était sombre, noir s'il était clair.
  let brush = WHITE;
  function paint(row: number, column: number, start: boolean) {
    if (start) brush = image[row][column] > WHITE / 2 ? BLACK : WHITE;
    image[row][column] = brush;
  }
  const load = (next: Image) => (image = next.map((row) => [...row]));
</script>

{#snippet buttons(label: string, list: typeof examples)}
  <div class="group" role="group" aria-label={label}>
    <span>{label}</span>
    {#each list as b (b.label)}<button onclick={() => load(b.make())}>{b.label}</button>{/each}
  </div>
{/snippet}

<div class="demo">
  <div class="left">
    <div class="grid"><PixelGrid {image} alt={t('Image à peindre, huit pixels sur huit', 'Image to paint, eight pixels by eight')} mark={[CORNER, CENTER]} numbers="marked" onpaint={paint} /></div>
    <p class="answer" aria-live="polite">{typo(t('Réponse :', 'Answer:'))} <strong class={{ none: answer === 'no answer' }}>{answerName(t, answer)}</strong></p>
    {@render buttons(t('Exemples', 'Examples'), examples)}
    {@render buttons(t('Modifier', 'Change'), changes)}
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
  .answer strong.none { color: var(--sourd); }
  @media (max-width: 800px) {
    .demo { grid-template-columns: 1fr; gap: 18px; }
    .grid { max-width: 270px; }
  }
</style>
