<script setup lang="ts">
import { computed, ref } from 'vue'
import { BRANDS, DATA_TYPE_LABELS, computeBrandCompleteness } from '../../data/brands'

const query = ref('')
const filterMode = ref<'all' | 'featured' | 'iplc' | 'budget' | 'vless'>('all')

const filteredBrands = computed(() => {
  const q = query.value.trim().toLowerCase()
  return BRANDS.filter((b) => {
    if (filterMode.value === 'featured' && !b.isFeatured) return false
    if (
      filterMode.value === 'iplc' &&
      !b.lineType.value.includes('IEPL') &&
      !b.lineType.value.includes('IPLC')
    )
      return false
    if (
      filterMode.value === 'budget' &&
      !b.plans.some((p) => p.cycle === '月付' && p.priceCny <= 15)
    )
      return false
    if (filterMode.value === 'vless' && !b.protocols.value.includes('VLESS')) return false

    if (!q) return true
    return (
      b.name.toLowerCase().includes(q) ||
      b.englishName.value.toLowerCase().includes(q) ||
      b.slug.toLowerCase().includes(q) ||
      b.summary.value.toLowerCase().includes(q) ||
      b.lineType.value.toLowerCase().includes(q)
    )
  })
})
</script>

<template>
  <section class="jc-section">
    <h2 class="jc-section-title">十二家品牌数据库</h2>
    <p class="jc-section-desc">
      全站统一读取同一份结构化数据源，支持按品牌名称或已核验特征检索。数据状态严格区分为：
      <strong>{{ Object.values(DATA_TYPE_LABELS).join(' / ') }}</strong>。
    </p>

      <div class="jc-db-controls">
        <label class="jc-search-box">
          <span class="jc-sr-only">搜索品牌</span>
          <input
            v-model="query"
            type="search"
            placeholder="输入品牌名称（如：边缘节点、极连云）或线路特征..."
            class="jc-input"
          />
        </label>

        <div class="jc-filter-group" role="group" aria-label="品牌特征筛选">
          <button
            type="button"
            :class="['jc-filter-btn', { active: filterMode === 'all' }]"
            @click="filterMode = 'all'"
          >
            全部 (12)
          </button>
          <button
            type="button"
            :class="['jc-filter-btn', { active: filterMode === 'featured' }]"
            @click="filterMode = 'featured'"
          >
            主推品牌
          </button>
          <button
            type="button"
            :class="['jc-filter-btn', { active: filterMode === 'iplc' }]"
            @click="filterMode = 'iplc'"
          >
            IEPL / IPLC 专线
          </button>
          <button
            type="button"
            :class="['jc-filter-btn', { active: filterMode === 'budget' }]"
            @click="filterMode = 'budget'"
          >
            月付 ¥15 起及以下
          </button>
          <button
            type="button"
            :class="['jc-filter-btn', { active: filterMode === 'vless' }]"
            @click="filterMode = 'vless'"
          >
            支持 VLESS
          </button>
        </div>
      </div>

      <div v-if="filteredBrands.length === 0" class="jc-empty">
        未找到匹配的品牌记录，请尝试更换关键词或切换回“全部”。
      </div>

      <div v-else class="jc-db-grid">
        <article v-for="brand in filteredBrands" :key="brand.slug" class="jc-db-card">
          <div>
            <div class="jc-db-card-head">
              <div class="jc-db-logo-wrap">
                <img :src="brand.logo" :alt="brand.name" width="44" height="44" class="jc-db-logo" />
              </div>
              <div>
                <h3 class="jc-db-name">
                  <a :href="`/brands/${brand.slug}/`">{{ String(brand.rank).padStart(2, '0') }} · {{ brand.name }}</a>
                </h3>
                <span class="jc-db-note">{{ brand.englishName.value }} · {{ brand.logoNote }}</span>
              </div>
            </div>

            <div class="jc-completeness-bar-wrap jc-tabular">
              <div class="jc-completeness-meta">
                <span>档案核验完整度</span>
                <strong>{{ computeBrandCompleteness(brand).verifiedCount }}/{{ computeBrandCompleteness(brand).totalCount }}（{{ computeBrandCompleteness(brand).percentage }}%）</strong>
              </div>
              <div class="jc-progress-track">
                <div
                  class="jc-progress-fill"
                  :style="{ width: `${computeBrandCompleteness(brand).percentage}%` }"
                ></div>
              </div>
            </div>

            <p class="jc-db-summary">{{ brand.summary.value }}</p>

            <ul class="jc-db-facts">
              <li><strong>线路：</strong>{{ brand.lineType.value }}</li>
              <li><strong>入门价格：</strong><span class="jc-tabular">{{ brand.plans[0]?.priceLabel || '待核验' }}</span></li>
              <li><strong>节点与协议：</strong>{{ brand.nodeCount.value }} · {{ brand.protocols.value.join('/') }}</li>
              <li><strong>最后核验：</strong><span class="jc-tabular">{{ brand.summary.verifiedAt }}</span></li>
            </ul>
          </div>

          <div class="jc-db-footer">
            <a class="jc-link" :href="`/brands/${brand.slug}/`">查看完整档案 →</a>
            <a
              class="jc-link-primary"
              :href="brand.registerUrl"
              target="_blank"
              rel="sponsored nofollow noopener noreferrer"
            >
              官方入口 ↗
            </a>
          </div>
        </article>
      </div>
  </section>
</template>

<style scoped>
.jc-db-wrap {
  background: var(--vp-c-bg-alt);
  border-top: 1px solid var(--vp-c-divider);
  border-bottom: 1px solid var(--vp-c-divider);
}

.jc-sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
}

.jc-db-controls {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 24px;
}

.jc-search-box {
  flex: 1 1 280px;
  max-width: 440px;
}

.jc-input {
  width: 100%;
  min-height: 44px;
  padding: 10px 14px;
  border-radius: 8px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  font-size: 0.9375rem;
}

.jc-input:focus {
  outline: 2px solid var(--jc-gold-500);
  outline-offset: 1px;
}

.jc-filter-group {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.jc-filter-btn {
  min-height: 40px;
  padding: 6px 14px;
  border-radius: 8px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-2);
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 150ms ease;
}

.jc-filter-btn:hover,
.jc-filter-btn.active {
  border-color: var(--jc-gold-600);
  background: rgba(217, 119, 6, 0.12);
  color: var(--jc-gold-700);
}

.dark .jc-filter-btn.active {
  color: #fbbf24;
}

.jc-db-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
}

.jc-db-card {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 18px;
  border-radius: 12px;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
}

.jc-db-card-head {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
}

.jc-db-logo-wrap {
  width: 48px;
  height: 48px;
  padding: 4px;
  border-radius: 10px;
  background: #f1f5f9;
  border: 1px solid var(--jc-border);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.jc-db-logo {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.jc-db-name {
  margin: 0;
  font-size: 1rem;
  font-weight: 700;
}

.jc-db-name a {
  color: var(--vp-c-text-1);
  text-decoration: none;
}

.jc-db-name a:hover {
  color: var(--vp-c-brand-1);
}

.jc-db-note {
  display: block;
  font-size: 0.74rem;
  color: var(--vp-c-text-3);
}

.jc-completeness-bar-wrap {
  margin-bottom: 12px;
}

.jc-completeness-meta {
  display: flex;
  justify-content: space-between;
  font-size: 0.76rem;
  color: var(--vp-c-text-2);
  margin-bottom: 4px;
}

.jc-progress-track {
  width: 100%;
  height: 6px;
  border-radius: 999px;
  background: var(--vp-c-bg-soft);
  overflow: hidden;
}

.jc-progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #059669, #38bdf8);
  border-radius: 999px;
}

.jc-db-summary {
  margin: 0 0 12px;
  font-size: 0.86rem;
  color: var(--vp-c-text-2);
  line-height: 1.6;
}

.jc-db-facts {
  list-style: none;
  margin: 0 0 14px;
  padding: 10px 12px;
  border-radius: 8px;
  background: var(--vp-c-bg-soft);
  font-size: 0.8rem;
  color: var(--vp-c-text-2);
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.jc-db-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 10px;
  border-top: 1px solid var(--vp-c-divider);
  font-size: 0.84rem;
  font-weight: 600;
}

.jc-link {
  color: var(--vp-c-text-1);
  text-decoration: none;
}

.jc-link-primary {
  color: var(--jc-primary);
  text-decoration: none;
}

.jc-link-primary:hover {
  text-decoration: underline;
}

.jc-empty {
  padding: 32px;
  text-align: center;
  border-radius: 12px;
  background: var(--vp-c-bg);
  border: 1px dashed var(--vp-c-divider);
  color: var(--vp-c-text-2);
}

@media (max-width: 1024px) {
  .jc-db-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .jc-db-grid {
    grid-template-columns: 1fr;
  }
}
</style>
