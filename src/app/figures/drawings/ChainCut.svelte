<script lang="ts">
  /** Leçon 11 : le même réseau avec une entrée négative. ReLU coupe le neurone caché, rien ne remonte vers w. */
  import { CUT_X, HAND, LABEL } from '../../../engine/backprop';
  import type { Locale } from '../../../lessons/types';
  import ChainPass from '../ChainPass.svelte';
  let { locale, alt }: { locale: Locale; ui: Record<string, number | string>; alt: string } = $props();
</script>

<ChainPass {locale} {alt} x={CUT_X} label={LABEL} settings={HAND} />
