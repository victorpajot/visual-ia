/** La démo de chaque leçon, par id de leçon : un composant qui reçoit la langue et les réglages du panneau. */
import type { Component } from 'svelte';
import type { Locale, ParamValues } from '../../lessons/types';
import RulesDemo from './RulesDemo.svelte';

export type Demo = Component<{ locale: Locale; values: ParamValues }>;

export const DEMOS: Record<string, Demo> = {
  rules: RulesDemo,
};
