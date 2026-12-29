<script lang="ts">
  /** La carte finale de la leçon 0 : chaque auteur dans la famille de ce qu'il regarde ; un nom touché dit sa position. */
  import { FAMILIES, POSITIONS } from '../../../lessons/00-intelligence/positions';
  import type { Locale } from '../../../lessons/types';
  import { uiText } from '../../i18n.svelte';
  import { typo } from '../../typo';
  let { locale, ui, alt }: { locale: Locale; ui: Record<string, number | string>; alt: string } = $props();
  const chosen = $derived(POSITIONS.find((p) => p.id === ui.map) ?? POSITIONS[0]);
</script>

<div class="map" role="group" aria-label={alt}>
  {#each FAMILIES as f (f.id)}
    <section class={f.tone ?? 'plain'}>
      <h4>{f.name[locale]}</h4>
      <p>{typo(f.question[locale])}</p>
      <div class="names">
        {#each POSITIONS.filter((p) => p.family === f.id) as p (p.id)}
          <button aria-pressed={chosen.id === p.id} onclick={() => (ui.map = p.id)}>{p.name}</button>
        {/each}
      </div>
      {#if chosen.family === f.id}
        <div class="said" aria-live="polite"><strong>{chosen.name}, {chosen.date}</strong> {typo(chosen.text[locale])} <a href={chosen.source.url} target="_blank" rel="noopener">{uiText(locale, 'readMore')}</a></div>
      {/if}
    </section>
  {/each}
</div>

<style>
  .map { display: flex; flex-direction: column; gap: 10px; }
  section { --tone: var(--sourd); padding: 12px; border: 1px solid color-mix(in srgb, var(--tone) 55%, transparent); border-radius: var(--radius); background: var(--surface); }
  section.turquoise { --tone: var(--turquoise); } section.orange { --tone: var(--orange); } section.violet { --tone: var(--violet); }
  section.plain { border-style: dashed; }
  h4 { display: inline; margin: 0 8px 0 0; color: var(--tone); font: 700 1.02rem var(--font-display); }
  section p { display: inline; color: var(--sourd); font-size: 0.9rem; }
  .names { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 10px; }
  button { min-height: 40px; padding: 4px 11px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface-2); color: var(--text); font: 600 0.88rem var(--font); cursor: pointer; }
  button[aria-pressed='true'] { background: var(--tone); border-color: var(--tone); color: var(--encre); }
  .said { margin-top: 10px; color: var(--sourd); font-size: 0.92rem; line-height: 1.5; }
</style>
