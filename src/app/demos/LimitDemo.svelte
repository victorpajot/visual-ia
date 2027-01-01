<script lang="ts">
  /**
   * Leçon 5 : chercher la frontière. Le lecteur choisit ce que le neurone doit apprendre (OU, ET, OU exclusif),
   * puis règle les deux poids et le seuil ; la démo trace la frontière et dit quels exemples sont du bon côté.
   */
  import { AND_SAMPLES, XOR_SAMPLES } from '../../engine/limit';
  import { OR_SAMPLES, score, type Model, type Sample } from '../../engine/perceptron';
  import { envOf } from '../../lessons/blocks';
  import type { Locale, ParamValues } from '../../lessons/types';
  import Plane from '../figures/Plane.svelte';
  import Stepper from '../figures/Stepper.svelte';
  import { typo } from '../typo';

  let { locale }: { locale: Locale; values: ParamValues } = $props();
  const t = $derived(envOf(locale, {}, {}).t);

  type Target = 'or' | 'and' | 'xor';
  const SAMPLES: Record<Target, Sample[]> = { or: OR_SAMPLES, and: AND_SAMPLES, xor: XOR_SAMPLES };
  const targets = $derived<{ id: Target; name: string; rule: string }[]>([
    { id: 'or', name: t('OU', 'OR'), rule: t('label 1 quand au moins une entrée vaut 1', 'label 1 when at least one input is 1') },
    { id: 'and', name: t('ET', 'AND'), rule: t('label 1 quand les deux entrées valent 1', 'label 1 when both inputs are 1') },
    { id: 'xor', name: t('OU exclusif', 'XOR'), rule: t('label 1 quand une seule entrée vaut 1', 'label 1 when exactly one input is 1') },
  ]);

  let target = $state<Target>('or');
  let first = $state(1);
  let second = $state(1);
  let threshold = $state(1.5);

  const model = $derived<Model>({ weights: [first, second], threshold });
  const samples = $derived(SAMPLES[target]);
  const right = $derived(score(model, samples));
  const chosen = $derived(targets.find((x) => x.id === target)!);
  const num = (n: number) => (n < 0 ? `−${-n}` : String(n)).replace('.', locale === 'fr' ? ',' : '.');
  const alt = $derived(t(`Les quatre exemples du ${chosen.name} et la frontière réglée : ${right} exemples sur 4 du bon côté.`, `The four examples of the ${chosen.name} and the boundary as set: ${right} examples out of 4 on the right side.`));
</script>

<div class="demo">
  <div class="group" role="group" aria-label={t('À apprendre', 'To learn')}>
    <span>{t('À apprendre', 'To learn')}</span>
    {#each targets as x (x.id)}<button class={{ sel: target === x.id }} aria-pressed={target === x.id} onclick={() => (target = x.id)}>{x.name}</button>{/each}
  </div>
  <p class="rule"><span class="rose">{chosen.name}</span>{typo(t(' : ', ': '))}{chosen.rule}</p>

  <Plane {locale} {alt} {samples} lines={[{ model }]} judge={0} />
  <p class="rule">{typo(t('Un exemple posé sur la frontière reçoit la sortie 1 : sa somme atteint le seuil.', 'An example that sits on the boundary gets the output 1: its sum reaches the threshold.'))}</p>

  <div class="controls">
    <div class="group">
      <span class="or">{t('Poids 1', 'Weight 1')}</span>
      <Stepper value={first} step={0.5} min={-3} max={3} label={t('Poids de l’entrée 1', 'Weight of input 1')} text={num(first)} tone="or" onchange={(v) => (first = v)} />
    </div>
    <div class="group">
      <span class="or">{t('Poids 2', 'Weight 2')}</span>
      <Stepper value={second} step={0.5} min={-3} max={3} label={t('Poids de l’entrée 2', 'Weight of input 2')} text={num(second)} tone="or" onchange={(v) => (second = v)} />
    </div>
    <div class="group">
      <span class="or">{t('Seuil', 'Threshold')}</span>
      <Stepper value={threshold} step={0.5} min={-3} max={6} label={t('Seuil', 'Threshold')} text={num(threshold)} tone="or" onchange={(v) => (threshold = v)} />
    </div>
  </div>

  <p class={['status', { done: right === 4 }]} aria-live="polite">
    <strong>{right} / 4</strong>
    {#if right === 4}
      {typo(t('Les quatre exemples sont du bon côté de la frontière.', 'The four examples are on the right side of the boundary.'))}
    {:else if target === 'xor' && right === 3}
      {typo(t('Trois sur quatre : une frontière droite ne fait pas mieux sur le OU exclusif.', 'Three out of four: a straight boundary does no better on the XOR.'))}
    {:else}
      {typo(t('Déplace la frontière : un exemple marqué ✗ est du mauvais côté.', 'Move the boundary: an example marked ✗ is on the wrong side.'))}
    {/if}
  </p>
</div>

<style>
  .demo { display: flex; flex-direction: column; gap: 12px; max-width: 520px; margin: 0 auto; }
  .group { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; }
  .group > span { flex: 0 0 6.4em; color: var(--text-dim); font-size: 0.85rem; }
  .group > span.or { color: var(--or); font-weight: 700; }
  .controls { display: flex; flex-direction: column; gap: 8px; }
  button { min-height: 40px; padding: 4px 12px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface-2); color: var(--text); font: 600 0.88rem var(--font); cursor: pointer; }
  button:hover { border-color: var(--accent); }
  button.sel { border-color: var(--accent); color: var(--accent); }
  .rule { margin: 0; color: var(--sourd); font-size: 0.9rem; }
  .rose { color: var(--rose); font-weight: 700; }
  .status { margin: 0; padding: 12px 14px; display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px 10px; border: 1px solid transparent; border-radius: var(--radius); background: var(--surface-2); min-height: 3.4em; }
  .status.done { border-color: var(--vert); }
  strong { color: var(--rouge); font: 700 1.15rem var(--font-mono); }
  .status.done strong { color: var(--vert); }
</style>
