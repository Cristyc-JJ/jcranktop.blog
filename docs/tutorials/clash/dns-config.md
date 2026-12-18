---
title: Clash DNS 配置与 Fake-IP 原理解析｜解决解析泄露与国内网站卡顿
description: 详解 Clash 与 Mihomo 内核的 DNS 工作机制，对比 fake-ip 与 redir-host 两种模式差异，提供标准 nameserver/fallback/fake-ip-filter 配置示例与排障方法。
---

# Clash DNS 配置与 Fake-IP 解析

> **更新时间**：2026-12-18 ｜ **适用内核**：Mihomo (Clash.Meta) / Clash Verge Rev / Stash

很多用户明明选用了低延迟专线节点，打开网页却依然要等两三秒才开始加载，甚至出现国内网站解析到海外 IP 或内网系统打不开的情况——这其中绝大多数都与 **DNS 解析模式** 有关。理解 Clash 的 `dns` 配置段，能帮你彻底搞懂代理软件是如何处理域名解析的。

---

## 一、Fake-IP 与 Redir-Host 的核心区别

| 对比维度 | `fake-ip` 模式（当前主流默认） | `redir-host` 模式（传统模式） |
| :--- | :--- | :--- |
| **工作方式** | 收到域名请求时立刻返回一个虚拟内网 IP（如 `198.18.0.x`），由内核把真实域名直接送往远程节点解析 | 先在本地向 DNS 服务器查询真实 IP，再根据 IP/GeoIP 规则决定直连还是代理 |
| **首包响应速度** | **极快**，省去本地等待海外域名解析的往返耗时 | 较慢，若命中远程 DNS 需多一次解析往返 |
| **DNS 泄露风险** | 极低，海外域名不会在本地向国内 ISP DNS 泄露查询 | 配置不当时容易出现本地抢先解析或 DNS 污染 |
| **常见副作用** | 少数内网域名、校园网认证或游戏反作弊可能识别不了虚拟 IP | 规则匹配前需要等待真实 IP 返回 |

---

## 二、标准 DNS 配置片段示例与字段说明

在 Mihomo 内核中，一份兼顾速度与分流准确性的典型 DNS 配置如下（建议通过 **覆写 Merge** 应用，勿直接改订阅源文件）：

```yaml
dns:
  enable: true
  ipv6: false
  listen: 0.0.0.0:1053
  enhanced-mode: fake-ip
  fake-ip-range: 198.18.0.1/16
  fake-ip-filter:
    - "*.lan"
    - "*.local"
    - "localhost.ptlogin2.qq.com"
    - "+.stun.*.*"
    - "time.*.com"
  default-nameserver:
    - 223.5.5.5
    - 119.29.29.29
  nameserver:
    - https://dns.alidns.com/dns-query
    - https://doh.pub/dns-query
  fallback:
    - https://1.1.1.1/dns-query
    - https://dns.google/dns-query
  fallback-filter:
    geoip: true
    geoip-code: CN
```

### 关键字段解释
1. **`default-nameserver`**：必须填纯 IP（如阿里 `223.5.5.5`、腾讯 `119.29.29.29`），专门用来解析下面 `nameserver` 里的加密 DoH 域名本身，防止出现「先有鸡还是先有蛋」的死循环。
2. **`fake-ip-filter`**：列入此列表的域名不会返回 `198.18.x.x` 假 IP，而是直接走真实解析。局域网设备、QQ 快捷登录、NTP 时间同步、游戏联机 STUN 服务器建议保留在过滤名单中。
3. **`fallback` 与 `fallback-filter`**：当 `nameserver` 返回的 IP 经过 GeoIP 判定不属于 `CN` 时，内核会自动采信 `fallback` 提供的海外 DoH 解析结果，防止国内 DNS 对海外域名返回污染结果。

---

## 三、排查 DNS 异常的三个常用验证动作

1. **检查系统 DNS 缓存残留**：异常关闭客户端后，Windows 网卡可能仍缓存着 `198.18.0.x` 地址。打开终端执行 `ipconfig /flushdns` 即可清空。
2. **关闭浏览器自带「安全 DNS (DoH)」**：Chrome / Edge 若开启了自带加密 DNS，会直接绕过系统本地 DNS 与 Clash `fake-ip` 拦截，导致分流失效。建议在浏览器设置中关闭「使用安全 DNS」。
3. **查看内核连接日志**：若访问某网站卡住，打开客户端「连接」面板看它的目标地址；如果是 `198.18.x.x` 且走 `DIRECT`，说明规则与 DNS 模式发生了错位。详细排查见 [DNS 异常与部分网页打不开](/troubleshooting/dns-and-routing)。

---

## 四、常见问题 FAQ

### 1. 我应该手动把 `fake-ip` 改成 `redir-host` 吗？
绝大多数日常网页、AI 工具与流媒体场景**不需要修改**，保持订阅默认的 `fake-ip` 即可获得最快解析速度；只有在公司内网软件、部分网银控件或联机游戏明确无法识别虚拟 IP 时，才考虑把对应域名加入 `fake-ip-filter` 或临时切换为 `redir-host`。

### 2. 为什么开启 Clash 后 QQ 扫码快捷登录本地应用失败？
`localhost.ptlogin2.qq.com` 如果被分配了 `198.18.0.x` 虚拟 IP，本地浏览器就无法和本机 QQ 客户端通信。只需将该域名加入 `fake-ip-filter` 即可恢复。

### 3. `ipv6: false` 设为关闭后会影响正常访问网站吗？
不会。目前国内外绝大部分网站均保留完整的 IPv4 双栈支持；关闭代理内核的 IPv6 解析反而能避免很多家庭光猫 IPv6 残缺导致的长时间握手卡顿。
