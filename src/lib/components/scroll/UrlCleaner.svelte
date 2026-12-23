<script>
  import { page } from '$app/state';
  import { scrollToSection, takeRememberedSection } from './sectionNav.js';
  $effect(() => {
    const pathname = page.url.pathname;
    const clean = () => {
      if (location.hash) history.replaceState(history.state, '', location.pathname + location.search);
    };
    clean();
    addEventListener('hashchange', clean);
    let timer;
    if (pathname === '/') {
      const id = takeRememberedSection();
      if (id) timer = setTimeout(() => scrollToSection(id), 160);
    }
    return () => { removeEventListener('hashchange', clean); clearTimeout(timer); };
  });
</script>
