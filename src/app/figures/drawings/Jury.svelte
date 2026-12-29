<script lang="ts">
  /** Quatre candidats devant cinq façons de juger : une case touchée donne la raison, un nom touché à gauche l'explique. */
  import { CANDIDATES, JURY, type Basis, type Verdict } from '../../../lessons/00-intelligence/positions';
  import type { Locale } from '../../../lessons/types';
  import { uiText } from '../../i18n.svelte';
  import Prose from '../../Prose.svelte';
  import { typo } from '../../typo';
  let { locale, ui, alt }: { locale: Locale; ui: Record<string, number | string>; alt: string } = $props();
  const t = $derived((fr: string, en: string) => (locale === 'fr' ? fr : en));
  const VERDICTS: Verdict[] = ['yes', 'part', 'no', 'none'];
  const word = $derived<Record<Verdict, string>>({ yes: t('oui', 'yes'), part: t('en partie', 'in part'), no: t('non', 'no'), none: t('ne se prononce pas', 'does not say') });
  const cell = $derived<Record<Verdict, string>>({ yes: t('oui', 'yes'), part: t('en partie', 'in part'), no: t('non', 'no'), none: '–' });
  const basis = $derived<Record<Basis, string>>({ author: t("l'auteur le dit", 'the author says so'), measured: t('mesuré dans une étude', 'measured in a study'), deduced: t('notre déduction', 'our deduction') });
  const picked = $derived(String(ui.jury).split('-'));
  const who = $derived(CANDIDATES.find((c) => c.id === picked[0]) ?? CANDIDATES[0]);
  const judge = $derived(JURY.find((j) => j.id === picked[1]) ?? JURY[0]);
  const about = $derived(picked[0] === 'about');
  const verdict = $derived(judge.cells[who.id]);
</script>

<div class="jury" role="group" aria-label={alt}>
  <table>
    <thead><tr><th></th>{#each CANDIDATES as c (c.id)}<th scope="col" class={{ on: !about && c.id === who.id }}>{c.short[locale]}</th>{/each}</tr></thead>
    <tbody>
      {#each JURY as j (j.id)}
        <tr>
          <th scope="row"><button class={['test', j.tone]} aria-pressed={about && j.id === judge.id} onclick={() => (ui.jury = `about-${j.id}`)}>{j.test[locale]}</button></th>
          {#each CANDIDATES as c (c.id)}
            {const v = $derived(j.cells[c.id][0])}
            <td><button class={v} aria-pressed={!about && c.id === who.id && j.id === judge.id} aria-label={`${j.test[locale]}, ${c.short[locale]}${uiText(locale, 'colon')} ${word[v]}`} onclick={() => (ui.jury = `${c.id}-${j.id}`)}>{cell[v]}</button></td>
          {/each}
        </tr>
      {/each}
    </tbody>
  </table>
  <div class="why" aria-live="polite">
    {#if about}
      <p class="who"><span class={judge.tone}>{judge.test[locale]}</span></p>
      <p class="from">{judge.by[locale]}</p>
      <div class="reason"><Prose text={judge.about[locale]} inline /></div>
      <p class="ask">{t('Ce qui est jugé', 'What is judged')}{uiText(locale, 'colon')} {typo(judge.looks[locale])}</p>
      <p class="ask">{t('La question posée', 'The question asked')}{uiText(locale, 'colon')} {typo(judge.question[locale])}</p>
      <p class="from">{t('Source', 'Source')}{uiText(locale, 'colon')} <a href={judge.source.url} target="_blank" rel="noopener">{typo(judge.source.label)}</a></p>
    {:else}
    <p class="who">{typo(who.name[locale])}</p>
    <p class="ask"><b class={judge.tone}>{judge.test[locale]}</b> {typo(judge.question[locale])}</p>
    <p><strong class={verdict[0]}>{word[verdict[0]]}</strong></p>
    <div class="reason"><Prose text={locale === 'fr' ? verdict[2] : verdict[3]} inline /></div>
    <p class="from">{basis[verdict[1]]} · <a href={judge.source.url} target="_blank" rel="noopener">{typo(judge.source.label)}</a></p>
    {/if}
  </div>
</div>
<p class="legend">{#each VERDICTS.slice(3) as v (v)}<b>{cell[v]}</b> {word[v]}{/each}</p>

<style>
  .jury { display: grid; grid-template-columns: minmax(0, 6fr) minmax(0, 5fr); gap: 18px; align-items: start; }
  table { width: 100%; table-layout: fixed; border-collapse: separate; border-spacing: 4px; }
  th { padding: 4px 0; color: var(--sourd); font: 600 0.82rem/1.25 var(--font); }
  thead th.on { color: var(--text); }
  thead th:first-child { width: 28%; }
  tbody th { text-align: left; font-weight: 700; }
  .turquoise { color: var(--turquoise); } .orange { color: var(--orange); } .violet { color: var(--violet); }
  td { padding: 0; }
  button { width: 100%; min-height: 48px; padding: 2px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface-2); font: 700 0.86rem/1.15 var(--font); cursor: pointer; }
  button.test { min-height: 48px; padding: 2px 4px; border-color: transparent; background: none; text-align: left; font: 700 0.82rem/1.2 var(--font); text-decoration: underline dotted; text-underline-offset: 3px; overflow-wrap: anywhere; }
  button[aria-pressed='true'] { outline: 2px solid var(--or); outline-offset: 1px; }
  .yes { color: var(--vert); } .no { color: var(--rouge); } .part { color: var(--texte); } .none { color: var(--sourd); }
  button.yes { background: color-mix(in srgb, var(--vert) 16%, var(--surface)); } button.no { background: color-mix(in srgb, var(--rouge) 14%, var(--surface)); }
  .why { display: flex; flex-direction: column; gap: 6px; min-height: 13.5em; padding: 14px; border: 1px solid var(--border); border-radius: var(--radius); background: var(--surface); }
  .why p { margin: 0; }
  .who { font: 700 1rem/1.35 var(--font-display); }
  .ask, .reason { color: var(--sourd); font-size: 0.95rem; line-height: 1.5; }
  .from, .legend { color: var(--text-dim); font-size: 0.85rem; }
  .legend { margin: 6px 0 0; }
  @media (max-width: 800px) { .jury { grid-template-columns: 1fr; gap: 12px; } }
</style>
