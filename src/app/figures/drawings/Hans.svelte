<script lang="ts">
  /** Hans le Malin (Pfungst, 1907) : part de bonnes réponses aux questions sur les nombres, selon que la personne qui interroge connaît la réponse (98 %, 42 essais) ou non (8 %, 49 essais). */
  import type { Locale } from '../../../lessons/types';
  import Sketch from './Sketch.svelte';
  let { locale, alt }: { locale: Locale; ui: Record<string, number | string>; alt: string } = $props();
  const t = $derived((fr: string, en: string) => (locale === 'fr' ? fr : en));
</script>

<Sketch height={190} {alt}>
  <text x="14" y="26" class="strong">{t('Hans répond juste :', 'Hans answers right:')}</text>
  <text x="14" y="54">{t('quand la personne connaît la réponse', 'when the person knows the answer')}</text>
  <rect x="14" y="62" width="245" height="18" rx="3" fill="var(--vert)" />
  <text x="270" y="76" class="strong">{t('98\u00a0%', '98%')}</text>
  <text x="14" y="112">{t("quand elle l'ignore", 'when the person does not know it')}</text>
  <rect x="14" y="120" width="20" height="18" rx="3" fill="var(--rouge)" />
  <text x="44" y="134" class="strong">{t('8\u00a0%', '8%')}</text>
  <text x="180" y="172" class="mid strong">{t('Hans lit les gestes de cette personne', "Hans reads this person's movements")}</text>
</Sketch>
