<script lang="ts">
  /** Leçon 7 : le même graphique, avec le poids choisi par le lecteur (réglage `lossWeight`), biais à 0. */
  import type { Locale } from '../../../lessons/types';
  import Fit from '../Fit.svelte';
  let { locale, ui, alt }: { locale: Locale; ui: Record<string, number | string>; alt: string } = $props();
</script>

<Fit {locale} {alt} model={{ weight: Number(ui.lossWeight ?? 1), bias: 0 }} />
