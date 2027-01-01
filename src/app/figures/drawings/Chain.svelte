<script lang="ts">
  /** Leçon 11 : les deux passes sur le plus petit réseau, avec les nombres du premier cas pratique. */
  import { HAND, LABEL, X } from '../../../engine/backprop';
  import type { Locale } from '../../../lessons/types';
  import ChainPass from '../ChainPass.svelte';
  let { locale, alt }: { locale: Locale; ui: Record<string, number | string>; alt: string } = $props();
</script>

<ChainPass {locale} {alt} x={X} label={LABEL} settings={HAND} />
