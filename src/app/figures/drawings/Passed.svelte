<script lang="ts">
  /** Jones et Bergen, 2025 : par écrit, GPT-4.5 est pris pour l'humain 73 % du temps, quand on lui demande de jouer un personnage. */
  import type { Locale } from '../../../lessons/types';
  import Sketch from './Sketch.svelte';
  let { locale, alt }: { locale: Locale; ui: Record<string, number | string>; alt: string } = $props();
  const t = $derived((fr: string, en: string) => (locale === 'fr' ? fr : en));
</script>

<Sketch height={140} {alt}>
  <text x="14" y="26" class="strong">{t("Pris pour l'humain, par écrit", 'Taken for the human, in writing')}</text>
  <text x="14" y="71">GPT-4.5</text>
  <rect x="78" y="54" width="220" height="24" rx="5" fill="var(--encre-3)" />
  <rect x="78" y="54" width={2.2 * 73} height="24" rx="5" fill="var(--ciel)" />
  <text x="346" y="71" class="end strong">{t('73 %', '73%')}</text>
  <path d="M188 46 V88" stroke="var(--texte)" stroke-width="2" />
  <text x="188" y="106" class="mid">{t('au hasard : 50 %', 'by chance: 50%')}</text>
  <text x="346" y="130" class="end">Jones, Bergen, 2025</text>
</Sketch>
