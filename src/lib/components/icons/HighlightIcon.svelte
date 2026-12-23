<script>
  import styles from './AnimatedIcons.module.css';
  let { name, size = 32 } = $props();
  const id = $props.id();
</script>

<svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" focusable="false" class="{styles.icon} ">
  {#if name === 'code'}
    <rect x="3" y="5" width="26" height="22" rx="6" fill="#ede4ff" stroke="#7c3aed" stroke-width="1.6" /><circle cx="8" cy="10" r="1" fill="#ec4899" /><circle cx="11.5" cy="10" r="1" fill="#7c3aed" opacity="0.5" /><path d="M12.5 15.5 9.5 18.5l3 3" fill="none" stroke="#7c3aed" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" /><path d="M19.5 15.5l3 3-3 3" fill="none" stroke="#7c3aed" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" /><rect class={styles.cursor} x="15.1" y="15.5" width="1.8" height="6" rx="0.9" fill="#ec4899" />
  {:else if name === 'orbit'}
    <defs><linearGradient {id} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f472b6" /><stop offset="1" stop-color="#8b5cf6" /></linearGradient></defs><circle cx="16" cy="16" r="11" fill="none" stroke="#7c3aed" stroke-width="1.2" stroke-dasharray="2 3.5" opacity="0.5" /><circle cx="16" cy="16" r="4.4" fill="url(#{id})" stroke="#7c3aed" stroke-width="1.4" /><g class={styles.orbit}><circle cx="16" cy="5" r="2.4" fill="#ec4899" /><circle cx="25.5" cy="21.5" r="2.2" fill="#ede4ff" stroke="#7c3aed" stroke-width="1.3" /><circle cx="6.5" cy="21.5" r="2.2" fill="#ede4ff" stroke="#7c3aed" stroke-width="1.3" /></g>
  {:else}
    <path d="M16 8.5C12.5 6 7 5.8 3.5 7.2V24c3.5-1.4 9-1 12.5 1.5Z" fill="#ede4ff" stroke="#7c3aed" stroke-width="1.6" stroke-linejoin="round" /><path class={styles.flip} d="M16 8.5c3.5-2.5 9-2.7 12.5-1.3V24c-3.5-1.4-9-1-12.5 1.5Z" fill="#ffd9ec" stroke="#7c3aed" stroke-width="1.6" stroke-linejoin="round" /><path d="M16 8.5v17" stroke="#7c3aed" stroke-width="1.4" /><path class={styles.twinkle} d="M24.5 2.5l.8 1.9 1.9.8-1.9.8-.8 1.9-.8-1.9-1.9-.8 1.9-.8Z" fill="#ec4899" />
  {/if}
</svg>
