<script>
  import { onMount, untrack } from 'svelte';
  import { MIN_ZOOM, limitZoom } from './earth/config.js';
  import { warmEarth } from './earth/preload.js';
  import styles from './EarthScene.module.css';
  let { home, stations, selected, onSelect, caption } = $props();
  const earth = { selected: untrack(() => selected), aim: false, zoom: MIN_ZOOM };
  let host, status = $state('idle');

  $effect(() => {
    if (earth.selected !== selected) {
      earth.aim = true;
      earth.zoom = MIN_ZOOM;
    }
    earth.selected = selected;
  });
  onMount(() => {
    let cancelled = false, teardown;
    const boot = async () => {
      try {
        const { mountEarth } = await import('./earth/mountEarth.js');
        const dispose = await mountEarth(host, { home, stations, state: earth, onSelect: (name) => onSelect(name), onReady: () => (status = 'ready') }, () => cancelled);
        if (cancelled) dispose();
        else teardown = dispose;
      } catch {
        if (!cancelled) status = 'failed';
      }
    };
    const idle = window.requestIdleCallback ?? ((callback) => setTimeout(callback, 800));
    idle(warmEarth);
    const io = new IntersectionObserver((entries) => {
      if (entries[0]?.isIntersecting) {
        io.disconnect();
        boot();
      }
    }, { rootMargin: '900px' });
    io.observe(host);
    return () => {
      cancelled = true;
      io.disconnect();
      teardown?.();
    };
  });
  const stepZoom = (factor) => (earth.zoom = limitZoom(earth.zoom * factor));
  function reset() {
    earth.zoom = MIN_ZOOM;
    earth.aim = true;
  }
</script>

<div class={styles.wrap}>
  <div bind:this={host} class={styles.sky} aria-hidden="true"></div>
  {#if status === 'failed'}<p class={styles.failed}>The 3D Earth could not load. It needs an internet connection, but the links below still work.</p>{/if}
  {#if status === 'ready'}
    <div class={styles.controls}><button type="button" onclick={() => stepZoom(1.3)} aria-label="Zoom in"><svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M8 3v10M3 8h10" stroke="currentColor" stroke-width="2" stroke-linecap="round" /></svg></button><button type="button" onclick={() => stepZoom(1 / 1.3)} aria-label="Zoom out"><svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M3 8h10" stroke="currentColor" stroke-width="2" stroke-linecap="round" /></svg></button><button type="button" onclick={reset} aria-label="Reset view"><svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M3.2 8a4.8 4.8 0 1 0 1.5-3.5M3 2.5v3h3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" /></svg></button></div>
    <p class={styles.chip}>{caption}</p>
  {/if}
</div>
