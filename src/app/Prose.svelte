<script lang="ts">
  /**
   * Texte de leçon : paragraphes séparés par une ligne vide, `code` entre accents graves, **gras**,
   * liens [texte](https://…), et les jetons de couleur {{ciel:pixel}}, {{or:poids}}, {{vert:prédiction}},
   * {{rouge:erreur}}… (le code couleur des notions, le même que dans les schémas).
   * {{terme:…}} : le mot que la leçon introduit, surligné ; s'il est au lexique, un clic ouvre sa définition (Victor, 2026-12-31).
   * {{note:…}} : une précision cachée derrière un astérisque cliquable, pour alléger la lecture.
   * {{plus:phrase|détail}} : la phrase se lit toujours ; un clic dessus ouvre le détail, fermé par défaut.
   * `inline` : des <span> au lieu de <p>, pour un texte d'un seul paragraphe (légende, étiquette).
   */
  import { FIRST_TAB } from './tabs';
  import { typo } from './typo';
  import { COLORS } from './proseText';
  import { lessonUi } from './ui.svelte';
  import { lexicon } from '../lessons/lexicon';

  let { text, inline = false }: { text: string; inline?: boolean } = $props();
  type Part =
    | { kind: 'text' | 'code'; text: string }
    | { kind: 'term'; text: string; id: number; def?: Part[]; /** La ponctuation qui suit le mot : elle reste collée à lui quand la définition s'ouvre dessous. */ tail?: string }
    | { kind: 'strong'; parts: Part[] }
    | { kind: 'color'; color: string; text: string }
    | { kind: 'note'; id: number; parts: Part[] }
    | { kind: 'more'; id: number; label: Part[]; parts: Part[] }
    | { kind: 'link'; text: string; href: string };
  const INLINE = new RegExp(
    '`([^`]+)`|\\[([^\\]]+)\\]\\(((?:https:\\/\\/|\\/)[^)\\s]+)\\)|\\*\\*((?:[^*]|\\*(?!\\*))+)\\*\\*|\\{\\{(' + COLORS.join('|') + '):([^}]+)\\}\\}|\\{\\{note:((?:[^}]|\\}(?!\\}))+)\\}\\}|\\{\\{terme:([^}]+)\\}\\}|\\{\\{plus:([^|}]+)\\|((?:[^}]|\\}(?!\\}))+)\\}\\}',
    'g',
  );

  let openNotes = $state<Record<number, boolean>>({});
  let noteCount = 0;

  /** Un lien vers une page du site reste dans l'app : le routeur relit l'adresse. */
  function follow(event: MouseEvent, href: string) {
    event.preventDefault();
    history.pushState(null, '', href);
    lessonUi.tab = FIRST_TAB;
    dispatchEvent(new PopStateEvent('popstate'));
    scrollTo(0, 0);
  }

  /** Les définitions du lexique, par mot (dans les deux langues, sans tenir compte de la casse ni d'un pluriel en « s »). */
  const key = (word: string) => word.toLowerCase().replace(/’/g, "'").trim();
  const DEFINITIONS = new Map<string, string>(lexicon.flatMap((e) => Object.values(e.texts).map((t) => [key(t.term), t.what] as [string, string])));
  const definition = (word: string) => DEFINITIONS.get(key(word)) ?? DEFINITIONS.get(key(word).replace(/s$/, ''));

  /** `plain` : dans une définition ouverte, un mot surligné ne s'ouvre pas à son tour. */
  function parse(p: string, plain = false): Part[] {
    const out: Part[] = [];
    let last = 0;
    for (const m of p.matchAll(INLINE)) {
      if (m.index > last) out.push({ kind: 'text', text: typo(p.slice(last, m.index)) });
      if (m[1] !== undefined) out.push({ kind: 'code', text: m[1] });
      else if (m[2] !== undefined) out.push({ kind: 'link', text: typo(m[2]), href: m[3] });
      else if (m[4] !== undefined) out.push({ kind: 'strong', parts: parse(m[4]) });
      else if (m[5] !== undefined) out.push({ kind: 'color', color: m[5], text: typo(m[6]) });
      else if (m[7] !== undefined) out.push({ kind: 'note', id: noteCount++, parts: parse(m[7]) });
      else if (m[8] !== undefined) {
        const what = plain ? undefined : definition(m[8]);
        out.push({ kind: 'term', text: typo(m[8]), id: noteCount++, def: what ? parse(what, true) : undefined });
      }
      else out.push({ kind: 'more', id: noteCount++, label: parse(m[9]), parts: parse(m[10]) });
      last = m.index + m[0].length;
    }
    if (last < p.length) out.push({ kind: 'text', text: typo(p.slice(last)) });
    out.forEach((part, k) => {
      const next = out[k + 1];
      if (part.kind !== 'term' || !part.def || next?.kind !== 'text') return;
      const tail = next.text.match(/^[\s\u00a0\u202f]*[.,;:!?»)]+/)?.[0];
      if (!tail) return;
      part.tail = tail;
      next.text = next.text.slice(tail.length);
    });
    return out;
  }
  const paragraphs = $derived.by(() => {
    noteCount = 0;
    return text.split(/\n\s*\n/).map((p) => parse(p));
  });
  const toggle = (id: number) => (openNotes[id] = !openNotes[id]);
</script>

{#snippet run(parts: Part[])}
  {#each parts as part, k (k)}{#if part.kind === 'code'}<code>{part.text}</code>{:else if part.kind === 'strong'}<strong>{@render run(part.parts)}</strong>{:else if part.kind === 'color'}<span class="k {part.color}">{part.text}</span>{:else if part.kind === 'note'}<span class="note"><span class="note-mark" role="button" tabindex="0" aria-label="Note" aria-expanded={!!openNotes[part.id]} onclick={() => toggle(part.id)} onkeydown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(part.id); } }}>*</span>{#if openNotes[part.id]}<span class="note-text">{@render run(part.parts)}</span>{/if}</span>{:else if part.kind === 'more'}<span class="more-mark" role="button" tabindex="0" aria-expanded={!!openNotes[part.id]} onclick={() => toggle(part.id)} onkeydown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(part.id); } }}>{@render run(part.label)}</span>{#if openNotes[part.id]}<span class="more-text">{@render run(part.parts)}</span>{/if}{:else if part.kind === 'term'}{#if part.def}<span class="term open" role="button" tabindex="0" aria-expanded={!!openNotes[part.id]} onclick={() => toggle(part.id)} onkeydown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(part.id); } }}>{part.text}</span>{part.tail ?? ''}{#if openNotes[part.id]}<span class="more-text term-text">{@render run(part.def)}</span>{/if}{:else}<span class="term">{part.text}</span>{/if}{:else if part.kind === 'link'}{#if part.href.startsWith('/')}<a href={part.href} onclick={(e) => follow(e, part.href)}>{part.text}</a>{:else}<a href={part.href} target="_blank" rel="noopener">{part.text}</a>{/if}{:else}{part.text}{/if}{/each}
{/snippet}

{#each paragraphs as parts, n (n)}
  {#if inline}<span>{@render run(parts)}</span>{:else}<p>{@render run(parts)}</p>{/if}
{/each}

<style>
  p { margin: 0 0 0.8em; line-height: 1.6; }
  strong { color: var(--text); }
  .k { font-weight: 600; }
  /* Le mot que la leçon introduit : surligné, puisque les couleurs désignent les notions. */
  .term { font-weight: 600; color: var(--text); background: color-mix(in srgb, var(--or) 18%, transparent); border-radius: 4px; padding: 0 3px; margin: 0 -1px; box-decoration-break: clone; -webkit-box-decoration-break: clone; }
  /* Un mot du lexique : un clic ouvre sa définition, comme une phrase à détail. */
  .term.open { cursor: pointer; text-decoration: underline dotted var(--or); text-underline-offset: 4px; }
  .term.open:hover, .term.open:focus-visible, .term.open[aria-expanded='true'] { background: color-mix(in srgb, var(--or) 32%, transparent); }
  .term-text { margin-bottom: 0.6em; font-weight: 400; color: var(--text-dim); }
  .k.or { color: var(--or); }
  .k.ciel { color: var(--ciel); }
  .k.turquoise { color: var(--turquoise); }
  .k.vert { color: var(--vert); }
  .k.violet { color: var(--violet); }
  .k.orange { color: var(--orange); }
  .k.rose { color: var(--rose); }
  .k.rouge { color: var(--rouge); }
  .k.lime { color: var(--lime); }
  code { font-family: var(--font-mono); font-size: 0.88em; background: var(--surface-2); padding: 1px 5px; border-radius: 4px; color: var(--text); overflow-wrap: anywhere; font-variant-ligatures: none; }
  .note-mark { display: inline; padding: 0 2px 0 1px; cursor: pointer; user-select: none; color: var(--or); font: 700 1.05em/1 var(--font-display); vertical-align: super; }
  .note-mark:hover, .note-mark[aria-expanded='true'] { color: var(--text); }
  .note-text { color: var(--text-dim); font-size: 0.92em; font-style: italic; margin-left: 2px; }
  .note-text::before { content: '('; }
  .note-text::after { content: ')'; }
  /* Une phrase qui ouvre un détail : soulignée en pointillé, avec un chevron qui tourne une fois ouverte. */
  .more-mark { cursor: pointer; text-decoration: underline dotted var(--or); text-underline-offset: 4px; }
  .more-mark::after { content: '▸'; display: inline-block; margin-left: 6px; color: var(--or); font-size: 0.85em; transition: transform 0.15s; }
  .more-mark[aria-expanded='true']::after { transform: rotate(90deg); }
  .more-mark:hover, .more-mark:focus-visible { color: var(--text); }
  .more-text { display: block; margin-top: 0.6em; padding-left: 12px; border-left: 2px solid var(--or); }
</style>
