---
title: Clash Verge Rev macOS 安装与配置教程｜Apple Silicon 适配与授权指南
description: macOS 平台（Intel 与 M1/M2/M3/M4 芯片）Clash Verge Rev 安装教程，包含芯片版本选择、未验证开发者报错解决、订阅导入与系统代理设置。
---

# Clash Verge Rev macOS 安装与配置

> **更新时间**：2026-12-18 ｜ **适用系统**：macOS 12+（支持 Apple Silicon M 系列芯片与 Intel 芯片）

**Clash Verge Rev** 原生提供 Apple Silicon 架构安装包，在 M1 / M2 / M3 / M4 系列 Mac 上运行占用极低且省电。本教程详解 Mac 版安装时最常遇到的系统安全拦截处理、订阅导入与终端接管要点。

---

## 一、下载前核对 Mac 芯片架构

1. 点击屏幕左上角苹果图标 `` → **「关于本机」** 查看处理器：
   - 显示 **Apple M1 / M2 / M3 / M4**（Apple Silicon）：下载 **`aarch64.dmg`**（或标明 `arm64`）版本。
   - 显示 **Intel Core**：下载 **`x64.dmg`** 版本。
2. 双击下载好的 `.dmg` 文件，将 **Clash Verge** 图标拖入 `Applications（应用程序）` 文件夹。

---

## 二、解决「已损坏，无法打开」或「无法验证开发者」提示

由于开源项目通常未购买商业苹果企业签名，首次启动时 macOS Gatekeeper 可能会拦截弹窗，处理方式如下：

1. **常规授权**：点击「取消」后，打开 **「系统设置 → 隐私与安全性」**，向下滚动找到「已阻止使用 Clash Verge」，点击 **「仍要打开」** 并输入开机密码。
2. **若提示「文件已损坏，建议移到废纸篓」**：这通常是 macOS 的隔离属性（quarantine）触发，并非文件真损坏。打开「终端 (Terminal)」，输入以下指令并回车（注意末尾有空格，可直接把应用程序里的 Clash Verge 拖进终端自动补全路径）：
   ```bash
   sudo xattr -r -d com.apple.quarantine /Applications/Clash\ Verge.app
   ```
   输入开机密码（输入时屏幕不显示星号，输完直接回车）后重新打开即可正常启动。

---

## 三、导入订阅与开启系统代理

1. 启动后在菜单栏或左侧进入 **「订阅 (Profiles)」**，粘贴机场提供的 **Clash 订阅链接**（例如 [边缘节点](/brands/edgenova/) 的 Clash 专用地址）并点击「导入」。
2. **点击选中**新导入的配置文件卡片使其激活。
3. 切到 **「代理 (Proxies)」** 页，确认顶部模式为 **「规则 (Rule)」** 并测试节点延迟。
4. 回到 **「设置 (Settings)」**，打开 **「系统代理 (System Proxy)」** 开关。此时 Safari 与 Chrome 即可按规则访问海外网站。

---

## 四、Mac 开发者终端与 Homebrew 代理提示

macOS 上的浏览器会自动跟随「系统代理」，但 `Terminal`、`iTerm2`、`git` 或 `brew` 命令默认不读取系统 HTTP 代理。如果你是 Mac 开发者，建议在 Clash Verge Rev 设置中安装服务并开启 **「TUN 模式」**，或参考 [Clash Verge TUN 与规则教程](/tutorials/clash-verge/rules-and-tun) 实现终端无感代理。

---

## 五、常见问题 FAQ

### 1. Mac 合盖休眠再唤醒后，代理突然断了怎么恢复？
macOS 深度休眠会挂起后台网络连接，唤醒后有时会出现短暂路由未刷新。通常只需关闭再重新打开一次「系统代理」开关，或在代理页重新测速一次即可恢复。

### 2. 开启系统代理后，为什么 iCloud 同步或微信 Mac 版会卡顿？
先确认顶部模式处于 **Rule（规则）** 而非 Global（全局）；若仍觉得个别苹果服务变慢，可检查订阅中是否包含了完整的 `DIRECT` 规则，或开启系统代理旁路列表。

### 3. 之前用过 ClashX，迁移到 Clash Verge Rev 需要注意什么？
先彻底退出 ClashX 并关闭其开机启动，同时确认 ClashX 的系统代理开关已关闭（可在「系统设置 → 网络 → 代理」中核对是否有残留 `7890` 端口设置），再启动 Clash Verge Rev。
