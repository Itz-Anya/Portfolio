<script>
  import { onMount } from 'svelte';
  import { projects } from '$lib/data/projects.js';
  import { shuffled } from './utils.js';
  import Reveal from '../Reveal.svelte';
  import ProjectGrid from './ProjectGrid.svelte';
  let picked = $state.raw(null);
  onMount(() => { picked = shuffled(projects).slice(0, 4); });
</script>

<Reveal><ProjectGrid projects={picked ?? []} variant="home" loading={!picked} /></Reveal>
