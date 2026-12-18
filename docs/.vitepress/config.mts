import { defineConfig } from 'vitepress'
import { BRANDS } from './data/brands'
import { GLOBAL_SIDEBAR } from './data/sidebar'

const SITE_URL = 'https://jcranktop.blog'
const SITE_NAME = '机场TOP榜'

function buildSidebar(activeKey: string) {
  const is = (key: string) => activeKey !== key
  return [
    {
      text: '01 机场推荐中心',
      collapsed: is('recommendations'),
      items: [
        { text: '机场推荐总览', link: '/recommendations/' },
        { text: '新手机场选择指南', link: '/recommendations/beginners' },
        {
          text: '按预算与稳定性推荐',
          collapsed: false,
          items: [
            { text: '高性价比机场专题', link: '/recommendations/cost-effective' },
            { text: '便宜入门机场专题', link: '/recommendations/cheap' },
            { text: '稳定性选购指南', link: '/recommendations/stability' },
          ],
        },
        {
          text: '按线路与周期推荐',
          collapsed: false,
          items: [
            { text: 'IPLC 专线机场专题', link: '/recommendations/iplc' },
            { text: 'IEPL 专线机场专题', link: '/recommendations/iepl' },
            { text: '月付机场与年付机场', link: '/recommendations/monthly-vs-annual' },
          ],
        },
      ],
    },
    {
      text: '02 机场排行榜',
      collapsed: is('ranking'),
      items: [
        { text: '十二家机场 TOP 榜单', link: '/ranking/' },
        { text: '排名方法与核验标准', link: '/about/methodology' },
      ],
    },
    {
      text: '03 机场品牌数据库',
      collapsed: is('brands-db'),
      items: [{ text: '十二家品牌数据库与完整度', link: '/brands/' }],
    },
    {
      text: '04 机场品牌深度评测',
      collapsed: is('brands'),
      items: [
        { text: '01 边缘节点（全站主推）', link: '/brands/edgenova/' },
        { text: '02 极连云', link: '/brands/jilianyun/' },
        { text: '03 光年梯', link: '/brands/lightyear/' },
        { text: '04 速界', link: '/brands/speedworld/' },
        { text: '05 快狸', link: '/brands/kuaili/' },
        { text: '06 可信云', link: '/brands/kosing/' },
        { text: '07 云界线', link: '/brands/yunjiexian/' },
        { text: '08 大佬云', link: '/brands/dalaoyun/' },
        { text: '09 环球梯', link: '/brands/huanqiuti/' },
        { text: '10 闪电鼠', link: '/brands/shandianshu/' },
        { text: '11 榴莲云', link: '/brands/liulianyun/' },
        { text: '12 神行加速', link: '/brands/shenxing/' },
      ],
    },
    {
      text: '05 机场套餐与价格',
      collapsed: is('packages'),
      items: [{ text: '套餐价格与成本计算专题', link: '/packages/' }],
    },
    {
      text: '06 机场品牌对比',
      collapsed: is('comparison'),
      items: [
        { text: '交互式套餐对比系统', link: '/comparison/' },
        { text: '边缘节点 vs 极连云', link: '/comparison/edgenova-vs-jilianyun' },
        { text: '极连云 vs 光年梯', link: '/comparison/jilianyun-vs-lightyear' },
      ],
    },
    {
      text: '07 机场基础知识',
      collapsed: is('basics'),
      items: [
        { text: '网络技术知识库首页', link: '/knowledge/' },
        { text: '什么是机场与订阅', link: '/knowledge/basics/what-is-airport' },
        { text: '流量倍率与月付年付区别', link: '/knowledge/basics/billing-and-multiplier' },
        { text: '机场选购避坑指南', link: '/knowledge/basics/how-to-choose' },
      ],
    },
    {
      text: '08 线路与协议百科',
      collapsed: is('networks'),
      items: [
        {
          text: '跨境线路架构',
          collapsed: false,
          items: [
            { text: 'IPLC / IEPL / BGP 线路解析', link: '/knowledge/networks/iplc-iepl-bgp' },
            { text: 'CN2 GT 与 CN2 GIA 解析', link: '/knowledge/networks/cn2' },
            { text: '中转线路与直连线路区别', link: '/knowledge/networks/relay-vs-direct' },
            { text: 'TUN 模式与系统代理原理', link: '/knowledge/networks/tun-mode' },
          ],
        },
        {
          text: '传输协议',
          collapsed: false,
          items: [{ text: '主流代理协议对比（SS/VLESS/Trojan/Hy2）', link: '/knowledge/protocols/overview' }],
        },
      ],
    },
    {
      text: '09 Clash 使用教程',
      collapsed: is('clash'),
      items: [
        { text: 'Clash 通用配置与 YAML 基础', link: '/tutorials/clash/' },
        { text: '策略组与规则分流实战', link: '/tutorials/clash/rules-and-groups' },
        { text: 'Clash DNS 深度配置', link: '/tutorials/clash/dns-config' },
      ],
    },
    {
      text: '10 Clash Verge 教程',
      collapsed: is('clash-verge'),
      items: [
        { text: 'Clash Verge 教程总览与导入', link: '/tutorials/clash-verge/' },
        {
          text: '分平台安装指南',
          collapsed: false,
          items: [
            { text: 'Windows 安装与服务模式', link: '/tutorials/clash-verge/windows-install' },
            { text: 'macOS 安装与权限授权', link: '/tutorials/clash-verge/macos-install' },
          ],
        },
        {
          text: '内核与进阶配置',
          collapsed: false,
          items: [
            { text: 'Mihomo 内核技术解析', link: '/tutorials/clash-verge/mihomo-core' },
            { text: '规则覆写与 TUN 模式进阶', link: '/tutorials/clash-verge/rules-and-tun' },
          ],
        },
      ],
    },
    {
      text: '11 Shadowrocket 小火箭',
      collapsed: is('shadowrocket'),
      items: [
        { text: 'Shadowrocket iOS 入门教程', link: '/tutorials/shadowrocket/' },
        { text: 'Shadowrocket 分流与 DNS', link: '/tutorials/shadowrocket/rules-and-dns' },
      ],
    },
    {
      text: '12 V2RayN 教程',
      collapsed: is('v2rayn'),
      items: [
        { text: 'V2RayN Windows 使用教程', link: '/tutorials/v2rayn/' },
        { text: 'V2RayN 路由与更新排障', link: '/tutorials/v2rayn/routing-and-troubleshoot' },
      ],
    },
    {
      text: '13 Stash 教程',
      collapsed: is('stash'),
      items: [
        { text: 'Stash 配置与策略组教程', link: '/tutorials/stash/' },
        { text: 'Stash 规则覆写与高级用法', link: '/tutorials/stash/overrides' },
      ],
    },
    {
      text: '14 订阅与配置指南',
      collapsed: is('subscription'),
      items: [
        { text: '订阅转换、DNS 与分流原理', link: '/knowledge/subscription/rules-and-dns' },
        { text: '订阅格式与转换安全指南', link: '/guides/subscription-formats' },
      ],
    },
    {
      text: '15 网络故障排查',
      collapsed: is('troubleshooting'),
      items: [
        { text: '故障排查中心总览', link: '/troubleshooting/' },
        { text: '节点超时与无法连接排查', link: '/troubleshooting/node-timeout' },
        { text: '部分节点无法连接排查', link: '/troubleshooting/partial-nodes-failed' },
        { text: '代理已连接但网页打不开', link: '/troubleshooting/connected-no-internet' },
        { text: '订阅无法更新排查', link: '/troubleshooting/subscription-failed' },
        { text: 'DNS 异常与宽带/热点差异', link: '/troubleshooting/dns-and-routing' },
        { text: 'GitHub 与 AI 工具无法访问', link: '/troubleshooting/ai-and-github' },
      ],
    },
    {
      text: '16 AI 与流媒体使用指南',
      collapsed: is('ai-streaming'),
      items: [{ text: 'ChatGPT / Claude 与流媒体解锁指南', link: '/guides/ai-and-streaming' }],
    },
    {
      text: '17 网络安全与隐私',
      collapsed: is('security'),
      items: [{ text: '订阅安全、DNS 与风险防范', link: '/guides/security-and-privacy' }],
    },
    {
      text: '18 新手入门指南',
      collapsed: is('getting-started'),
      items: [
        { text: '客户端教程中心首页', link: '/tutorials/' },
        { text: '零基础新手入门完整指南', link: '/guides/getting-started' },
      ],
    },
    {
      text: '19 常见问题 FAQ',
      collapsed: is('faq'),
      items: [{ text: '全站常见问题解答', link: '/faq/' }],
    },
    {
      text: '20 更新记录与合规',
      collapsed: is('about'),
      items: [
        { text: '全站更新记录', link: '/changelog/' },
        { text: '关于机场TOP榜', link: '/about/' },
        { text: '排名方法与核验标准', link: '/about/methodology' },
        { text: '纠错说明', link: '/about/corrections' },
        { text: '免责声明', link: '/about/disclaimer' },
        { text: '隐私政策', link: '/about/privacy' },
        { text: '使用条款', link: '/about/terms' },
      ],
    },
  ]
}

const hasAlgolia =
  Boolean(process.env.VITEPRESS_ALGOLIA_APP_ID) &&
  Boolean(process.env.VITEPRESS_ALGOLIA_API_KEY) &&
  Boolean(process.env.VITEPRESS_ALGOLIA_INDEX_NAME)

export default defineConfig({
  lang: 'zh-CN',
  title: SITE_NAME,
  titleTemplate: ':title | 机场TOP榜',
  description:
    '机场TOP榜（jcranktop.blog）提供2026-2027机场推荐排行榜、十二家机场品牌数据库、套餐价格对比、IPLC/IEPL线路协议科普与Clash/Shadowrocket/V2RayN/Stash客户端教程。',
  lastUpdated: true,
  cleanUrls: false,
  appearance: false,
  sitemap: {
    hostname: SITE_URL,
  },
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    ['meta', { name: 'theme-color', content: '#2563EB' }],
    ['meta', { property: 'og:site_name', content: SITE_NAME }],
    ['meta', { property: 'og:type', content: 'website' }],
  ],
  transformPageData(pageData) {
    pageData.frontmatter.aside = false
  },
  transformHead({ pageData, siteData }) {
    const relativePath = pageData.relativePath
    let urlPath = '/' + relativePath.replace(/\.md$/, '.html')
    if (urlPath.endsWith('/index.html')) {
      urlPath = urlPath.slice(0, -'index.html'.length)
    }
    if (urlPath === '/404.html') return []

    const canonicalUrl = `${SITE_URL}${urlPath}`
    const pageTitle = pageData.title || siteData.title
    const pageDesc = pageData.description || siteData.description

    const breadcrumbItems = [
      {
        '@type': 'ListItem',
        position: 1,
        name: '首页',
        item: `${SITE_URL}/`,
      },
    ]

    if (urlPath !== '/') {
      breadcrumbItems.push({
        '@type': 'ListItem',
        position: 2,
        name: pageTitle,
        item: canonicalUrl,
      })
    }

    const graph: Record<string, unknown>[] = [
      {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: SITE_URL,
        logo: `${SITE_URL}/logo/logo-light.svg`,
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        inLanguage: 'zh-CN',
        publisher: { '@id': `${SITE_URL}/#organization` },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbItems,
      },
    ]

    const isTech =
      urlPath.startsWith('/tutorials/') ||
      urlPath.startsWith('/troubleshooting/') ||
      urlPath.startsWith('/knowledge/')

    if (urlPath === '/ranking/') {
      graph.push({
        '@type': 'ItemList',
        name: '2026—2027 机场TOP榜十二家品牌展示榜单',
        itemListOrder: 'https://schema.org/ItemListOrderAscending',
        numberOfItems: BRANDS.length,
        itemListElement: BRANDS.map((b) => ({
          '@type': 'ListItem',
          position: b.rank,
          name: b.name,
          url: `${SITE_URL}/brands/${b.slug}/`,
        })),
      })
    }

    if (urlPath !== '/') {
      graph.push({
        '@type': isTech ? 'TechArticle' : 'Article',
        headline: pageTitle,
        description: pageDesc,
        url: canonicalUrl,
        inLanguage: 'zh-CN',
        author: { '@id': `${SITE_URL}/#organization` },
        publisher: { '@id': `${SITE_URL}/#organization` },
      })
    }

    return [
      ['link', { rel: 'canonical', href: canonicalUrl }],
      ['meta', { property: 'og:url', content: canonicalUrl }],
      ['meta', { property: 'og:title', content: pageTitle }],
      ['meta', { property: 'og:description', content: pageDesc }],
      [
        'script',
        { type: 'application/ld+json' },
        JSON.stringify({
          '@context': 'https://schema.org',
          '@graph': graph,
        }),
      ],
    ]
  },
  themeConfig: {
    logo: {
      light: '/logo/logo-light.svg',
      dark: '/logo/logo-dark.svg',
      alt: '机场TOP榜',
    },
    siteTitle: false,
    nav: [
      { text: '首页', link: '/' },
      { text: '机场推荐', link: '/recommendations/' },
      { text: '机场排行榜', link: '/ranking/' },
      { text: '品牌数据库', link: '/brands/' },
      {
        text: '套餐与对比',
        items: [
          { text: '套餐价格专题', link: '/packages/' },
          { text: '品牌横向对比', link: '/comparison/' },
        ],
      },
      {
        text: '知识与教程',
        items: [
          { text: '网络技术知识库', link: '/knowledge/' },
          { text: '客户端教程中心', link: '/tutorials/' },
          { text: '常见问题 FAQ', link: '/faq/' },
        ],
      },
      { text: '故障排查', link: '/troubleshooting/' },
    ],
    sidebar: GLOBAL_SIDEBAR,
    search: hasAlgolia
      ? {
          provider: 'algolia',
          options: {
            appId: process.env.VITEPRESS_ALGOLIA_APP_ID!,
            apiKey: process.env.VITEPRESS_ALGOLIA_API_KEY!,
            indexName: process.env.VITEPRESS_ALGOLIA_INDEX_NAME!,
          },
        }
      : {
          provider: 'local',
          options: {
            translations: {
              button: {
                buttonText: '搜索榜单、品牌或教程',
                buttonAriaLabel: '搜索全站内容',
              },
              modal: {
                noResultsText: '未找到相关结果',
                resetButtonTitle: '清除搜索条件',
                footer: {
                  selectText: '选择',
                  navigateText: '切换',
                  closeText: '关闭',
                },
              },
            },
          },
        },
    outline: false,
    docFooter: {
      prev: '上一篇',
      next: '下一篇',
    },
    lastUpdated: {
      text: '最后更新于',
    },
    darkModeSwitchLabel: '外观主题',
    sidebarMenuLabel: '目录导航',
    returnToTopLabel: '回到顶部',
    footer: {
      message:
        '<a href="/about/">关于本站</a> · <a href="/about/methodology">排名方法</a> · <a href="/about/privacy">隐私政策</a> · <a href="/about/terms">使用条款</a> · <a href="/about/disclaimer">免责声明</a> · <a href="/about/corrections">纠错说明</a> · <a href="/changelog/">更新记录</a> · <a href="/sitemap.xml">Sitemap</a>',
      copyright: '© 2026—2027 机场TOP榜 (jcranktop.blog) · 所有未知品牌字段均标为待核验，不虚构实测数据',
    },
  },
})
