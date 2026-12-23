<script>
  import styles from './AnimatedIcons.module.css';
  let { size = 32, className = undefined } = $props();
  const LAV = '#ede4ff', PUR = '#7c3aed', PINK = '#ec4899', PINK_L = '#ffd9ec';
</script>

<svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" focusable="false" class={`${styles.icon} ${className ?? ""}`}><g class={styles.letter}><rect x="8" y="5" width="16" height="12" rx="2" fill="#fff" stroke={PINK} stroke-width="1.4" /><path d="M11 9h10M11 12.2h6" stroke={PINK_L} stroke-width="1.6" stroke-linecap="round" /></g><rect x="4" y="10" width="24" height="17" rx="3.5" fill={LAV} stroke={PUR} stroke-width="1.6" /><path d="M5 12.5 16 20.5 27 12.5" fill="none" stroke={PINK} stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class={styles.flap} /></svg>
