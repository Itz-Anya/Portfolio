<script>
  import { LOGO_FONT } from './techData.js';
  let { tech, size = 32, className = undefined } = $props();
</script>

<svg width={size} height={size} viewBox="0 0 32 32" class={className} aria-hidden="true" focusable="false">{#each tech.logo as s}{#if s.t === 'p'}<path d={s.d} fill={s.f ?? 'none'} stroke={s.s} stroke-width={s.sw} stroke-linejoin="round" stroke-linecap="round" opacity={s.o} transform={s.r180 ? 'rotate(180 16 16)' : undefined} />{:else if s.t === 'c'}<circle cx={s.cx} cy={s.cy} r={s.r} fill={s.f ?? 'none'} stroke={s.s} stroke-width={s.sw} opacity={s.o} />{:else}<text x={s.x} y={s.y} font-size={s.size} font-weight={s.w ?? 700} font-family={LOGO_FONT} fill={s.f} text-anchor={s.a ?? 'start'}>{s.text}</text>{/if}{/each}</svg>
