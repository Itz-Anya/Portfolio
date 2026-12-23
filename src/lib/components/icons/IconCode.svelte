<script>
  import styles from './AnimatedIcons.module.css';
  let { size = 32, className = undefined } = $props();
  const LAV = '#ede4ff', PUR = '#7c3aed', PINK = '#ec4899', PINK_L = '#ffd9ec';
</script>

<svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" focusable="false" class={`${styles.icon} ${className ?? ""}`}><rect x="3" y="5" width="26" height="22" rx="6" fill={LAV} stroke={PUR} stroke-width="1.6" /><circle cx="8" cy="10" r="1" fill={PINK} /><circle cx="11.5" cy="10" r="1" fill={PUR} opacity="0.5" /><path d="M12.5 15.5 9.5 18.5l3 3" fill="none" stroke={PUR} stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" /><path d="M19.5 15.5l3 3-3 3" fill="none" stroke={PUR} stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" /><rect class={styles.cursor} x="15.1" y="15.5" width="1.8" height="6" rx="0.9" fill={PINK} /></svg>
