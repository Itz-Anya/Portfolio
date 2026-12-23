<script>
  import { onMount } from 'svelte';
  import styles from './ThemeToggle.module.css';
  const KEY = 'anya-theme';
  let night = $state(false), pulse = $state(0);
  const current = () => (document.documentElement.getAttribute('data-theme') === 'night' ? 'night' : 'day');
  function apply(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'night' ? '#0e0924' : '#5aa7f5');
    night = theme === 'night';
  }
  onMount(() => {
    apply(current());
    const onStorage = (e) => {
      if (e.key === KEY && (e.newValue === 'day' || e.newValue === 'night')) apply(e.newValue);
    };
    addEventListener('storage', onStorage);
    return () => removeEventListener('storage', onStorage);
  });
  function toggle() {
    const next = current() === 'night' ? 'day' : 'night';
    apply(next);
    pulse += 1;
    try { localStorage.setItem(KEY, next); } catch {}
  }
</script>

<button type="button" role="switch" aria-checked={night} aria-label="Night mode" title={night ? 'Switch to day mode' : 'Switch to night mode'} class={styles.toggle} onclick={toggle}>{#if pulse > 0}{#key pulse}<span class={styles.pulse} aria-hidden="true"></span>{/key}{/if}<span class={styles.track} aria-hidden="true"><span class={styles.stars}><i></i><i></i><i></i><i></i><i></i></span><span class={styles.clouds}><i></i><i></i></span></span><span class={styles.thumb} aria-hidden="true"><span class={styles.rays}></span><span class={styles.craters}><i></i><i></i><i></i></span></span></button>
