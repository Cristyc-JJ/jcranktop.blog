<script setup lang="ts">
import DefaultTheme from 'vitepress/theme'
import ArticleToc from './ArticleToc.vue'
</script>

<template>
  <DefaultTheme.Layout>
    <template #doc-before>
      <ArticleToc />
    </template>
  </DefaultTheme.Layout>
</template>
