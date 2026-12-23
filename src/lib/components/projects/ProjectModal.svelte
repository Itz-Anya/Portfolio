<script>
  import { onMount } from 'svelte';
  import { growFrom, shrinkTo } from '../overlay/motion.js';
  import ProjectImage from './ProjectImage.svelte';
  import styles from './ProjectModal.module.css';
  let { projects, index, getTile, onNavigate, onClose } = $props();
  const titleId = $props.id();
  const pad = (n) => String(n).padStart(2, '0');
  let n = $derived(projects.length), p = $derived(projects[index]);
  let dialog, closeButton, closing = $state(false), dir = $state(1);

  const portal = (node) => {
    document.body.appendChild(node);
    return { destroy: () => node.remove() };
  };
  function close() {
    if (closing) return;
    closing = true;
    if (dialog) shrinkTo(dialog, getTile(index), onClose);
    else onClose();
  }
  function go(d) {
    dir = d;
    onNavigate((index + d + n) % n);
  }
  function onkeydown(e) {
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowRight') go(1);
    else if (e.key === 'ArrowLeft') go(-1);
  }
  onMount(() => {
    const root = document.documentElement;
    const y = scrollY;
    const { overflow, paddingRight } = document.body.style;
    const behavior = root.style.scrollBehavior;
    const gap = innerWidth - root.clientWidth;
    growFrom(dialog, getTile(index));
    document.body.style.overflow = 'hidden';
    if (gap > 0) document.body.style.paddingRight = `${gap}px`;
    closeButton.focus({ preventScroll: true });
    return () => {
      root.style.scrollBehavior = 'auto';
      document.body.style.overflow = overflow;
      document.body.style.paddingRight = paddingRight;
      if (Math.abs(scrollY - y) > 1) scrollTo(0, y);
      getTile(index)?.focus({ preventScroll: true });
      requestAnimationFrame(() => (root.style.scrollBehavior = behavior));
    };
  });
  function trapTab(e) {
    if (e.key !== 'Tab') return;
    const nodes = dialog.querySelectorAll('button, a[href]');
    if (!nodes.length) return;
    const first = nodes[0], last = nodes[nodes.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
</script>

<svelte:window {onkeydown} />

<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions, a11y_no_noninteractive_element_interactions -->
<div use:portal class="{styles.backdrop} {closing ? styles.closing : ''}" onclick={close}><div bind:this={dialog} class={styles.dialog} role="dialog" tabindex="-1" aria-modal="true" aria-labelledby={titleId} onclick={(e) => e.stopPropagation()} onkeydown={trapTab}>
  <button bind:this={closeButton} type="button" class={styles.close} aria-label="Close details" onclick={close}><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false"><path d="M6 6 18 18M18 6 6 18" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" /></svg></button>
  <div class={styles.scroll}>{#key index}<div class={styles.slide} style="--dir:{dir}">
    <div class={styles.hero} style="--s:0"><ProjectImage src={p.image} title={p.title} className={styles.heroImg} /><span class={styles.heroShade} aria-hidden="true"></span><span class={styles.chip}>{pad(index + 1)} / {pad(n)}</span>{#if p.featured}<span class={styles.badge}>Featured</span>{/if}</div>
    <div class={styles.body}><h3 id={titleId} class={styles.title} style="--s:1">{p.title}</h3><ul class={styles.tags} aria-label="Technologies" style="--s:2">{#each p.tags as t, k (t)}<li style="--k:{k}">{t}</li>{/each}</ul><p class={styles.text} style="--s:3">{p.description.trim()}</p><div class={styles.actions} style="--s:4">{#if p.liveUrl}<a class={styles.primary} href={p.liveUrl} target="_blank" rel="noopener noreferrer"><span>Open project</span><svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" focusable="false"><path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" /></svg></a>{/if}{#if p.repoUrl}<a class={styles.ghost} href={p.repoUrl} target="_blank" rel="noopener noreferrer">Source code</a>{/if}</div></div>
  </div>{/key}</div>
  <div class={styles.nav}><button type="button" class={styles.step} onclick={() => go(-1)} aria-label="Previous project"><span class={styles.flip}><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false"><path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" /></svg></span></button><p class={styles.counter} aria-live="polite">{pad(index + 1)} <span>/ {pad(n)}</span></p><button type="button" class={styles.step} onclick={() => go(1)} aria-label="Next project"><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false"><path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" /></svg></button></div>
</div></div>
