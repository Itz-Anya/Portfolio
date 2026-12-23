<script>
  import styles from './AnimatedIcons.module.css';
  let { size = 32, className = undefined } = $props();
  const LAV = '#ede4ff', PUR = '#7c3aed', PINK = '#ec4899', PINK_L = '#ffd9ec';
</script>

<svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" focusable="false" class={`${styles.icon} ${className ?? ""}`}><ellipse cx="16" cy="28.6" rx="12" ry="1.5" fill={PUR} opacity="0.15" /><rect x="5" y="18" width="22" height="9.5" rx="3.5" fill={PINK_L} stroke={PUR} stroke-width="1.6" /><path d="M5 21.6c2 2 3.5 2 5.5 0s3.5-2 5.5 0 3.5 2 5.5 0 3.5-2 5.5 0" fill="none" stroke={PINK} stroke-width="1.6" stroke-linecap="round" />{#each [10.9, 16, 21.1] as x}<rect x={x - 1.1} y="12.5" width="2.2" height="5.5" rx="1" fill={PUR} />{/each}<path class={`${styles.flame} ${styles.f1}`} d="M10.9 6.2c1.5 1.6 1.9 2.8 0 4.2-1.9-1.4-1.5-2.6 0-4.2Z" fill="#fbbf24" /><path class={`${styles.flame} ${styles.f2}`} d="M16 6.2c1.5 1.6 1.9 2.8 0 4.2-1.9-1.4-1.5-2.6 0-4.2Z" fill="#fbbf24" /><path class={`${styles.flame} ${styles.f3}`} d="M21.1 6.2c1.5 1.6 1.9 2.8 0 4.2-1.9-1.4-1.5-2.6 0-4.2Z" fill="#fbbf24" /></svg>
