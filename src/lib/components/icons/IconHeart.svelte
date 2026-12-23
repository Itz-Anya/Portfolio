<script>
  import styles from './AnimatedIcons.module.css';
  let { size = 20, className = undefined } = $props();
  const LAV = '#ede4ff', PUR = '#7c3aed', PINK = '#ec4899', PINK_L = '#ffd9ec';
  const id = $props.id();
</script>

<svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" focusable="false" class={`${styles.icon} ${styles.beat} ${className ?? ""}`}><defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c084fc" /><stop offset="1" stop-color="#7c3aed" /></linearGradient></defs><path d="M16 28C6 21 3 14.5 7 9.5c3-3.5 7.500-2.500 9 1 1.500-3.500 6-4.500 9-1 4 5 1 11.500-9 18.500Z" fill={`url(#${id})`} /><path d="M9.5 11.500c1-1.300 2.700-1.500 3.800-.6" stroke="#fff" stroke-opacity="0.6" stroke-width="1.6" stroke-linecap="round" fill="none" /></svg>
