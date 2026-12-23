<script>
  import styles from './AnimatedIcons.module.css';
  let { size = 32, className = undefined } = $props();
  const LAV = '#ede4ff', PUR = '#7c3aed', PINK = '#ec4899', PINK_L = '#ffd9ec';
  const id = $props.id();
</script>

<svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" focusable="false" class={`${styles.icon} ${className ?? ""}`}><defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f472b6" /><stop offset="1" stop-color="#8b5cf6" /></linearGradient></defs><circle cx="16" cy="16" r="11" fill="none" stroke={PUR} stroke-width="1.2" stroke-dasharray="2 3.5" opacity="0.5" /><circle cx="16" cy="16" r="4.4" fill={`url(#${id})`} stroke={PUR} stroke-width="1.4" /><g class={styles.orbit}><circle cx="16" cy="5" r="2.4" fill={PINK} /><circle cx="25.5" cy="21.5" r="2.2" fill={LAV} stroke={PUR} stroke-width="1.3" /><circle cx="6.5" cy="21.5" r="2.2" fill={LAV} stroke={PUR} stroke-width="1.3" /></g></svg>
