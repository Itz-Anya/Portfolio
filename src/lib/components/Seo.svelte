<script>
  import { SITE_URL, SITE_NAME, PREVIEW } from '$lib/data/seo.js';
  let { path, title, description } = $props();
  let url = $derived(new URL(path, SITE_URL).toString());
</script>

<svelte:head>
  <title>{title}</title>
  <meta name="description" content={description} />
  <link rel="canonical" href={url} />
  {#each ['en-US', 'en-IN', 'x-default'] as lang}<link rel="alternate" hreflang={lang} href={url} />{/each}
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="en_US" />
  <meta property="og:locale:alternate" content="en_IN" />
  <meta property="og:url" content={url} />
  <meta property="og:site_name" content={SITE_NAME} />
  <meta property="og:title" content={title} />
  <meta property="og:description" content={description} />
  <meta property="og:image" content={PREVIEW.url} />
  <meta property="og:image:secure_url" content={PREVIEW.secureUrl} />
  <meta property="og:image:type" content={PREVIEW.type} />
  <meta property="og:image:width" content={String(PREVIEW.width)} />
  <meta property="og:image:height" content={String(PREVIEW.height)} />
  <meta property="og:image:alt" content={PREVIEW.alt} />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content={title} />
  <meta name="twitter:description" content={description} />
  <meta name="twitter:image" content={PREVIEW.url} />
  <meta name="twitter:image:alt" content={PREVIEW.alt} />
</svelte:head>
