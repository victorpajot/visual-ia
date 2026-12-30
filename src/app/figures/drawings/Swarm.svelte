<script lang="ts">
  /** Seeley, 2006 : des éclaireuses visitent plusieurs sites ; dès qu'une quinzaine sont réunies au même site, l'essaim se prépare à partir (dessin de principe : les deux autres nombres sont des exemples). */
  import type { Locale } from '../../../lessons/types';
  import Sketch from './Sketch.svelte';
  let { locale, alt }: { locale: Locale; ui: Record<string, number | string>; alt: string } = $props();
  const t = $derived((fr: string, en: string) => (locale === 'fr' ? fr : en));
  const sites = [
    { x: 14, count: 3 },
    { x: 128, count: 15 },
    { x: 242, count: 6 },
  ];
  /** Les éclaireuses d'un site, rangées par cinq. */
  const dots = (count: number) => Array.from({ length: count }, (_, k) => [20 + (k % 5) * 16, 22 + Math.floor(k / 5) * 18]);
</script>

<Sketch height={180} {alt}>
  <text x="180" y="24" class="mid">{t('des éclaireuses visitent plusieurs sites', 'scouts visit several sites')}</text>
  {#each sites as s (s.x)}
    {const full = $derived(s.count >= 15)}
    <rect x={s.x} y="38" width="104" height="72" rx="6" fill="var(--encre-3)" stroke={full ? 'var(--or)' : 'var(--pale)'} stroke-width={full ? 2.5 : 1.5} />
    {#each dots(s.count) as [dx, dy] (`${dx},${dy}`)}<circle cx={s.x + dx} cy={38 + dy} r="5.5" fill={full ? 'var(--or)' : 'var(--ciel)'} opacity={full ? 1 : 0.65} />{/each}
    <text x={s.x + 52} y="130" class={['mid', full && 'strong']}>{s.count} {t('éclaireuses', 'scouts')}</text>
  {/each}
  <path d="M180 138 V150" stroke="var(--or)" stroke-width="2" />
  <text x="180" y="168" class="mid strong">{t("l'essaim se prépare à partir", 'the swarm gets ready to leave')}</text>
</Sketch>
