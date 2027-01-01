<script lang="ts">
  /**
   * Une leçon : un onglet à la fois (Histoire, Idée, Formule, Cas pratiques, Python, Quiz), choisi
   * dans le menu « Étape » de l'en-tête. Le panneau Réglages reste collé en bas des onglets où il agit.
   */
  import { defaultValues, type LessonModule, type Locale, type Tab } from '../lessons/types';
  import { findEntry } from '../lessons/lexicon';
  import { numberOf } from '../lessons/plan';
  import { lessons } from '../lessons/registry';
  import PageLink from './PageLink.svelte';
  import { uiText, type UiKey } from './i18n.svelte';
  import { navigate, routeUrl, LEXICON } from './router.svelte';
  import { lessonUi } from './ui.svelte';
  import { FIRST_TAB, historyStepOf, historySteps, stepEntries, tabsOf } from './tabs';
  import { tabLabel } from './tabLabel';
  import { typo } from './typo';
  import { figureOf, type FigureDef } from './figures';
  import { CASE_DEMOS, DEMOS } from './demos';
  import Prose from './Prose.svelte';
  import CodeView from './CodeView.svelte';
  import HistoryList from './HistoryList.svelte';
  import SettingsDrawer, { visibleParams } from './SettingsDrawer.svelte';
  import QuizTab from './quiz/QuizTab.svelte';
  import { noteTab } from './quiz/progress.svelte';
  import { noteRead } from './lastRead.svelte';

  let { lesson, locale, next, prev, onLesson, onTab }: { lesson: LessonModule; locale: Locale; /** Les leçons voisines dans le parcours. */ next?: LessonModule; prev?: LessonModule; onLesson: (id: string) => void; onTab: (tab: Tab) => void } = $props();
  const t = (k: UiKey) => uiText(locale, k);
  const tx = $derived(lesson.texts[locale]);
  const tabs = $derived(tabsOf(lesson));
  const tab = $derived(tabs.includes(lessonUi.tab) ? lessonUi.tab : (tabs[0] ?? FIRST_TAB));
  // Une page qui découpe son Histoire : l'étape ouverte, son texte et ses repères.
  const stepRank = $derived(historyStepOf(tab));
  const step = $derived(stepRank === undefined ? undefined : historySteps(lesson, locale)[stepRank]);
  const story = $derived('steps' in tx.history ? undefined : tx.history);
  const prevTab = $derived(tabs[tabs.indexOf(tab) - 1]);
  const nextTab = $derived(tabs[tabs.indexOf(tab) + 1]);
  const Demo = $derived(DEMOS[lesson.id]);
  // Un complément dit de quelle leçon il vient ; sa leçon y renvoie à la fin de son Histoire.
  const parentNumber = $derived(lesson.complementOf ? numberOf(lesson.complementOf) : undefined);
  const complements = $derived(lessons.filter((l) => l.complementOf === lesson.id));
  /** Au-dessus du titre d'une étape : la page dont elle fait partie (« Complément de la leçon 0 : Autres regards sur l'intelligence »). */
  const stepKicker = $derived((parentNumber !== undefined ? `${t('complementOf')} ${parentNumber}${t('colon')} ` : '') + tx.title);
  /** « 1. L'intelligence des machines » : une leçon voisine, dans le pied de page. */
  const lessonName = (l: LessonModule) => typo(`${numberOf(l.id)}. ${l.texts[locale].title}`);
  // Le quiz retient les onglets ouverts : Idée et Cas pratiques font de la leçon une leçon lue.
  $effect(() => noteTab(lesson.id, tab));
  // L'accueil propose de continuer à la dernière étape ouverte.
  $effect(() => noteRead(lesson.id, tab));

  // svelte-ignore state_referenced_locally -- la leçon ne change pas pendant la vie du composant ({#key} dans App).
  let values = $state(defaultValues(lesson));

  /** Une puce de l'idée : la phrase clé (premier paragraphe), puis le reste. */
  const ideas = $derived(tx.ideas.map((idea) => {
    const [head, ...rest] = idea.split(/\n\s*\n/);
    return { head, body: rest.join('\n\n') };
  }));
  const ideaFigs = $derived(lesson.ideaFigures.map((id) => figureOf(lesson, id)));
  const caseFigs = $derived(tx.cases.map((c) => figureOf(lesson, c.worked)));
  const formulaFig = $derived(figureOf(lesson, lesson.formulaFigure));
  const historyFig = $derived(figureOf(lesson, lesson.historyFigure));
  const words = $derived(lesson.lexicon.map(findEntry).filter((e) => !!e));
  function openLexicon(ev: MouseEvent, id: string) {
    ev.preventDefault();
    navigate({ lessonId: LEXICON }, `lex-${id}`);
  }
</script>

{#snippet figure(fig: FigureDef, idea: boolean)}
  <!-- Un schéma de l'idée illustre le texte : il garde les réglages par défaut. Un cas pratique les suit. -->
  {#if idea}
    <div class="idea-fig"><fig.is {locale} values={defaultValues(lesson)} {...fig.props} /></div>
  {:else}
    <fig.is {locale} {values} {...fig.props} />
  {/if}
{/snippet}

<article class="lesson" data-tab={tab}>
  <div class="panel">
    {#if tab === 'concept'}
      {#if tx.ideaIntro}<div class="idea-intro"><Prose text={tx.ideaIntro} /></div>{/if}
      <ul class="ideas">
        {#each ideas as idea, n (n)}
          <li>
            <div class="idea-title"><Prose text={idea.head} /></div>
            {#if idea.body}<div class="idea-body"><Prose text={idea.body} /></div>{/if}
            {#if ideaFigs[n]}{@render figure(ideaFigs[n], true)}{/if}
            {#if lesson.ideaSources?.[n]?.length}
              <p class="idea-src">{t('readMore')}{t('colon')} {#each lesson.ideaSources[n] as s, k (s.url)}{k ? ', ' : ''}<a href={s.url} target="_blank" rel="noopener">{typo(s.label)}</a>{/each}</p>
            {/if}
          </li>
        {/each}
      </ul>
      {#if tx.ideaOutro}<div class="idea-outro"><Prose text={tx.ideaOutro} /></div>{/if}
      {#if words.length}
        <p class="words">
          <span>{t('lexWords')}{t('colon')}</span>
          {#each words as w (w.id)}
            <a class="word {w.color ?? ''}" href={`${routeUrl(locale, LEXICON)}#lex-${w.id}`} onclick={(e) => openLexicon(e, w.id)}>{w.texts[locale].term}</a>
          {/each}
        </p>
      {/if}
    {:else if tab === 'formula' && tx.formulaSection}
      <section class="formula">
        <div class="expr"><Prose text={tx.formulaSection.expr} /></div>
        {#if tx.formulaSection.read}<div class="prose"><Prose text={tx.formulaSection.read} /></div>{/if}
        {#if formulaFig}{@render figure(formulaFig, true)}{/if}
        <dl>
          {#each tx.formulaSection.terms as term (term.sym)}
            <div class="term"><dt><span class="sym"><Prose text={term.sym} inline /></span><span class="tname">{term.name}</span></dt><dd><Prose text={term.text} /></dd></div>
          {/each}
        </dl>
      </section>
    {:else if tab === 'practice'}
      {#each tx.cases as c, n (n)}
        <section class="case">
          <h3><span class="num">{n + 1}</span>{typo(c.title)}</h3>
          {#if c.text}<div class="prose"><Prose text={c.text} /></div>{/if}
          {#if c.demo}
            {const CaseDemo = $derived(CASE_DEMOS[c.demo])}
            <CaseDemo {locale} {values} />
          {:else if caseFigs[n]}{@render figure(caseFigs[n], false)}{/if}
        </section>
      {/each}
      {#if Demo && tx.demo}
        <section class="case">
          <h3><span class="num">{tx.cases.length + 1}</span>{typo(tx.demo.title)}</h3>
          <div class="prose"><Prose text={tx.demo.text} /></div>
          <Demo {locale} {values} />
        </section>
      {/if}
    {:else if tab === 'code' && lesson.python}
      <div class="prose calls"><Prose text={tx.code ?? ''} /></div>
      <CodeView source={lesson.python.source} file={lesson.python.file} {locale} />
    {:else if tab === 'history'}
      <!-- Le titre entier : l'en-tête le coupe sur un téléphone. -->
      <div class="head">
        {#if parentNumber !== undefined}<p class="kicker">{t('complementOf')} {parentNumber}</p>{/if}
        <h1>{typo(tx.title)}</h1>
      </div>
      {#if story}
        <section class="story"><h3>{t('historyProblem')}</h3><Prose text={story.problem} />{#if historyFig}{@render figure(historyFig, true)}{/if}</section>
        <HistoryList {lesson} {locale} />
        <section class="story"><h3>{t('historyOpen')}</h3><Prose text={story.open} /></section>
      {/if}
    {:else if step && stepRank !== undefined}
      <!-- Une étape de l'Histoire découpée : la page d'où elle vient, son titre entier, son problème de départ, ses repères. -->
      <div class="head">
        <p class="kicker">{typo(stepKicker)}</p>
        <h1>{typo(step.title)}</h1>
      </div>
      <section class="story"><h3>{t('historyProblem')}</h3><Prose text={step.intro} /></section>
      <HistoryList {lesson} {locale} entries={stepEntries(lesson, stepRank)} />
      {#if step.open}<section class="story"><h3>{t('historyOpenNow')}</h3><Prose text={step.open} /></section>{/if}
    {:else if tab === 'quiz'}
      <QuizTab lessonId={lesson.id} {locale} />
    {/if}

    <!-- Pied de page, rangé par nature de lien : 1. les onglets de la leçon, 2. les leçons voisines. -->
    <nav class="nav">
      {#if prevTab || nextTab}
        <div class="row tabs">
          {#if prevTab}<button class="nav-btn left" onclick={() => onTab(prevTab)}>←&nbsp;<span class="pfx">{t('prev')}{t('colon')}&nbsp;</span>{typo(tabLabel(lesson, prevTab, locale))}</button>{/if}
          {#if nextTab}
            <!-- La suite du parcours : le bouton le plus visible du pied de page, placé avant tout lien annexe (Victor, 2026-12-31). -->
            <button class={['nav-btn right primary', { solo: !prevTab }]} onclick={() => onTab(nextTab)}>
              <span class="kicker">{t('nextStep')}</span>
              <span class="name">{typo(tabLabel(lesson, nextTab, locale))}&nbsp;→</span>
            </button>
          {/if}
        </div>
      {/if}
      {#if tab === 'history' && complements.length}
        <!-- Une page annexe : après l'étape suivante, pour ne pas détourner du parcours. -->
        <section class="story more">
          <h3>{t('reference')}</h3>
          {#each complements as c (c.id)}
            <PageLink {locale} to={c.id} class="more-link">
              <span class="more-title">{typo(c.texts[locale].title)}&nbsp;→</span>
              {#if c.texts[locale].teaser}<span class="more-teaser">{typo(c.texts[locale].teaser)}</span>{/if}
            </PageLink>
          {/each}
        </section>
      {/if}
      {#if prev || next}
        <!-- Les leçons voisines : une carte chacune, avec son numéro et son titre. -->
        <div class="row lessons">
          {#if prev}
            <button class="lesson-card left" onclick={() => onLesson(prev.id)}>
              <span class="kicker">←&nbsp;{parentNumber !== undefined ? t('backToLesson') : t('prevLesson')}</span>
              <span class="name">{lessonName(prev)}</span>
            </button>
          {/if}
          {#if next}
            <button class="lesson-card right" onclick={() => onLesson(next.id)}>
              <span class="kicker">{t('nextLesson')}&nbsp;→</span>
              <span class="name">{lessonName(next)}</span>
            </button>
          {/if}
        </div>
      {/if}
    </nav>
  </div>

  {#if visibleParams(lesson, tab).length}<SettingsDrawer {lesson} {locale} {tab} bind:values />{/if}
</article>

<style>
  .lesson { width: 100%; max-width: 1080px; margin: 0 auto; padding: 24px 24px 0; display: flex; flex-direction: column; flex: 1; }
  .panel { display: flex; flex-direction: column; gap: 22px; flex: 1; padding-bottom: 32px; }
  .prose { max-width: 68ch; }
  .prose :global(p:last-child) { margin-bottom: 0; }

  /* L'idée : une puce par info, la phrase clé en titre, deux phrases au plus dessous, puis son schéma. */
  .idea-intro { max-width: 72ch; color: var(--sourd); }
  .idea-intro :global(p:last-child) { margin-bottom: 0; }
  .idea-intro :global(p:first-child) { color: var(--text); font: 700 1.3rem/1.35 var(--font-display); text-wrap: pretty; }
  .idea-outro { max-width: 72ch; margin: 22px 0 0; padding: 14px 16px; border: 1px solid var(--border); border-radius: var(--radius); background: var(--surface); color: var(--sourd); }
  .idea-outro :global(p) { margin: 0; }
  .idea-outro :global(strong) { color: var(--or); }
  .ideas { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 40px; max-width: 72ch; }
  .ideas li { border-left: 3px solid var(--or); padding: 2px 0 2px 16px; }
  .ideas :global(p) { margin: 0; }
  .idea-title :global(p) { font: 700 1.18rem/1.3 var(--font-display); }
  .idea-body { margin-top: 6px; color: var(--sourd); font-size: 1.02rem; }
  .idea-fig { margin-top: 14px; max-width: 480px; }
  .ideas .idea-src { margin-top: 10px; color: var(--text-dim); font-size: 0.85rem; }
  .words { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin: 0; color: var(--text-dim); font-size: 0.88rem; }
  .word { padding: 4px 10px; border: 1px solid var(--border); border-radius: 999px; background: var(--surface); color: var(--text); text-decoration: none; font-weight: 600; }
  .word:hover { border-color: currentColor; }
  .word.or { color: var(--or); }
  .word.ciel { color: var(--ciel); }
  .word.turquoise { color: var(--turquoise); }
  .word.vert { color: var(--vert); }
  .word.violet { color: var(--violet); }
  .word.orange { color: var(--orange); }
  .word.rose { color: var(--rose); }
  .word.rouge { color: var(--rouge); }
  .word.lime { color: var(--lime); }

  .case { display: flex; flex-direction: column; gap: 14px; padding: 16px; border: 1px solid var(--border); border-radius: var(--radius-lg); background: color-mix(in srgb, var(--surface) 55%, transparent); }
  .case h3 { display: flex; align-items: center; gap: 10px; margin: 0; font-size: 1.1rem; }
  .num { display: inline-grid; place-items: center; width: 1.7em; height: 1.7em; border-radius: 50%; border: 1px solid var(--ciel); color: var(--ciel); font: 700 0.85rem var(--font-mono); flex: none; }

  h1 { margin: 0; font-size: 1.7rem; line-height: 1.2; text-wrap: balance; }
  .head { display: flex; flex-direction: column; gap: 6px; }
  .kicker { margin: 0; color: var(--accent); font: 700 0.8rem/1.3 var(--font); letter-spacing: 0.06em; text-transform: uppercase; }
  .story { max-width: 68ch; }
  .more :global(.more-link) { display: flex; flex-direction: column; gap: 4px; padding: 12px 16px; border: 1px dashed var(--border); border-radius: var(--radius-lg); background: none; color: var(--text); text-decoration: none; }
  .more :global(.more-link:hover) { border-color: var(--accent); border-style: solid; background: var(--surface); }
  .nav .more h3 { margin: 0 0 6px; color: var(--text-dim); font: 700 0.72rem/1.3 var(--font); letter-spacing: 0.06em; text-transform: uppercase; }
  .more-title { font: 700 0.95rem/1.3 var(--font-display); color: var(--text); }
  .more-teaser { color: var(--text-dim); font-size: 0.9rem; }
  .story h3 { margin: 0 0 8px; font-size: 1.1rem; }
  .story :global(p:last-child) { margin-bottom: 0; }

  .calls :global(p) { margin-bottom: 0.9em; }

  .formula { display: flex; flex-direction: column; gap: 14px; max-width: 72ch; }
  .expr { padding: 12px 16px; background: var(--surface-2); border-radius: 8px; }
  .expr :global(p) { margin: 0; font: 600 1.3rem/1.4 var(--font-mono); }
  .formula dl { margin: 0; display: flex; flex-direction: column; gap: 12px; }
  .term { display: grid; grid-template-columns: 11rem 1fr; gap: 4px 14px; align-items: baseline; }
  dt { display: flex; flex-direction: column; gap: 3px; align-items: flex-start; }
  .sym { padding: 2px 9px; background: var(--surface-2); border-radius: 6px; font: 600 1rem var(--font-mono); }
  .tname { font-size: 0.8rem; color: var(--text-dim); }
  dd { margin: 0; color: var(--sourd); }
  dd :global(p) { margin: 0; }

  .nav { display: flex; flex-direction: column; gap: 12px; margin-top: auto; padding-top: 20px; border-top: 1px solid var(--trait); }
  .nav .row { display: grid; grid-template-columns: 1fr 1fr; align-items: center; gap: 10px; }
  .nav .left { grid-column: 1; justify-self: start; text-align: left; }
  .nav .right { grid-column: 2; justify-self: end; text-align: right; }
  /* L'onglet suivant est à droite, dans le sens de la lecture (Victor, 2026-12-31) ; c'est la suite immédiate : il porte la couleur d'accent. */
  .nav-btn.right { border-color: var(--accent); }
  .nav-btn { background: var(--surface-2); border: 1px solid var(--border); border-radius: var(--radius); padding: 8px 14px; cursor: pointer; color: var(--accent); font-weight: 600; min-height: 44px; }
  .nav-btn:hover { border-color: var(--accent); }
  .nav-btn.primary { display: flex; flex-direction: column; align-items: flex-end; gap: 1px; padding: 8px 18px; background: var(--accent); border-color: var(--accent); color: var(--encre); }
  .nav-btn.primary:hover { filter: brightness(1.08); }
  .nav-btn.primary .kicker { margin: 0; font: 700 0.72rem/1.3 var(--font); letter-spacing: 0.06em; text-transform: uppercase; color: var(--encre); }
  .nav-btn.primary .name { font: 700 1.05rem/1.3 var(--font-display); }
  /* Une leçon voisine : une carte, pour ne pas la confondre avec l'onglet suivant ni avec un lien du texte. */
  .nav .row.lessons { align-items: stretch; }
  .lesson-card { display: flex; flex-direction: column; gap: 3px; max-width: 100%; padding: 10px 14px; border: 1px dashed var(--border); border-radius: var(--radius-lg); background: none; cursor: pointer; color: var(--text); font: inherit; }
  .lesson-card.right { align-items: flex-end; }
  .lesson-card:hover { border-color: var(--accent); border-style: solid; background: var(--surface); }
  .lesson-card .kicker { margin: 0; color: var(--text-dim); font: 700 0.72rem/1.3 var(--font); letter-spacing: 0.06em; text-transform: uppercase; }
  .lesson-card .name { font: 700 0.95rem/1.3 var(--font-display); text-wrap: balance; }

  @media (max-width: 800px) {
    .lesson { padding: 16px 12px 0; }
    .panel { gap: 18px; padding-bottom: 24px; }
    .ideas { gap: 32px; }
    .ideas li { padding-left: 12px; }
    .case { padding: 12px; }
    .term { grid-template-columns: 1fr; }
    .pfx { display: none; }
    .nav-btn { padding: 8px 12px; font-size: 0.95rem; }
    /* Sans onglet précédent (l'Histoire), le bouton prend toute la largeur du téléphone. */
    .nav-btn.primary.solo { grid-column: 1 / -1; justify-self: stretch; align-items: center; padding: 10px 18px; }
  }
</style>
