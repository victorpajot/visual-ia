<script lang="ts">
  /** Leçon 7 : les huit exemples, un modèle, et l'erreur de chaque exemple en rouge. */
  import type { Locale } from '../../../lessons/types';
  import Fit from '../Fit.svelte';
  let { locale, alt }: { locale: Locale; ui: Record<string, number | string>; alt: string } = $props();
  const t = $derived((fr: string, en: string) => (locale === 'fr' ? fr : en));
</script>

<Fit {locale} {alt} model={{ weight: 1, bias: 0 }} caption={[t('En rouge, l’erreur de chaque exemple :', 'In red, the error of each example:'), t('l’écart entre la sortie et le label.', 'the gap between the output and the label.')]} />
