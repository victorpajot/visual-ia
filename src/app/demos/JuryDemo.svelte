<script lang="ts">
  /** Leçon 0 : la grille « Qui est intelligent ? ». Quatre candidats, cinq façons de juger ; le lecteur touche une case ou un nom. */
  import { lesson } from '../../lessons/00-intelligence';
  import type { Locale, ParamValues } from '../../lessons/types';
  import Declared from '../figures/Declared.svelte';

  let { locale, values }: { locale: Locale; values: ParamValues } = $props();
</script>

<Declared {lesson} id="jury" {locale} {values} />
