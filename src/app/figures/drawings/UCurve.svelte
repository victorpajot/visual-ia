<script lang="ts">
  /** Leçon 9 : les deux loss de l'entraînement à seize photos, avec le pas où la validation est la plus basse. */
  import type { Locale } from '../../../lessons/types';
  import Curves from '../Curves.svelte';
  let { locale, alt }: { locale: Locale; ui: Record<string, number | string>; alt: string } = $props();
</script>

<Curves {locale} {alt} />
