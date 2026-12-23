<script>
  import styles from './AnimatedIcons.module.css';
  let { size = 32, className = undefined } = $props();
  const LAV = '#ede4ff', PUR = '#7c3aed', PINK = '#ec4899', PINK_L = '#ffd9ec';
</script>

<svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" focusable="false" class={`${styles.icon} ${className ?? ""}`}><path d="M16 8.5C12.5 6 7 5.8 3.5 7.2V24c3.5-1.4 9-1 12.5 1.5Z" fill={LAV} stroke={PUR} stroke-width="1.6" stroke-linejoin="round" /><path class={styles.flip} d="M16 8.5c3.5-2.5 9-2.7 12.5-1.3V24c-3.5-1.4-9-1-12.5 1.5Z" fill={PINK_L} stroke={PUR} stroke-width="1.6" stroke-linejoin="round" /><path d="M16 8.5v17" stroke={PUR} stroke-width="1.4" /><path class={styles.twinkle} d="M24.5 2.5l.8 1.9 1.9.8-1.9.8-.8 1.9-.8-1.9-1.9-.8 1.9-.8Z" fill={PINK} /></svg>
