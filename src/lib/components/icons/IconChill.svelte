<script>
  import styles from './AnimatedIcons.module.css';
  let { size = 20, className = undefined } = $props();
  const LAV = '#ede4ff', PUR = '#7c3aed', PINK = '#ec4899', PINK_L = '#ffd9ec';
</script>

<svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" focusable="false" class={`${styles.icon} ${styles.bob} ${className ?? ""}`}><circle cx="16" cy="16" r="13" fill="#fff0c9" stroke="#f59e0b" stroke-width="1.8" /><path d="M9.5 14.2c1.2-1.5 3.3-1.5 4.5 0M18 14.2c1.2-1.5 3.3-1.5 4.5 0" stroke="#92400e" stroke-width="1.8" stroke-linecap="round" fill="none" /><path d="M11.5 19.5c2.6 2.4 6.4 2.4 9 0" stroke="#92400e" stroke-width="1.8" stroke-linecap="round" fill="none" /><circle cx="8.8" cy="18.4" r="1.8" fill={PINK} opacity="0.35" /><circle cx="23.2" cy="18.4" r="1.8" fill={PINK} opacity="0.35" /></svg>
