<script lang="ts">
  /** Legg et Hutter, 2007 : atteindre des buts dans un large éventail d'environnements. Deep Blue n'en réussit qu'un. */
  import type { Locale } from '../../../lessons/types';
  import Sketch from './Sketch.svelte';
  let { locale, alt }: { locale: Locale; ui: Record<string, number | string>; alt: string } = $props();
  const t = $derived((fr: string, en: string) => (locale === 'fr' ? fr : en));
  const columns = $derived([t('échecs', 'chess'), t('autre jeu', 'other game'), t('labyrinthe', 'maze'), t('dialogue', 'dialogue')]);
  const rows = $derived([[t('Deep Blue', 'Deep Blue'), [true, false, false, false]], [t('large éventail', 'wide range'), [true, true, true, true]]] as [string, boolean[]][]);
</script>

<Sketch height={170} {alt}>
  {#each columns as name, k (name)}<text x={140 + k * 62} y="26" class="mid">{name}</text>{/each}
  {#each rows as [name, cells], r (name)}
    <text x="100" y={65 + r * 44} class="end strong">{name}</text>
    {#each cells as reached, k (k)}
      {#if reached}<circle cx={140 + k * 62} cy={60 + r * 44} r="13" fill="var(--ciel)" />{:else}<circle class="line dash" cx={140 + k * 62} cy={60 + r * 44} r="12" />{/if}
    {/each}
  {/each}
  <circle cx="22" cy="146" r="6" fill="var(--ciel)" /><text x="34" y="150.5">{t('but atteint', 'goal reached')}</text>
  <circle class="line dash" cx="186" cy="146" r="6" /><text x="198" y="150.5">{t('but manqué', 'goal missed')}</text>
</Sketch>
