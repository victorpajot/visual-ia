<script lang="ts">
  /** Le script Python de la leçon, le même en français et en anglais. */
  import type { Locale } from '../lessons/types';
  import { uiText } from './i18n.svelte';
  import { codeBreaks } from './figures/codeBreaks';
  import { copySource, parsePython, type Line } from './python';

  let { source, file, locale }: { source: string; file: string; locale: Locale } = $props();
  const blocks = $derived(parsePython(source));
  const repoUrl = $derived(`https://github.com/victorpajot/visual-ia/blob/main/${file}`);
  let copied = $state(false);

  /** Les morceaux d'un texte de code entre lesquels une ligne trop longue peut se couper. */
  const pieces = (text: string) => codeBreaks(text).replaceAll('\u2060', '').split('\u200b');
  /** Le retrait, en caractères, de la suite d'une ligne coupée : sous le texte d'un commentaire, quatre de plus que la ligne pour du code. */
  function hang(line: Line): number {
    const text = line.map((t) => t.text).join('');
    const lead = text.length - text.trimStart().length;
    return lead + (text.trimStart().startsWith('#') ? 2 : 4);
  }

  async function copy() {
    await navigator.clipboard.writeText(copySource(source));
    copied = true;
    setTimeout(() => (copied = false), 1500);
  }
</script>

<div class="code">
  <div class="bar">
    <span class="file">{file.split('/').at(-1)}</span>
    <a href={repoUrl} target="_blank" rel="noopener">{uiText(locale, 'sourceFile')}</a>
    <button onclick={copy}>{copied ? uiText(locale, 'copied') : uiText(locale, 'copy')}</button>
  </div>
  {#each blocks as b, n (n)}
    {#if b.kind === 'reprise'}
      <details class="reprise">
        <summary>{uiText(locale, 'reprise')} {b.step} · {b.lines.length} {uiText(locale, 'lines')}</summary>
        {@render lines(b.lines)}
      </details>
    {:else}
      {@render lines(b.lines)}
    {/if}
  {/each}
</div>

{#snippet lines(ls: typeof blocks[number]['lines'])}
  <pre>{#each ls as l, k (k)}<span class="l" style:--hang={hang(l)}>{#each l as t, m (m)}{#if t.kind === 'plain'}{#each pieces(t.text) as piece, j (j)}{#if j}<wbr />{/if}{piece}{/each}{:else}<span class={t.kind}>{t.text}</span>{/if}{/each}{'\n'}</span>{/each}</pre>
{/snippet}

<style>
  .code { background: var(--bg); border: 1px solid var(--border); border-radius: var(--radius); overflow: hidden; }
  .bar { display: flex; align-items: center; gap: 12px; padding: 6px 10px; border-bottom: 1px solid var(--border); background: var(--surface-2); font-size: 0.8rem; }
  .file { font-family: var(--font-mono); color: var(--text-dim); flex: 1; }
  .bar button { background: var(--surface); border: 1px solid var(--border); border-radius: 6px; padding: 4px 10px; cursor: pointer; }
  pre { margin: 0; padding: 10px 14px; overflow-x: auto; font-family: var(--font-mono); font-size: 0.82rem; line-height: 1.55; tab-size: 4; font-variant-ligatures: none; }
  .l { display: block; }
  .reprise { border-block: 1px dashed var(--border); }
  .reprise summary { padding: 6px 14px; cursor: pointer; color: var(--text-dim); font-size: 0.8rem; list-style-position: inside; }
  .reprise pre { opacity: 0.75; }
  .comment { color: var(--or); }
  .string { color: #b5e08c; }
  .number { color: var(--ciel); }
  .keyword { color: #d6a5ff; }
  .builtin { color: var(--ciel); }
  .def { color: var(--texte); font-weight: 700; }
  @media (max-width: 800px) {
    /* Sur téléphone, les lignes longues (surtout les commentaires) passent à la ligne au lieu de défiler. */
    pre { font-size: 0.74rem; padding: 8px 10px; white-space: pre-wrap; overflow-wrap: anywhere; }
    /* Une ligne coupée se lit comme une seule instruction : sa suite est en retrait. */
    .l { padding-left: calc(var(--hang) * 1ch); text-indent: calc(var(--hang) * -1ch); }
  }
</style>
