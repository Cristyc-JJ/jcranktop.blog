---
title: GitHub 与 AI 工具无法访问排查｜ChatGPT、Claude 与终端 Git 排障
description: 解决开了代理依然打不开 ChatGPT、Claude、Gemini 或终端 git clone 失败的问题，涵盖节点地区筛选、防风控固定策略、浏览器清理与终端 TUN 配置。
---

# GitHub 与 AI 工具无法访问排查

> **更新时间**：2026-12-18 ｜ **常见症状**：`Access Denied`、地区不可用、人机验证无限循环、浏览器能进 GitHub 但终端 `git clone` 报错

很多人平时刷 YouTube 很顺畅，一打开 **ChatGPT**、**Claude**、**Gemini** 或在终端敲 `git pull` 就频繁报错。这两类工具对网络的要求有本质区别：**AI 工具卡的是「出口地区合规与 IP 稳定性」，而终端 Git 卡的是「命令行未走代理通道」**。

---

## 一、ChatGPT / Claude / Gemini 无法访问的四步排查

### 1. 检查当前节点所在地区（最重要）
OpenAI（ChatGPT）、Anthropic（Claude）与 Google Gemini 官方**均不支持香港（HK）与俄罗斯等受限地区直接访问**。
- 虽然部分机场做了底层分流解锁，但最稳妥的做法仍是：**在客户端将 AI 策略组手动切换到「日本、新加坡、美国或台湾」节点**。

### 2. 停止使用 `url-test` 自动测速，改用 `select` 固定节点
如果客户端处于自动测速模式，每隔几分钟就可能因为 5ms 的延迟波动把你的出口 IP 从日本切到新加坡。同一登录会话内出口 IP 频繁跳变，会直接触发 Claude 封号或 ChatGPT 不断弹出验证码。请参照 [Clash 策略组实战](/tutorials/clash/rules-and-groups) 为 AI 单独建立手动固定组。

### 3. 关闭浏览器内置安全 DNS 与清理残留 Cookie
- 浏览器如果曾以直连或香港节点打开过 `chatgpt.com`，本地 Cookie 会记录被拒状态。切换好日本/新加坡节点后，建议**无痕模式打开**或清理该站点 Cookie 后重新登录。
- 在 Chrome / Edge 设置中关闭「使用安全 DNS」，确保域名解析完全交由代理客户端处理。

### 4. 确认机场是否明确支持 AI 访问与干净出口
如果同一品牌全部美/日/新节点均大面积触发 Cloudflare 1020 或风控拦截，可核对你的机场品牌是否支持 AI 场景（例如主推品牌 [边缘节点](/brands/edgenova/) 与双 ISP 出口的 [大佬云](/brands/dalaoyun/) 均对 AI 场景有明确支持，详见 [AI 机场推荐](/recommendations/ai)）。

---

## 二、浏览器能开 GitHub，但终端 `git clone` / `npm` 失败怎么办？

因为命令行工具默认不读取浏览器的「系统代理」设置！你有两种标准解法：

1. **推荐做法：开启客户端「TUN 虚拟网卡模式」**
   - 在 **Clash Verge Rev** 或 **V2RayN** 中打开 TUN 开关（见 [TUN 模式原理与设置](/knowledge/networks/tun-mode)），系统底层直接接管 Git、NPM、Pip 与 Docker，无需任何终端配置。
2. **临时做法：为终端或 Git 单独设置本地代理端口**
   - 假设你的 Clash 本地端口为 `7897`，在终端执行以下命令即可让 Git 走代理：
   ```bash
   git config --global http.proxy http://127.0.0.1:7897
   git config --global https.proxy http://127.0.0.1:7897
   ```
   *(若以后想取消 Git 代理配置，执行 `git config --global --unset http.proxy` 和 `--unset https.proxy` 即可。)*

---

## 三、常见问题 FAQ

### 1. 为什么 GitHub 网页版有时很慢，甚至部分头像加载不出来？
GitHub 的部分静态资源与文件下载域名（如 `raw.githubusercontent.com`、`githubassets.com`）如果未被当前规则组完整覆盖，就会走本地直连导致龟速。打开客户端「连接」面板确认这些子域名是否均命中 `Proxy` 策略。

### 2. 手机上 ChatGPT App 提示网络错误，但网页版能用怎么办？
手机端 iOS / Android 的官方 App 对代理环境与账号区服校验更严，除了保持小火箭/Stash 为「配置」分流并固定美国/日本节点外，还需确认系统没有残留其他国内定位或冲突 VPN。

### 3. 遇到 Claude 提示地区不支持，换了节点还是不行？
清理浏览器全部 `claude.ai` 相关缓存与站点数据，重启浏览器并确认客户端 `fake-ip` / 全局日志显示 `claude.ai` 确实走到了你选中的美/日节点后再试。
