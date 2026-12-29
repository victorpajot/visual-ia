/** Les dessins qu'une leçon cite par leur nom (bloc `drawing`), quand les autres blocs ne suffisent pas. */
import type { Component } from 'svelte';
import type { Locale } from '../../../lessons/types';
import Adapt from './Adapt.svelte';
import Agi from './Agi.svelte';
import Animals from './Animals.svelte';
import Benchmark from './Benchmark.svelte';
import Comprehend from './Comprehend.svelte';
import Cylinder from './Cylinder.svelte';
import Group from './Group.svelte';
import Improve from './Improve.svelte';
import Iq from './Iq.svelte';
import Jury from './Jury.svelte';
import Learn from './Learn.svelte';
import Measure from './Measure.svelte';
import PositionMap from './PositionMap.svelte';
import Room from './Room.svelte';
import Word from './Word.svelte';

export type Drawing = Component<{ locale: Locale; ui: Record<string, number | string>; alt: string }>;

export const DRAWINGS: Record<string, Drawing> = { word: Word, measure: Measure, animals: Animals, group: Group, learn: Learn, room: Room, agi: Agi, map: PositionMap, comprehend: Comprehend, improve: Improve, adapt: Adapt, iq: Iq, cylinder: Cylinder, benchmark: Benchmark, jury: Jury };
