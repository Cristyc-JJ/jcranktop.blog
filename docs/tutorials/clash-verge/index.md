---
title: Clash Verge (Rev) 完整使用教程｜安装、订阅导入、系统代理与 TUN 模式
description: Windows 与 macOS 平台 Clash Verge Rev（基于 Mihomo 内核）全流程实战教程：涵盖安装包架构区分、订阅导入激活、策略组选择、系统代理与 TUN 模式对比、Merge 覆写及排障。
---

# Clash Verge (Rev) 完整使用教程

> **更新时间**：2026-12-18 ｜ **适用系统**：Windows 10/11、macOS 12+、Linux 桌面版 ｜ **核心内核**：Mihomo (Clash.Meta)

## 一、软件介绍与生态定位

随着原版 Clash for Windows 停止维护，基于 Rust + Tauri 框架与开源 **Mihomo（原 Clash.Meta）内核**构建的 **Clash Verge Rev** 已成为目前 Windows 与 macOS 桌面端最主流的代理客户端。相比旧版客户端，Clash Verge Rev 不仅内存占用更低、界面支持原生中文，而且底层 Mihomo 内核原生兼容 **Shadowsocks、Trojan、VLESS（含 REALITY）与 Hysteria 2** 等全部现代协议，能够完美承接[边缘节点](/brands/edgenova/)、[极连云](/brands/jilianyun/)等收录品牌的标准 Clash 订阅。

## 二、适用系统与安装前准备

- **Windows 10 / 11**：支持 64 位 x64 与 ARM64 架构；界面依赖系统 Edge WebView2 运行时（Win11 默认自带，精简版 Win10 需提前安装）。
- **macOS 12 Monterey 及以上**：同时提供 Apple Silicon（`aarch64.dmg`）与 Intel（`x64.dmg`）原生安装包。
- **安装前必查**：彻底退出或卸载电脑中已有的旧版 Clash、V2RayN 或其他 VPN 软件，避免本地混合端口（默认 `7897`）或虚拟网卡路由发生冲突。

分平台安装细节请参考：
- [Clash Verge Windows 安装与 WebView2 依赖指南](/tutorials/clash-verge/windows-install)
- [Clash Verge macOS 安装与隔离属性解除指南](/tutorials/clash-verge/macos-install)

## 三、完整操作步骤：从订阅导入到正常联网

### 第一步：复制 Clash 专用订阅链接
登录你已购买月付套餐的机场用户中心（如边缘节点、极连云、光年梯），在控制台找到「一键导入 Clash」或「复制 Clash 订阅链接」。注意务必复制以 `https://` 开头的完整链接，不要复制成 V2Ray 通用 Base64 链接。

### 第二步：导入并激活配置文件
1. 打开 Clash Verge Rev，在左侧边栏点击 **「订阅 (Profiles)」**。
2. 将复制好的订阅 URL 粘贴至顶部的输入框中，点击右侧 **「导入 (Import)」** 按钮。
3. 等待几秒钟下载完成后，下方会出现对应的订阅卡片（通常会显示机场名称及剩余流量/到期时间）。
4. **关键动作**：用鼠标左键点击一次该订阅卡片，确保其边框处于**高亮激活状态**。仅导入而不点击选中，代理是不会生效的。

### 第三步：核对规则模式与选择节点
1. 点击左侧边栏 **「代理 (Proxies)」**，确认页面顶部的代理模式处于 **「规则 (Rule)」**（国内网站直连、海外网站走代理；切勿长期停留在 Global 全局模式）。
2. 展开主策略组，默认通常为「自动选择」；如果你需要访问 ChatGPT、Claude 或固定地区流媒体，建议手动切换为支持地区的固定节点（如日本、新加坡或美国）。
3. 点击分组右侧的测速按钮（闪电图标），确认节点返回正常的毫秒数而非 `Timeout`。

### 第四步：开启系统代理或 TUN 模式
- **场景 A（仅浏览器与常规桌面软件使用）**：点击左侧 **「设置 (Settings)」**，打开 **「系统代理 (System Proxy)」** 开关即可。此时 Chrome、Edge 等浏览器流量已开始通过本地 `7897` 端口转发。
- **场景 B（需要终端 Git/npm/curl、Docker 或桌面游戏）**：大多数命令行工具不会读取系统代理。此时需在设置页找到 **「服务模式 (Service Mode)」** 点击安装并授权，随后开启 **「TUN 模式 (虚拟网卡)」**。开启 TUN 模式后，可关闭「系统代理」开关以避免流量重复封装。

## 四、配置文件与规则覆写（Merge）

千万不要直接打开下载后的订阅源文件去手动修改里面的规则，因为每次点击“更新订阅”或触发自动更新后，机场下发的新文件会直接覆盖你的手动改动。正确做法是使用 Clash Verge Rev 内置的 **「全局扩展配置 (Merge)」**：

```yaml
prepend-rules:
  - DOMAIN-SUFFIX,openai.com,AI节点组
  - DOMAIN-SUFFIX,anthropic.com,AI节点组
  - IP-CIDR,192.168.0.0/16,DIRECT,no-resolve
```

通过 `prepend-rules` 插入的规则永远位于订阅原规则的最顶部，既能确保公司内网直连或 AI 域名走固定节点，又完全不影响订阅自动刷新。更多细节见 [规则分流与 TUN 模式进阶](/tutorials/clash-verge/rules-and-tun)。

## 五、常见错误与故障排查

| 报错或现象 | 常见原因 | 解决方案 |
| :--- | :--- | :--- |
| 导入订阅时报错 `Network Error` | 电脑仍开启着失效的旧系统代理 | 先关闭“系统代理”开关，再重新点击“导入” |
| 全部节点测速均显示 `Timeout` | 电脑系统时间误差超过 60 秒，或套餐已到期 | 在 Windows/macOS 设置中同步网络时间，并核对机场后台状态 |
| 节点有延迟数字，但浏览器打不开网页 | 未开启系统代理开关，或浏览器安装了 SwitchyOmega 插件拦截 | 开启系统代理，并将浏览器插件切换为“系统代理”或停用 |
| 手机热点可用，家里 Wi-Fi 打不开 | 家庭宽带存在 IPv6 路由异常或 DNS 劫持 | 在覆写中将 `dns.ipv6` 设为 `false` 并启用加密 DoH 解析 |

## 六、验证方式

1. 打开浏览器访问任意海外常规测试网页，确认页面秒开无证书告警；
2. 同时打开国内常用网站（如百度、B站），确认在 `Rule` 模式下依然走本地直连，且 Clash Verge 左侧 **「连接 (Connections)」** 面板中可见国内域名标记为 `DIRECT`、海外域名标记为目标代理节点名称。

## 七、Clash Verge 常见问题 FAQ

### 1. 为什么刚打开 TUN 模式时弹窗要求输入管理员密码或 UAC 授权？
因为创建虚拟网卡接管全系统网络层数据包属于操作系统底层特权操作，必须通过 Service Mode 系统服务获取权限；仅安装一次服务模式后，后续日常开关 TUN 便无需重复输入密码。

### 2. Clash Verge Rev 的默认端口 `7897` 可以修改吗？
可以在「设置 → 混合端口」中自由修改（例如改回传统习惯的 `7890`），修改后若使用命令行环境变量需同步更新端口号。

### 3. 开启自动更新订阅间隔设为多久合适？
建议设置为 `1440` 分钟（即每 24 小时自动更新一次），既能及时同步服务端新节点，又不会频繁请求订阅服务器触发限流。

## 相关延伸阅读

- [Clash Verge Windows 安装指南](/tutorials/clash-verge/windows-install)
- [Clash Verge macOS 安装指南](/tutorials/clash-verge/macos-install)
- [Mihomo 内核技术解析](/tutorials/clash-verge/mihomo-core)
- [节点超时（Timeout）系统排查指南](/troubleshooting/node-timeout)
