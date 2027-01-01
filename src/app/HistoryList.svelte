<script lang="ts">
  /** Les repères historiques d'une leçon : la date, le fait, et la publication où il se vérifie. */
  import { defaultValues, type HistoryEntry, type LessonModule, type Locale } from '../lessons/types';
  import { uiText } from './i18n.svelte';
  import { typo } from './typo';
  import { figureOf } from './figures';
  import Prose from './Prose.svelte';

  let { lesson, locale, entries }: { lesson: LessonModule; locale: Locale; /** Les repères d'une seule étape, quand la page découpe son Histoire : ni sommaire ni intertitre. */ entries?: HistoryEntry[] } = $props();
  const shown = $derived(entries ?? lesson.history);
  /** Les périodes de la frise, s'il y en a : un sommaire en tête y mène. */
  const periods = $derived(entries ? [] : lesson.history.filter((e) => e.period));
  const periodId = (date: string) => `period-${lesson.id}-${date}`;
  const go = (date: string) => document.getElementById(periodId(date))?.scrollIntoView({ behavior: 'smooth', block: 'start' });
</script>

<section>
  <h3>{uiText(locale, 'historyFacts')}</h3>
  {#if periods.length > 1}
    <p class="periods">{#each periods as p (p.date)}<button onclick={() => go(p.date)}>{typo(p.period![locale])}</button>{/each}</p>
  {/if}
  <ol>
    {#each shown as e (e.date + e.source.url)}
      {const fig = $derived(figureOf(lesson, e.figure))}
      {#if e.period && !entries}<li class="period" id={periodId(e.date)}>{typo(e.period[locale])}</li>{/if}
      <li>
        {const date = $derived(e.dateText?.[locale] ?? e.date)}
        <span class={['date', date.length > 5 && 'long']}>{typo(date)}</span>
        <div>
          <strong>{typo(e.texts[locale].title)}</strong>
          <Prose text={e.texts[locale].text} />
          {#if fig}<div class="fig"><fig.is {locale} values={defaultValues(lesson)} {...fig.props} /></div>{/if}
          <p class="source">{uiText(locale, 'readMore')}{uiText(locale, 'colon')} <a href={e.source.url} target="_blank" rel="noopener">{typo(e.source.label)}</a></p>
        </div>
      </li>
    {/each}
  </ol>
</section>

<style>
  h3 { margin: 0 0 14px; font-size: 1.1rem; }
  ol { list-style: none; margin: 0; padding: 0; max-width: 72ch; }
  li { display: grid; grid-template-columns: 4.5rem 1fr; gap: 14px; padding-bottom: 22px; }
  li > div { position: relative; padding-left: 18px; border-left: 2px solid var(--trait); }
  li > div::before { content: ''; position: absolute; left: -6px; top: 7px; width: 10px; height: 10px; border-radius: 50%; background: var(--or); }
  .periods { display: flex; flex-wrap: wrap; gap: 8px; margin: 0 0 18px; }
  .periods button { padding: 6px 12px; border: 1px solid var(--border); border-radius: 999px; background: var(--surface-2); color: var(--text); font: 600 0.88rem/1.3 var(--font); cursor: pointer; }
  .period { scroll-margin-top: 84px; display: block; padding: 6px 0 14px; color: var(--sourd); font: 700 0.95rem/1.4 var(--font-display); }
  .date { color: var(--or); font: 700 1.05rem/1.4 var(--font-display); text-align: right; }
  .date.long { font-size: 0.82rem; line-height: 1.35; padding-top: 3px; }
  strong { display: block; margin-bottom: 4px; font: 700 1.02rem/1.4 var(--font-display); }
  li :global(p) { margin: 0; color: var(--sourd); }
  .fig { margin: 12px 0 10px; max-width: 480px; }
  .source { margin-top: 6px !important; font-size: 0.85rem; overflow-wrap: anywhere; }
  @media (max-width: 800px) { li:not(.period) { grid-template-columns: 3rem 1fr; gap: 10px; } }
</style>
