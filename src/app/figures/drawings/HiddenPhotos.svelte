<script lang="ts">
  /**
   * Leçon 10 : quatre images vues depuis la couche cachée entraînée. Les deux Ball donnent à peu près 0 aux
   * deux neurones cachés ; chaque Crate en allume un. Le neurone de sortie les sépare par une droite.
   */
  import { forward, FOUR, inputsOf, trained } from '../../../engine/hidden';
  import type { Sample } from '../../../engine/perceptron';
  import type { Locale } from '../../../lessons/types';
  import Plane from '../Plane.svelte';
  let { locale, alt }: { locale: Locale; ui: Record<string, number | string>; alt: string } = $props();
  const t = $derived((fr: string, en: string) => (locale === 'fr' ? fr : en));
  const network = trained().network;
  const samples: Sample[] = FOUR.map((p) => ({ inputs: forward(network, inputsOf(p)).hidden, label: p.label }));
  const names = $derived(FOUR.map((p) => `${p.label ? 'Crate' : 'Ball'}${p.inverted ? t(' inversée', ' inverted') : ''}`));
  /** Les deux Ball tombent presque au même point : un seul nom pour les deux. */
  const shown = $derived(samples.map((s, k) => ({ s, name: names[k] })).filter((p) => p.s.label === 1).concat([{ s: samples[0], name: t('Ball, Ball inversée', 'Ball, Ball inverted') }]));
</script>

<Plane
  {locale}
  {alt}
  samples={shown.map((p) => p.s)}
  names={shown.map((p) => p.name)}
  axes={[t('neurone caché 1', 'hidden neuron 1'), t('neurone caché 2', 'hidden neuron 2')]}
  zones={['Crate', 'Ball']}
  lines={[{ model: { weights: network.outputWeights, threshold: 0.5 - network.outputBias } }]}
  judge={0}
  yesAt={[0.95, 0.72]}
  caption={[t('Quatre images, placées par la couche cachée.', 'Four images, placed by the hidden layer.'), t('Le neurone de sortie trace la droite.', 'The output neuron draws the line.')]}
/>
