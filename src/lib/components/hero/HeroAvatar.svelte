<script>
  import { onMount } from 'svelte';
  import styles from '../Hero.module.css';
  let { alt } = $props();
  const FALLBACK = '/images/pfp.webp';
  let spins = $state(0), src = $state(null);
  onMount(() => {
    const url = `https://random-images-anya.vercel.app/anya?t=${Date.now()}`;
    const probe = new Image();
    let settled = false;
    const settle = (next) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      src = next;
    };
    const timer = setTimeout(() => settle(FALLBACK), 2000);
    probe.onload = () => settle(url);
    probe.onerror = () => settle(FALLBACK);
    probe.src = url;
    return () => {
      settled = true;
      clearTimeout(timer);
      probe.onload = probe.onerror = null;
    };
  });
</script>

{#snippet face(label)}{#if src}<img {src} alt={label} width="640" height="640" decoding="async" onerror={() => (src = FALLBACK)} />{:else}<span class={styles.loading}></span>{/if}{/snippet}

<div class={styles.avatar}><div class={styles.drop}><button type="button" class={styles.coin} style="transform: rotateY({spins * 1080}deg)" onclick={() => (spins += 1)} aria-label="Spin my profile picture"><span class="{styles.face} {styles.front}">{@render face(alt)}</span><span class="{styles.face} {styles.back}" aria-hidden="true">{@render face('')}</span></button></div></div>
