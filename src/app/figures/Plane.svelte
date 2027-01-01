<script lang="ts">
  /**
   * Le graphique à deux entrées de la leçon 5 : entrée 1 vers la droite, entrée 2 vers le haut. Chaque exemple
   * est un point nommé par ses entrées et son label ; une frontière est la droite où la somme pondérée vaut
   * le seuil. Avec `judge`, la zone où le neurone répond 1 est teintée et chaque exemple reçoit ✓ ou ✗.
   */
  import { centre, frontier, region, type Box, type Point } from '../../engine/limit';
  import { predict, type Model, type Sample } from '../../engine/perceptron';
  import type { Locale } from '../../lessons/types';
  import Sketch from './drawings/Sketch.svelte';

  interface Line {
    model: Model;
    dash?: boolean;
    name?: string;
    /** Où poser le nom, en coordonnées du graphique. */
    nameAt?: Point;
  }
  let {
    locale,
    alt,
    samples,
    labels = true,
    lines = [],
    judge,
    yesAt,
    noAt,
    caption = [],
    axes,
    names,
    zones,
  }: { locale: Locale; alt: string; /** Le nom des deux axes, quand ce ne sont pas les entrées. */ axes?: [string, string]; /** Le nom de chaque point, à la place de ses deux valeurs. */ names?: string[]; /** Le nom des deux zones : celle de la sortie 1, puis l'autre. */ zones?: [string, string]; samples: Sample[]; /** Écrire le label de chaque exemple. */ labels?: boolean; lines?: Line[]; /** La droite qui classe les exemples. */ judge?: number; yesAt?: Point; noAt?: Point; caption?: string[] } = $props();
  const t = $derived((fr: string, en: string) => (locale === 'fr' ? fr : en));

  const BOX: Box = { left: -0.43, right: 1.57, bottom: -0.35, top: 1.35 };
  const X = (d: number) => 84 + d * 168;
  const Y = (d: number) => 212 - d * 150;
  const path = (points: Point[]) => points.map((p, k) => `${k ? 'L' : 'M'} ${X(p[0]).toFixed(1)} ${Y(p[1]).toFixed(1)}`).join(' ');

  const judged = $derived(judge === undefined ? undefined : lines[judge]?.model);
  const yes = $derived(judged ? region(judged, BOX) : []);
  const no = $derived(judged ? region(judged, BOX, false) : []);
  /** Un mot posé au centre d'une zone, s'il ne touche aucun exemple. */
  function free(zone: Point[], given?: Point): Point | undefined {
    if (given) return given;
    if (!zone.length) return undefined;
    const c = centre(zone);
    const clear = samples.every((s) => Math.hypot(X(c[0]) - X(s.inputs[0]), Y(c[1]) - Y(s.inputs[1])) > 56);
    return clear ? c : undefined;
  }
  const yesLabel = $derived(free(yes, yesAt));
  const noLabel = $derived(free(no, noAt));
</script>

<Sketch height={270 + caption.length * 18 + (caption.length ? 8 : 0)} {alt}>
  {#if yes.length}<path d={`${path(yes)} Z`} class="yes" />{/if}
  <rect x="12" y="9" width="336" height="256" rx="8" class="frame" />
  {#each lines as line, k (k)}
    {const cut = $derived(frontier(line.model, BOX))}
    {#if cut}<path d={path(cut)} class={['border', { dash: line.dash }]} />{/if}
    {#if line.name && line.nameAt}<text x={X(line.nameAt[0])} y={Y(line.nameAt[1])} class="mid name">{line.name}</text>{/if}
  {/each}
  {#if yesLabel}<text x={X(yesLabel[0])} y={Y(yesLabel[1]) + 4} class="mid out1">{zones?.[0] ?? t('sortie 1', 'output 1')}</text>{/if}
  {#if noLabel}<text x={X(noLabel[0])} y={Y(noLabel[1]) + 4} class="mid out0">{zones?.[1] ?? t('sortie 0', 'output 0')}</text>{/if}
  <text x="340" y="258" class="end axis">{axes?.[0] ?? t('entrée 1', 'input 1')} →</text>
  <text x="26" y="137" class="mid axis" transform="rotate(-90 26 137)">{axes?.[1] ?? t('entrée 2', 'input 2')} →</text>
  {#each samples as s, k (k)}
    {const x = $derived(X(s.inputs[0]))}
    {const y = $derived(Y(s.inputs[1]))}
    {const up = $derived(s.inputs[1] > 0.5 && y > 48)}
    <circle cx={x} cy={y} r="5" class="dot" />
    <text {x} y={up ? (labels ? y - 27 : y - 13) : y + 20} class="mid in">{names?.[k] ?? `${s.inputs[0]} ${t('et', 'and')} ${s.inputs[1]}`}</text>
    {#if labels}<text {x} y={up ? y - 12 : y + 35} class="mid lab">label {s.label}</text>{/if}
    {#if judged}
      {const right = $derived(predict(judged, s.inputs) === s.label)}
      <text x={x + 17} y={y + 6} class={['mid', 'mark', { wrong: !right }]}>{right ? '✓' : '✗'}</text>
    {/if}
  {/each}
  {#each caption as line, k (k)}<text x="180" y={286 + k * 18} class="mid">{line}</text>{/each}
</Sketch>

<style>
  .frame { fill: none; stroke: var(--border); stroke-width: 1; }
  .yes { fill: color-mix(in srgb, var(--vert) 16%, transparent); stroke: none; }
  .border { fill: none; stroke: var(--or); stroke-width: 2.5; stroke-linecap: round; }
  .border.dash { stroke-width: 1.8; stroke-dasharray: 5 5; }
  .dot { fill: var(--texte); }
  .in { fill: var(--ciel); font-weight: 700; }
  .lab { fill: var(--rose); font-weight: 700; font-size: 12px; }
  .name { fill: var(--or); font-weight: 700; font-size: 12px; }
  .out1 { fill: var(--vert); font-weight: 700; }
  .out0 { fill: var(--sourd); font-weight: 700; }
  .axis { font-size: 11px; }
  .mark { fill: var(--vert); font-weight: 700; font-size: 17px; }
  .mark.wrong { fill: var(--rouge); }
</style>
