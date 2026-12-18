---
title: Shadowrocket 小火箭完整教程｜iOS 下载核验、订阅导入、分流与排障
description: iPhone 与 iPad 平台 Shadowrocket（小火箭）全流程实战教程，覆盖非国区 App Store 获取核验、一键与手动订阅导入、四大全局路由模式及常见连接失败排查。
---

# Shadowrocket（小火箭）iOS 完整教程

> **更新时间**：2026-12-18 ｜ **适用系统**：iOS / iPadOS 14+ ｜ **定位**：iOS 多协议代理客户端

## 一、问题背景与安装前准备

在 iOS 生态中，由于系统沙盒限制，代理工具需要通过系统级 `NetworkExtension`（VPN 通道）接管网络流量。**Shadowrocket（俗称“小火箭”）** 因体积轻量、支持协议全面（Shadowsocks、Trojan、VLESS、REALITY、Hysteria 2 等）且对低功耗待机优化良好，成为 iPhone 与 iPad 用户的常用工具。

- **获取方式**：该应用未在中国区 App Store 上架，需使用非中国区（如美区、港区、日区）Apple ID 在 App Store 搜索 `Shadowrocket`（开发者为 `Shadow Launch Technology Limited`）正版购买下载。切勿在共享公开账号上登录 iCloud 设置，仅在 App Store 商店内切换登录即可。

## 二、具体操作：导入机场订阅的两种方式

### 方式 A：Safari 一键导入
1. 使用 iPhone 自带 **Safari 浏览器**登录对应机场用户中心（如[边缘节点](/brands/edgenova/)、[极连云](/brands/jilianyun/)）。
2. 点击「一键导入 Shadowrocket」，系统提示“在 Shadowrocket 中打开”时点击「打开」，即可自动写入订阅列表。

### 方式 B：手动复制订阅链接导入
1. 在机场后台点击「复制通用订阅 / Shadowrocket 订阅」。
2. 打开 Shadowrocket，点击右上角 **`+`** 号。
3. 将第一行「类型」修改为 **`Subscribe（订阅）`**。
4. 在 `URL` 栏粘贴订阅链接，在「备注」填写机场名称，点击右上角「完成」。
5. 返回首页，下拉刷新或点击订阅右侧刷新图标拉取全部节点。

## 三、全局路由模式详解（必看）

| 路由模式 | 流量走向 | 适用场景 |
| :--- | :--- | :--- |
| **配置（Config）** | 按本地分流规则自动判断（国内直连、海外走节点） | **日常 99% 场景首选** |
| **代理（Proxy）** | 手机所有流量强制走当前选中节点 | 仅用于排查某个网站是否因规则遗漏而打不开 |
| **直连（Direct）** | 全部流量不经过代理节点 | 临时测试本地宽带直连状态 |
| **场景（Scene）** | 按当前连接的 Wi-Fi 名称或蜂窝网络自动切换配置 | 适合公司内网与家庭 Wi-Fi 策略分离 |

## 四、常见错误与解决方案

1. **打开开关瞬间自动弹回关闭**：通常是因为首次使用未授权添加 VPN 描述文件，或手机同时开启了其他 VPN / 省流拦截工具。请前往「iOS 设置 → 通用 → VPN 与设备管理」确认已允许 Shadowrocket 配置。
2. **连通性测试全部显示超时**：参照 [节点超时排查指南](/troubleshooting/node-timeout)，检查 iPhone「设置 → 通用 → 日期与时间」是否开启自动设置。
3. **订阅拉取失败或节点空白**：参照 [订阅无法更新排查](/troubleshooting/subscription-failed)，确认是否在开启失效代理的情况下更新订阅。

## 延伸阅读

- [Shadowrocket 分流规则与 DNS 设置](/tutorials/shadowrocket/rules-and-dns)
- [Stash iOS 配置与策略组教程](/tutorials/stash/)
