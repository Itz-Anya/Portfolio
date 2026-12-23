<script>
  import { onMount } from 'svelte';
  import { scrollToSection } from '../scroll/sectionNav.js';
  import { growFrom, shrinkTo } from './motion.js';
  import styles from './DetailOverlay.module.css';
  let { origin, accent, icon, eyebrow, title, detail = undefined, note = undefined, action = undefined, onClose } = $props();
  const titleId = $props.id();
  let dialog, closeButton, closing = $state(false), mountedAt = 0;

  const portal = (node) => {
    document.body.appendChild(node);
    return { destroy: () => node.remove() };
  };
  function close(after) {
    if (closing) return;
    closing = true;
    const finish = () => {
      onClose();
      if (after) setTimeout(after, 80);
    };
    if (dialog) shrinkTo(dialog, origin, finish);
    else finish();
  }
  onMount(() => {
    const returnTo = origin;
    const root = document.documentElement;
    const y = scrollY;
    const { overflow, paddingRight } = document.body.style;
    const behavior = root.style.scrollBehavior;
    const gap = innerWidth - root.clientWidth;
    mountedAt = performance.now();
    growFrom(dialog, origin);
    document.body.style.overflow = 'hidden';
    if (gap > 0) document.body.style.paddingRight = `${gap}px`;
    closeButton.focus({ preventScroll: true });
    return () => {
      root.style.scrollBehavior = 'auto';
      document.body.style.overflow = overflow;
      document.body.style.paddingRight = paddingRight;
      if (Math.abs(scrollY - y) > 1) scrollTo(0, y);
      returnTo?.focus({ preventScroll: true });
      requestAnimationFrame(() => (root.style.scrollBehavior = behavior));
    };
  });
  function guard(e) {
    if (performance.now() - mountedAt < 450) {
      e.preventDefault();
      e.stopPropagation();
    }
  }
  function trapTab(e) {
    if (e.key !== 'Tab') return;
    const nodes = dialog.querySelectorAll('button, a[href]');
    if (!nodes.length) return;
    const first = nodes[0], last = nodes[nodes.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
  function onAction(e) {
    const id = action?.section;
    if (!id) return;
    e.preventDefault();
    close(() => scrollToSection(id));
  }
</script>

<svelte:window onkeydown={(e) => e.key === 'Escape' && close()} />

<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions, a11y_no_noninteractive_element_interactions -->
<div use:portal class="{styles.backdrop} {closing ? styles.closing : ''}" onclickcapture={guard} onclick={() => close()}>
  <div bind:this={dialog} class={styles.dialog} role="dialog" tabindex="-1" aria-modal="true" aria-labelledby={titleId} style="--accent:{accent}" onclick={(e) => e.stopPropagation()} onkeydown={trapTab}>
    <button bind:this={closeButton} type="button" class={styles.close} aria-label="Close" onclick={() => close()}><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false"><path d="M6 6 18 18M18 6 6 18" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" /></svg></button>
    <div class={styles.top} aria-hidden="true"><span class="{styles.spark} {styles.sparkA}"></span><span class="{styles.spark} {styles.sparkB}"></span><span class="{styles.spark} {styles.sparkC}"></span><div class={styles.stage}><span class={styles.ripple}></span><span class="{styles.ripple} {styles.rippleLate}"></span><span class={styles.orb}>{@render icon()}</span></div></div>
    <div class={styles.body}>
      <p class={styles.eyebrow} style="--s:0">{eyebrow}</p>
      <h3 id={titleId} class={styles.title} style="--s:1">{title}</h3>
      {#if detail}<p class={styles.detail} style="--s:2">{detail}</p>{/if}
      {#if note}<p class={styles.note} style="--s:3">{note}</p>{/if}
      {#if action}<a class={styles.action} href={action.section ? '/' : action.href} style="--s:4" onclick={onAction} target={action.external ? '_blank' : undefined} rel={action.external ? 'noopener noreferrer' : undefined}><span>{action.label}</span><svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" focusable="false"><path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" /></svg></a>{/if}
    </div>
  </div>
</div>
