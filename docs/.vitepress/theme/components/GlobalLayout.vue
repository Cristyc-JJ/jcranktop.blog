<script setup lang="ts">
import { onBeforeUnmount, onMounted } from 'vue'
import DefaultTheme from 'vitepress/theme'
import ArticleToc from './ArticleToc.vue'
import { EDGENOVA_REGISTER_URLS } from '../../data/brands'

const edgenovaUrlSet = new Set(EDGENOVA_REGISTER_URLS)

const handleEdgeNovaRandomRedirect = (event: MouseEvent) => {
  const target = event.target as HTMLElement | null
  const anchor = target?.closest?.('a') as HTMLAnchorElement | null
  if (!anchor) return

  const href = anchor.getAttribute('href')
  if (!href || !edgenovaUrlSet.has(href)) return

  const randomUrl =
    EDGENOVA_REGISTER_URLS[Math.floor(Math.random() * EDGENOVA_REGISTER_URLS.length)]
  anchor.href = randomUrl
}

onMounted(() => {
  document.addEventListener('click', handleEdgeNovaRandomRedirect, true)
  document.addEventListener('auxclick', handleEdgeNovaRandomRedirect, true)
})

onBeforeUnmount(() => {
  document.removeEventListener('click', handleEdgeNovaRandomRedirect, true)
  document.removeEventListener('auxclick', handleEdgeNovaRandomRedirect, true)
})
</script>

<template>
  <DefaultTheme.Layout>
    <template #doc-before>
      <ArticleToc />
    </template>
  </DefaultTheme.Layout>
</template>
