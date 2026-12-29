<script lang="ts">
  /** Le cadre commun des dessins : un SVG de 360 unités de large, soit un écran de téléphone, donc un texte lisible partout. */
  import type { Snippet } from 'svelte';
  let { height, alt, children }: { height: number; alt: string; children: Snippet } = $props();
</script>

<svg viewBox={`0 0 360 ${height}`} role="img" aria-label={alt}>{@render children()}</svg>

<style>
  svg { display: block; width: 100%; height: auto; border: 1px solid var(--border); border-radius: var(--radius); background: var(--surface); }
  svg :global(text) { fill: var(--sourd); font: 500 13px var(--font); }
  svg :global(text.strong) { fill: var(--texte); font-weight: 700; }
  svg :global(text.mid) { text-anchor: middle; }
  svg :global(text.end) { text-anchor: end; }
  svg :global(.line) { fill: none; stroke: var(--pale); stroke-width: 1.5; }
  svg :global(.dash) { stroke-dasharray: 4 4; }
</style>
