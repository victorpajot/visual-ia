<script lang="ts">
  /** Leçon 0 : reconnaître, dans une situation de tous les jours, laquelle des quatre capacités elle met en avant. */
  import { CAPACITIES, SITUATIONS, type Capacity } from '../../lessons/00-intelligence/capacities';
  import type { Locale, ParamValues } from '../../lessons/types';
  import { typo } from '../typo';

  let { locale }: { locale: Locale; values: ParamValues } = $props();
  const t = $derived((fr: string, en: string) => typo(locale === 'fr' ? fr : en));
  let index = $state(0);
  let picked = $state<Capacity | null>(null);
  let score = $state(0);
  const done = $derived(index >= SITUATIONS.length);
  const situation = $derived(SITUATIONS[Math.min(index, SITUATIONS.length - 1)]);
  const answer = $derived(CAPACITIES.find((c) => c.id === situation.is)!);

  function pick(id: Capacity) {
    if (picked) return;
    picked = id;
    if (id === situation.is) score += 1;
  }
  function next() {
    index += 1;
    picked = null;
  }
  function restart() {
    index = 0;
    picked = null;
    score = 0;
  }
</script>

<div class="demo">
  {#if done}
    <p class="count">{t(`${score} bonnes réponses sur ${SITUATIONS.length}`, `${score} right answers out of ${SITUATIONS.length}`)}</p>
    <p class="why">{t("Dans la vie, une même situation mêle souvent plusieurs de ces capacités.", 'In real life, one situation often mixes several of these abilities.')}</p>
    <button class="go" onclick={restart}>{t('Recommencer', 'Start again')}</button>
  {:else}
    <p class="count">{t(`Situation ${index + 1} sur ${SITUATIONS.length}`, `Situation ${index + 1} of ${SITUATIONS.length}`)}</p>
    <p class="situation">{typo(situation.text[locale])}</p>
    <div class="choices">
      {#each CAPACITIES as c (c.id)}
        <button class={{ right: picked !== null && c.id === situation.is, wrong: picked === c.id && c.id !== situation.is }} aria-pressed={picked === c.id} disabled={picked !== null && picked !== c.id && c.id !== situation.is} onclick={() => pick(c.id)}>{c.name[locale]}</button>
      {/each}
    </div>
    <div class="feedback" aria-live="polite">
      {#if picked}
        <p class="verdict"><strong class={{ ok: picked === situation.is }}>{picked === situation.is ? t('Oui.', 'Yes.') : t('Pas tout à fait.', 'Not quite.')}</strong> {answer.name[locale]}{t(' : ', ': ')}{typo(answer.means[locale])}.</p>
        <p class="why">{typo(situation.why[locale])}</p>
        <button class="go" onclick={next}>{index + 1 < SITUATIONS.length ? t('Situation suivante', 'Next situation') : t('Voir le résultat', 'See the result')}</button>
      {/if}
    </div>
  {/if}
</div>

<style>
  .demo { display: flex; flex-direction: column; gap: 14px; max-width: 560px; }
  p { margin: 0; }
  .count { color: var(--sourd); font-size: 0.88rem; }
  .situation { padding: 14px 16px; border: 1px solid var(--border); border-radius: var(--radius); background: var(--surface-2); color: var(--text); font-size: 1.08rem; line-height: 1.5; }
  .choices { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
  button { min-height: 48px; padding: 6px 12px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface-2); color: var(--text); font: 600 0.95rem var(--font); cursor: pointer; }
  button:hover:not(:disabled) { border-color: var(--accent); }
  button:disabled { opacity: 0.45; cursor: default; }
  button.right { border-color: var(--vert); color: var(--vert); opacity: 1; }
  button.wrong { border-color: var(--rouge); color: var(--rouge); }
  .feedback { display: flex; flex-direction: column; gap: 10px; min-height: 9.5em; }
  .verdict strong { color: var(--rouge); }
  .verdict strong.ok { color: var(--vert); }
  .why { color: var(--sourd); }
  .go { align-self: flex-start; color: var(--accent); }
</style>
