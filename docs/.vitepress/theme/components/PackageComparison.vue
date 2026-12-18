<script setup lang="ts">
import { computed, ref } from 'vue'
import { BRANDS, type BrandRecord } from '../../data/brands'

const searchQuery = ref('')
const cycleTab = ref<'monthly' | 'annual' | 'onetime'>('monthly')
const sortBy = ref<'rank' | 'priceAsc' | 'trafficDesc' | 'unitCostAsc'>('rank')
const routeFilter = ref<'all' | 'iepl' | 'bgp'>('all')
const clientFilter = ref<string>('all')
const regionFilter = ref<'all' | 'eu' | 'kr'>('all')
const selectedSlugs = ref<string[]>([])

const toggleBrand = (slug: string) => {
  if (selectedSlugs.value.includes(slug)) {
    selectedSlugs.value = selectedSlugs.value.filter((s) => s !== slug)
  } else {
    selectedSlugs.value = [...selectedSlugs.value, slug]
  }
}

const clearSelection = () => {
  selectedSlugs.value = []
}

const getEntryMetrics = (b: BrandRecord) => {
  if (cycleTab.value === 'monthly') {
    const monthlyPlans = b.plans.filter((p) => p.cycle === '月付')
    const p = monthlyPlans[0]
    if (!p) return { price: Infinity, traffic: 0, unitCost: Infinity, priceText: '待核验', trafficText: '待核验', unitCostText: '—' }
    const uc = p.priceCny / p.trafficGb
    return {
      price: p.priceCny,
      traffic: p.trafficGb,
      unitCost: uc,
      priceText: p.priceLabel,
      trafficText: p.trafficLabel,
      unitCostText: `¥${uc.toFixed(3)} / GB`,
    }
  }
  if (cycleTab.value === 'annual') {
    const p = b.plans.find((pl) => pl.cycle === '年付')
    if (!p) return { price: Infinity, traffic: 0, unitCost: Infinity, priceText: b.pricing.annual.value, trafficText: b.monthlyTraffic.value, unitCostText: '以官网实时结算为准' }
    const monthlyAvg = p.priceCny / 12
    const uc = monthlyAvg / p.trafficGb
    return {
      price: p.priceCny,
      traffic: p.trafficGb,
      unitCost: uc,
      priceText: `${p.priceLabel}`,
      trafficText: p.trafficLabel,
      unitCostText: `约 ¥${uc.toFixed(3)} / GB（按年折算）`,
    }
  }
  const p = b.plans.find((pl) => pl.cycle === '一次性')
  if (!p) return { price: Infinity, traffic: 0, unitCost: Infinity, priceText: b.pricing.oneTime.value, trafficText: '—', unitCostText: '—' }
  const uc = p.priceCny / p.trafficGb
  return {
    price: p.priceCny,
    traffic: p.trafficGb,
    unitCost: uc,
    priceText: p.priceLabel,
    trafficText: p.trafficLabel,
    unitCostText: `¥${uc.toFixed(3)} / GB`,
  }
}

const filteredRows = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  const list = BRANDS.filter((b) => {
    if (selectedSlugs.value.length > 0 && !selectedSlugs.value.includes(b.slug)) return false
    if (q && !b.name.toLowerCase().includes(q) && !b.englishName.value.toLowerCase().includes(q)) return false

    if (routeFilter.value === 'iepl' && !b.lineType.value.includes('IEPL') && !b.lineType.value.includes('IPLC')) return false
    if (routeFilter.value === 'bgp' && !b.lineType.value.includes('BGP')) return false

    if (clientFilter.value !== 'all' && !b.clients.value.includes(clientFilter.value)) return false

    if (regionFilter.value === 'eu' && !b.nodeRegions.value.includes('英') && !b.nodeRegions.value.includes('欧') && !b.nodeRegions.value.includes('德')) return false
    if (regionFilter.value === 'kr' && !b.nodeRegions.value.includes('韩')) return false

    if (cycleTab.value === 'onetime') {
      return b.plans.some((p) => p.cycle === '一次性') || b.pricing.oneTime.value.includes('支持')
    }
    if (cycleTab.value === 'annual') {
      return b.plans.some((p) => p.cycle === '年付') || b.pricing.annual.value.includes('支持')
    }
    return b.plans.some((p) => p.cycle === '月付')
  })

  const withMetrics = list.map((brand) => ({ brand, metrics: getEntryMetrics(brand) }))

  if (sortBy.value === 'priceAsc') {
    withMetrics.sort((a, b) => a.metrics.price - b.metrics.price)
  } else if (sortBy.value === 'trafficDesc') {
    withMetrics.sort((a, b) => b.metrics.traffic - a.metrics.traffic)
  } else if (sortBy.value === 'unitCostAsc') {
    withMetrics.sort((a, b) => a.metrics.unitCost - b.metrics.unitCost)
  }
  return withMetrics
})
</script>

<template>
  <section class="jc-section">
    <h2 class="jc-section-title">交互式套餐价格与横向比较数据库</h2>
    <p class="jc-section-desc">
      严格区分月付、年付（折算月均明确标注）与一次性流量包；未知数据不参与对应条件筛选，移动端自动切换为套餐卡片视图。
    </p>

    <div class="jc-comp-toolbar">
      <div class="jc-tab-group" role="tablist" aria-label="套餐周期切换">
        <button type="button" role="tab" :aria-selected="cycleTab === 'monthly'" :class="['jc-tab-btn', { active: cycleTab === 'monthly' }]" @click="cycleTab = 'monthly'">
          月付比较
        </button>
        <button type="button" role="tab" :aria-selected="cycleTab === 'annual'" :class="['jc-tab-btn', { active: cycleTab === 'annual' }]" @click="cycleTab = 'annual'">
          年付（含折算说明）
        </button>
        <button type="button" role="tab" :aria-selected="cycleTab === 'onetime'" :class="['jc-tab-btn', { active: cycleTab === 'onetime' }]" @click="cycleTab = 'onetime'">
          一次性流量包
        </button>
      </div>

      <input v-model="searchQuery" type="search" class="jc-comp-search" placeholder="搜索品牌名称..." aria-label="搜索对比品牌" />
    </div>

    <div class="jc-select-filters">
      <label class="jc-select-label">
        <span>排序方式：</span>
        <select v-model="sortBy" class="jc-select">
          <option value="rank">默认编辑顺序</option>
          <option value="priceAsc">起步价格从低到高</option>
          <option value="trafficDesc">起步流量从高到低</option>
          <option value="unitCostAsc">每 GB 成本从低到高</option>
        </select>
      </label>

      <label class="jc-select-label">
        <span>线路筛选：</span>
        <select v-model="routeFilter" class="jc-select">
          <option value="all">全部已核验线路</option>
          <option value="iepl">IEPL / IPLC 专线</option>
          <option value="bgp">BGP 中转线路</option>
        </select>
      </label>

      <label class="jc-select-label">
        <span>地区筛选：</span>
        <select v-model="regionFilter" class="jc-select">
          <option value="all">全部地区</option>
          <option value="eu">明确含英/德/欧洲</option>
          <option value="kr">明确含韩国节点</option>
        </select>
      </label>

      <label class="jc-select-label">
        <span>客户端筛选：</span>
        <select v-model="clientFilter" class="jc-select">
          <option value="all">全部客户端</option>
          <option value="Clash Verge Rev">Clash Verge Rev</option>
          <option value="Shadowrocket">Shadowrocket</option>
          <option value="V2RayN">V2RayN</option>
          <option value="Stash">Stash</option>
        </select>
      </label>
    </div>

    <div class="jc-brand-picker">
      <span class="jc-picker-label">多品牌勾选对比（不选默认展示全部符合条件品牌）：</span>
      <div class="jc-picker-chips">
        <button
          v-for="b in BRANDS"
          :key="b.slug"
          type="button"
          :class="['jc-chip', { selected: selectedSlugs.includes(b.slug) }]"
          @click="toggleBrand(b.slug)"
        >
          {{ String(b.rank).padStart(2, '0') }} {{ b.name }}
        </button>
        <button v-if="selectedSlugs.length > 0" type="button" class="jc-chip-reset" @click="clearSelection">
          重置勾选
        </button>
      </div>
    </div>

    <div v-if="filteredRows.length === 0" class="jc-empty-comp">
      当前筛选条件下暂无符合的已核验套餐，请调整筛选条件或重置勾选。
    </div>

    <template v-else>
      <!-- 桌面端表格 -->
      <div class="jc-table-scroll jc-desktop-only">
        <table class="jc-comp-table jc-tabular">
          <thead>
            <tr>
              <th>序</th>
              <th>品牌</th>
              <th>起步套餐价格</th>
              <th>流量配额</th>
              <th>每 GB 成本</th>
              <th>倍率</th>
              <th>线路与协议</th>
              <th>节点地区</th>
              <th>设备与客户端</th>
              <th>入口</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="{ brand, metrics } in filteredRows" :key="brand.slug" :class="{ 'is-featured': brand.isFeatured }">
              <td>{{ String(brand.rank).padStart(2, '0') }}</td>
              <td>
                <a :href="`/brands/${brand.slug}/`" class="jc-t-brand">{{ brand.name }}</a>
              </td>
              <td>{{ metrics.priceText }}</td>
              <td>{{ metrics.trafficText }}</td>
              <td>{{ metrics.unitCostText }}</td>
              <td>{{ brand.trafficMultiplier.value }}</td>
              <td>{{ brand.lineType.value }}（{{ brand.protocols.value.join('/') }}）</td>
              <td>{{ brand.nodeRegions.value }}</td>
              <td class="jc-td-wrap">{{ brand.deviceLimit.value }}；{{ brand.clients.value.slice(0, 3).join('/') }}</td>
              <td>
                <a
                  :href="brand.registerUrl"
                  target="_blank"
                  rel="sponsored nofollow noopener noreferrer"
                  class="jc-t-cta"
                >
                  官方入口 ↗
                </a>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- 移动端套餐卡片视图 -->
      <div class="jc-mobile-cards jc-mobile-only jc-tabular">
        <article v-for="{ brand, metrics } in filteredRows" :key="`m-${brand.slug}`" :class="['jc-m-card', { 'is-featured': brand.isFeatured }]">
          <div class="jc-m-head">
            <a :href="`/brands/${brand.slug}/`" class="jc-t-brand">{{ String(brand.rank).padStart(2, '0') }} · {{ brand.name }}</a>
            <strong>{{ metrics.priceText }}</strong>
          </div>
          <ul class="jc-m-specs">
            <li><span>流量配额：</span>{{ metrics.trafficText }}（{{ metrics.unitCostText }}）</li>
            <li><span>流量倍率：</span>{{ brand.trafficMultiplier.value }}</li>
            <li><span>线路协议：</span>{{ brand.lineType.value }}（{{ brand.protocols.value.join('/') }}）</li>
            <li><span>地区设备：</span>{{ brand.nodeRegions.value }} · {{ brand.deviceLimit.value }}</li>
          </ul>
          <div class="jc-m-actions">
            <a :href="`/brands/${brand.slug}/`" class="jc-btn jc-btn-outline">品牌档案</a>
            <a :href="brand.registerUrl" target="_blank" rel="sponsored nofollow noopener noreferrer" class="jc-btn jc-btn-primary">官方入口 ↗</a>
          </div>
        </article>
      </div>
    </template>
  </section>
</template>

<style scoped>
.jc-comp-toolbar {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
}

.jc-tab-group {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.jc-tab-btn {
  min-height: 38px;
  padding: 6px 14px;
  border-radius: 8px;
  border: 1px solid var(--jc-border);
  background: var(--jc-surface);
  color: var(--jc-text-muted);
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
}

.jc-tab-btn.active {
  background: var(--jc-primary);
  color: #ffffff;
  border-color: var(--jc-primary);
}

.jc-comp-search {
  min-height: 38px;
  padding: 6px 12px;
  border-radius: 8px;
  border: 1px solid var(--jc-border);
  background: var(--jc-surface);
  color: var(--jc-text);
  font-size: 0.85rem;
  min-width: 210px;
}

.jc-select-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 14px;
}

.jc-select-label {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 0.83rem;
  color: var(--jc-text-muted);
}

.jc-select {
  min-height: 36px;
  padding: 4px 10px;
  border-radius: 8px;
  border: 1px solid var(--jc-border);
  background: var(--jc-surface);
  color: var(--jc-text);
  font-size: 0.83rem;
}

.jc-brand-picker {
  padding: 12px 14px;
  border-radius: 10px;
  background: var(--jc-surface);
  border: 1px solid var(--jc-border);
  margin-bottom: 16px;
}

.jc-picker-label {
  display: block;
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--jc-text-muted);
  margin-bottom: 8px;
}

.jc-picker-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.jc-chip {
  padding: 4px 10px;
  border-radius: 999px;
  border: 1px solid var(--jc-border);
  background: var(--jc-bg);
  color: var(--jc-text-muted);
  font-size: 0.78rem;
  cursor: pointer;
}

.jc-chip.selected {
  border-color: var(--jc-primary);
  background: rgba(37, 99, 235, 0.1);
  color: var(--jc-primary);
  font-weight: 600;
}

.jc-chip-reset {
  padding: 4px 10px;
  border-radius: 999px;
  border: 1px dashed var(--jc-border);
  background: transparent;
  color: var(--jc-text-muted);
  font-size: 0.78rem;
  cursor: pointer;
}

.jc-empty-comp {
  padding: 28px;
  text-align: center;
  border-radius: 12px;
  border: 1px dashed var(--jc-border);
  color: var(--jc-text-muted);
}

.jc-table-scroll {
  width: 100%;
  overflow-x: auto;
  border: 1px solid var(--jc-border);
  border-radius: 12px;
  background: var(--jc-surface);
}

.jc-comp-table {
  width: 100%;
  border-collapse: collapse;
  min-width: 980px;
  font-size: 0.83rem;
}

.jc-comp-table th,
.jc-comp-table td {
  padding: 11px 12px;
  text-align: left;
  border-bottom: 1px solid var(--jc-border);
}

.jc-comp-table th {
  background: var(--jc-bg);
  font-weight: 700;
  color: var(--jc-text);
  white-space: nowrap;
}

.jc-td-wrap {
  max-width: 210px;
  line-height: 1.4;
}

.jc-comp-table tr.is-featured {
  background: rgba(217, 119, 6, 0.05);
}

.jc-t-brand {
  font-weight: 700;
  color: var(--jc-text);
  text-decoration: none;
  white-space: nowrap;
}

.jc-t-brand:hover {
  color: var(--jc-primary);
}

.jc-t-cta {
  font-weight: 600;
  color: var(--jc-primary);
  text-decoration: none;
  white-space: nowrap;
}

.jc-mobile-only {
  display: none;
}

.jc-mobile-cards {
  display: none;
  flex-direction: column;
  gap: 12px;
}

.jc-m-card {
  padding: 14px;
  border-radius: 10px;
  background: var(--jc-surface);
  border: 1px solid var(--jc-border);
}

.jc-m-card.is-featured {
  border-color: rgba(217, 119, 6, 0.45);
}

.jc-m-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

.jc-m-specs {
  list-style: none;
  margin: 0 0 12px;
  padding: 0;
  font-size: 0.82rem;
  color: var(--jc-text-muted);
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.jc-m-specs span {
  font-weight: 600;
  color: var(--jc-text);
}

.jc-m-actions {
  display: flex;
  gap: 8px;
}

.jc-m-actions .jc-btn {
  flex: 1;
}

@media (max-width: 768px) {
  .jc-desktop-only {
    display: none;
  }
  .jc-mobile-only,
  .jc-mobile-cards {
    display: flex;
  }
}
</style>
