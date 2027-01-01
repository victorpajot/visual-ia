<script lang="ts">
  /**
   * Leçon 10 : un réseau à une couche cachée. Trois colonnes de cases nommées : les entrées, les neurones
   * cachés, la sortie. Chaque trait est un poids : chaque neurone caché lit toutes les entrées, la sortie ne
   * lit que les neurones cachés.
   */
  import type { Locale } from '../../../lessons/types';
  import Sketch from './Sketch.svelte';
  let { locale, alt }: { locale: Locale; ui: Record<string, number | string>; alt: string } = $props();
  const t = $derived((fr: string, en: string) => (locale === 'fr' ? fr : en));
  const inputs = $derived([t('entrée 1', 'input 1'), t('entrée 2', 'input 2'), '…', t('entrée 64', 'input 64')]);
  const hidden = $derived([t('neurone caché 1', 'hidden neuron 1'), t('neurone caché 2', 'hidden neuron 2')]);
  const IN_Y = [52, 92, 128, 164];
  const HID_Y = [72, 144];
  const OUT_Y = 108;
</script>

<Sketch height={236} {alt}>
  <text x="50" y="24" class="mid in">{t('entrées', 'inputs')}</text>
  <text x="180" y="24" class="mid hid">{t('couche cachée', 'hidden layer')}</text>
  <text x="312" y="24" class="mid out">{t('sortie', 'output')}</text>

  {#each IN_Y as y, k (k)}
    {#if k !== 2}
      {#each HID_Y as h (h)}<path class="wire" d={`M 92 ${y} L 124 ${h}`} />{/each}
    {/if}
  {/each}
  {#each HID_Y as h (h)}<path class="wire" d={`M 236 ${h} L 276 ${OUT_Y}`} />{/each}

  {#each inputs as name, k (k)}
    {#if k === 2}
      <text x="50" y={IN_Y[k] + 4} class="mid">{name}</text>
    {:else}
      <rect x="8" y={IN_Y[k] - 15} width="84" height="30" rx="7" class="box in" />
      <text x="50" y={IN_Y[k] + 4} class="mid strong small">{name}</text>
    {/if}
  {/each}
  {#each hidden as name, k (name)}
    <rect x="124" y={HID_Y[k] - 24} width="112" height="48" rx="8" class="box hid" />
    <text x="180" y={HID_Y[k] - 3} class="mid strong small">{name}</text>
    <text x="180" y={HID_Y[k] + 14} class="mid tiny">{t('somme, puis ReLU', 'sum, then ReLU')}</text>
  {/each}
  <rect x="276" y={OUT_Y - 24} width="76" height="48" rx="8" class="box out" />
  <text x="314" y={OUT_Y - 3} class="mid strong small">{t('sortie', 'output')}</text>
  <text x="314" y={OUT_Y + 14} class="mid tiny">{t('somme', 'sum')}</text>

  <text x="108" y="200" class="mid w">{t('poids', 'weights')}</text>
  <text x="256" y="200" class="mid w">{t('poids', 'weights')}</text>
  <text x="180" y="222" class="mid">{t('Chaque trait porte un poids.', 'Each line carries a weight.')}</text>
</Sketch>

<style>
  .wire { fill: none; stroke: var(--or); stroke-width: 1.4; opacity: 0.75; }
  .box { fill: var(--surface-2); stroke-width: 1.6; }
  .box.in { stroke: var(--ciel); }
  .box.hid { stroke: var(--violet); }
  .box.out { stroke: var(--vert); }
  text.in { fill: var(--ciel); font-weight: 700; }
  text.hid { fill: var(--violet); font-weight: 700; }
  text.out { fill: var(--vert); font-weight: 700; }
  .small { font-size: 12px; }
  .tiny { font-size: 11px; }
  .w { fill: var(--or); font-weight: 700; font-size: 12px; }
</style>
