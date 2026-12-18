<script setup lang="ts">
import { computed, nextTick, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vitepress'

interface TocHeading {
  id: string
  text: string
  level: number
}

const route = useRoute()
const headings = ref<TocHeading[]>([])

const isHome = computed(() => route.path === '/' || route.path === '/index.html')

const collectHeadings = async () => {
  await nextTick()
  if (typeof document === 'undefined' || isHome.value) {
    headings.value = []
    return
  }
  const nodes = Array.from(document.querySelectorAll('.vp-doc h2, .vp-doc h3'))
  headings.value = nodes
    .filter((el) => el.id && el.textContent?.trim())
    .map((el) => ({
      id: el.id,
      text: el.textContent!.replace(/^#\s*/, '').trim(),
      level: el.tagName === 'H3' ? 3 : 2,
    }))
}

onMounted(collectHeadings)
watch(() => route.path, collectHeadings)
</script>

<template>
  <details v-if="!isHome && headings.length > 0" class="jc-article-toc">
    <summary class="jc-toc-summary">
      <span>本文章节目录（{{ headings.length }} 节）</span>
      <span class="jc-toc-hint">点击展开 / 收起</span>
    </summary>
    <ul class="jc-toc-list">
      <li
        v-for="item in headings"
        :key="item.id"
        :class="['jc-toc-item', { 'is-sub': item.level === 3 }]"
      >
        <a :href="`#${item.id}`">{{ item.text }}</a>
      </li>
    </ul>
  </details>
</template>

<style scoped>
.jc-article-toc {
  margin: 0 0 24px;
  padding: 12px 16px;
  border-radius: 10px;
  background: var(--jc-surface);
  border: 1px solid var(--jc-border);
}

.jc-toc-summary {
  display: flex;
  justify-content: space-between;
  align-items: center;
  cursor: pointer;
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--jc-text);
  list-style: none;
}

.jc-toc-summary::-webkit-details-marker {
  display: none;
}

.jc-toc-hint {
  font-size: 0.78rem;
  font-weight: 500;
  color: var(--jc-primary);
}

.jc-toc-list {
  list-style: none;
  margin: 12px 0 0;
  padding: 10px 0 0;
  border-top: 1px solid var(--jc-border);
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 6px 16px;
}

.jc-toc-item a {
  font-size: 0.85rem;
  color: var(--jc-text-muted);
  text-decoration: none;
  line-height: 1.5;
}

.jc-toc-item a:hover {
  color: var(--jc-primary);
}

.jc-toc-item.is-sub {
  padding-left: 12px;
}
</style>
