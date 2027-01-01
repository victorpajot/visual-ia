<script lang="ts">
  /** Dessine les blocs d'un schéma déclaré par une leçon (src/lessons/blocks.ts). */
  import type { Block } from '../../lessons/blocks';
  import type { Locale } from '../../lessons/types';
  import Prose from '../Prose.svelte';
  import { DRAWINGS } from './drawings';
  import PixelGrid from './PixelGrid.svelte';
  import Stepper from './Stepper.svelte';

  let { blocks, ui, locale }: { blocks: Block[]; locale: Locale; /** Les réglages de la leçon : les blocs `stepper` et `choice` y écrivent. */ ui: Record<string, number | string> } = $props();
</script>

<div class="blocks">
  {#each blocks as b, n (n)}
    {#if b.kind === 'pictures'}
      <div class={['pictures', { large: b.large, even: b.even }]}>
        {#each b.items as p, k (k)}
          <figure>
            <PixelGrid image={p.image} alt={p.alt} mark={p.mark} numbers={p.numbers} signed={p.signed} />
            {#if p.caption}<figcaption><Prose text={p.caption} inline /></figcaption>{/if}
          </figure>
        {/each}
      </div>
    {:else if b.kind === 'rows'}
      <div class="table">
        {#if b.title}<span class="cap"><Prose text={b.title} inline /></span>{/if}
        <ul class="rows">
          {#each b.rows as r, k (k)}
            <li class={{ on: r.on, dim: r.dim }}>
              <span class="left"><Prose text={r.left} inline /></span>
              {#if r.right !== undefined}<span class="arrow">→</span><b><Prose text={r.right} inline /></b>{/if}
              {#if r.tag}<span class={['tag', r.tone ?? 'ciel']}>{r.tag}</span>{/if}
            </li>
          {/each}
        </ul>
      </div>
    {:else if b.kind === 'flow'}
      <div class={['flow', { vertical: b.vertical }]}>
        {#each b.steps as s, k (k)}
          <div class={['box', s.tone ?? '', { dim: s.dim }]}><strong><Prose text={s.label} inline /></strong>{#if s.sub}<span><Prose text={s.sub} inline /></span>{/if}</div>
          {#if k < b.steps.length - 1}<div class="link"><span class="arrow">{b.vertical ? '↓' : '→'}</span>{#if s.arrow}<span class="how"><Prose text={s.arrow} inline /></span>{/if}</div>{/if}
        {/each}
      </div>
    {:else if b.kind === 'stepper'}
      <div class="ctl"><span>{b.label}</span><Stepper value={Number(ui[b.id])} min={b.min} max={b.max} step={b.step} label={b.label} tone={b.tone} onchange={(v) => (ui[b.id] = v)} /></div>
    {:else if b.kind === 'choice'}
      <div class="ctl">
        <span>{b.label}</span>
        <span class="seg" role="group" aria-label={b.label}>
          {#each b.options as o (o.value)}
            <button class={{ sel: ui[b.id] === o.value }} aria-pressed={ui[b.id] === o.value} onclick={() => (ui[b.id] = o.value)}>{o.label}</button>
          {/each}
        </span>
      </div>
    {:else if b.kind === 'drawing'}
      {const Drawing = $derived(DRAWINGS[b.name])}
      <Drawing {locale} {ui} alt={b.alt} />
    {:else}
      <p class="txt"><Prose text={b.text} inline /></p>
    {/if}
  {/each}
</div>

<style>
  .blocks { display: flex; flex-direction: column; gap: 8px; min-width: 0; }
  .pictures { display: flex; flex-wrap: wrap; justify-content: center; gap: 14px; }
  .pictures figure { flex: 1 1 0; min-width: 84px; max-width: 150px; margin: 0; display: flex; flex-direction: column; gap: 6px; }
  .pictures.large figure { max-width: 300px; }
  .pictures.even { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px 8px; max-width: 520px; margin: 0 auto; }
  .pictures.even figure { min-width: 0; max-width: none; }
  .pictures.even figcaption { font-size: 0.8rem; line-height: 1.3; }
  .pictures figcaption { color: var(--sourd); font-size: 0.86rem; line-height: 1.4; text-align: center; }
  .table { display: flex; flex-direction: column; gap: 6px; }
  .cap { color: var(--text-dim); font-size: 0.85rem; }
  .rows { list-style: none; margin: 0; padding: 8px 12px; display: flex; flex-direction: column; gap: 6px; background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius); font: 600 0.86rem/1.45 var(--font-mono); }
  .rows li { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 8px; padding: 2px 6px; margin: 0 -6px; border-radius: 6px; overflow-wrap: anywhere; }
  .rows li.on { background: color-mix(in srgb, var(--ciel) 14%, transparent); outline: 1px solid color-mix(in srgb, var(--ciel) 50%, transparent); }
  .rows li.dim { opacity: 0.5; }
  .rows :global(code), .flow :global(code) { background: none; padding: 0; font-size: 1em; }
  .rows b { color: var(--text); font-weight: 600; }
  .arrow { color: var(--text-dim); }
  .tag { margin-left: auto; padding: 1px 7px; border: 1px solid currentColor; border-radius: 999px; font: 600 0.72rem var(--font); white-space: nowrap; }
  .tag.or { color: var(--or); } .tag.ciel { color: var(--ciel); } .tag.turquoise { color: var(--turquoise); } .tag.vert { color: var(--vert); }
  .tag.violet { color: var(--violet); } .tag.orange { color: var(--orange); } .tag.rose { color: var(--rose); } .tag.rouge { color: var(--rouge); } .tag.lime { color: var(--lime); }

  .flow { display: flex; align-items: stretch; gap: 6px; }
  .flow.vertical { flex-direction: column; }
  .box { flex: 1; display: flex; flex-direction: column; gap: 2px; justify-content: center; padding: 8px 10px; border: 1px solid var(--border); border-radius: var(--radius); background: var(--surface); min-width: 0; font-size: 0.88rem; }
  .box strong { font: 700 0.9rem var(--font-mono); overflow-wrap: anywhere; }
  .box span { color: var(--sourd); font-size: 0.82rem; }
  .box.ciel { border-color: color-mix(in srgb, var(--ciel) 60%, transparent); } .box.ciel strong { color: var(--ciel); }
  .box.turquoise { border-color: color-mix(in srgb, var(--turquoise) 60%, transparent); } .box.turquoise strong { color: var(--turquoise); }
  .box.or { border-color: color-mix(in srgb, var(--or) 60%, transparent); } .box.or strong { color: var(--or); }
  .box.violet { border-color: color-mix(in srgb, var(--violet) 60%, transparent); } .box.violet strong { color: var(--violet); }
  .box.rose { border-color: color-mix(in srgb, var(--rose) 60%, transparent); } .box.rose strong { color: var(--rose); }
  .box.orange { border-color: color-mix(in srgb, var(--orange) 60%, transparent); } .box.orange strong { color: var(--orange); }
  .box.vert { border-color: color-mix(in srgb, var(--vert) 60%, transparent); } .box.vert strong { color: var(--vert); }
  .box.rouge { border-color: color-mix(in srgb, var(--rouge) 60%, transparent); } .box.rouge strong { color: var(--rouge); }
  .box.dim { opacity: 0.45; border-style: dashed; }
  .link { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; color: var(--text-dim); font-size: 0.78rem; text-align: center; }
  .flow.vertical .link { flex-direction: row; gap: 8px; }

  @media (max-width: 480px) {
    /* Trois cases côte à côte ne tiennent pas sur un téléphone : l'enchaînement descend. */
    .flow:not(.vertical) { flex-direction: column; }
    .flow:not(.vertical) .link { flex-direction: row; gap: 8px; }
    .flow:not(.vertical) .arrow { rotate: 90deg; }
  }

  .ctl { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 6px 10px; color: var(--text-dim); font-size: 0.88rem; }
  .seg { display: inline-flex; gap: 4px; flex-wrap: wrap; justify-content: center; }
  .seg button { min-height: 36px; padding: 4px 12px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface-2); color: var(--text-dim); font: 600 0.85rem var(--font-mono); cursor: pointer; }
  .seg button.sel { border-color: var(--accent); color: var(--text); }
  .txt { margin: 0; color: var(--sourd); font-size: 0.88rem; }
</style>
