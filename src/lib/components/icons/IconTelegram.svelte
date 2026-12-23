<script>
  import styles from './AnimatedIcons.module.css';
  let { size = 32, className = undefined } = $props();
  const LAV = '#ede4ff', PUR = '#7c3aed', PINK = '#ec4899', PINK_L = '#ffd9ec';
</script>

<svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" focusable="false" class={`${styles.icon} ${className ?? ""}`}><g class={styles.glide}><path d="M4 15.2 28 5.2 23.6 26.4 16.4 20.8Z" fill={LAV} stroke={PUR} stroke-width="1.6" stroke-linejoin="round" /><path d="M28 5.2 12.6 18.4 14 25.2 16.4 20.8Z" fill={PINK_L} stroke={PUR} stroke-width="1.6" stroke-linejoin="round" /><path d="M14 25.2 16.4 20.8" stroke={PINK} stroke-width="1.6" stroke-linecap="round" /></g><path d="M3 22.5h4.5M5 26.5h3.2" stroke={PINK} stroke-width="1.6" stroke-linecap="round" class={styles.twinkle} /></svg>
