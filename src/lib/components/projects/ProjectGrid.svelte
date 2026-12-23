<script>
  import ProjectImage from './ProjectImage.svelte';
  import ProjectModal from './ProjectModal.svelte';
  import styles from './ProjectGrid.module.css';
  let { projects, variant = 'all', loading = false, placeholders = 4 } = $props();
  let tiles = $state([]), open = $state(null);
</script>

<section class="{styles.wrap} {variant === 'home' ? styles.home : ''}" aria-label={variant === 'home' ? 'Featured projects' : 'All projects'}>
  <ul class={styles.grid} aria-busy={loading}>{#if loading}{#each { length: placeholders }}<li class={styles.ghost} aria-hidden="true"><span class={styles.skeleton}></span></li>{/each}{:else}{#each projects as p, i}<li class={styles.item} style="--i:{Math.min(i, 14)}"><button bind:this={tiles[i]} type="button" class={styles.tile} aria-haspopup="dialog" aria-label="{p.title} - view details" onclick={() => (open = i)}><span class={styles.thumb}><ProjectImage src={p.image} title={p.title} className={styles.image} />{#if p.featured}<span class={styles.star}>Featured</span>{/if}<span class={styles.shine} aria-hidden="true"></span></span><span class={styles.name}>{p.title}</span><span class={styles.meta}>{p.tags.slice(0, 2).join(' / ')}</span></button></li>{/each}{/if}</ul>
  {#if open !== null}<ProjectModal {projects} index={open} getTile={(i) => tiles[i] ?? null} onNavigate={(i) => (open = i)} onClose={() => (open = null)} />{/if}
</section>
