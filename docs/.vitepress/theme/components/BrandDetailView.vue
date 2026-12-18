<script setup lang="ts">
import { computed } from 'vue'
import { DATA_TYPE_LABELS, computeBrandCompleteness, getBrandBySlug } from '../../data/brands'

const props = defineProps<{ slug: string }>()
const brand = computed(() => getBrandBySlug(props.slug))
const completeness = computed(() => (brand.value ? computeBrandCompleteness(brand.value) : null))
</script>

<template>
  <div v-if="brand" class="jc-brand-detail">
    <!-- 01 品牌概览 -->
    <div class="jc-detail-hero">
      <div class="jc-detail-logo-wrap">
        <img :src="brand.logo" :alt="brand.name" width="64" height="64" class="jc-detail-logo" />
      </div>
      <div class="jc-detail-head-info">
        <div class="jc-detail-badges">
          <span class="jc-badge jc-badge-gold">编辑展示第 {{ String(brand.rank).padStart(2, '0') }} 位</span>
          <span v-if="brand.isFeatured" class="jc-badge jc-badge-verified">全站唯一主推</span>
          <span v-if="completeness" class="jc-badge jc-badge-muted">
            资料完整度 {{ completeness.verifiedCount }}/{{ completeness.totalCount }}（{{ completeness.percentage }}%）
          </span>
        </div>
        <p class="jc-detail-eng">英文名称：{{ brand.englishName.value }} · {{ brand.logoNote }}</p>
        <p class="jc-detail-tagline">{{ brand.tagline }}</p>
      </div>
      <div class="jc-detail-cta">
        <a
          class="jc-btn jc-btn-primary"
          :href="brand.registerUrl"
          target="_blank"
          rel="sponsored nofollow noopener noreferrer"
        >
          前往 {{ brand.name }} 注册入口 ↗
        </a>
      </div>
    </div>

    <div class="jc-detail-notice">
      <strong>资料来源与核验声明：</strong>本档案核验日期为 <strong>{{ brand.summary.verifiedAt }}</strong>。
      注册链接来源于<strong>用户提供初始推广入口</strong>（非官方归属背书）；尚未核验的支付网关细节标注为「待核验」，本站不虚构任何实测速度或延迟数值。
    </div>

    <!-- 02 品牌简介 & 03 品牌定位 & 04 产品特点 -->
    <h2>02—04 品牌简介、定位与核心特点</h2>
    <p>{{ brand.summary.value }}</p>
    <ul>
      <li><strong>品牌定位：</strong>{{ brand.positioning.value }}（状态：{{ DATA_TYPE_LABELS[brand.positioning.dataType] }}）</li>
      <li><strong>核心特点：</strong>{{ brand.tagline }}</li>
      <li><strong>优惠与活动说明：</strong>{{ brand.couponCode.value }}</li>
    </ul>

    <!-- 05 套餐价格 -->
    <h2>05 套餐价格明细</h2>
    <table class="jc-tabular">
      <thead>
        <tr>
          <th>套餐名称</th>
          <th>付费周期</th>
          <th>价格</th>
          <th>流量配额</th>
          <th>设备限制</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(plan, idx) in brand.plans" :key="`plan-${idx}`">
          <td>{{ plan.name }}</td>
          <td>{{ plan.cycle }}</td>
          <td>{{ plan.priceLabel }}</td>
          <td>{{ plan.trafficLabel }}</td>
          <td>{{ plan.devices }}</td>
        </tr>
      </tbody>
    </table>

    <!-- 06 流量规格 & 07 计费方式 & 08 流量倍率 -->
    <h2>06—08 流量规格、计费方式与倍率规则</h2>
    <table class="jc-tabular">
      <thead>
        <tr>
          <th>参数项目</th>
          <th>当前记录值</th>
          <th>数据状态</th>
          <th>来源说明</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>月付参考价格</td>
          <td>{{ brand.pricing.monthly.value }}</td>
          <td>{{ DATA_TYPE_LABELS[brand.pricing.monthly.dataType] }}</td>
          <td>{{ brand.pricing.monthly.source }}</td>
        </tr>
        <tr>
          <td>季付 / 年付 / 折算参考</td>
          <td>{{ brand.pricing.quarterly.value }} ｜ {{ brand.pricing.annual.value }} ｜ {{ brand.pricing.annualMonthlyAvg.value }}</td>
          <td>{{ DATA_TYPE_LABELS[brand.pricing.annual.dataType] }}</td>
          <td>{{ brand.pricing.annual.source }}</td>
        </tr>
        <tr>
          <td>一次性流量包</td>
          <td>{{ brand.pricing.oneTime.value }}</td>
          <td>{{ DATA_TYPE_LABELS[brand.pricing.oneTime.dataType] }}</td>
          <td>{{ brand.pricing.oneTime.source }}</td>
        </tr>
        <tr>
          <td>流量规格与重置周期</td>
          <td>{{ brand.monthlyTraffic.value }}（{{ brand.trafficResetCycle.value }}）</td>
          <td>{{ DATA_TYPE_LABELS[brand.monthlyTraffic.dataType] }}</td>
          <td>{{ brand.monthlyTraffic.source }}</td>
        </tr>
        <tr>
          <td>流量倍率</td>
          <td>{{ brand.trafficMultiplier.value }}</td>
          <td>{{ DATA_TYPE_LABELS[brand.trafficMultiplier.dataType] }}</td>
          <td>{{ brand.trafficMultiplier.source }}</td>
        </tr>
      </tbody>
    </table>

    <!-- 09 线路类型 & 10 协议类型 & 11 节点地区 & 12 客户端支持 & 13 AI & 14 流媒体 -->
    <h2>09—14 线路协议、节点地区与场景支持</h2>
    <ul>
      <li><strong>09 线路类型：</strong>{{ brand.lineType.value }}</li>
      <li><strong>10 协议类型：</strong>{{ brand.protocols.value.join('、') }}</li>
      <li><strong>11 节点地区与规模：</strong>{{ brand.nodeRegions.value }}（{{ brand.nodeCount.value }}）</li>
      <li><strong>12 客户端支持：</strong>{{ brand.clients.value.join('、') }} · {{ brand.deviceLimit.value }}</li>
      <li><strong>13 AI 使用情况：</strong>{{ brand.aiSupport.value }}</li>
      <li><strong>14 流媒体情况：</strong>{{ brand.streamingSupport.value }}</li>
      <li><strong>支付方式与退款政策：</strong>支付方式：{{ brand.paymentMethods.value }}（{{ DATA_TYPE_LABELS[brand.paymentMethods.dataType] }}）；退款政策：{{ brand.refundPolicy.value }}</li>
    </ul>

    <!-- 15 适用人群 & 16 优势分析 & 17 使用限制 & 18 购买注意事项 -->
    <h2>15—18 适用人群、优劣势与购买注意事项</h2>
    <p><strong>15 适用人群：</strong>{{ brand.bestFor }}</p>
    <ul>
      <li v-for="(p, idx) in brand.pros" :key="`pro-${idx}`"><strong>优势分析：</strong>{{ p }}</li>
      <li v-for="(c, idx) in brand.consAndLimits" :key="`con-${idx}`"><strong>使用限制：</strong>{{ c }}</li>
      <li v-for="(item, idx) in brand.cautions" :key="`caution-${idx}`"><strong>购买注意：</strong>{{ item }}</li>
    </ul>

    <!-- 19 注册入口 & 22 资料来源 & 23 最后核验时间 -->
    <h2>19 & 22—23 注册入口与资料核验信息</h2>
    <p>
      <strong>资料来源：</strong>{{ brand.summary.source }}（推广链接来源于用户提供初始入口）｜
      <strong>最后核验时间：</strong><span class="jc-tabular">{{ brand.summary.verifiedAt }}</span>
    </p>
    <div class="jc-detail-bottom-cta">
      <a
        class="jc-btn jc-btn-primary"
        :href="brand.registerUrl"
        target="_blank"
        rel="sponsored nofollow noopener noreferrer"
      >
        打开 {{ brand.name }} 注册入口（用户提供）↗
      </a>
      <a class="jc-btn jc-btn-outline" href="/comparison/">进入交互套餐对比</a>
      <a class="jc-btn jc-btn-outline" href="/tutorials/">查看客户端配置教程</a>
    </div>
  </div>
</template>

<style scoped>
.jc-detail-hero {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 18px;
  padding: 20px;
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
  margin: 16px 0 20px;
}

.jc-detail-logo-wrap {
  width: 68px;
  height: 68px;
  padding: 6px;
  border-radius: 12px;
  background: #f1f5f9;
  border: 1px solid var(--jc-border);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.jc-detail-logo {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.jc-detail-head-info {
  flex: 1 1 260px;
}

.jc-detail-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 6px;
}

.jc-detail-eng {
  margin: 0 0 4px;
  font-size: 0.85rem;
  color: var(--vp-c-text-2);
}

.jc-detail-tagline {
  margin: 0;
  font-size: 0.92rem;
  font-weight: 600;
  color: var(--vp-c-text-1);
}

.jc-detail-notice {
  padding: 12px 16px;
  border-radius: 8px;
  background: rgba(217, 119, 6, 0.08);
  border: 1px solid rgba(217, 119, 6, 0.25);
  font-size: 0.875rem;
  color: var(--vp-c-text-1);
  margin-bottom: 20px;
}

.jc-detail-bottom-cta {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin: 18px 0 12px;
}
</style>
