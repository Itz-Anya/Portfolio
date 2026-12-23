<script>
  import { onMount } from 'svelte';
  import TechLogo from './TechLogo.svelte';
  import SakuraFlower from './SakuraFlower.svelte';
  import styles from './TechOverlay.module.css';
  let { tech, origin, onClose } = $props();
  const titleId = $props.id();
  const PETALS = [
  [6, 0, 9, 14],
  [16, 2.2, 11, 10],
  [27, 4.5, 10, 16],
  [38, 1.1, 12, 11],
  [49, 5.8, 9.5, 13],
  [58, 3.2, 11.5, 15],
  [69, 0.6, 10.5, 10],
  [78, 6.4, 9, 14],
  [88, 2.8, 12, 12],
  [95, 4.1, 10, 9],
];
  let plaque, closeButton, closing = $state(false), mountedAt = 0;
  let age = $derived(new Date().getFullYear() - tech.year);

  const portal = (node) => {
    document.body.appendChild(node);
    return { destroy: () => node.remove() };
  };
  function close() {
    if (closing) return;
    closing = true;
    setTimeout(onClose, 220);
  }
  onMount(() => {
    const root = document.documentElement;
    const y = scrollY;
    const { overflow, paddingRight } = document.body.style;
    const behavior = root.style.scrollBehavior;
    const gap = innerWidth - root.clientWidth;
    mountedAt = performance.now();
    plaque.style.transformOrigin = `${origin.x - plaque.offsetLeft}px ${origin.y - plaque.offsetTop}px`;
    document.body.style.overflow = 'hidden';
    if (gap > 0) document.body.style.paddingRight = `${gap}px`;
    closeButton.focus({ preventScroll: true });
    return () => {
      root.style.scrollBehavior = 'auto';
      document.body.style.overflow = overflow;
      document.body.style.paddingRight = paddingRight;
      if (Math.abs(scrollY - y) > 1) scrollTo(0, y);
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
    const nodes = plaque.querySelectorAll('button, a[href]');
    if (!nodes.length) return;
    const first = nodes[0], last = nodes[nodes.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
</script>

<svelte:window onkeydown={(e) => e.key === 'Escape' && close()} />

<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions, a11y_no_noninteractive_element_interactions -->
<div class={`${styles.backdrop} ${closing ? styles.closing : ""}`} use:portal style="--accent:{tech.accent};--tint:{tech.tint}" onclickcapture={guard} onclick={close}><div class={styles.rain} aria-hidden="true">{#each PETALS as [left, delay, dur, size], i}<span class={styles.petal} style="left:{left}%;width:{size}px;height:{size * 1.25}px;animation-delay:{delay}s;animation-duration:{dur}s"></span>{/each}</div><article bind:this={plaque} tabindex="-1" class={styles.plaque} role="dialog" aria-modal="true" aria-labelledby={titleId} onclick={(e) => e.stopPropagation()} onkeydown={trapTab}><svg class={styles.cord} viewBox="0 0 160 112" aria-hidden="true"><path d="M38 0C52 40 68 70 80 92" fill="none" stroke="#e0567f" stroke-width="3.4" stroke-linecap="round" /><path d="M122 0C108 40 92 70 80 92" fill="none" stroke="#f08ab8" stroke-width="3.4" stroke-linecap="round" /><path d="M38 0C52 40 68 70 80 92M122 0C108 40 92 70 80 92" fill="none" stroke="#fff" stroke-opacity="0.5" stroke-width="1" stroke-dasharray="3 6" stroke-linecap="round" /><circle cx="80" cy="92" r="6.5" fill="#e0567f" /><g class={styles.bell}><path d="M80 96c-6 0-8 5-8 9h16c0-4-2-9-8-9Z" fill="#ffc34d" stroke="#d99a1e" stroke-width="1.2" /><circle cx="80" cy="108" r="2" fill="#d99a1e" /></g></svg><div class={styles.frame}><div class={styles.paper}><SakuraFlower className={styles.watermark} /><button bind:this={closeButton} type="button" class={styles.close} aria-label="Close details" onclick={close}><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M6 6 18 18M18 6 6 18" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" /></svg></button><div class={styles.body}><div class={styles.seal}><span class={styles.sealRingA}></span><span class={styles.sealRingB}></span><div class={styles.sealCore}><TechLogo tech={tech} size={56} /></div></div><p class={styles.kind}>{tech.kind}</p><h3 id={titleId} class={styles.name}>{tech.name}</h3><p class={styles.tagline}>{tech.tagline}</p><div class={styles.divider} aria-hidden="true"><i></i><SakuraFlower className={styles.dividerFlower} size={22} /><i></i></div><p class={styles.about}>{tech.about}</p><dl class={styles.facts}><div><dt>First release</dt><dd>{tech.year}</dd></div><div><dt>Age</dt><dd>{age} yrs</dd></div><div><dt>Type</dt><dd>{tech.kind}</dd></div></dl><ul class={styles.tags}>{#each tech.tags as t}<li>{t}</li>{/each}</ul>{#if tech.note}<blockquote class={styles.note}>{tech.note}</blockquote>{/if}<a class={styles.visit} href={tech.url} target="_blank" rel="noopener noreferrer"><span>Visit official site</span><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" /></svg></a></div></div></div></article></div>
