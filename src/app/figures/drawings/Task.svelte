<script lang="ts">
  /** La définition rapportée à Minsky, 1968 : on juge le résultat d'une tâche, pas la méthode. */
  import type { Locale } from '../../../lessons/types';
  import Sketch from './Sketch.svelte';
  let { locale, alt }: { locale: Locale; ui: Record<string, number | string>; alt: string } = $props();
  const t = $derived((fr: string, en: string) => (locale === 'fr' ? fr : en));
</script>

<Sketch height={172} {alt}>
  <text x="14" y="26">{t("Demanderait de l'intelligence à un humain :", 'Would require intelligence from a human:')}</text>
  <rect x="14" y="42" width="104" height="52" rx="8" fill="var(--encre-3)" stroke="var(--pale)" stroke-width="1.5" />
  <text x="66" y="64" class="mid strong">{t('une tâche', 'a task')}</text><text x="66" y="82" class="mid">{t('les échecs', 'chess')}</text>
  <path class="line" d="M122 68 H144 M137 62 L144 68 L137 74 M248 68 H270 M263 62 L270 68 L263 74" />
  <rect class="line dash" x="148" y="42" width="96" height="52" rx="8" />
  <text x="196" y="73" class="mid strong">{t('une machine', 'a machine')}</text>
  <rect x="274" y="42" width="72" height="52" rx="8" fill="var(--ciel)" />
  <text x="310" y="73" class="mid on">{t('réussie', 'done')}</text>
  <text x="196" y="118" class="mid">{t('la méthode', 'the method')}</text><text x="196" y="136" class="mid">{t("n'est pas regardée", 'is not looked at')}</text>
  <text x="310" y="118" class="mid">{t('le résultat', 'the result')}</text><text x="310" y="136" class="mid">{t('est jugé', 'is judged')}</text>
  <text x="14" y="160" class="strong">{t("On parle alors d'intelligence artificielle.", 'We then speak of artificial intelligence.')}</text>
</Sketch>

<style>
  text.on { fill: var(--encre) !important; font-weight: 700 !important; }
</style>
