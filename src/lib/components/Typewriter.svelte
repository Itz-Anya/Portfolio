<script>
  import { onMount } from 'svelte';
  import styles from './Typewriter.module.css';
  let { text, speed = 55, delay = 0, caret = 'auto', caretColor = undefined, className = undefined } = $props();
  let el, visible = $state(false), count = $state(0), leaving = $state(false), gone = $state(false);
  onMount(() => {
    const io = new IntersectionObserver((e) => {
      if (e[0]?.isIntersecting) { visible = true; io.disconnect(); }
    }, { threshold: 0.4, rootMargin: '0px 0px -8% 0px' });
    io.observe(el);
    return () => io.disconnect();
  });
  $effect(() => {
    if (!visible) return;
    const length = text.length, s = speed, d = delay;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { count = length; return; }
    let timer, n = 0;
    const step = () => {
      count = ++n;
      if (n < length) timer = setTimeout(step, s * (0.65 + Math.random() * 0.7));
    };
    timer = setTimeout(step, d);
    return () => clearTimeout(timer);
  });
  let done = $derived(count >= text.length);
  $effect(() => {
    if (!done || caret !== 'auto' || count === 0) return;
    const a = setTimeout(() => (leaving = true), 1400);
    const b = setTimeout(() => (gone = true), 1950);
    return () => { clearTimeout(a); clearTimeout(b); };
  });
  let start = $derived(count > 0 ? text.lastIndexOf(' ', count - 1) + 1 : 0);
  let end = $derived(text.indexOf(' ', count) === -1 ? text.length : text.indexOf(' ', count));
</script>

<span bind:this={el} class={className} style={caretColor ? `--caret:${caretColor}` : undefined}><span class={styles.sr}>{text}</span><span aria-hidden="true">{text.slice(0, start)}</span><span class={styles.word} aria-hidden="true">{text.slice(start, count)}{#if caret !== 'none' && visible && !gone}<span class={styles.caret} data-typing={!done} data-leaving={leaving}></span>{/if}<span class={styles.rest} data-tw="rest">{text.slice(count, end)}</span></span><span class={styles.rest} data-tw="rest" aria-hidden="true">{text.slice(end)}</span></span>
