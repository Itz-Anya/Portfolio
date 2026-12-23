<script>
  import { onMount } from 'svelte';
  let { children, className = undefined, variant = undefined, delay = 0 } = $props();
  let el, inView = $state(false);
  onMount(() => {
    const io = new IntersectionObserver((e) => {
      if (e[0]?.isIntersecting) { inView = true; io.disconnect(); }
    }, { threshold: 0, rootMargin: '0px 0px -48px 0px' });
    io.observe(el);
    return () => io.disconnect();
  });
</script>

<div bind:this={el} class={className} data-in={inView} data-reveal={variant} style={delay ? `--reveal-delay:${delay}s` : undefined}>{@render children?.()}</div>
