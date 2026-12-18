export interface SidebarItem {
  text: string
  link?: string
  collapsed?: boolean
  items?: SidebarItem[]
}

export const GLOBAL_SIDEBAR: SidebarItem[] = [
  {
    text: '一、机场推荐榜单',
    collapsed: false,
    items: [
      { text: '机场推荐中心', link: '/recommendations/' },
      { text: '十二家机场排行榜', link: '/ranking/' },
      { text: '2026 机场推荐专题', link: '/recommendations/2026' },
      { text: '2027 机场推荐专题', link: '/recommendations/2027' },
      { text: '高速机场推荐', link: '/recommendations/fast' },
      { text: '稳定机场推荐', link: '/recommendations/stability' },
      { text: '好用机场推荐', link: '/recommendations/good' },
      { text: '靠谱机场推荐', link: '/recommendations/reliable' },
      { text: '高性价比机场', link: '/recommendations/cost-effective' },
      { text: '便宜机场', link: '/recommendations/cheap' },
      { text: '大流量机场推荐', link: '/recommendations/high-traffic' },
      { text: 'AI 机场推荐', link: '/recommendations/ai' },
      { text: '流媒体机场推荐', link: '/recommendations/streaming' },
      { text: '办公机场推荐', link: '/recommendations/office' },
      { text: '多设备机场推荐', link: '/recommendations/multi-device' },
      { text: '三网优化机场推荐', link: '/recommendations/tri-net' },
      { text: '备用机场推荐', link: '/recommendations/backup' },
      { text: '新手机场指南', link: '/recommendations/beginners' },
    ],
  },
  {
    text: '二、品牌数据库',
    collapsed: false,
    items: [
      { text: '十二家品牌总览', link: '/brands/' },
      { text: '01 边缘节点（主推）', link: '/brands/edgenova/' },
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
    text: '三、套餐与比较',
    collapsed: true,
    items: [
      { text: '套餐价格大全', link: '/packages/' },
      { text: '月付机场专题', link: '/recommendations/monthly' },
      { text: '年付机场专题', link: '/recommendations/annual' },
      { text: '月付与年付对比', link: '/recommendations/monthly-vs-annual' },
      { text: '流量倍率与计费', link: '/knowledge/basics/billing-and-multiplier' },
      { text: '品牌横向对比', link: '/comparison/' },
    ],
  },
  {
    text: '四、线路与协议',
    collapsed: true,
    items: [
      { text: 'IPLC 机场专题', link: '/recommendations/iplc' },
      { text: 'IEPL 机场专题', link: '/recommendations/iepl' },
      { text: 'BGP 线路机场专题', link: '/recommendations/bgp' },
      { text: '中转线路机场专题', link: '/recommendations/relay' },
      { text: 'IPLC / IEPL / BGP 原理', link: '/knowledge/networks/iplc-iepl-bgp' },
      { text: 'CN2 线路详解', link: '/knowledge/networks/cn2' },
      { text: '中转与直连区别', link: '/knowledge/networks/relay-vs-direct' },
      { text: 'TUN 模式与系统代理', link: '/knowledge/networks/tun-mode' },
      { text: '代理协议对比', link: '/knowledge/protocols/overview' },
      { text: '节点与订阅原理', link: '/knowledge/basics/what-is-airport' },
    ],
  },
  {
    text: '五、客户端教程',
    collapsed: true,
    items: [
      { text: 'Clash 通用配置', link: '/tutorials/clash/' },
      { text: 'Clash Verge 教程', link: '/tutorials/clash-verge/' },
      { text: 'Shadowrocket 小火箭', link: '/tutorials/shadowrocket/' },
      { text: 'V2RayN 教程', link: '/tutorials/v2rayn/' },
      { text: 'Stash 教程', link: '/tutorials/stash/' },
    ],
  },
  {
    text: '六、故障排查',
    collapsed: true,
    items: [
      { text: '节点超时', link: '/troubleshooting/node-timeout' },
      { text: '订阅失败', link: '/troubleshooting/subscription-failed' },
      { text: 'DNS 问题', link: '/troubleshooting/dns-and-routing' },
      { text: '无法连接', link: '/troubleshooting/connected-no-internet' },
      { text: 'GitHub 无法访问', link: '/troubleshooting/ai-and-github' },
      { text: 'AI 网站无法访问', link: '/guides/ai-and-streaming' },
    ],
  },
  {
    text: '七、知识中心',
    collapsed: true,
    items: [
      { text: '新手入门', link: '/guides/getting-started' },
      { text: '网络安全', link: '/guides/security-and-privacy' },
      { text: '常见问题', link: '/faq/' },
      { text: '更新记录', link: '/changelog/' },
    ],
  },
]
