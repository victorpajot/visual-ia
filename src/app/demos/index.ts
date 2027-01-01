/**
 * Les démos, des composants qui reçoivent la langue et les réglages du panneau.
 * `DEMOS` : la démo qui clôt les cas pratiques, par id de leçon. `CASE_DEMOS` : une démo placée plus tôt,
 * à la place du pas à pas d'un cas (`cases[].demo`).
 */
import type { Component } from 'svelte';
import type { Locale, ParamValues } from '../../lessons/types';
import CapacitiesDemo from './CapacitiesDemo.svelte';
import ExamplesDemo from './ExamplesDemo.svelte';
import JuryDemo from './JuryDemo.svelte';
import LimitDemo from './LimitDemo.svelte';
import LossDemo from './LossDemo.svelte';
import GradientDemo from './GradientDemo.svelte';
import OverfittingDemo from './OverfittingDemo.svelte';
import HiddenDemo from './HiddenDemo.svelte';
import BackpropDemo from './BackpropDemo.svelte';
import ConvolutionDemo from './ConvolutionDemo.svelte';
import NeuronDemo from './NeuronDemo.svelte';
import PerceptronDemo from './PerceptronDemo.svelte';
import RepresentationDemo from './RepresentationDemo.svelte';
import RulesDemo from './RulesDemo.svelte';

export type Demo = Component<{ locale: Locale; values: ParamValues }>;

export const DEMOS: Record<string, Demo> = {
  intelligence: CapacitiesDemo,
  machines: JuryDemo,
  rules: ExamplesDemo,
  neuron: NeuronDemo,
  perceptron: PerceptronDemo,
  limit: LimitDemo,
  representation: RepresentationDemo,
  loss: LossDemo,
  gradient: GradientDemo,
  overfitting: OverfittingDemo,
  hidden: HiddenDemo,
  backprop: BackpropDemo,
  convolution: ConvolutionDemo,
};

export const CASE_DEMOS: Record<string, Demo> = {
  rules: RulesDemo,
};
