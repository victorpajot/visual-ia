/** Les dessins qu'une leçon cite par leur nom (bloc `drawing`), quand les autres blocs ne suffisent pas. */
import type { Component } from 'svelte';
import type { Locale } from '../../../lessons/types';
import Adapt from './Adapt.svelte';
import Agi from './Agi.svelte';
import Animals from './Animals.svelte';
import Benchmark from './Benchmark.svelte';
import Comprehend from './Comprehend.svelte';
import Cylinder from './Cylinder.svelte';
import Fluid from './Fluid.svelte';
import GFactor from './GFactor.svelte';
import Group from './Group.svelte';
import Improve from './Improve.svelte';
import Influence from './Influence.svelte';
import Iq from './Iq.svelte';
import Jury from './Jury.svelte';
import Learn from './Learn.svelte';
import Multiple from './Multiple.svelte';
import PositionMap from './PositionMap.svelte';
import Room from './Room.svelte';
import Word from './Word.svelte';

export type Drawing = Component<{ locale: Locale; ui: Record<string, number | string>; alt: string }>;

export const DRAWINGS: Record<string, Drawing> = { word: Word, gfactor: GFactor, fluid: Fluid, multiple: Multiple, animals: Animals, group: Group, influence: Influence, learn: Learn, room: Room, agi: Agi, map: PositionMap, comprehend: Comprehend, improve: Improve, adapt: Adapt, iq: Iq, cylinder: Cylinder, benchmark: Benchmark, jury: Jury };
