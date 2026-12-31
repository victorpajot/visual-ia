<script lang="ts">
  /** Katha Upanishad, 1.3.3-4 : le corps est le char, les sens les chevaux, le mental les rênes, l'intelligence le cocher, le soi le maître du char. */
  import type { Locale } from '../../../lessons/types';
  import Sketch from './Sketch.svelte';
  let { locale, alt }: { locale: Locale; ui: Record<string, number | string>; alt: string } = $props();
  const t = $derived((fr: string, en: string) => (locale === 'fr' ? fr : en));
</script>

<Sketch height={230} {alt}>
  <!-- les rênes, puis les chevaux qui tirent vers la gauche -->
  <path class="line" d="M56 26 L232 34 M56 68 L232 40" />
  {#each [[88, 36, 0.95], [88, 78, 0.7]] as [x, y, o] (y)}
    <path d="M{x - 18} {y + 8} V{y + 22} M{x + 18} {y + 8} V{y + 22}" stroke="var(--ciel)" stroke-width="3" stroke-linecap="round" opacity={o} />
    <ellipse cx={x} cy={y} rx="28" ry="11" fill="var(--ciel)" opacity={o} />
    <ellipse cx={x - 30} cy={y - 9} rx="12" ry="6" transform="rotate(-28 {x - 30} {y - 9})" fill="var(--ciel)" opacity={o} />
  {/each}
  <!-- le char et sa roue -->
  <rect x="216" y="52" width="104" height="30" rx="6" fill="var(--encre-3)" stroke="var(--pale)" stroke-width="1.5" />
  <circle class="line" cx="268" cy="86" r="15" />
  <!-- le cocher et le maître du char -->
  <circle cx="240" cy="36" r="11" fill="var(--or)" />
  <circle cx="292" cy="36" r="10" fill="none" stroke="var(--texte)" stroke-width="2" />
  <!-- la légende -->
  <circle cx="66" cy="134" r="6" fill="var(--ciel)" />
  <text x="84" y="139">{t('les sens : les chevaux', 'the senses: the horses')}</text>
  <path class="line" d="M58 154 H74" />
  <text x="84" y="159">{t('manas, le mental : les rênes', 'manas, the mind: the reins')}</text>
  <circle cx="66" cy="174" r="6" fill="var(--or)" />
  <text x="84" y="179" class="strong">{t("buddhi, l'intelligence : le cocher", 'buddhi, intelligence: the charioteer')}</text>
  <circle cx="66" cy="194" r="5.5" fill="none" stroke="var(--texte)" stroke-width="2" />
  <text x="84" y="199">{t('atman, le soi : le maître du char', 'atman, the self: the lord of the chariot')}</text>
  <rect x="58" y="208" width="16" height="9" rx="2" fill="var(--encre-3)" stroke="var(--pale)" stroke-width="1.5" />
  <text x="84" y="217">{t('le corps : le char', 'the body: the chariot')}</text>
</Sketch>
