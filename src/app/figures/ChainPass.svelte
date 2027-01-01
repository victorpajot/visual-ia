<script lang="ts">
  /**
   * Leçon 11 : le plus petit réseau, avec ses deux passes. En haut, la passe avant, de gauche à droite : ce que
   * chaque case calcule. En bas, la passe arrière, de droite à gauche : le signal d'erreur (δ) de la sortie et
   * du neurone caché, et le gradient de chaque poids.
   */
  import { backwardChain, forwardChain, type Chain } from '../../engine/backprop';
  import type { Locale } from '../../lessons/types';
  import Sketch from './drawings/Sketch.svelte';

  let { locale, alt, x, label, settings }: { locale: Locale; alt: string; x: number; label: number; settings: Chain } = $props();
  const t = $derived((fr: string, en: string) => (locale === 'fr' ? fr : en));
  const num = (n: number, digits = 3) => String(Number(n.toFixed(digits))).replace('-', '−').replace('.', locale === 'fr' ? ',' : '.');
  const pass = $derived(forwardChain(x, label, settings));
  const back = $derived(backwardChain(x, label, settings));
  const cut = $derived(pass.sum <= 0);
</script>

<Sketch height={262} {alt}>
  <text x="10" y="22" class="fwd">{t('passe avant →', 'forward pass →')}</text>

  <rect x="6" y="60" width="50" height="60" rx="8" class="box in" />
  <text x="31" y="82" class="mid tiny">{t('entrée', 'input')}</text>
  <text x="31" y="106" class="mid val in">{num(x)}</text>

  <path class="wire" d="M 56 90 H 110" />
  <text x="83" y="62" class="mid tiny">× w</text>
  <text x="83" y="80" class="mid w">{num(settings.w, 2)}</text>
  <text x="83" y="108" class="mid tiny">+ b</text>
  <text x="83" y="126" class="mid w">{num(settings.b, 2)}</text>

  <rect x="110" y="44" width="92" height="92" rx="8" class={['box', 'hid', { cut }]} />
  <text x="156" y="62" class="mid tiny">{t('neurone caché', 'hidden neuron')}</text>
  <text x="156" y="84" class="mid small">{t('somme', 'sum')} {num(pass.sum)}</text>
  <text x="156" y="104" class="mid tiny">{cut ? t('ReLU coupe', 'ReLU cuts') : t('ReLU : passe', 'ReLU: through')}</text>
  <text x="156" y="126" class="mid val hid">h = {num(pass.hidden)}</text>

  <path class="wire" d="M 202 90 H 252" />
  <text x="227" y="62" class="mid tiny">× v</text>
  <text x="227" y="80" class="mid w">{num(settings.v, 2)}</text>
  <text x="227" y="108" class="mid tiny">+ c</text>
  <text x="227" y="126" class="mid w">{num(settings.c, 2)}</text>

  <rect x="252" y="60" width="50" height="60" rx="8" class="box out" />
  <text x="277" y="82" class="mid tiny">{t('sortie', 'output')}</text>
  <text x="277" y="106" class="mid val out">{num(pass.output, 2)}</text>

  <rect x="308" y="60" width="48" height="60" rx="8" class="box loss" />
  <text x="332" y="82" class="mid tiny">loss</text>
  <text x="332" y="106" class="mid val loss tight">{num(pass.loss)}</text>
  <text x="332" y="140" class="mid tiny">label <tspan class="lab">{num(label)}</tspan></text>

  <text x="350" y="170" class="end back">{t('← passe arrière', '← backward pass')}</text>

  <text x="290" y="196" class="mid delta">δ {num(back.deltaOutput, 2)}</text>
  <path class="arrow" d="M 250 191 H 206" />
  <path class="head" d="M 200 191 l 8 -4.5 v 9 z" />
  <text x="227" y="183" class="mid tiny">× v</text>
  <text x="156" y="196" class="mid delta">δ {num(back.deltaHidden, 2)}</text>

  <path class="arrow" d="M 276 204 L 248 222" />
  <path class="arrow" d="M 140 204 L 106 222" />
  <text x="227" y="236" class="mid tiny">{t('gradient de v', 'gradient of v')}</text>
  <text x="227" y="254" class="mid grad">{num(back.gradients.v, 2)}</text>
  <text x="83" y="236" class="mid tiny">{t('gradient de w', 'gradient of w')}</text>
  <text x="83" y="254" class="mid grad">{num(back.gradients.w, 2)}</text>
</Sketch>

<style>
  .box { fill: var(--surface-2); stroke-width: 1.6; }
  .box.in { stroke: var(--ciel); }
  .box.hid { stroke: var(--violet); }
  .box.hid.cut { stroke-dasharray: 4 4; }
  .box.out { stroke: var(--vert); }
  .box.loss { stroke: var(--rouge); }
  .wire { fill: none; stroke: var(--or); stroke-width: 1.6; }
  .arrow { fill: none; stroke: var(--orange); stroke-width: 1.6; }
  .head { fill: var(--orange); }
  .tiny { font-size: 11px; }
  .small { font-size: 12px; fill: var(--texte); }
  .val { font: 700 15px var(--font-mono); }
  .val.tight { font-size: 13px; }
  text.in { fill: var(--ciel); }
  text.hid { fill: var(--violet); }
  text.out { fill: var(--vert); }
  text.loss { fill: var(--rouge); }
  .w { fill: var(--or); font: 700 13px var(--font-mono); }
  .fwd { fill: var(--vert); font-weight: 700; }
  .back { fill: var(--orange); font-weight: 700; }
  .delta { fill: var(--orange); font: 700 14px var(--font-mono); }
  .grad { fill: var(--orange); font: 700 15px var(--font-mono); }
  .lab { fill: var(--rose); font: 700 13px var(--font-mono); }
</style>
