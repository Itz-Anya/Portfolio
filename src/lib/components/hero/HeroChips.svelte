<script>
  import DetailOverlay from '../overlay/DetailOverlay.svelte';
  import HighlightIcon from '../icons/HighlightIcon.svelte';
  import styles from '../Hero.module.css';
  let { items, delay } = $props();
  const accents = ['#8a2fc9', '#d9348a', '#e0479e'];
  let active = $state.raw(null);
  let current = $derived(items.find((item) => item.label === active?.key));
</script>

<ul class={styles.chips}>{#each items as item, i (item.label)}<li class="{styles.chipItem} {styles.rise}" style="animation-delay: {delay + i * 0.15}s"><button type="button" class={styles.chip} onclick={(e) => (active = { key: item.label, origin: e.currentTarget })}><span class={styles.chipIcon}><HighlightIcon name={item.icon} size={26} /></span><span>{item.label}</span></button></li>{/each}</ul>

{#if current}
  <DetailOverlay origin={active.origin} accent={accents[items.indexOf(current) % 3]} eyebrow="Highlight" title={current.label} note={current.note} action={current.action} onClose={() => (active = null)}>
    {#snippet icon()}<HighlightIcon name={current.icon} size={48} />{/snippet}
  </DetailOverlay>
{/if}
