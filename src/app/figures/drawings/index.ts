/** Les dessins qu'une leçon cite par leur nom (bloc `drawing`), quand les autres blocs ne suffisent pas. */
import type { Component } from 'svelte';
import type { Locale } from '../../../lessons/types';
import Adapt from './Adapt.svelte';
import Agi from './Agi.svelte';
import Animals from './Animals.svelte';
import Arc3 from './Arc3.svelte';
import ArcTask from './ArcTask.svelte';
import Benchmark from './Benchmark.svelte';
import Comprehend from './Comprehend.svelte';
import Cylinder from './Cylinder.svelte';
import Five from './Five.svelte';
import Fluid from './Fluid.svelte';
import Grades from './Grades.svelte';
import Quotient from './Quotient.svelte';
import Reason from './Reason.svelte';
import GFactor from './GFactor.svelte';
import Group from './Group.svelte';
import Imitation from './Imitation.svelte';
import Improve from './Improve.svelte';
import Influence from './Influence.svelte';
import Iq from './Iq.svelte';
import Jury from './Jury.svelte';
import Learn from './Learn.svelte';
import Multiple from './Multiple.svelte';
import Passed from './Passed.svelte';
import Range from './Range.svelte';
import Room from './Room.svelte';
import Scale from './Scale.svelte';
import Task from './Task.svelte';
import Team from './Team.svelte';
import Swarm from './Swarm.svelte';
import Proposal from './Proposal.svelte';
import Vote from './Vote.svelte';
import Word from './Word.svelte';

export type Drawing = Component<{ locale: Locale; ui: Record<string, number | string>; alt: string }>;

export const DRAWINGS: Record<string, Drawing> = { word: Word, gfactor: GFactor, fluid: Fluid, multiple: Multiple, animals: Animals, group: Group, influence: Influence, learn: Learn, room: Room, agi: Agi, comprehend: Comprehend, improve: Improve, adapt: Adapt, iq: Iq, cylinder: Cylinder, benchmark: Benchmark, jury: Jury, arc3: Arc3, arctask: ArcTask, imitation: Imitation, passed: Passed, range: Range, scale: Scale, task: Task, team: Team, five: Five, grades: Grades, quotient: Quotient, onereason: Reason, vote: Vote, swarm: Swarm, proposal: Proposal };
