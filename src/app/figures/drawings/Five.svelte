<script lang="ts">
  /** Aristote, Éthique à Nicomaque, livre VI : cinq dispositions distinctes qui mènent au vrai. Une case touchée donne ce qu'elle désigne et un exemple. */
  import type { Locale } from '../../../lessons/types';
  import { uiText } from '../../i18n.svelte';
  import { typo } from '../../typo';
  let { locale, alt }: { locale: Locale; ui: Record<string, number | string>; alt: string } = $props();
  const t = $derived((fr: string, en: string) => (locale === 'fr' ? fr : en));
  const ETHICS = 'https://classics.mit.edu/Aristotle/nicomachaen.6.vi.html';
  const ANALYTICS = 'https://classics.mit.edu/Aristotle/posterior.1.i.html';
  /** Les exemples sont ceux d'Aristote : livre VI, chapitres 4, 8, 7, 5 ; pour le noûs, Seconds Analytiques, I, 10. */
  const tiles = $derived([
    {
      greek: 'technè', name: t('savoir-faire', 'craft'), wide: false,
      what: t('Savoir produire une chose en raisonnant juste.', 'Knowing how to make a thing, with correct reasoning.'),
      example: t("l'architecture, qui sait bâtir une maison.", 'architecture, which knows how to build a house.'),
      from: t('« Éthique à Nicomaque », livre VI, chapitre 4', '“Nicomachean Ethics”, book VI, chapter 4'), url: ETHICS,
    },
    {
      greek: 'epistèmè', name: t('science', 'knowledge'), wide: false,
      what: t('Savoir démontrer ce qui est nécessaire et ne change pas.', 'Knowing how to demonstrate what is necessary and does not change.'),
      example: t('le géomètre et le mathématicien.', 'the geometer and the mathematician.'),
      from: t('« Éthique à Nicomaque », livre VI, chapitres 3 et 8', '“Nicomachean Ethics”, book VI, chapters 3 and 8'), url: ETHICS,
    },
    {
      greek: 'sophia', name: t('sagesse', 'wisdom'), wide: false,
      what: t('La science et la saisie des principes réunies, sur les objets les plus élevés.', 'Knowledge and the grasp of principles combined, about the highest objects.'),
      example: t('Thalès et Anaxagore. Ils savent des choses admirables et difficiles, mais ignorent leur propre intérêt : ils ont la sagesse sans la sagesse pratique.', 'Thales and Anaxagoras. They know admirable and difficult things, but are ignorant of their own advantage: they have wisdom without practical wisdom.'),
      from: t('« Éthique à Nicomaque », livre VI, chapitre 7', '“Nicomachean Ethics”, book VI, chapter 7'), url: ETHICS,
    },
    {
      greek: 'phronèsis', name: t('sagesse pratique', 'practical wisdom'), wide: true,
      what: t('Savoir délibérer sur ce qui est bon à faire pour bien vivre.', 'Knowing how to deliberate about what is good to do in order to live well.'),
      example: t('Périclès, qui voit ce qui est bon pour lui-même et pour les autres.', 'Pericles, who sees what is good for himself and for others.'),
      from: t('« Éthique à Nicomaque », livre VI, chapitre 5', '“Nicomachean Ethics”, book VI, chapter 5'), url: ETHICS,
    },
    {
      greek: 'noûs', name: t('saisie des principes', 'grasp of principles'), wide: true,
      what: t("Saisir les principes premiers : la science part d'eux et ne les démontre pas.", 'Grasping the first principles: knowledge starts from them and does not demonstrate them.'),
      example: t("« si l'on retire des parts égales à des choses égales, les restes sont égaux ».", '“take equals from equals and equals remain”.'),
      from: t('« Éthique à Nicomaque », livre VI, chapitre 6', '“Nicomachean Ethics”, book VI, chapter 6'), url: ETHICS,
      also: t('« Seconds Analytiques », livre I, chapitre 10', '“Posterior Analytics”, book I, chapter 10'), alsoUrl: ANALYTICS,
    },
  ]);
  let picked = $state<string | null>(null);
  const open = $derived(tiles.find((x) => x.greek === picked));
</script>

<div class="five" role="group" aria-label={alt}>
  <div class="tiles">
    {#each tiles as x (x.greek)}
      <button class={{ wide: x.wide }} aria-pressed={x.greek === picked} onclick={() => (picked = x.greek === picked ? null : x.greek)}>
        <i>{x.greek}</i><b>{x.name}</b>
      </button>
    {/each}
  </div>
  <div class="why" aria-live="polite">
    {#if open}
      <p class="who"><i>{open.greek}</i>, {open.name}</p>
      <p class="what">{typo(open.what)}</p>
      <p class="what"><b>{t("L'exemple d'Aristote", "Aristotle's example")}{uiText(locale, 'colon')}</b> {typo(open.example)}</p>
      <p class="from">{t('Source', 'Source')}{uiText(locale, 'colon')} <a href={open.url} target="_blank" rel="noopener">{typo(open.from)}</a>{#if open.also}{typo(t(' ; exemple : ', '; example: '))}<a href={open.alsoUrl} target="_blank" rel="noopener">{typo(open.also)}</a>{/if}</p>
    {:else}
      <p class="hint">{t("Choisissez une disposition : son exemple s'affiche ici.", 'Pick a disposition: its example shows here.')}</p>
    {/if}
  </div>
</div>

<style>
  .five { display: flex; flex-direction: column; gap: 10px; }
  .tiles { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 8px; }
  button { grid-column: span 2; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; min-height: 60px; padding: 6px 4px; border: 1.5px solid var(--pale); border-radius: 8px; background: var(--encre-3); color: var(--texte); font: 500 0.86rem/1.2 var(--font); cursor: pointer; overflow-wrap: anywhere; }
  button.wide { grid-column: span 3; }
  button i { color: var(--sourd); }
  button b { font-weight: 700; }
  button[aria-pressed='true'] { border-color: var(--or); outline: 2px solid var(--or); outline-offset: 1px; }
  button[aria-pressed='true'] i { color: var(--or); }
  .why { display: flex; flex-direction: column; gap: 6px; padding: 12px 14px; border: 1px solid var(--border); border-radius: var(--radius); background: var(--surface); }
  .why p { margin: 0; }
  .who { font: 700 1rem/1.35 var(--font-display); }
  .who i { color: var(--or); font-weight: 500; }
  .what { color: var(--sourd); font-size: 0.95rem; line-height: 1.5; }
  .what b { color: var(--texte); }
  .from, .hint { color: var(--text-dim); font-size: 0.85rem; line-height: 1.4; }
</style>
