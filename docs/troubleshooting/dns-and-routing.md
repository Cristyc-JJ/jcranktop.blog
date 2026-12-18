---
title: DNS 解析失败与宽带/热点差异排查｜Fake-IP、IPv6 与 DoH 诊断指南
description: 深度诊断代理连接成功但部分网站打不开、DNS解析失败，以及手机 5G 热点正常但家庭 Wi-Fi 宽带频繁超时的底层原因与修复步骤。
---

# DNS 解析失败与宽带/热点差异深度排查

> **更新时间**：2026-12-18 ｜ **适用场景**：家庭宽带 Wi-Fi 异常 / 部分网页打不开 / DNS 污染

## 一、问题背景：为什么“手机 5G 热点正常，家里宽带却打不开”？

这是网络排障中极常见的一类现象：同一台电脑、同一份机场订阅、同一个节点，连手机 5G 热点秒开网页，切回家里光猫/路由器 Wi-Fi 后却频繁出现 `ERR_NAME_NOT_RESOLVED` 或页面长时间转圈。

## 二、核心原因分析

1. **家庭宽带分配了异常的 IPv6 路由**：许多家用光猫默认开启 IPv6 下发，部分客户端或浏览器优先尝试通过 IPv6 握手目标域名，但机场入口或本地宽带 IPv6 国际路由存在丢包/黑洞，导致握手卡死。
2. **光猫/路由器劫持 53 端口明文 DNS**：部分运营商网关会拦截或污染 UDP 53 端口的普通 DNS 查询，返回错误 IP。
3. **跨省/跨运营商路由差异**：手机蜂窝网络（如移动 5G）与家庭宽带（如电信/联通）走的是完全不同的省网出口，对特定入口 IP 的策略不同。

## 三、完整诊断与修复步骤

### 步骤 1：在客户端开启加密 DNS（DoH）并关闭 IPv6 优先
以 Clash Verge Rev / Mihomo 为例，可在全局扩展覆写或配置文件中检查 `dns` 段：

```yaml
dns:
  enable: true
  ipv6: false
  enhanced-mode: fake-ip
  nameserver:
    - https://dns.alidns.com/dns-query
    - https://doh.pub/dns-query
```

将 `ipv6` 设为 `false` 并将 `nameserver` 替换为 `https://` 开头的 DoH 加密解析地址，可绕开路由器对 53 端口明文 DNS 的劫持。

### 步骤 2：清理本地操作系统与浏览器 DNS 缓存
- **Windows**：在命令提示符或 PowerShell 执行 `ipconfig /flushdns`。
- **Chrome / Edge**：在地址栏访问 `chrome://net-internals/#dns` 点击 `Clear host cache`。

### 步骤 3：测试切换机场的不同运营商入口
在同一订阅中，尝试从“香港 01”切换为标注不同运营商优化（如电信/联通/BGP 多线）的节点，观察宽带环境下的首包响应是否恢复。

## 四、常见问题 FAQ

### Fake-IP 模式会导致国内软件或局域网打不开吗？
正常情况下不会，但部分游戏联机平台或公司内网域名依赖真实 IP 解析，需在 `fake-ip-filter` 中将对应内网域名（如 `*.lan`、`*.local`）排除，详见 [Clash DNS 深度配置](/tutorials/clash/dns-config)。

## 相关文章

- [代理已连接但网页打不开排查](/troubleshooting/connected-no-internet)
- [节点超时系统排查指南](/troubleshooting/node-timeout)
