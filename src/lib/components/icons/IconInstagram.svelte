<script>
  import styles from './AnimatedIcons.module.css';
  let { size = 32, className = undefined } = $props();
  const LAV = '#ede4ff', PUR = '#7c3aed', PINK = '#ec4899', PINK_L = '#ffd9ec';
</script>

<svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" focusable="false" class={`${styles.icon} ${className ?? ""}`}><rect x="4.5" y="4.5" width="23" height="23" rx="7.5" fill={PINK_L} stroke={PUR} stroke-width="1.6" /><circle cx="16" cy="16" r="5.8" fill={LAV} stroke={PUR} stroke-width="1.6" /><circle cx="16" cy="16" r="2.3" fill={PINK} class={styles.pulse} /><circle cx="22.6" cy="9.4" r="1.5" fill={PUR} class={styles.twinkle} /></svg>
