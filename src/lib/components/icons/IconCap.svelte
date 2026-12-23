<script>
  import styles from './AnimatedIcons.module.css';
  let { size = 32, className = undefined } = $props();
  const LAV = '#ede4ff', PUR = '#7c3aed', PINK = '#ec4899', PINK_L = '#ffd9ec';
</script>

<svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" focusable="false" class={`${styles.icon} ${className ?? ""}`}><path d="M8 16.2v5.3c0 1.9 3.6 3.7 8 3.7s8-1.8 8-3.7v-5.3" fill={PINK_L} stroke={PUR} stroke-width="1.6" stroke-linejoin="round" /><path d="M16 5.5 30 12.5 16 19.5 2 12.5Z" fill={LAV} stroke={PUR} stroke-width="1.6" stroke-linejoin="round" /><g class={styles.swing}><path d="M28 13v8" stroke={PINK} stroke-width="1.5" stroke-linecap="round" /><circle cx="28" cy="22.6" r="1.8" fill={PINK} /></g></svg>
