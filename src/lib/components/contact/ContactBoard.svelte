<script>
  import { onMount } from 'svelte';
  import IconTelegram from '../icons/IconTelegram.svelte';
  import IconInstagram from '../icons/IconInstagram.svelte';
  import IconGithub from '../icons/IconGithub.svelte';
  import IconMail from '../icons/IconMail.svelte';
  import DetailOverlay from '../overlay/DetailOverlay.svelte';
  import Reveal from '../Reveal.svelte';
  import ContactHeader from './ContactHeader.svelte';
  import EarthScene from './EarthScene.svelte';
  import { CONTACTS, LOCATION } from './contactData.js';
  import styles from './ContactBoard.module.css';
  const ICONS = { telegram: IconTelegram, instagram: IconInstagram, github: IconGithub, mail: IconMail };
  const STATIONS = CONTACTS.map((c) => ({ name: c.label, logo: c.logo }));
  const indiaTime = () => new Intl.DateTimeFormat('en-IN', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Kolkata' }).format(new Date());
  let selected = $state(CONTACTS[0].label), time = $state(''), active = $state.raw(null), tiles = $state({});
  let current = $derived(CONTACTS.find((c) => c.id === active?.key));
  let caption = $derived(`${LOCATION.label.replace(', India', '')} · ${LOCATION.lat.toFixed(2)}°N ${LOCATION.lon.toFixed(2)}°E${time ? ` · ${time}` : ''}`);

  onMount(() => {
    time = indiaTime();
    const timer = setInterval(() => (time = indiaTime()), 15000);
    return () => clearInterval(timer);
  });
  function choose(contact, origin) {
    selected = contact.label;
    active = { key: contact.id, origin };
  }
  function chooseByName(name) {
    const contact = CONTACTS.find((c) => c.label === name);
    if (contact) choose(contact, tiles[contact.id] ?? null);
  }
</script>

<div class={styles.layout}>
  <div class={styles.header}><ContactHeader id="contact-title" title="Contact" subtitle="Say hi from anywhere on the planet" /></div>
  <Reveal className={styles.earth} variant="up"><div class={styles.frame}><EarthScene home={LOCATION} stations={STATIONS} {selected} onSelect={chooseByName} {caption} /></div></Reveal>
  <Reveal className={styles.contacts} variant="up" delay={0.1}><ul class={styles.list}>{#each CONTACTS as c, i (c.id)}{@const Icon = ICONS[c.icon]}{@const on = c.label === selected}<li class={styles.item} style="--i:{i}"><button bind:this={tiles[c.id]} type="button" class={styles.tile} data-on={on} aria-label={c.label} aria-pressed={on} onclick={(e) => choose(c, e.currentTarget)} style="--accent:{c.color}"><span class={styles.icon}><Icon size={34} /></span><span class={styles.label}>{c.label}</span></button></li>{/each}</ul></Reveal>
  {#if current}
    {@const CurrentIcon = ICONS[current.icon]}
    <DetailOverlay origin={active.origin} accent={current.color} eyebrow="Contact" title={current.label} detail={current.handle} note={current.note} action={{ label: current.cta, href: current.href, external: current.external }} onClose={() => (active = null)}>
      {#snippet icon()}<CurrentIcon size={48} />{/snippet}
    </DetailOverlay>
  {/if}
</div>
