<script>
  import Hero from '$lib/components/Hero.svelte';
  import About from '$lib/components/About.svelte';
  import Skills from '$lib/components/Skills.svelte';
  import Projects from '$lib/components/Projects.svelte';
  import Contact from '$lib/components/Contact.svelte';
  import Seo from '$lib/components/Seo.svelte';
  import { SITE_TITLE, SITE_DESCRIPTION } from '$lib/data/seo.js';
</script>

<Seo path="/" title={SITE_TITLE} description={SITE_DESCRIPTION} />

<main><Hero /><About /><Skills /><Projects /><Contact /></main>
