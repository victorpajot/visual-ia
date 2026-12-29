<script lang="ts">
  /** Les repères historiques d'une leçon : la date, le fait, et la publication où il se vérifie. */
  import { defaultValues, type LessonModule, type Locale } from '../lessons/types';
  import { uiText } from './i18n.svelte';
  import { typo } from './typo';
  import { figureOf } from './figures';
  import Prose from './Prose.svelte';

  let { lesson, locale }: { lesson: LessonModule; locale: Locale } = $props();
</script>

<section>
  <h3>{uiText(locale, 'historyFacts')}</h3>
  <ol>
    {#each lesson.history as e (e.date + e.source.url)}
      {const fig = $derived(figureOf(lesson, e.figure))}
      {#if e.period}<li class="period">{typo(e.period[locale])}</li>{/if}
      <li>
        <span class="date">{e.date}</span>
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
  .period { display: block; padding: 6px 0 14px; color: var(--sourd); font: 700 0.95rem/1.4 var(--font-display); }
  .date { color: var(--or); font: 700 1.05rem/1.4 var(--font-display); text-align: right; }
  strong { display: block; margin-bottom: 4px; font: 700 1.02rem/1.4 var(--font-display); }
  li :global(p) { margin: 0; color: var(--sourd); }
  .fig { margin: 12px 0 10px; max-width: 480px; }
  .source { margin-top: 6px !important; font-size: 0.85rem; overflow-wrap: anywhere; }
  @media (max-width: 800px) { li:not(.period) { grid-template-columns: 3rem 1fr; gap: 10px; } }
</style>
