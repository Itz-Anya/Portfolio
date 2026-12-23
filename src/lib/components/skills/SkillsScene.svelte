<script>
  import { onMount } from 'svelte';
  import { getTech } from './techData.js';
  import TechOverlay from './TechOverlay.svelte';
  import styles from './SkillsScene.module.css';
  let stage, canvas, tip, handle;
  let selected = $state.raw(null), status = $state('loading');

  onMount(() => {
    let cancelled = false;
    (async () => {
      try {
        const { createOrbitScene } = await import('./orbitScene.js');
        const h = await createOrbitScene({
          container: stage,
          canvas,
          reducedMotion: matchMedia('(prefers-reduced-motion: reduce)').matches,
          onHover: (id, x, y) => {
            if (!tip) return;
            const tech = id ? getTech(id) : undefined;
            if (!tech) return (tip.dataset.show = 'false');
            tip.textContent = tech.name;
            tip.style.transform = `translate(${x + 16}px, ${y + 16}px)`;
            tip.dataset.show = 'true';
          },
          onSelect: (id, x, y) => {
            const tech = getTech(id);
            if (tech) selected = { tech, x, y };
          }
        });
        if (cancelled) return h.dispose();
        handle = h;
        status = 'ready';
      } catch {
        if (!cancelled) status = 'failed';
      }
    })();
    return () => {
      cancelled = true;
      handle?.dispose();
      handle = null;
    };
  });
  $effect(() => {
    const paused = selected !== null;
    handle?.setPaused(paused);
  });
</script>

<div class={styles.wrap}>
  <div bind:this={stage} class={styles.stage}>
    <canvas bind:this={canvas} class={styles.canvas} role="img" aria-label="Interactive 3D scene: technology logos on a globe around a black hole. Drag to spin it, tap a logo to open its details."></canvas>
    <div bind:this={tip} class={styles.tip} data-show="false" aria-hidden="true"></div>
    {#if status === 'failed'}<p class={styles.status}>The 3D view is not available on this device.</p>{/if}
  </div>
  {#if selected}<TechOverlay tech={selected.tech} origin={{ x: selected.x, y: selected.y }} onClose={() => (selected = null)} />{/if}
</div>
