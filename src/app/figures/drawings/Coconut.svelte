<script lang="ts">
  /** Le poulpe veiné (Finn, Tregenza, Norman, 2009) : il emporte deux demi-noix de coco empilées sous son corps, et s'en fait un abri plus tard. */
  import type { Locale } from '../../../lessons/types';
  import Sketch from './Sketch.svelte';
  let { locale, alt }: { locale: Locale; ui: Record<string, number | string>; alt: string } = $props();
  const t = $derived((fr: string, en: string) => (locale === 'fr' ? fr : en));
</script>

<Sketch height={200} {alt}>
  <path class="line" d="M20 150 H340" />
  <text x="96" y="22" class="mid">{t('il emporte deux', 'it carries two')}</text>
  <text x="96" y="40" class="mid">{t('demi-noix de coco', 'coconut shell halves')}</text>
  <!-- le poulpe qui marche sur ses bras, les coquilles sous lui -->
  <path d="M74 86 C52 104 58 132 46 150 M84 92 C70 112 74 134 66 150 M108 92 C122 112 118 134 126 150 M118 86 C140 104 134 132 146 150" fill="none" stroke="var(--or)" stroke-width="4" stroke-linecap="round" />
  <ellipse cx="96" cy="72" rx="28" ry="20" fill="var(--or)" />
  <circle cx="86" cy="70" r="3" fill="var(--encre)" /><circle cx="106" cy="70" r="3" fill="var(--encre)" />
  <path d="M72 100 A24 24 0 0 0 120 100 Z" fill="var(--encre-3)" stroke="var(--texte)" stroke-width="2" />
  <path d="M76 110 A20 20 0 0 0 116 110" fill="none" stroke="var(--texte)" stroke-width="2" />
  <!-- le trajet -->
  <path d="M166 112 H216 M208 106 L216 112 L208 118" fill="none" stroke="var(--pale)" stroke-width="2" />
  <text x="191" y="100" class="mid">{t("jusqu'à 20 m", 'up to 20 m')}</text>
  <!-- plus tard : l'abri -->
  <path d="M242 124 A28 28 0 0 0 298 124 Z" fill="var(--encre-3)" stroke="var(--texte)" stroke-width="2" />
  <path d="M244 110 A26 26 0 0 1 296 110 Z" fill="var(--encre-3)" stroke="var(--texte)" stroke-width="2" />
  <rect x="250" y="111" width="40" height="12" fill="var(--or)" />
  <circle cx="262" cy="117" r="3" fill="var(--encre)" /><circle cx="278" cy="117" r="3" fill="var(--encre)" />
  <text x="270" y="70" class="mid strong">{t('plus tard : un abri', 'later: a shelter')}</text>
  <text x="180" y="180" class="mid">{t('pendant le trajet, elles ne lui servent à rien', 'during the trip, they are of no use to it')}</text>
</Sketch>
