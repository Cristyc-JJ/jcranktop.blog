---
title: 主流代理协议深度对比：Shadowsocks、Trojan、VLESS、Hysteria 2 与 REALITY
description: 全面解析五大主流网络代理协议的加密原理、TLS伪装特征、拥塞控制机制、客户端内核要求及在不同网络环境（家庭宽带/校园网/专线）下的适用边界。
---

# 主流代理协议深度对比

> **更新时间**：2026-12-18 ｜ **资料来源**：Shadowsocks / Xray-core / Mihomo / Hysteria 开源技术文档

## 一、问题背景

导入机场订阅后，节点名称旁常标注 `SS`、`Trojan`、`VLESS`、`REALITY` 或 `HY2`。不同协议在握手延迟、抗探测能力、UDP 吞吐以及对客户端内核版本的要求上截然不同。许多用户在遇到“订阅里一部分节点能连、另一部分节点报错”时，往往不是节点失效，而是没有理解各协议对应的传输特征与客户端内核门槛。

## 二、五大协议底层原理与特性对比

| 协议 | 传输层 | 核心设计思路 | 客户端内核要求 | 适用场景与客观限制 |
| :--- | :--- | :--- | :--- | :--- |
| **Shadowsocks (SS)** | TCP / UDP | AEAD 对称加密（AES-GCM / ChaCha20-Poly1305），无复杂外层握手，包头开销极低 | 全平台通用（几乎所有客户端均支持） | 在 **IEPL / IPLC 专线**内网转发时效率极高、省电；在公网直连环境下建议搭配混淆或更现代协议 |
| **Trojan** | TLS over TCP | 将代理流量完整封装在标准 TLS 1.3 加密通道中，外观特征与常规 HTTPS 443 网页访问高度一致 | 全平台高兼容（Clash / Shadowrocket / V2RayN / Stash） | 依赖服务端真实域名与合法 TLS 证书；穿透公司内网、校园网防火墙能力较强 |
| **VLESS** | TCP / WS / gRPC | 吸取 VMess 教训，去除了协议内置的冗余对称加密，把加密完全交给外层 TLS，大幅降低 CPU 占用 | Mihomo / Xray / sing-box | 现代高并发主力协议，配合 XTLS-Vision 流控可消除“TLS in TLS”特征，吞吐表现优秀 |
| **REALITY** | VLESS + 借用 TLS | 无需服务端自己购买域名与申请证书，直接借用真实高信誉外部网站的 TLS 证书与握手指纹 | 需新版 Mihomo 或 Xray 内核 | 极大降低主动探测识别风险，但对客户端内核版本和系统时钟精度要求严格 |
| **Hysteria 2** | QUIC (UDP) | 基于修改版 QUIC 与自定义拥塞控制（Brutal），在高丢包链路上主动按设定速率发包 | 需支持 Hy2 的新版内核（Mihomo / sing-box / Shadowrocket） | 在高丢包跨境公网下吞吐突出；但**完全依赖 UDP**，部分校园网、企业网或运营商会对 UDP 限速阻断 |

## 三、不同网络环境下的协议选择策略

1. **家庭宽带 + IEPL/IPLC 专线（如边缘节点、极连云、光年梯）**：
   在专线内网环境下，公网探测干扰极小，**Shadowsocks** 与 **Trojan** 凭借极低握手开销与全平台通吃特性，往往是日常最省心、最稳健的选择。如果机场同时提供了 **VLESS**（如[边缘节点](/brands/edgenova/)、[速界](/brands/speedworld/)、[大佬云](/brands/dalaoyun/)、[神行加速](/brands/shenxing/)），在电脑端下载大文件时也可优先测试 VLESS 节点。
2. **校园网 / 公司企业严格内网**：
   许多校园网与企业出口网关会彻底封锁高并发 UDP 流量或非 80/443 端口的未知流量。此时 `Hysteria 2` 往往完全无法连通，应果断切换至基于标准 TCP 443 端口的 **Trojan** 或 **VLESS-TLS** 节点。
3. **跨网高丢包公网直连环境**：
   当遇到无中转的普通直连节点出现严重丢包时，支持 QUIC 拥塞控制的 **Hysteria 2** 能够显著拉高吞吐下限（前提是本地宽带未封锁 UDP）。

## 四、客户端内核兼容矩阵与常见报错

如果你导入订阅后发现列表中只显示一半节点，或者点击某个 `VLESS` / `HY2` 节点时提示 `unsupported proxy type`，几乎可以确定是**本地客户端内核版本过旧**。

- **桌面端迁移方案**：立即停用早已停止更新的原版 Clash for Windows，迁移至基于 **Mihomo 内核**的 [Clash Verge Rev](/tutorials/clash-verge/)，或将 [V2RayN](/tutorials/v2rayn/) 的 Core 更新至最新版 Xray / sing-box。
- **iOS 移动端迁移方案**：在 App Store 将 Shadowrocket 或 Stash 更新至最新版本即可完整支持上述五大协议。

## 五、常见问题 FAQ

### 1. 同一个机场里既有 SS 节点又有 Trojan 和 VLESS 节点，哪个速度最快？
在同一条跨境专线出口下，协议本身对极限带宽的差距在常规家用宽带上通常很小；真正的差距来自该节点当前的**并发在线人数**以及你本地客户端内核的加解密效率。建议在晚高峰实际切换对比后再固定常用节点。

### 2. 为什么我的系统时间差了两分钟，Trojan 和 VLESS 就全都连不上？
因为 TLS 握手与 VLESS/VMess 鉴权均会校验客户端与服务端的 UTC 时间戳，通常允许最大误差不超过 60 至 90 秒。时间不准会直接导致握手被服务端拒绝。

### 3. 开启 Hysteria 2 后感觉手机发热量比用 Shadowsocks 大？
是的。基于 QUIC/UDP 的高速发包协议在移动设备 CPU 上的运算开销和射频模块唤醒频率高于轻量级 Shadowsocks，日常外出使用移动蜂窝网络时，优先选择 SS 或 Trojan 更省电。

## 相关文章

- [Mihomo 内核技术解析](/tutorials/clash-verge/mihomo-core)
- [部分节点无法连接排查](/troubleshooting/partial-nodes-failed)
- [IPLC、IEPL 与 BGP 线路深度解析](/knowledge/networks/iplc-iepl-bgp)
