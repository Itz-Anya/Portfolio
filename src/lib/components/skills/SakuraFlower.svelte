<script>
  import { SAKURA_INNER } from './sakura.js';
  let { className = undefined, size = undefined } = $props();
</script>

<svg class={className} width={size} height={size} viewBox="0 0 200 200" aria-hidden="true" focusable="false">{@html SAKURA_INNER}</svg>
