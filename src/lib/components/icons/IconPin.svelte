<script>
  import styles from './AnimatedIcons.module.css';
  let { size = 32, className = undefined } = $props();
  const LAV = '#ede4ff', PUR = '#7c3aed', PINK = '#ec4899', PINK_L = '#ffd9ec';
  const id = $props.id();
</script>

<svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" focusable="false" class={`${styles.icon} ${className ?? ""}`}><defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f472b6" /><stop offset="1" stop-color="#a855f7" /></linearGradient></defs><ellipse class={styles.pinShadow} cx="16" cy="29" rx="5" ry="1.3" fill={PUR} opacity="0.25" /><g class={styles.bounce}><path d="M16 27S6.5 19 6.5 12.5a9.5 9.5 0 0 1 19 0C25.5 19 16 27 16 27Z" fill={`url(#${id})`} stroke={PUR} stroke-width="1.6" stroke-linejoin="round" /><circle cx="16" cy="12.5" r="3.6" fill="#fff" /></g></svg>
