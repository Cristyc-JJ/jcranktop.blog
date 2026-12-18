---
title: Shadowrocket 小火箭机场推荐｜iOS 稳定导入与多协议兼容品牌
description: 面向 iPhone 与 iPad 上的 Shadowrocket（小火箭）用户，整理兼容通用订阅与多协议的机场品牌清单，提供导入与后台分流设置要点。
---

# Shadowrocket 小火箭机场推荐

> **更新时间**：2026-12-18 ｜ **适用平台**：iOS / iPadOS（Shadowrocket 客户端）

**Shadowrocket（俗称小火箭）** 是 iOS 生态装机量最高、协议支持最全的代理客户端之一，几乎完整支持 `Shadowsocks`、`Trojan`、`VLESS` 与 `Hysteria 2`。对于只需要在手机上稳定连接、快速切换地区节点并保持低功耗分流的用户来说，小火箭搭配原生兼容通用订阅的机场即可一步到位。

---

## 一、适配 Shadowrocket 的高兼容收录品牌

本站收录的十二家品牌均已标注支持 **Shadowrocket**。以下为不同预算与线路需求下的代表品牌对比：

| 排名 | 品牌名称 | 协议支持 | 套餐参考 | 线路架构 | 适用亮点 | 品牌档案 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **01** | **边缘节点（主推）** | Shadowsocks / Trojan / VLESS | ¥15–¥28/月 · ¥268/年 | IEPL 专线 + BGP 智能中转 | 全节点解锁主流流媒体与 AI，iOS 一键导入省心 | [边缘节点档案](/brands/edgenova/) |
| **02** | **极连云** | Trojan / Shadowsocks | ¥18/月 · ¥36/月 · ¥120/年 | IEPL / IPLC 全专线 | 不限设备数，手机平板多端共用无压力 | [极连云档案](/brands/jilianyun/) |
| **04** | **速界** | Shadowsocks / VLESS | ¥12/月 · ¥22/月 | 三网 BGP 中转 + 部分专线 | 入门月付 ¥12 起，移动端轻度/中度性价比高 | [速界档案](/brands/speedworld/) |
| **05** | **快狸** | Shadowsocks / Trojan | ¥14/月 · ¥45 不限时 | BGP 优质中转线路 | ¥45 200 GB 不限时包适合手机应急备用 | [快狸档案](/brands/kuaili/) |
| **08** | **大佬云** | VLESS / Shadowsocks / Trojan | ¥19.99/月 · ¥73/月 · ¥96/年 | IEPL / IPLC + 双 ISP 出口 | 原生双 ISP 对手机端 TikTok 与 AI 较友好 | [大佬云档案](/brands/dalaoyun/) |

---

## 二、小火箭搭配机场时的三项关键设置

1. **导入订阅类型选择「通用订阅 / Base64」**：虽然新版 Shadowrocket 也支持部分 YAML 解析，但最稳定不易丢失节点参数的方式仍是复制机场的 **通用订阅链接**，或在用户中心直接点击「一键导入 Shadowrocket」。
2. **「全局路由」务必设为「配置（Config）」**：新手常见误区是把路由改成「代理（Proxy）」，这会导致微信、支付宝、高德地图等全部走机场，既耗流量又卡顿。保持「配置」模式即可按规则自动分流，教程见 [Shadowrocket 完整使用教程](/tutorials/shadowrocket/)。
3. **开启「打开时更新」或「后台更新订阅」**：确保机场更新节点端口时，手机端也能自动同步最新列表。

---

## 三、常见问题 FAQ

### 1. 在国内区 App Store 为什么搜不到 Shadowrocket？
Shadowrocket 目前不在中国大陆区 App Store 上架，需要使用非大陆区（如美区、港区、台区）Apple ID 登录后购买下载。切勿在网页下载来源不明的企业签名共享版。

### 2. 小火箭和 Stash 买哪个更适合自己？
如果只用 iPhone 且希望操作简单直接，选 **Shadowrocket**；如果你电脑上已经深度使用 Clash Verge Rev，希望手机端拥有完全一致的 Clash 策略组与 YAML 覆写体验，选 **Stash**（见 [Stash 机场推荐](/recommendations/stash)）。

### 3. 为什么开启小火箭后微信接收图片变慢了？
请检查小火箭首页「全局路由」是否被误改为了「代理」；切换回「配置」模式并确认本地 DNS 规则正常即可恢复，详见 [Shadowrocket 规则与 DNS 配置](/tutorials/shadowrocket/rules-and-dns)。
