<script lang="ts">
  /** La chambre chinoise de Searle : des symboles entrent, un livre de règles, des symboles sortent. */
  import type { Locale } from '../../../lessons/types';
  import Sketch from './Sketch.svelte';
  let { locale, alt }: { locale: Locale; ui: Record<string, number | string>; alt: string } = $props();
  const t = $derived((fr: string, en: string) => (locale === 'fr' ? fr : en));
</script>

<Sketch height={204} {alt}>
  <text x="180" y="24" class="mid"><tspan font-weight="700" fill="var(--turquoise)">{t('dehors', 'outside')}</tspan>&nbsp; {t('les réponses sont justes', 'the answers are right')}</text>
  <rect x="96" y="42" width="168" height="112" rx="8" fill="var(--encre-3)" stroke="var(--pale)" stroke-width="1.5" />
  <circle cx="148" cy="80" r="13" fill="var(--violet)" /><path d="M126 128 C126 92 170 92 170 128 Z" fill="var(--violet)" />
  <path d="M188 88 L212 94 L236 88 V124 L212 130 L188 124 Z M212 94 V130" fill="var(--encre)" stroke="var(--texte)" stroke-width="1.5" />
  <text x="212" y="78" class="mid">{t('règles', 'rules')}</text>
  <path class="line" d="M14 118 H86 M78 112 L86 118 L78 124 M274 118 H346 M338 112 L346 118 L338 124" />
  <text x="48" y="100" class="mid strong" lang="zh">你好吗？</text><text x="310" y="100" class="mid strong" lang="zh">我很好</text>
  <text x="180" y="184" class="mid"><tspan font-weight="700" fill="var(--violet)">{t('dedans', 'inside')}</tspan>&nbsp; {t('personne ne comprend le chinois', 'nobody understands Chinese')}</text>
</Sketch>
