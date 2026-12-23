<script>
  import { page } from '$app/state';
  import { rememberSection, scrollToSection } from './sectionNav.js';
  let { section, className = undefined, children } = $props();
  function onclick(e) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    if (page.url.pathname === '/') { e.preventDefault(); scrollToSection(section); }
    else rememberSection(section);
  }
</script>

<a href="/" class={className} {onclick}>{@render children?.()}</a>
