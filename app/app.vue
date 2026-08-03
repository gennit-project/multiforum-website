<script setup lang="ts">
const route = useRoute()
const siteUrl = 'https://multiforum.net'
const description = 'Open-source community software where one post can belong to many forums.'
const canonicalUrl = computed(() => new URL(route.path, siteUrl).toString())
const socialImage = `${siteUrl}/og.png`

useHead({
  titleTemplate: (title) => (title ? `${title} · Multiforum` : 'Multiforum · One post, many forums'),
  link: [{ rel: 'canonical', href: canonicalUrl }]
})

useSeoMeta({
  description,
  ogTitle: 'Multiforum · One post, many forums',
  ogDescription: description,
  ogSiteName: 'Multiforum',
  ogType: 'website',
  ogLocale: 'en_US',
  ogUrl: canonicalUrl,
  ogImage: socialImage,
  ogImageAlt: 'Multiforum — open-source community software where one post can belong to many forums',
  ogImageWidth: 1200,
  ogImageHeight: 630,
  twitterCard: 'summary_large_image',
  twitterTitle: 'Multiforum · One post, many forums',
  twitterDescription: description,
  twitterImage: socialImage,
  robots: 'index, follow'
})

useSchemaOrg([
  defineWebSite({
    name: 'Multiforum',
    url: siteUrl,
    description,
    inLanguage: 'en-US'
  }),
  defineSoftwareApp({
    name: 'Multiforum',
    applicationCategory: 'SocialNetworkingApplication',
    operatingSystem: 'Web',
    description,
    url: siteUrl,
    license: 'https://opensource.org/license/mit'
  })
])
</script>

<template>
  <NuxtPage />
</template>
