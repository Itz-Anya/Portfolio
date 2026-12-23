<script>
  import { onMount } from 'svelte';
  import { prefersReducedMotion } from '../overlay/motion.js';
  import styles from './BackToTop.module.css';
  const C = 2 * Math.PI * 21;
  let ring, visible = $state(false);
  onMount(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const root = document.documentElement;
      const max = root.scrollHeight - root.clientHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
      ring.style.strokeDashoffset = String(C * (1 - progress));
      visible = scrollY > 600;
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll);
    return () => {
      removeEventListener('scroll', onScroll);
      removeEventListener('resize', onScroll);
      cancelAnimationFrame(frame);
    };
  });
</script>

<button type="button" class={styles.button} data-visible={visible} aria-label="Back to top" tabindex={visible ? 0 : -1} onclick={() => scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })}><svg class={styles.ring} viewBox="0 0 48 48" aria-hidden="true" focusable="false"><defs><linearGradient id="backToTopGradient" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f472b6" /><stop offset="100%" stop-color="#8b5cf6" /></linearGradient></defs><circle class={styles.track} cx="24" cy="24" r="21" /><circle bind:this={ring} class={styles.progress} cx="24" cy="24" r="21" stroke-dasharray={C} stroke-dashoffset={C} /></svg><svg class={styles.arrow} viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M7 14l5-5 5 5M7 19l5-5 5 5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" /></svg></button>
