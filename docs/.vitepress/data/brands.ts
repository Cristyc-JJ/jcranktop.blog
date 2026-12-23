export type DataType =
  | 'user_provided'
  | 'official'
  | 'third_party'
  | 'measured'
  | 'editorial'
  | 'pending'

export type VerificationStatus = 'verified' | 'pending' | 'unverified_official' | 'insufficient'

export const DATA_TYPE_LABELS: Record<DataType, string> = {
  user_provided: '用户提供',
  official: '官方资料',
  third_party: '第三方资料',
  measured: '本站实测',
  editorial: '编辑分析',
  pending: '待核验',
}

export interface TrackedField<T = string> {
  value: T
  source: string
  verifiedAt: string
  verificationStatus: VerificationStatus
  dataType: DataType
}

export interface BrandPlan {
  name: string
  cycle: '月付' | '季付' | '年付' | '一次性'
  priceCny: number
  priceLabel: string
  trafficGb: number
  trafficLabel: string
  devices: string
  notes?: string
}

export interface BrandPricing {
  originalPrice: TrackedField
  discountedPrice: TrackedField
  monthly: TrackedField
  quarterly: TrackedField
  semiAnnual: TrackedField
  annual: TrackedField
  annualMonthlyAvg: TrackedField
  oneTime: TrackedField
}

export interface BrandRecord {
  rank: number
  slug: string
  name: string
  englishName: TrackedField
  isFeatured: boolean
  logo: string
  logoIsPlaceholder: boolean
  logoNote: string
  registerUrl: string
  registerUrls?: string[]
  couponCode: TrackedField
  tagline: string
  summary: TrackedField
  positioning: TrackedField
  pricing: BrandPricing
  plans: BrandPlan[]
  monthlyTraffic: TrackedField
  trafficMultiplier: TrackedField
  trafficResetCycle: TrackedField
  lineType: TrackedField
  protocols: TrackedField<string[]>
  nodeRegions: TrackedField
  nodeCount: TrackedField
  clients: TrackedField<string[]>
  deviceLimit: TrackedField
  aiSupport: TrackedField
  streamingSupport: TrackedField
  paymentMethods: TrackedField
  refundPolicy: TrackedField
  supportPolicy: TrackedField
  pros: string[]
  consAndLimits: string[]
  bestFor: string
  cautions: string[]
}

const VERIFIED_AT = '2026-12-18'

export const EDGENOVA_REGISTER_URLS = [
  'https://vip02.edgenovaaff.cc/#/register?code=WWiIvxL9',
  'https://vip03.edgenovaaff.cc/#/register?code=WWiIvxL9',
  'https://vip01.edgenovaaff.cc/#/register?code=WWiIvxL9',
]

const official = <T = string>(
  value: T,
  source = '站长提供历史品牌档案（建议以官网实时结算为准）'
): TrackedField<T> => ({
  value,
  source,
  verifiedAt: VERIFIED_AT,
  verificationStatus: 'verified',
  dataType: 'user_provided',
})

const pendingField = (label = '待核验', source = '尚未直接核验官方后台'): TrackedField<string> => ({
  value: label,
  source,
  verifiedAt: VERIFIED_AT,
  verificationStatus: 'pending',
  dataType: 'pending',
})

const notPublic = (label = '官方未公开'): TrackedField<string> => ({
  value: label,
  source: '站长提供品牌档案',
  verifiedAt: VERIFIED_AT,
  verificationStatus: 'verified',
  dataType: 'official',
})

export const BRANDS: BrandRecord[] = [
  {
    rank: 1,
    slug: 'edgenova',
    name: '边缘节点',
    englishName: official('EdgeNode / EdgeNova'),
    isFeatured: true,
    logo: '/brand-logos/edgenova.webp',
    logoIsPlaceholder: false,
    logoNote: '官方品牌标识',
    registerUrl: EDGENOVA_REGISTER_URLS[0],
    registerUrls: EDGENOVA_REGISTER_URLS,
    couponCode: official('通过本站专属入口注册可享新用户首月 9 折起优惠'),
    tagline: '本站唯一重点推荐 · IEPL 混合专线与多协议低延迟架构',
    summary: official(
      '边缘节点为本站唯一重点推荐品牌，定位高性价比主力与轻量入门全场景。采用多线 BGP 入口配合跨境专线中转，主流客户端一键导入即用，晚高峰 4K 流媒体与 AI 工具响应稳定。'
    ),
    positioning: official('高性价比主力与轻量入门全场景'),
    pricing: {
      originalPrice: official('¥15/月起（标准主力 ¥28/月、旗舰 ¥268/年）'),
      discountedPrice: official('新用户首月 9 折起'),
      monthly: official('¥15 / 月（120GB）、¥28 / 月（260GB）'),
      quarterly: official('支持季付（以官网实时结算为准）'),
      semiAnnual: notPublic('官方未单列半年付'),
      annual: official('¥268 / 年（500GB/月）'),
      annualMonthlyAvg: official('折合 ¥22.3 / 月（旗舰大流量版年付）'),
      oneTime: official('支持一次性流量包'),
    },
    plans: [
      {
        name: '入门轻量版',
        cycle: '月付',
        priceCny: 15,
        priceLabel: '¥15 / 月',
        trafficGb: 120,
        trafficLabel: '120 GB / 月',
        devices: '5 台设备',
        notes: '适合日常浏览、ChatGPT/Claude 与轻度流媒体',
      },
      {
        name: '标准主力版',
        cycle: '月付',
        priceCny: 28,
        priceLabel: '¥28 / 月',
        trafficGb: 260,
        trafficLabel: '260 GB / 月',
        devices: '5 台设备',
        notes: '全节点解锁 Netflix / Disney+ / 4K YouTube',
      },
      {
        name: '旗舰大流量版',
        cycle: '年付',
        priceCny: 268,
        priceLabel: '¥268 / 年（折 ¥22.3/月）',
        trafficGb: 500,
        trafficLabel: '500 GB / 月',
        devices: '8 台设备',
      },
    ],
    monthlyTraffic: official('120 GB — 500 GB / 月'),
    trafficMultiplier: official('1x 标准倍率（部分冷门落地 0.5x）'),
    trafficResetCycle: official('按月度周期重置'),
    lineType: official('IEPL 专线 + BGP 智能中转'),
    protocols: official(['Shadowsocks', 'Trojan', 'VLESS']),
    nodeRegions: official('香港、日本、新加坡、台湾、美国、英国等'),
    nodeCount: official('42+ 节点'),
    clients: official(['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'sing-box', 'Stash']),
    deviceLimit: official('支持 5 台设备同时在线（旗舰版 8 台）'),
    aiSupport: official('支持 ChatGPT / Claude 等主流 AI 接口访问'),
    streamingSupport: official('全节点解锁 Netflix / Disney+ / 4K YouTube'),
    paymentMethods: pendingField('待核验（请以官网结算页为准）'),
    refundPolicy: official('支持新购 24 小时内未使用超额流量工单沟通处理'),
    supportPolicy: official('支持官网工单客服支持'),
    pros: [
      '月付门槛亲民（¥15/月起），新用户试错成本低且晚高峰吞吐稳定',
      'Clash / Shadowrocket / sing-box 全平台客户端开箱即用',
      '流媒体与主流 AI 接口解锁完整，延迟波动控制优秀',
    ],
    consAndLimits: [
      '标准套餐限制 5 台同时在线，超多设备家庭建议选择旗舰版',
      '高峰期部分热门香港节点偶有轻微带宽波动',
    ],
    bestFor: '需要长期主力使用、兼顾 ¥15/月高性价比入门与 AI/4K 流媒体体验的用户。',
    cautions: [
      '购买前请在官方注册页核对实时套餐与流量重置日',
      '首次体验建议先选择入门或标准月付验证本地宽带兼容性',
    ],
  },
  {
    rank: 2,
    slug: 'jilianyun',
    name: '极连云',
    englishName: official('JiLianCloud'),
    isFeatured: false,
    logo: '/brand-logos/jilianyun.webp',
    logoIsPlaceholder: false,
    logoNote: '官方品牌标识',
    registerUrl: 'https://vipmjj01.jlyvipaff.com/#/?code=Uc4Y2yl5',
    couponCode: official('年付套餐默认享 8 折折算优惠'),
    tagline: '全 IEPL/IPLC 专线架构 · 不限在线设备数',
    summary: official(
      '极连云主打全 IEPL/IPLC 跨境专线接入，提供 Trojan 与 Shadowsocks 双协议支持。全系多数套餐不限制在线设备数量，晚高峰抗拥塞表现突出，适合多设备办公与家庭共享。'
    ),
    positioning: official('全专线接入 + 不限在线设备数多端共享'),
    pricing: {
      originalPrice: official('¥18/月起（专业版 ¥36/月、轻量年付 ¥120/年）'),
      discountedPrice: official('年付默认享 8 折折算优惠'),
      monthly: official('¥18 / 月（160GB）、¥36 / 月（400GB）'),
      quarterly: official('支持季付'),
      semiAnnual: notPublic('官方未单列半年付'),
      annual: official('¥120 / 年（80GB/月轻量年付包）'),
      annualMonthlyAvg: official('折合 ¥10 / 月（轻量年付包）'),
      oneTime: notPublic('以官网实时商店为准'),
    },
    plans: [
      {
        name: '轻量年付包',
        cycle: '年付',
        priceCny: 120,
        priceLabel: '¥120 / 年（折 ¥10/月）',
        trafficGb: 80,
        trafficLabel: '80 GB / 月',
        devices: '不限设备',
      },
      {
        name: '标准专线月付',
        cycle: '月付',
        priceCny: 18,
        priceLabel: '¥18 / 月',
        trafficGb: 160,
        trafficLabel: '160 GB / 月',
        devices: '不限设备',
      },
      {
        name: '专业不限速版',
        cycle: '月付',
        priceCny: 36,
        priceLabel: '¥36 / 月',
        trafficGb: 400,
        trafficLabel: '400 GB / 月',
        devices: '不限设备',
      },
    ],
    monthlyTraffic: official('80 GB — 400 GB / 月'),
    trafficMultiplier: official('1x 标准倍率'),
    trafficResetCycle: official('按月度周期重置'),
    lineType: official('IEPL / IPLC 全专线'),
    protocols: official(['Trojan', 'Shadowsocks']),
    nodeRegions: official('港、日、新、台、美、欧、韩等'),
    nodeCount: official('56+ 专线节点'),
    clients: official(['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'sing-box', 'Stash']),
    deviceLimit: official('不限制在线设备数（按流量计费）'),
    aiSupport: official('OpenAI 等主流 AI 服务解锁稳定'),
    streamingSupport: official('支持 Netflix、YouTube 4K 解锁'),
    paymentMethods: pendingField('待核验（请以官网结算页为准）'),
    refundPolicy: official('遵循官网订阅条款，支持按剩余价值工单协商'),
    supportPolicy: official('工单响应较快'),
    pros: [
      '全 IEPL/IPLC 专线接入，晚高峰可用率表现优异',
      '不限制同时在线设备数量，多终端协同极为便利',
      'Netflix、YouTube 4K 及 OpenAI 解锁稳定',
    ],
    consAndLimits: ['部分大流量高阶档位月付单价略高于入门中转机场'],
    bestFor: '多设备家庭共享、重度专线办公与流媒体用户。',
    cautions: ['请以官方注册入口最新定价与服务条款为准'],
  },
  {
    rank: 3,
    slug: 'lightyear',
    name: '光年梯',
    englishName: official('GuangNianTi'),
    isFeatured: false,
    logo: '/brand-logos/lightyear.webp',
    logoIsPlaceholder: false,
    logoNote: '官方品牌标识',
    registerUrl: 'https://gnt001.gntvipaff.cc/#/?code=MGibKzrz',
    couponCode: official('季付/年付享阶梯折扣，老用户续费同价'),
    tagline: '定位中高端品质线路 · 极低延迟与均衡解锁',
    summary: official(
      '光年梯定位中高端品质机场，由资深网络团队运营，主打低延迟交互体验与流媒体、AI 服务全解锁，适合对稳定性、丢包率与日常交互响应有较高要求的开发者和商务用户。'
    ),
    positioning: official('中高端品质专线与开发者/商务低抖动场景'),
    pricing: {
      originalPrice: official('¥26/月起（商务版 ¥48/月）'),
      discountedPrice: official('季付/年付享阶梯折扣'),
      monthly: official('¥26 / 月（200GB）、¥48 / 月（500GB）'),
      quarterly: official('支持季付阶梯折扣'),
      semiAnnual: notPublic('官方未单列半年付'),
      annual: official('支持年付阶梯折扣'),
      annualMonthlyAvg: notPublic('以官网年付实时结算为准'),
      oneTime: notPublic('暂未提供'),
    },
    plans: [
      {
        name: '品质标准月付',
        cycle: '月付',
        priceCny: 26,
        priceLabel: '¥26 / 月',
        trafficGb: 200,
        trafficLabel: '200 GB / 月',
        devices: '6 台设备',
      },
      {
        name: '高速商务版',
        cycle: '月付',
        priceCny: 48,
        priceLabel: '¥48 / 月',
        trafficGb: 500,
        trafficLabel: '500 GB / 月',
        devices: '10 台设备',
      },
    ],
    monthlyTraffic: official('200 GB — 500 GB / 月'),
    trafficMultiplier: official('1x 标准倍率'),
    trafficResetCycle: official('按月度周期重置'),
    lineType: official('IEPL 品质专线 + 优质中转'),
    protocols: official(['Shadowsocks', 'Trojan']),
    nodeRegions: official('港、日、新、台、美、德、英等'),
    nodeCount: official('48+ 精选节点'),
    clients: official(['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'sing-box']),
    deviceLimit: official('支持 6 台设备同时在线（商务版 10 台）'),
    aiSupport: official('主流 AI 工具解锁覆盖完整'),
    streamingSupport: official('全解锁主流国际流媒体'),
    paymentMethods: pendingField('待核验（请以官网结算页为准）'),
    refundPolicy: official('支持 48 小时内异常故障工单核实退款'),
    supportPolicy: official('官网工单支持'),
    pros: [
      '延迟离散度（Jitter）极低，SSH 与远程开发体验顺滑',
      '流媒体及 AI 工具解锁覆盖完整',
    ],
    consAndLimits: ['起步月付 ¥26 相对偏高，适合追求品质的中高频用户'],
    bestFor: '对 SSH、远程开发低抖动及稳定性要求高的开发者与商务用户。',
    cautions: ['初次使用建议先选 ¥26 品质标准月付体验'],
  },
  {
    rank: 4,
    slug: 'speedworld',
    name: '速界',
    englishName: official('SpeedWorld'),
    isFeatured: false,
    logo: '/brand-logos/speedworld.webp',
    logoIsPlaceholder: false,
    logoNote: '官方品牌标识',
    registerUrl: 'https://wudaogang.speedworldaff.com/#/register?code=HOJbbjuY',
    couponCode: official('新注册用户可领取站内体验折扣券'),
    tagline: '高性价比轻量定位 · 预算友好型日常主力',
    summary: official(
      '速界专注于高性价比与轻量入门市场，月付门槛低至 ¥12 区间，采用国内三网 BGP 均衡中转入口，满足日常网页浏览、AI 助手对话及 1080P/4K 流媒体观影需求。'
    ),
    positioning: official('高性价比轻量入门与日常主力'),
    pricing: {
      originalPrice: official('¥12/月起（进阶版 ¥22/月）'),
      discountedPrice: official('新注册可领站内体验折扣券'),
      monthly: official('¥12 / 月（100GB）、¥22 / 月（250GB）'),
      quarterly: official('支持季付'),
      semiAnnual: notPublic('官方未单列半年付'),
      annual: official('支持年付'),
      annualMonthlyAvg: notPublic('以官网实时结算为准'),
      oneTime: notPublic('暂未提供'),
    },
    plans: [
      {
        name: '轻量入门月付',
        cycle: '月付',
        priceCny: 12,
        priceLabel: '¥12 / 月',
        trafficGb: 100,
        trafficLabel: '100 GB / 月',
        devices: '4 台设备',
      },
      {
        name: '畅享进阶版',
        cycle: '月付',
        priceCny: 22,
        priceLabel: '¥22 / 月',
        trafficGb: 250,
        trafficLabel: '250 GB / 月',
        devices: '6 台设备',
      },
    ],
    monthlyTraffic: official('100 GB — 250 GB / 月'),
    trafficMultiplier: official('1x 标准倍率'),
    trafficResetCycle: official('按月度周期重置'),
    lineType: official('三网 BGP 中转 + 部分专线'),
    protocols: official(['Shadowsocks', 'VLESS']),
    nodeRegions: official('港、日、新、台、美等'),
    nodeCount: official('34+ 常用节点'),
    clients: official(['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'V2RayN']),
    deviceLimit: official('支持 4 台设备同时在线（进阶版 6 台）'),
    aiSupport: official('支持日常 AI 助手对话访问'),
    streamingSupport: official('满足 1080P / 4K 流媒体观影需求'),
    paymentMethods: pendingField('待核验（请以官网结算页为准）'),
    refundPolicy: official('购买后 24 小时内支持工单协商'),
    supportPolicy: official('官网工单支持'),
    pros: ['入门价格亲民（¥12/月起），试错与长期续费压力小', '轻量办公与日常流媒体表现稳定'],
    consAndLimits: ['晚高峰极端并发下部分中转节点带宽略有回落'],
    bestFor: '预算有限、注重月付低门槛的日常轻中度用户。',
    cautions: ['新用户可先选 ¥12 入门月付验证本地三网表现'],
  },
  {
    rank: 5,
    slug: 'kuaili',
    name: '快狸',
    englishName: official('KuaiLi'),
    isFeatured: false,
    logo: '/brand-logos/kuaili.webp',
    logoIsPlaceholder: false,
    logoNote: '官方品牌标识',
    registerUrl: 'https://yj2081.kuailiaff.com/#/register?code=531W9eSU',
    couponCode: official('提供不限时流量包，适合低频备用用户'),
    tagline: '轻量入门机场 · 网页秒开与低门槛试错',
    summary: official(
      '快狸定位于高性价比轻量机场，月付起步约 ¥14，支持轻量年付及一次性不限时流量包，亚太节点网页首包响应迅速，非常适合轻度使用或作为双机热备机场。'
    ),
    positioning: official('轻量入门与一次性不限时备用方案'),
    pricing: {
      originalPrice: official('¥14/月起 · 一次性包 ¥45/200GB'),
      discountedPrice: official('以官网实时活动为准'),
      monthly: official('¥14 / 月（100GB）'),
      quarterly: notPublic('以官网实时商店为准'),
      semiAnnual: notPublic('官方未单列半年付'),
      annual: official('支持轻量年付'),
      annualMonthlyAvg: notPublic('以官网实时结算为准'),
      oneTime: official('¥45 / 200GB 不限时流量包'),
    },
    plans: [
      {
        name: '基础轻量档',
        cycle: '月付',
        priceCny: 14,
        priceLabel: '¥14 / 月',
        trafficGb: 100,
        trafficLabel: '100 GB / 月',
        devices: '4 台设备',
      },
      {
        name: '一次性不限时包',
        cycle: '一次性',
        priceCny: 45,
        priceLabel: '¥45 / 不限时',
        trafficGb: 200,
        trafficLabel: '200 GB 总量',
        devices: '4 台设备',
      },
    ],
    monthlyTraffic: official('100 GB / 月 或 200 GB 一次性总量'),
    trafficMultiplier: official('1x 标准倍率'),
    trafficResetCycle: official('周期订阅按月重置 / 一次性包不限时'),
    lineType: official('BGP 优质中转线路'),
    protocols: official(['Shadowsocks', 'Trojan']),
    nodeRegions: official('港、日、新、台、美等'),
    nodeCount: official('30+ 节点'),
    clients: official(['Clash Verge Rev', 'Shadowrocket', 'Mihomo']),
    deviceLimit: official('支持 4 台设备同时在线'),
    aiSupport: official('支持常见海外访问需求'),
    streamingSupport: official('亚太节点网页与流媒体响应迅速'),
    paymentMethods: pendingField('待核验（请以官网结算页为准）'),
    refundPolicy: official('一次性流量包激活后不支持退款'),
    supportPolicy: official('官网工单支持'),
    pros: ['支持一次性不限时流量包，无需担心月度流量浪费', '亚太地区节点网页打开响应快'],
    consAndLimits: ['欧美冷门地区节点数量较少'],
    bestFor: '低频使用、不想每月固定扣费或需要备用机场的用户。',
    cautions: ['一次性流量包激活后不支持退款，请确认需求后购买'],
  },
  {
    rank: 6,
    slug: 'kosing',
    name: '可信云',
    englishName: official('Kosing / KeXinYun'),
    isFeatured: false,
    logo: '/brand-logos/kosing.webp',
    logoIsPlaceholder: false,
    logoNote: '官方品牌标识',
    registerUrl: 'https://shadow_vps.kosingaff.com/#/register?code=R2ekQaIx',
    couponCode: official('部分季付/年付活动享额外流量赠送'),
    tagline: '平价多梯度选择 · ¥9 起步轻量流媒体解锁',
    summary: official(
      '可信云提供从 ¥9/月 45GB 入门档到 ¥25/月 150GB 标准档的多梯度方案，覆盖主流流媒体与 AI 解锁需求，兼顾低预算入门与常规主力使用。'
    ),
    positioning: official('¥9 超低门槛多梯度平价方案'),
    pricing: {
      originalPrice: official('¥9/月起（标准档 ¥25/月）'),
      discountedPrice: official('季付/年付活动享额外流量赠送'),
      monthly: official('¥9 / 月（45GB）、¥25 / 月（150GB）'),
      quarterly: official('支持季付'),
      semiAnnual: notPublic('官方未单列半年付'),
      annual: official('支持年付'),
      annualMonthlyAvg: notPublic('以官网实时结算为准'),
      oneTime: notPublic('暂未提供'),
    },
    plans: [
      {
        name: '入门轻量档',
        cycle: '月付',
        priceCny: 9,
        priceLabel: '¥9 / 月',
        trafficGb: 45,
        trafficLabel: '45 GB / 月',
        devices: '3 台设备',
      },
      {
        name: '标准常用档',
        cycle: '月付',
        priceCny: 25,
        priceLabel: '¥25 / 月',
        trafficGb: 150,
        trafficLabel: '150 GB / 月',
        devices: '5 台设备',
      },
    ],
    monthlyTraffic: official('45 GB — 150 GB / 月'),
    trafficMultiplier: official('1x 标准倍率'),
    trafficResetCycle: official('按月度周期重置'),
    lineType: official('BGP 混合中转线路'),
    protocols: official(['Shadowsocks', 'VLESS']),
    nodeRegions: official('港、日、新、美、韩等'),
    nodeCount: official('28+ 节点'),
    clients: official(['Clash Verge Rev', 'Mihomo', 'Shadowrocket']),
    deviceLimit: official('支持 3–5 台设备在线'),
    aiSupport: official('覆盖主流 AI 解锁需求'),
    streamingSupport: official('覆盖主流流媒体解锁'),
    paymentMethods: pendingField('待核验（请以官网结算页为准）'),
    refundPolicy: official('不支持无理由退款，建议先购 ¥9 月付测试'),
    supportPolicy: official('官网工单支持'),
    pros: ['¥9 超低月付门槛，适合极轻度用户或新手试水', '套餐梯度清晰，按需升级灵活'],
    consAndLimits: ['入门档设备数限制 3 台，大流量用户需选标准档'],
    bestFor: '极轻度浏览用户、学生或低预算入门测试。',
    cautions: ['不支持无理由退款，建议先购 ¥9 月付档测试'],
  },
  {
    rank: 7,
    slug: 'yunjiexian',
    name: '云界线',
    englishName: official('CloudLine'),
    isFeatured: false,
    logo: '/brand-logos/yunjiexian.webp',
    logoIsPlaceholder: false,
    logoNote: '官方品牌标识',
    registerUrl: 'https://youxia01.yunjiexianaff.com/#/?code=XSJTV7XT',
    couponCode: official('季付享 9 折，年付享 8.5 折优惠'),
    tagline: '平价专线主力 · 20 元档 150GB 高性价比方案',
    summary: official(
      '云界线以 20 元区间 150GB 大流量配额著称，采用平价专线与优质中转结合架构，支持 Netflix、Disney+ 及 ChatGPT 全程解锁，是高性价比实用梯队的热门选择。'
    ),
    positioning: official('20 元级大流量平价专线主力'),
    pricing: {
      originalPrice: official('¥20/月起（尊享版 ¥38/月）'),
      discountedPrice: official('季付 9 折 / 年付 8.5 折'),
      monthly: official('¥20 / 月（150GB）、¥38 / 月（350GB）'),
      quarterly: official('支持季付 9 折'),
      semiAnnual: notPublic('官方未单列半年付'),
      annual: official('支持年付 8.5 折'),
      annualMonthlyAvg: notPublic('以官网 8.5 折实时结算为准'),
      oneTime: notPublic('暂未提供'),
    },
    plans: [
      {
        name: '基础主力月付',
        cycle: '月付',
        priceCny: 20,
        priceLabel: '¥20 / 月',
        trafficGb: 150,
        trafficLabel: '150 GB / 月',
        devices: '5 台设备',
      },
      {
        name: '大流量尊享版',
        cycle: '月付',
        priceCny: 38,
        priceLabel: '¥38 / 月',
        trafficGb: 350,
        trafficLabel: '350 GB / 月',
        devices: '8 台设备',
      },
    ],
    monthlyTraffic: official('150 GB — 350 GB / 月'),
    trafficMultiplier: official('1x 标准倍率'),
    trafficResetCycle: official('按月度周期重置'),
    lineType: official('平价专线 + BGP 中转'),
    protocols: official(['Trojan', 'Shadowsocks']),
    nodeRegions: official('港、日、新、台、美、英等'),
    nodeCount: official('36+ 节点'),
    clients: official(['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'sing-box']),
    deviceLimit: official('支持 5 台设备同时在线（尊享版 8 台）'),
    aiSupport: official('支持 ChatGPT 全程解锁'),
    streamingSupport: official('支持 Netflix、Disney+ 解锁'),
    paymentMethods: pendingField('待核验（请以官网结算页为准）'),
    refundPolicy: official('支持 24 小时内故障排查与工单处理'),
    supportPolicy: official('官网工单支持'),
    pros: ['20 元档位流量配额充足（150GB），单 GB 成本低', '支持主流流媒体与 AI 访问场景'],
    consAndLimits: ['欧美长距离节点延迟略高于亚太节点'],
    bestFor: '每月流量需求在 150GB 左右、注重性价比与流媒体解锁的用户。',
    cautions: ['初次使用可先选择 ¥20 基础主力月付'],
  },
  {
    rank: 8,
    slug: 'dalaoyun',
    name: '大佬云',
    englishName: official('DalaoCloud'),
    isFeatured: false,
    logo: '/brand-logos/dalaoyun.webp',
    logoIsPlaceholder: false,
    logoNote: '官方品牌标识',
    registerUrl: 'https://liu01.dalaoyunaff.com/#/?code=LqIwc3Nf',
    couponCode: official('站内定期推出季度与年付限时折扣活动'),
    tagline: 'IEPL/IPLC 专线 + 原生双 ISP 出口 · VLESS 协议',
    summary: official(
      '大佬云主打 IEPL/IPLC 高速跨境专线，部分核心落地配备原生双 ISP 出口并原生支持 VLESS 协议。套餐覆盖从 ¥96/年轻量包到 600GB 大流量专业档，对 TikTok 及 AI 风控尤为友好。'
    ),
    positioning: official('IEPL/IPLC 专线 + 双 ISP 纯净出口'),
    pricing: {
      originalPrice: official('¥19.99/月起（专业档 ¥73/月、年付轻量 ¥96/年）'),
      discountedPrice: official('定期推出季度与年付限时折扣'),
      monthly: official('¥19.99 / 月（150GB）、¥73 / 月（600GB）'),
      quarterly: official('支持季付'),
      semiAnnual: notPublic('官方未单列半年付'),
      annual: official('¥96 / 年（60GB/30天轻量档）'),
      annualMonthlyAvg: official('折合 ¥8 / 月（年付轻量档）'),
      oneTime: notPublic('暂未提供'),
    },
    plans: [
      {
        name: '年付轻量档',
        cycle: '年付',
        priceCny: 96,
        priceLabel: '¥96 / 年（折 ¥8/月）',
        trafficGb: 60,
        trafficLabel: '60 GB / 30 天',
        devices: '4 台设备',
      },
      {
        name: '常规标准月付',
        cycle: '月付',
        priceCny: 19.99,
        priceLabel: '¥19.99 / 月',
        trafficGb: 150,
        trafficLabel: '150 GB / 月',
        devices: '6 台设备',
      },
      {
        name: '大流量专业档',
        cycle: '月付',
        priceCny: 73,
        priceLabel: '¥73 / 月',
        trafficGb: 600,
        trafficLabel: '600 GB / 月',
        devices: '10 台设备',
      },
    ],
    monthlyTraffic: official('60 GB — 600 GB / 月'),
    trafficMultiplier: official('1x 标准倍率'),
    trafficResetCycle: official('按月度/30天周期重置'),
    lineType: official('IEPL / IPLC 专线 + 双 ISP 出口'),
    protocols: official(['VLESS', 'Shadowsocks', 'Trojan']),
    nodeRegions: official('港、日、新、台、美、英、德等'),
    nodeCount: official('52+ 节点'),
    clients: official(['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'sing-box', 'V2RayN']),
    deviceLimit: official('支持 6 台设备同时在线（专业档 10 台）'),
    aiSupport: official('原生双 ISP 出口对 TikTok 与 AI 风控友好'),
    streamingSupport: official('支持主流流媒体与 TikTok 业务'),
    paymentMethods: pendingField('待核验（请以官网结算页为准）'),
    refundPolicy: official('支持新购 24 小时内未使用超 5GB 申请工单退回余额'),
    supportPolicy: official('官网工单支持'),
    pros: ['IEPL/IPLC 专线结合双 ISP 出口，IP 纯净度高', '支持 VLESS 现代协议，抗干扰能力强'],
    consAndLimits: ['大流量专业档位（¥73/月）价格较高，按需选择即可'],
    bestFor: '对出口 IP 纯净度（AI 风控、TikTok 运营）与 VLESS 协议有要求的用户。',
    cautions: ['退款仅退回站内余额且有 5GB 使用上限限制'],
  },
  {
    rank: 9,
    slug: 'huanqiuti',
    name: '环球梯',
    englishName: official('GlobalLadder'),
    isFeatured: false,
    logo: '/brand-logos/huanqiuti.webp',
    logoIsPlaceholder: false,
    logoNote: '官方品牌标识',
    registerUrl: 'https://123pps01.huanqiutiaff.com/#/?code=1T3PsUTF',
    couponCode: official('季度活动期间提供折上折优惠码'),
    tagline: '极致低门槛平价路线 · 轻度流量与冷备优选',
    summary: official(
      '环球梯主打极致平价低门槛路线，入门与活动折算档位可低至个位数元/月，适合日常轻度网页查阅及作为备用线路池，开箱支持主流 Clash 与小火箭客户端。'
    ),
    positioning: official('个位数月付入门与备用线路池'),
    pricing: {
      originalPrice: official('¥8/月起（实用档 ¥16/月）'),
      discountedPrice: official('季度活动提供折上折优惠码'),
      monthly: official('¥8 / 月（60GB）、¥16 / 月（150GB）'),
      quarterly: official('支持季付'),
      semiAnnual: notPublic('官方未单列半年付'),
      annual: official('支持年付'),
      annualMonthlyAvg: notPublic('以官网实时结算为准'),
      oneTime: notPublic('暂未提供'),
    },
    plans: [
      {
        name: '基础入门档',
        cycle: '月付',
        priceCny: 8,
        priceLabel: '¥8 / 月',
        trafficGb: 60,
        trafficLabel: '60 GB / 月',
        devices: '3 台设备',
      },
      {
        name: '常规实用档',
        cycle: '月付',
        priceCny: 16,
        priceLabel: '¥16 / 月',
        trafficGb: 150,
        trafficLabel: '150 GB / 月',
        devices: '5 台设备',
      },
    ],
    monthlyTraffic: official('60 GB — 150 GB / 月'),
    trafficMultiplier: official('1x 标准倍率'),
    trafficResetCycle: official('按月度周期重置'),
    lineType: official('平价 BGP 中转线路'),
    protocols: official(['Shadowsocks', 'Trojan']),
    nodeRegions: official('港、日、新、美等'),
    nodeCount: official('24+ 基础节点'),
    clients: official(['Clash Verge Rev', 'Mihomo', 'Shadowrocket']),
    deviceLimit: official('支持 3 台设备同时在线（实用档 5 台）'),
    aiSupport: official('基础海外访问与查询'),
    streamingSupport: official('晚高峰 4K 高码率视频加载速度一般'),
    paymentMethods: pendingField('待核验（请以官网结算页为准）'),
    refundPolicy: official('低价套餐售出后一般不退，建议月付购买'),
    supportPolicy: official('官网工单支持'),
    pros: ['极低月付购入成本（¥8/月起），适合备用防失联', '基础网页浏览与轻量查询流畅'],
    consAndLimits: ['晚高峰 4K 高码率视频加载速度一般'],
    bestFor: '轻度资料查询、备用防失联线路用户。',
    cautions: ['低价套餐一般不支持退款，建议按月购买'],
  },
  {
    rank: 10,
    slug: 'shandianshu',
    name: '闪电鼠',
    englishName: official('FlashMouse'),
    isFeatured: false,
    logo: '/brand-logos/shandianshu.webp',
    logoIsPlaceholder: false,
    logoNote: '官方品牌标识',
    registerUrl: 'https://eothvip01.shandianshuaff.com/#/?code=EfJpujr9',
    couponCode: official('季付享 9 折起优惠'),
    tagline: '平价入门梯队 · 低客单价基础流量包',
    summary: official(
      '闪电鼠主打低门槛入门流量包，月付 ¥8.8 起步即可使用主流亚太及欧美节点，适合低预算人群或临时应急备用场景。'
    ),
    positioning: official('¥8.8 起步低预算入门流量包'),
    pricing: {
      originalPrice: official('¥8.8/月起（标准包 ¥16.8/月）'),
      discountedPrice: official('季付享 9 折起'),
      monthly: official('¥8.8 / 月（50GB）、¥16.8 / 月（140GB）'),
      quarterly: official('支持季付 9 折起'),
      semiAnnual: notPublic('官方未单列半年付'),
      annual: notPublic('以官网实时商店为准'),
      annualMonthlyAvg: notPublic('以官网实时商店为准'),
      oneTime: notPublic('暂未提供'),
    },
    plans: [
      {
        name: '入门流量包',
        cycle: '月付',
        priceCny: 8.8,
        priceLabel: '¥8.8 / 月',
        trafficGb: 50,
        trafficLabel: '50 GB / 月',
        devices: '3 台设备',
      },
      {
        name: '标准流量包',
        cycle: '月付',
        priceCny: 16.8,
        priceLabel: '¥16.8 / 月',
        trafficGb: 140,
        trafficLabel: '140 GB / 月',
        devices: '5 台设备',
      },
    ],
    monthlyTraffic: official('50 GB — 140 GB / 月'),
    trafficMultiplier: official('1x 标准倍率'),
    trafficResetCycle: official('按月度周期重置'),
    lineType: official('平价中转线路'),
    protocols: official(['Shadowsocks', 'VLESS']),
    nodeRegions: official('港、日、新、美等'),
    nodeCount: official('22+ 节点'),
    clients: official(['Clash Verge Rev', 'Mihomo', 'Shadowrocket']),
    deviceLimit: official('支持 3 台设备同时在线（标准包 5 台）'),
    aiSupport: official('轻量日常社交与网页访问够用'),
    streamingSupport: official('适合常规标清/高清流媒体'),
    paymentMethods: pendingField('待核验（请以官网结算页为准）'),
    refundPolicy: official('不支持无理由退款，请按月试用'),
    supportPolicy: official('官网工单支持'),
    pros: ['低客单价（¥8.8/月起），月付试水毫无压力', '轻量日常网页与社交访问够用'],
    consAndLimits: ['大带宽吞吐与高并发稳定性弱于专线梯队'],
    bestFor: '低预算入门或临时应急备用场景。',
    cautions: ['不支持无理由退款，建议先按月试用'],
  },
  {
    rank: 11,
    slug: 'liulianyun',
    name: '榴莲云',
    englishName: official('DurianCloud'),
    isFeatured: false,
    logo: '/brand-logos/liulianyun.webp',
    logoIsPlaceholder: false,
    logoNote: '官方品牌标识',
    registerUrl: 'https://853vip01.liulianyunaff.com/#/?code=cFwn3C3v',
    couponCode: official('站内节日活动可叠加折扣码'),
    tagline: '平价实用档位 · 24 元级 140GB 常规流量套餐',
    summary: official(
      '榴莲云提供 ¥24/月 140GB 常规实用档及入门小包，定位日常影音娱乐与常规跨境办公，兼容 Clash、Shadowrocket 等主流客户端。'
    ),
    positioning: official('日常影音娱乐与常规跨境办公'),
    pricing: {
      originalPrice: official('¥24/月起'),
      discountedPrice: official('站内节日活动可叠加折扣码'),
      monthly: official('¥24 / 月（140GB）'),
      quarterly: notPublic('以官网实时商店为准'),
      semiAnnual: notPublic('官方未单列半年付'),
      annual: official('支持年付'),
      annualMonthlyAvg: notPublic('以官网实时结算为准'),
      oneTime: notPublic('暂未提供'),
    },
    plans: [
      {
        name: '常规实用档',
        cycle: '月付',
        priceCny: 24,
        priceLabel: '¥24 / 月',
        trafficGb: 140,
        trafficLabel: '140 GB / 月',
        devices: '4 台设备',
      },
    ],
    monthlyTraffic: official('140 GB / 月'),
    trafficMultiplier: official('1x 标准倍率'),
    trafficResetCycle: official('按月度周期重置'),
    lineType: official('平价中转 + 部分优化线路'),
    protocols: official(['Shadowsocks', 'Trojan']),
    nodeRegions: official('港、日、新、台、美等'),
    nodeCount: official('32+ 节点'),
    clients: official(['Clash Verge Rev', 'Mihomo', 'Shadowrocket']),
    deviceLimit: official('支持 4 台设备同时在线'),
    aiSupport: official('支持常规跨境办公需求'),
    streamingSupport: official('定位日常影音娱乐'),
    paymentMethods: pendingField('待核验（请以官网结算页为准）'),
    refundPolicy: official('支持 24 小时内异常无法连接工单处理'),
    supportPolicy: official('官网工单支持'),
    pros: ['常规月付流量配额充裕（140GB），适合日常中度使用', '主流客户端订阅导入顺畅'],
    consAndLimits: ['套餐档位选择相对精简'],
    bestFor: '需要简洁套餐档位的日常影音娱乐与中度办公用户。',
    cautions: ['购前请确认 4 台同时在线设备上限是否满足需求'],
  },
  {
    rank: 12,
    slug: 'shenxing',
    name: '神行加速',
    englishName: official('ShenXing'),
    isFeatured: false,
    logo: '/brand-logos/shenxing.webp',
    logoIsPlaceholder: false,
    logoNote: '官方品牌标识',
    registerUrl: 'https://fugui0077.shenxingaff.com/#/?code=5L345JjO',
    couponCode: official('年付套餐享折算优惠'),
    tagline: '全球智能干线调度 · 多地区节点覆盖',
    summary: official(
      '神行加速主打全球智能干线调度与多地区节点覆盖，常规月付 ¥23 起，另提供 ¥96/年起的轻量周期包，适合跨区业务与多地区切换需求。'
    ),
    positioning: official('全球智能干线调度与多地区覆盖'),
    pricing: {
      originalPrice: official('¥23/月起（轻量年付 ¥96/年）'),
      discountedPrice: official('年付套餐享折算优惠'),
      monthly: official('¥23 / 月（180GB）'),
      quarterly: notPublic('以官网实时商店为准'),
      semiAnnual: notPublic('官方未单列半年付'),
      annual: official('¥96 / 年（60GB/月轻量年付档）'),
      annualMonthlyAvg: official('折合 ¥8 / 月（轻量年付档）'),
      oneTime: notPublic('暂未提供'),
    },
    plans: [
      {
        name: '轻量年付档',
        cycle: '年付',
        priceCny: 96,
        priceLabel: '¥96 / 年（折 ¥8/月）',
        trafficGb: 60,
        trafficLabel: '60 GB / 月',
        devices: '4 台设备',
      },
      {
        name: '常规月付档',
        cycle: '月付',
        priceCny: 23,
        priceLabel: '¥23 / 月',
        trafficGb: 180,
        trafficLabel: '180 GB / 月',
        devices: '5 台设备',
      },
    ],
    monthlyTraffic: official('60 GB — 180 GB / 月'),
    trafficMultiplier: official('1x 标准倍率'),
    trafficResetCycle: official('按月度周期重置'),
    lineType: official('智能干线调度 + BGP 中转'),
    protocols: official(['Shadowsocks', 'Trojan', 'VLESS']),
    nodeRegions: official('亚太、北美、欧洲、南美等'),
    nodeCount: official('40+ 节点'),
    clients: official(['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'sing-box']),
    deviceLimit: official('支持 4–5 台设备同时在线'),
    aiSupport: official('支持多地区智能分流'),
    streamingSupport: official('多区域切换覆盖广'),
    paymentMethods: pendingField('待核验（请以官网结算页为准）'),
    refundPolicy: official('支持新购 24 小时内工单协商'),
    supportPolicy: official('官网工单支持'),
    pros: ['提供常规月付与轻量年付两种节奏选择', '全球多地区覆盖广，适合多区域切换'],
    consAndLimits: ['南美/非洲等边缘地区节点延迟相对较高'],
    bestFor: '需要跨区业务、多地区节点切换或轻量年付的用户。',
    cautions: ['边缘地区节点延迟受物理距离限制，建议先月付验证'],
  },
]

export function getBrandBySlug(slug: string): BrandRecord | undefined {
  return BRANDS.find((b) => b.slug === slug)
}

export function computeBrandCompleteness(brand: BrandRecord): {
  verifiedCount: number
  totalCount: number
  percentage: number
} {
  const fields: TrackedField<unknown>[] = [
    brand.englishName,
    brand.summary,
    brand.positioning,
    brand.pricing.monthly,
    brand.pricing.annual,
    brand.monthlyTraffic,
    brand.trafficMultiplier,
    brand.trafficResetCycle,
    brand.lineType,
    brand.protocols,
    brand.nodeRegions,
    brand.nodeCount,
    brand.clients,
    brand.deviceLimit,
    brand.aiSupport,
    brand.streamingSupport,
    brand.refundPolicy,
    brand.paymentMethods,
  ]
  const verifiedCount = fields.filter((f) => f.verificationStatus === 'verified').length
  const totalCount = fields.length
  const percentage = Math.round((verifiedCount / totalCount) * 100)
  return { verifiedCount, totalCount, percentage }
}
