---
title: Stash iOS 完整配置教程｜Clash YAML 导入、策略组与规则覆写指南
description: iOS 与 macOS 平台 Stash 客户端实战教程，详解如何直接导入机场 Clash 专用订阅、管理策略组、开启规则分流、避免后台断流及使用 Overrides 覆写。
---

# Stash iOS 完整配置教程

> **更新时间**：2026-12-18 ｜ **适用系统**：iOS / iPadOS / macOS ｜ **兼容格式**：Clash / Mihomo YAML

**Stash** 是苹果生态中深度兼容 Clash YAML 规范的代理客户端。如果你在 Windows 或 macOS 桌面端已经习惯了 Clash Verge Rev 的策略组逻辑与分流规则，希望在 iPhone / iPad 上复用完全一致的订阅结构，而不必重新适应 Shadowrocket 的另一套配置语法，Stash 是最直接的选择。

---

## 一、Stash 与 Shadowrocket 的核心差异

在动手配置前，先明确两款 iOS 主流工具的定位区别：

| 对比维度 | Stash | Shadowrocket（小火箭） |
| :--- | :--- | :--- |
| **原生订阅格式** | Clash / Mihomo YAML（与桌面端一致） | 通用 Base64 / 多协议单行链接 |
| **策略组与规则管理** | 完全沿用 Clash `proxy-groups` 与 `rules` | 采用自研分组与 Conf 配置文件体系 |
| **自定义修改方式** | **Overrides（覆写）**，升级订阅不丢失 | 本地规则编辑或外部规则模块 |
| **更适合人群** | 桌面端已使用 Clash Verge Rev 的用户 | 追求轻量导入、偶尔手动切节点的移动端用户 |

---

## 二、从零导入机场订阅与启动步骤

### 1. 获取正确的 Clash 专用订阅链接
1. 登录你的机场用户中心（如主推品牌 [边缘节点](/brands/edgenova/) 或其他收录品牌如 [极连云](/brands/jilianyun/)）。
2. 在「一键订阅」或「复制订阅地址」菜单中，务必选择 **「Clash 订阅」** 或 **「Stash 专用订阅」**（不要复制 V2Ray/通用 Base64 链接，否则 Stash 会提示 YAML 解析格式错误）。

### 2. 导入配置文件并激活
1. 打开 Stash App，进入底部或侧边栏的 **「设置 → 配置文件」**。
2. 点击 **「从 URL 下载」**，将刚才复制的 Clash 订阅链接粘贴进去，填写易于辨识的名称（例如机场品牌名）并确认下载。
3. 下载完成后，在配置文件列表中**点击选中该配置**，确认其右侧显示已激活状态。

### 3. 策略组测速与授权启动
1. 切回 Stash 首页，进入 **「策略组（Policy Groups）」**。
2. 在「节点选择」或对应地区分组中，点击测速按钮测试当前网络下的延迟，选择延迟较低且稳定的节点；若需使用 AI 工具，建议在对应分组手动固定一个稳定地区节点。
3. 返回首页点击顶部主开关启动连接。首次启动时，iOS 会弹出「Stash 想添加 VPN 配置」系统提示，点击 **允许** 并通过面容 ID / 锁屏密码验证即可开始代理。

---

## 三、日常配置优化与 Overrides 覆写

### 1. 保持 Rule 规则分流模式
在 Stash 首页的运行模式选项中，日常请保持 **「规则（Rule）」** 模式。在此模式下，国内常用 App（微信、支付宝、抖音、网银等）会直接走本地网络，既能减少机场流量消耗，也能避免国内应用出现定位异常或卡顿。

### 2. 使用 Overrides 覆写保护自定义规则
切勿直接修改从机场拉取的 YAML 源文件，因为订阅自动更新后所有改动都会被覆盖。如果你需要针对某个特定网站强制直连或锁定美国节点，请使用 Stash 的 **「覆写（Overrides）」** 模块。详细语法与示例请参阅 [Stash 规则覆写高级用法](/tutorials/stash/overrides)。

---

## 四、常见问题 FAQ

### 1. 导入订阅时提示「YAML 格式错误」或下载失败怎么办？
最常见原因是误复制了通用 Base64 订阅链接，或机场官网被本地运营商临时屏蔽导致拉取超时。请先核对是否选择了 Clash 专用链接；若链接无误但依然拉取失败，可参考 [订阅无法更新排查](/troubleshooting/subscription-failed)。

### 2. 为什么 iPhone 锁屏一段时间后 Stash 会自动断开？
iOS 系统对后台 VPN 进程有严格的内存限制，当配置文件中包含了过于庞大的 GeoSite/IP 规则集，或开启了高耗电的持续后台测速时，容易触发系统回收。建议精简非必要的第三方大型规则，并关闭过短间隔的自动测速。

### 3. Stash 支持 `VLESS REALITY` 和 `Hysteria 2` 协议吗？
新版 Stash 已持续跟进 Mihomo/Clash.Meta 生态中的主流协议支持。若发现部分节点无法连接，请先前往 App Store 确认 Stash 已更新至最新版本，并核对机场档案中的协议支持说明。

---

## 五、相关教程与参考

- 通用规则基础：[Clash 通用配置与策略组教程](/tutorials/clash/)
- 苹果端另一选择：[Shadowrocket 小火箭 iOS 教程](/tutorials/shadowrocket/)
- 机场品牌客户端兼容筛选：[Stash 机场推荐专题](/recommendations/stash)
