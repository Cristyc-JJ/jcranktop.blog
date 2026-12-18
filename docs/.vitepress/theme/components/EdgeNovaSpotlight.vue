<script setup lang="ts">
import { BRANDS } from '../../data/brands'

const brand = BRANDS[0]
</script>

<template>
  <section class="jc-section">
    <div class="jc-spotlight-card">
      <div class="jc-spotlight-head">
        <div class="jc-logo-box">
          <img :src="brand.logo" :alt="brand.name" width="56" height="56" />
        </div>
        <div class="jc-spotlight-titles">
          <div class="jc-spotlight-badges">
            <span class="jc-badge jc-badge-amber">NO.01 全站唯一重点推荐</span>
            <span class="jc-badge jc-badge-verified">核验日期：{{ brand.summary.verifiedAt }}</span>
          </div>
          <h2 class="jc-spotlight-title">{{ brand.name }}（{{ brand.englishName.value }}）</h2>
          <p class="jc-spotlight-pos">{{ brand.positioning.value }}</p>
        </div>
        <div class="jc-spotlight-cta">
          <a
            class="jc-btn jc-btn-amber"
            :href="brand.registerUrl"
            target="_blank"
            rel="sponsored nofollow noopener noreferrer"
          >
            前往边缘节点注册入口 ↗
          </a>
          <a class="jc-btn jc-btn-outline" :href="`/brands/${brand.slug}/`">
            品牌档案
          </a>
        </div>
      </div>

      <p class="jc-spotlight-desc">{{ brand.summary.value }}</p>

      <div class="jc-spec-grid jc-tabular">
        <div class="jc-spec-item">
          <span class="jc-spec-label">已核验套餐</span>
          <span class="jc-spec-val">{{ brand.pricing.monthly.value }}</span>
        </div>
        <div class="jc-spec-item">
          <span class="jc-spec-label">已核验线路</span>
          <span class="jc-spec-val">{{ brand.lineType.value }}</span>
        </div>
        <div class="jc-spec-item">
          <span class="jc-spec-label">节点与协议</span>
          <span class="jc-spec-val">{{ brand.nodeCount.value }}（{{ brand.protocols.value.join('/') }}）</span>
        </div>
        <div class="jc-spec-item">
          <span class="jc-spec-label">客户端与设备</span>
          <span class="jc-spec-val">{{ brand.clients.value.slice(0, 3).join(' / ') }} · {{ brand.deviceLimit.value }}</span>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.jc-spotlight-card {
  padding: 22px;
  border-radius: 12px;
  background: var(--jc-surface);
  border: 1.5px solid rgba(217, 119, 6, 0.45);
}

.jc-spotlight-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16px;
  margin-bottom: 14px;
}

.jc-logo-box {
  width: 60px;
  height: 60px;
  padding: 5px;
  border-radius: 10px;
  background: #f1f5f9;
  border: 1px solid var(--jc-border);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.jc-logo-box img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.jc-spotlight-titles {
  flex: 1 1 240px;
}

.jc-spotlight-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 4px;
}

.jc-spotlight-title {
  margin: 0 0 2px !important;
  padding: 0 !important;
  border: none !important;
  font-size: 1.25rem !important;
  font-weight: 700;
  color: var(--jc-text);
}

.jc-spotlight-pos {
  margin: 0;
  font-size: 0.85rem;
  color: var(--jc-text-muted);
}

.jc-spotlight-cta {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.jc-spotlight-desc {
  margin: 0 0 16px;
  font-size: 0.92rem;
  line-height: 1.68;
  color: var(--jc-text-muted);
}

.jc-spec-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
}

.jc-spec-item {
  padding: 10px 12px;
  border-radius: 8px;
  background: var(--jc-bg);
  border: 1px solid var(--jc-border);
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.jc-spec-label {
  font-size: 0.74rem;
  font-weight: 600;
  color: var(--jc-text-muted);
}

.jc-spec-val {
  font-size: 0.84rem;
  font-weight: 500;
  color: var(--jc-text);
  line-height: 1.45;
}

@media (max-width: 900px) {
  .jc-spec-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 560px) {
  .jc-spec-grid {
    grid-template-columns: 1fr;
  }
}
</style>
