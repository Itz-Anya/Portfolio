<script>
  import styles from './AnimatedIcons.module.css';
  let { size = 32, className = undefined } = $props();
  const LAV = '#ede4ff', PUR = '#7c3aed', PINK = '#ec4899', PINK_L = '#ffd9ec';
</script>

<svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" focusable="false" class={`${styles.icon} ${className ?? ""}`}><path d="M5 28.5c.9-5.6 5.4-8.6 11-8.6s10.1 3 11 8.6Z" fill={PINK_L} stroke={PUR} stroke-width="1.6" stroke-linejoin="round" /><circle cx="16" cy="11.5" r="6.2" fill={LAV} stroke={PUR} stroke-width="1.6" /><g class={styles.blink}><ellipse cx="13.6" cy="11.4" rx="0.9" ry="1.3" fill={PUR} /><ellipse cx="18.4" cy="11.4" rx="0.9" ry="1.3" fill={PUR} /></g><path d="M14.2 14.3c1.1.9 2.5.9 3.6 0" stroke={PINK} stroke-width="1.4" stroke-linecap="round" fill="none" /><circle cx="11.6" cy="14" r="1" fill={PINK} opacity="0.35" /><circle cx="20.4" cy="14" r="1" fill={PINK} opacity="0.35" /></svg>
