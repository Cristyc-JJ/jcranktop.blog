---
title: 客户端教程中心｜Clash Verge、Shadowrocket、V2RayN 与 Stash 全平台指南
description: 按 Windows、macOS、iOS 与 Linux 系统整理主流代理客户端安装、订阅导入、TUN 模式、系统代理及分流规则教程，帮助用户快速完成机场配置。
---

# 客户端教程中心

> **更新时间**：2026-12-18 ｜ **覆盖平台**：Windows、macOS、iOS、iPadOS、Linux

选好机场并拿到订阅链接后，真正决定日常使用体验的是**客户端软件与内核版本是否匹配**。老旧的 Clash 原版客户端早已停止维护，无法解析目前广泛使用的 `VLESS REALITY` 与 `Hysteria 2` 节点；而在苹果生态中，Shadowrocket 与 Stash 的订阅格式要求也截然不同。本中心按平台与客户端拆分操作步骤，确保每篇教程只服务单一客户端的真实配置流程。

---

## 一、主流客户端选型对照表

请根据你的操作系统和手头机场提供的订阅格式选择对应客户端：

| 客户端 | 适用系统 | 核心内核 | 适用订阅格式 | 特点与适用人群 | 教程入口 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Clash Verge Rev** | Windows / macOS / Linux | Mihomo (Clash.Meta) | Clash YAML | 桌面端首选，原生支持新协议与覆写脚本 | [查看 Clash Verge 教程](/tutorials/clash-verge/) |
| **Clash 通用规则** | 桌面端兼容工具 | Mihomo / Clash 规范 | Clash YAML | 系统讲解 YAML 结构、策略组与 DNS 基础 | [查看 Clash 通用教程](/tutorials/clash/) |
| **V2RayN** | Windows / Linux | Xray / sing-box | 通用 Base64 / V2Ray | 轻量灵活，适合习惯快速切换与单节点测试的用户 | [查看 V2RayN 教程](/tutorials/v2rayn/) |
| **Shadowrocket** | iOS / iPadOS | 自研多协议内核 | 通用 Base64 / 多格式 | 苹果移动端装机量最高，兼容几乎全部协议 | [查看 Shadowrocket 教程](/tutorials/shadowrocket/) |
| **Stash** | iOS / iPadOS / macOS | Clash 规则兼容内核 | Clash YAML | 适合希望与桌面端 Clash 保持一致策略组体验的果粉 | [查看 Stash 教程](/tutorials/stash/) |

---

## 二、导入订阅前的三项通用检查

无论使用哪款客户端，在点击「导入订阅」前先核对以下三点，可以避开 80% 以上的初始化报错：

1. **区分订阅格式**：在机场用户中心复制链接时，**Clash Verge Rev / Stash** 请复制「Clash 专用订阅」，而 **V2RayN / Shadowrocket** 通常优先使用「通用订阅（Base64）」。详细格式差异可参考 [订阅格式与转换指南](/guides/subscription-formats)。
2. **关闭已有代理与杀毒拦截**：首次下载订阅配置时，若后台还开着旧代理或浏览器代理插件，可能导致请求被劫持而下载失败。
3. **核对系统时间**：确保电脑或手机处于「自动同步时间」状态，时间偏差过大不仅会导致握手超时，也会触发 HTTPS 订阅证书校验失败。

---

## 三、十二家收录品牌客户端支持概览

在本站收录的十二家机场品牌中，主流客户端兼容情况如下（部分品牌细分客户端需以官网控制台说明为准）：

- **Clash / Mihomo 生态**：[边缘节点](/brands/edgenova/)、[极连云](/brands/jilianyun/)、[光年梯](/brands/lightyear/)、[速界](/brands/speedworld/)、[快狸](/brands/kuaili/)、[可信云](/brands/kosing/)、[云界线](/brands/yunjiexian/)、[大佬云](/brands/dalaoyun/)、[环球梯](/brands/huanqiuti/)、[闪电鼠](/brands/shandianshu/)、[榴莲云](/brands/liulianyun/)、[神行加速](/brands/shenxing/) 均提供兼容 Clash 规范的订阅方案（具体协议支持以各品牌档案已核验字段为准）。
- **iOS 生态**：Shadowrocket 与 Stash 在上述品牌官网通常均有独立一键导入按钮，具体可在各品牌档案页面查看客户端支持详情，或参阅 [Clash 机场推荐](/recommendations/clash) 与 [Shadowrocket 机场推荐](/recommendations/shadowrocket)。

---

## 四、进阶功能与常见场景指引

- **需要让终端、Docker、游戏客户端走代理**：普通「系统代理」只对支持系统 HTTP 代理的浏览器生效；需要接管全系统流量时，请开启 [TUN 虚拟网卡模式](/knowledge/networks/tun-mode)。
- **需要让 ChatGPT / Claude 固定走指定地区**：建议在策略组中使用 `select` 手动固定节点，或配置独立 AI 分组规则，避免 `url-test` 频繁切换出口 IP 引发风控。操作可参考 [AI 工具与流媒体使用指南](/guides/ai-and-streaming)。
- **遇到连接超时或订阅拉取报错**：直接前往 [网络故障排查手册](/troubleshooting/) 按错误症状排查。

---

## 五、常见问题 FAQ

### 1. 为什么以前下载的 Clash for Windows 已经不能用了？
Clash for Windows 原仓库已停止维护，且其早期内置内核无法识别 `Hysteria 2`、`VLESS REALITY` 等新协议。继续使用旧版客户端不仅可能存在安全漏洞，还会导致支持新协议的机场节点完全无法加载。桌面端建议统一迁移至 **Clash Verge Rev** 或 **V2RayN**。

### 2. 一台电脑上可以同时安装 Clash Verge Rev 和 V2RayN 吗？
可以同时安装，但**绝对不能同时开启代理运行**。两款软件如果同时监听系统代理或开启 TUN 模式，会直接争夺端口与系统路由表，导致所有网页无法打开。日常使用时只需保持其中一款处于退出状态即可。

### 3. 购买了支持多设备的机场，不同手机和电脑之间需要单独配置吗？
大多数机场允许在设备数限制内于多个终端使用同一条订阅链接，但**订阅格式需按客户端分开选择**。例如电脑端 Clash Verge Rev 导入 Clash YAML 链接，iPhone 端 Shadowrocket 导入通用链接，两者共享同一份套餐流量与重置周期。
