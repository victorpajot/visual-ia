<script lang="ts">
  /**
   * Une image du fil rouge, pixel par pixel. Avec `onpaint`, elle se peint au doigt ou à la souris, et au
   * clavier (flèches pour se déplacer, Entrée ou Espace pour peindre).
   */
  import { WHITE, type Image } from '../../engine/images';

  let {
    image,
    alt,
    mark = [],
    numbers,
    onpaint,
  }: { image: Image; alt: string; /** Les pixels entourés : [ligne, colonne]. */ mark?: [number, number][]; numbers?: 'all' | 'marked'; /** `start` : premier pixel d'un trait. */ onpaint?: (row: number, column: number, start: boolean) => void } = $props();

  const CELL = 10;
  const rows = $derived(image.length);
  const columns = $derived(image[0].length);
  const marked = (r: number, c: number) => mark.some(([a, b]) => a === r && b === c);
  const gray = (v: number) => {
    const level = Math.round((v / WHITE) * 255);
    return `rgb(${level} ${level} ${level})`;
  };

  let svg = $state<SVGSVGElement>()!;
  let painting = false;
  let last = '';
  let cursor = $state<[number, number]>([0, 0]);
  let focused = $state(false);

  function paintAt(e: PointerEvent, start: boolean) {
    const box = svg.getBoundingClientRect();
    const c = Math.floor(((e.clientX - box.left) / box.width) * columns);
    const r = Math.floor(((e.clientY - box.top) / box.height) * rows);
    if (r < 0 || c < 0 || r >= rows || c >= columns || (!start && `${r},${c}` === last)) return;
    last = `${r},${c}`;
    cursor = [r, c];
    onpaint?.(r, c, start);
  }
  function down(e: PointerEvent) {
    if (!onpaint) return;
    painting = true;
    svg.setPointerCapture(e.pointerId);
    paintAt(e, true);
  }
  function move(e: PointerEvent) {
    if (painting) paintAt(e, false);
  }
  function key(e: KeyboardEvent) {
    if (!onpaint) return;
    const step = ({ ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] } as Record<string, [number, number]>)[e.key];
    if (step) cursor = [Math.min(rows - 1, Math.max(0, cursor[0] + step[0])), Math.min(columns - 1, Math.max(0, cursor[1] + step[1]))];
    else if (e.key === 'Enter' || e.key === ' ') onpaint(cursor[0], cursor[1], true);
    else return;
    e.preventDefault();
  }
</script>

{#snippet cells()}
  {#each image as row, r (r)}
    {#each row as v, c (c)}
      <rect x={c * CELL} y={r * CELL} width={CELL} height={CELL} fill={gray(v)} stroke="var(--trait)" stroke-width="0.35" />
      {#if numbers === 'all' || (numbers === 'marked' && marked(r, c))}
        <text x={(c + 0.5) * CELL} y={(r + 0.5) * CELL} fill={v > WHITE / 2 ? '#0e1020' : 'var(--texte)'}>{v}</text>
      {/if}
    {/each}
  {/each}
  {#each mark as [r, c] (`${r},${c}`)}
    <rect class="edge" x={c * CELL} y={r * CELL} width={CELL} height={CELL} />
    <rect class="mark" x={c * CELL} y={r * CELL} width={CELL} height={CELL} />
  {/each}
{/snippet}

{#if onpaint}
  <!-- svelte-ignore a11y_no_noninteractive_tabindex, a11y_no_noninteractive_element_interactions -->
  <svg bind:this={svg} class="paint" viewBox="-1 -1 {columns * CELL + 2} {rows * CELL + 2}" role="application" aria-label={alt} tabindex="0" onpointerdown={down} onpointermove={move} onpointerup={() => (painting = false)} onpointercancel={() => (painting = false)} onkeydown={key} onfocus={() => (focused = svg.matches(':focus-visible'))} onblur={() => (focused = false)}>
    {@render cells()}
    {#if focused}<rect class="cursor" x={cursor[1] * CELL} y={cursor[0] * CELL} width={CELL} height={CELL} />{/if}
  </svg>
{:else}
  <svg viewBox="-1 -1 {columns * CELL + 2} {rows * CELL + 2}" role="img" aria-label={alt}>{@render cells()}</svg>
{/if}

<style>
  svg { display: block; width: 100%; height: auto; }
  text { font: 600 5.6px var(--font-mono); text-anchor: middle; dominant-baseline: central; }
  /* Un liseré sombre sous le cadre : il reste lisible sur un pixel blanc. */
  .edge { fill: none; stroke: var(--encre); stroke-width: 2.8; }
  .mark { fill: none; stroke: var(--ciel); stroke-width: 1.6; }
  .cursor { fill: none; stroke: var(--or); stroke-width: 1.2; }
  .paint { cursor: crosshair; touch-action: none; user-select: none; }
</style>
