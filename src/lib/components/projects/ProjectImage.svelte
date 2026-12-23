<script>
  import styles from './ProjectImage.module.css';
  let { src = undefined, title, className = '' } = $props();
  let failed = $state();
  let current = $derived(!src || failed === src ? '/images/logo.webp' : src);
</script>

<img class="{styles.img} {className}" loading="lazy" decoding="async" referrerpolicy="no-referrer" src={current} alt="{title} preview" onerror={() => (failed = src)} />
