<script>
  import DetailOverlay from '../overlay/DetailOverlay.svelte';
  import IconUser from '../icons/IconUser.svelte';
  import IconCake from '../icons/IconCake.svelte';
  import IconCap from '../icons/IconCap.svelte';
  import IconPin from '../icons/IconPin.svelte';
  import styles from '../About.module.css';
  let { facts } = $props();
  const ICONS = { user: IconUser, cake: IconCake, cap: IconCap, pin: IconPin };
  let active = $state.raw(null);
  let current = $derived(facts.find((fact) => fact.label === active?.key));
</script>

<ul class={styles.facts}>{#each facts as fact (fact.label)}{@const Icon = ICONS[fact.icon]}<li class={styles.factItem}><button type="button" class={styles.fact} onclick={(e) => (active = { key: fact.label, origin: e.currentTarget })}><span class={styles.factIcon}><Icon size={28} /></span><span class={styles.factLabel}>{fact.label}</span><span class="{styles.factValue} {fact.tone === 'pink' ? styles.pink : styles.plum}">{fact.value}</span></button></li>{/each}</ul>

{#if current}
  {@const CurrentIcon = ICONS[current.icon]}
  <DetailOverlay origin={active.origin} accent={current.tone === 'pink' ? '#d9348a' : '#8a2fc9'} eyebrow={current.label} title={current.value} note={current.note} action={current.action} onClose={() => (active = null)}>
    {#snippet icon()}<CurrentIcon size={48} />{/snippet}
  </DetailOverlay>
{/if}
