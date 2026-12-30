<script lang="ts">
  /** Leçon 1 : la grille « Qui est intelligent ? ». Quatre candidats, cinq façons de juger ; le lecteur touche une case ou un nom. */
  import { lesson } from '../../lessons/01-machines';
  import type { Locale, ParamValues } from '../../lessons/types';
  import Declared from '../figures/Declared.svelte';

  let { locale, values }: { locale: Locale; values: ParamValues } = $props();
</script>

<Declared {lesson} id="jury" {locale} {values} />
