<script setup lang="ts">
import { computed, ref } from 'vue'
import { BRANDS } from '../../data/brands'

const props = withDefaults(
  defineProps<{
    heading?: string
    subtitle?: string
  }>(),
  {
    heading: '2026—2027机场推荐排行榜｜高速稳定好用机场精选与品牌评测',
    subtitle:
      '汇总十二家机场品牌，从套餐价格、线路类型、节点地区、流量规则和客户端支持等方面整理机场推荐榜单，提供机场排名、品牌对比与选购参考。',
  }
)

const searchQuery = ref('')
const searchFocused = ref(false)

interface QuickEntry {
  title: string
  category: string
  url: string
  keywords: string
}

const STATIC_ENTRIES: QuickEntry[] = [
  { title: '2026—2027 机场推荐与选购指南', category: '机场推荐', url: '/recommendations/', keywords: '机场推荐 选购 指南 2026 2027' },
  { title: '十二家机场排行榜', category: '排行榜', url: '/ranking/', keywords: '排行榜 排名 榜单' },
  { title: '套餐价格大全与月付/年付对比', category: '套餐对比', url: '/packages/', keywords: '套餐 价格 月付 年付 流量 倍率' },
  { title: '交互式套餐横向对比系统', category: '套餐对比', url: '/comparison/', keywords: '对比 套餐 价格' },
  { title: 'IPLC / IEPL / BGP 专线解析', category: '线路协议', url: '/knowledge/networks/iplc-iepl-bgp', keywords: 'iplc iepl bgp 专线 线路' },
  { title: 'CN2 GT 与 CN2 GIA 线路详解', category: '线路协议', url: '/knowledge/networks/cn2', keywords: 'cn2 gia gt' },
  { title: 'Clash Verge (Mihomo) 完整教程', category: '客户端教程', url: '/tutorials/clash-verge/', keywords: 'clash verge mihomo windows macos' },
  { title: 'Shadowrocket 小火箭 iOS 教程', category: '客户端教程', url: '/tutorials/shadowrocket/', keywords: 'shadowrocket 小火箭 ios' },
  { title: 'V2RayN Windows 使用教程', category: '客户端教程', url: '/tutorials/v2rayn/', keywords: 'v2rayn windows' },
  { title: 'Stash iOS 配置教程', category: '客户端教程', url: '/tutorials/stash/', keywords: 'stash ios' },
  { title: '节点超时（Timeout）系统排查', category: '故障排查', url: '/troubleshooting/node-timeout', keywords: '超时 timeout 无法连接 节点 故障' },
  { title: '订阅无法更新排查指南', category: '故障排查', url: '/troubleshooting/subscription-failed', keywords: '订阅 更新 失败' },
  { title: 'DNS 异常与宽带/热点差异排查', category: '故障排查', url: '/troubleshooting/dns-and-routing', keywords: 'dns 宽带 热点' },
]

const searchResults = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  if (!q) return []
  const brandHits: QuickEntry[] = BRANDS.filter(
    (b) =>
      b.name.toLowerCase().includes(q) ||
      b.englishName.value.toLowerCase().includes(q) ||
      b.lineType.value.toLowerCase().includes(q) ||
      b.protocols.value.some((p) => p.toLowerCase().includes(q)) ||
      b.pricing.monthly.value.toLowerCase().includes(q)
  ).map((b) => ({
    title: `${String(b.rank).padStart(2, '0')} · ${b.name}（${b.plans[0]?.priceLabel || ''}）`,
    category: '品牌档案',
    url: `/brands/${b.slug}/`,
    keywords: b.name,
  }))

  const docHits = STATIC_ENTRIES.filter(
    (e) =>
      e.title.toLowerCase().includes(q) ||
      e.category.toLowerCase().includes(q) ||
      e.keywords.toLowerCase().includes(q)
  )

  return [...brandHits, ...docHits].slice(0, 8)
})
</script>

<template>
  <header class="jc-home-header">
    <h1 class="jc-home-h1">{{ props.heading }}</h1>
    <p class="jc-home-intro">{{ props.subtitle }}</p>

    <div class="jc-search-wrap">
      <label class="jc-sr-only" for="home-search-input">搜索品牌、套餐、教程或故障关键词</label>
      <input
        id="home-search-input"
        v-model="searchQuery"
        type="search"
        class="jc-search-input"
        placeholder="搜索品牌（边缘节点/极连云）、套餐（月付/¥15）、教程（Clash/小火箭）或故障（超时/DNS）..."
        @focus="searchFocused = true"
      />
      <div v-if="searchFocused && searchResults.length > 0" class="jc-search-dropdown">
        <a
          v-for="item in searchResults"
          :key="item.url"
          :href="item.url"
          class="jc-search-item"
        >
          <span class="jc-search-cat">{{ item.category }}</span>
          <span class="jc-search-title">{{ item.title }}</span>
        </a>
      </div>
    </div>

    <div class="jc-quick-links">
      <a href="/ranking/" class="jc-btn jc-btn-primary">十二家排行榜</a>
      <a href="/brands/edgenova/" class="jc-btn jc-btn-amber">主推：边缘节点档案</a>
      <a href="/comparison/" class="jc-btn jc-btn-outline">交互式套餐对比</a>
      <a href="/tutorials/" class="jc-btn jc-btn-outline">客户端教程</a>
    </div>
  </header>
</template>

<style scoped>
.jc-home-header {
  padding: 24px;
  border-radius: 12px;
  background: var(--jc-surface);
  border: 1px solid var(--jc-border);
  margin-bottom: 24px;
}

.jc-home-h1 {
  margin: 0 0 10px !important;
  font-size: clamp(1.6rem, 2.8vw, 2.15rem) !important;
  font-weight: 800;
  line-height: 1.25;
  color: var(--jc-text);
  border-top: none !important;
  padding-top: 0 !important;
}

.jc-home-intro {
  margin: 0 0 18px;
  font-size: 0.98rem;
  line-height: 1.68;
  color: var(--jc-text-muted);
  max-width: 68ch;
}

.jc-sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
}

.jc-search-wrap {
  position: relative;
  max-width: 680px;
  margin-bottom: 16px;
}

.jc-search-input {
  width: 100%;
  min-height: 44px;
  padding: 10px 14px;
  border-radius: 8px;
  border: 1px solid var(--jc-border);
  background: var(--jc-bg);
  color: var(--jc-text);
  font-size: 0.92rem;
}

.jc-search-input:focus {
  outline: 2px solid var(--jc-primary);
  background: var(--jc-surface);
}

.jc-search-dropdown {
  position: absolute;
  top: calc(100% + 6px);
  left: 0;
  right: 0;
  z-index: 30;
  border-radius: 8px;
  background: var(--jc-surface);
  border: 1px solid var(--jc-border);
  box-shadow: 0 10px 25px rgba(15, 23, 42, 0.08);
  overflow: hidden;
}

.jc-search-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 9px 14px;
  color: var(--jc-text);
  text-decoration: none !important;
  border-bottom: 1px solid var(--jc-border);
  font-size: 0.875rem;
}

.jc-search-item:last-child {
  border-bottom: none;
}

.jc-search-item:hover {
  background: var(--jc-bg);
}

.jc-search-cat {
  flex-shrink: 0;
  font-size: 0.74rem;
  font-weight: 600;
  color: var(--jc-primary);
  background: rgba(37, 99, 235, 0.08);
  padding: 2px 8px;
  border-radius: 6px;
}

.jc-quick-links {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}
</style>
