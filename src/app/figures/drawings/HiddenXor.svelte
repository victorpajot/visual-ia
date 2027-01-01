<script lang="ts">
  /**
   * Leçon 10 : le OU exclusif vu depuis la couche cachée. Les deux exemples de label 0 donnent 0 aux deux
   * neurones cachés et tombent au même point ; une droite sépare alors les labels.
   */
  import { HAND, XOR_ROWS } from '../../../engine/hidden';
  import type { Sample } from '../../../engine/perceptron';
  import type { Locale } from '../../../lessons/types';
  import Plane from '../Plane.svelte';
  let { locale, alt }: { locale: Locale; ui: Record<string, number | string>; alt: string } = $props();
  const t = $derived((fr: string, en: string) => (locale === 'fr' ? fr : en));
  const and = $derived(t('et', 'and'));
  /** Un point par valeur de la couche cachée : les exemples qui y tombent partagent son nom. */
  const places = $derived(
    XOR_ROWS.reduce<{ sample: Sample; name: string }[]>((out, row) => {
      const name = `${row.pair[0]} ${and} ${row.pair[1]}`;
      const same = out.find((p) => p.sample.inputs[0] === row.hidden[0] && p.sample.inputs[1] === row.hidden[1]);
      if (same) same.name += `, ${name}`;
      else out.push({ sample: { inputs: row.hidden, label: row.label }, name });
      return out;
    }, []),
  );
</script>

<Plane
  {locale}
  {alt}
  samples={places.map((p) => p.sample)}
  names={places.map((p) => p.name)}
  axes={[t('neurone caché 1', 'hidden neuron 1'), t('neurone caché 2', 'hidden neuron 2')]}
  lines={[{ model: { weights: HAND.outputWeights, threshold: 0.5 } }]}
  judge={0}
  yesAt={[0.95, 0.72]}
  caption={[t('Chaque point : un exemple, placé par la couche cachée.', 'Each point: an example, placed by the hidden layer.'), t('Une droite sépare maintenant les labels.', 'A straight line now separates the labels.')]}
/>
