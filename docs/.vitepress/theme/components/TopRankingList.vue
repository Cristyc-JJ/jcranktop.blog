<script setup lang="ts">
import { BRANDS, computeBrandCompleteness } from '../../data/brands'

const formatRank = (rank: number) => String(rank).padStart(2, '0')
</script>

<template>
  <section class="jc-section">
    <h2 class="jc-section-title">十二家机场排行榜</h2>
    <p class="jc-section-desc">
      以下 01—12 为站长指定的编辑展示顺序（边缘节点为唯一主推品牌），并非实测速度排名或客观性能评级。
      <a href="/about/methodology">查看排名方法说明 →</a>
    </p>

    <ol class="jc-rank-list">
      <li
        v-for="brand in BRANDS"
        :key="brand.slug"
        :class="['jc-rank-card', { 'is-featured': brand.isFeatured }]"
      >
        <div class="jc-card-top">
          <div class="jc-card-identity">
            <div class="jc-rank-num jc-tabular">{{ formatRank(brand.rank) }}</div>
            <div class="jc-rank-logo-wrap">
              <img :src="brand.logo" :alt="brand.name" width="48" height="48" class="jc-rank-logo" />
            </div>
            <div class="jc-card-titles">
              <div class="jc-rank-name-row">
                <a :href="`/brands/${brand.slug}/`" class="jc-rank-name">
                  {{ brand.name }}
                  <span class="jc-rank-eng">（{{ brand.englishName.value }}）</span>
                </a>
                <span v-if="brand.isFeatured" class="jc-badge jc-badge-amber">主推品牌</span>
                <span class="jc-badge jc-badge-verified">完整度 {{ computeBrandCompleteness(brand).percentage }}%</span>
              </div>
              <p class="jc-rank-pos">{{ brand.positioning.value }}</p>
            </div>
          </div>

          <div class="jc-rank-actions">
            <a class="jc-btn jc-btn-outline" :href="`/brands/${brand.slug}/`">
              品牌档案
            </a>
            <a
              :class="['jc-btn', brand.isFeatured ? 'jc-btn-amber' : 'jc-btn-primary']"
              :href="brand.registerUrl"
              target="_blank"
              rel="sponsored nofollow noopener noreferrer"
            >
              官方入口 ↗
            </a>
          </div>
        </div>

        <p class="jc-rank-summary">{{ brand.summary.value }}</p>

        <div class="jc-card-grid jc-tabular">
          <div class="jc-card-metric">
            <span class="jc-meta-label">套餐价格</span>
            <span class="jc-meta-val">{{ brand.pricing.monthly.value }}</span>
          </div>
          <div class="jc-card-metric">
            <span class="jc-meta-label">流量与倍率</span>
            <span class="jc-meta-val">{{ brand.monthlyTraffic.value }}（{{ brand.trafficMultiplier.value }}）</span>
          </div>
          <div class="jc-card-metric">
            <span class="jc-meta-label">线路与协议</span>
            <span class="jc-meta-val">{{ brand.lineType.value }} · {{ brand.protocols.value.join('/') }}</span>
          </div>
          <div class="jc-card-metric">
            <span class="jc-meta-label">节点地区与规模</span>
            <span class="jc-meta-val">{{ brand.nodeRegions.value }}（{{ brand.nodeCount.value }}）</span>
          </div>
          <div class="jc-card-metric">
            <span class="jc-meta-label">客户端支持</span>
            <span class="jc-meta-val">{{ brand.clients.value.join(' / ') }}</span>
          </div>
          <div class="jc-card-metric">
            <span class="jc-meta-label">资料核验状态</span>
            <span class="jc-meta-val">用户提供档案（核验日期 {{ brand.summary.verifiedAt }}）</span>
          </div>
        </div>
      </li>
    </ol>
  </section>
</template>

<style scoped>
.jc-rank-list {
  list-style: none !important;
  margin: 0 !important;
  padding: 0 !important;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.jc-rank-card {
  padding: 20px;
  border-radius: 12px;
  background: var(--jc-surface);
  border: 1px solid var(--jc-border);
}

.jc-rank-card.is-featured {
  border: 1.5px solid rgba(217, 119, 6, 0.45);
  background: linear-gradient(180deg, #fffdf7 0%, #ffffff 100%);
}

.jc-card-top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 14px;
  margin-bottom: 10px;
}

.jc-card-identity {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
}

.jc-rank-num {
  font-size: 1.35rem;
  font-weight: 800;
  color: var(--jc-text-muted);
  min-width: 32px;
  text-align: center;
  flex-shrink: 0;
}

.jc-rank-card.is-featured .jc-rank-num {
  color: var(--jc-amber);
}

.jc-rank-logo-wrap {
  width: 52px;
  height: 52px;
  padding: 4px;
  border-radius: 10px;
  background: #f1f5f9;
  border: 1px solid var(--jc-border);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.jc-rank-logo {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.jc-card-titles {
  min-width: 0;
}

.jc-rank-name-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-bottom: 2px;
}

.jc-rank-name {
  font-size: 1.08rem;
  font-weight: 700;
  color: var(--jc-text);
  text-decoration: none !important;
}

.jc-rank-name:hover {
  color: var(--jc-primary);
}

.jc-rank-eng {
  font-size: 0.85rem;
  font-weight: 500;
  color: var(--jc-text-muted);
}

.jc-rank-pos {
  margin: 0;
  font-size: 0.84rem;
  color: var(--jc-text-muted);
}

.jc-rank-actions {
  display: flex;
  gap: 8px;
  flex-shrink: 0;
}

.jc-rank-summary {
  margin: 0 0 12px;
  font-size: 0.9rem;
  color: var(--jc-text-muted);
  line-height: 1.65;
  max-width: none !important;
}

.jc-card-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
}

.jc-card-metric {
  padding: 9px 11px;
  border-radius: 8px;
  background: var(--jc-bg);
  border: 1px solid var(--jc-border);
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.jc-meta-label {
  font-size: 0.72rem;
  font-weight: 600;
  color: var(--jc-text-muted);
}

.jc-meta-val {
  font-size: 0.82rem;
  font-weight: 500;
  color: var(--jc-text);
  line-height: 1.4;
}

@media (max-width: 900px) {
  .jc-card-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .jc-card-top {
    flex-direction: column;
  }
  .jc-rank-actions {
    width: 100%;
  }
}

@media (max-width: 560px) {
  .jc-rank-card {
    padding: 16px;
  }
  .jc-card-grid {
    grid-template-columns: 1fr;
  }
  .jc-rank-actions {
    flex-wrap: wrap;
  }
  .jc-rank-actions .jc-btn {
    flex: 1 1 120px;
  }
}
</style>
