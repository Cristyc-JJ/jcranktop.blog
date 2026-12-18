---
title: Clash 策略组与规则分流实战｜select、url-test 与覆写规则示例
description: 实战讲解 Clash/Mihomo 策略组配置与规则匹配优先级，展示如何为 AI 工具、GitHub 与流媒体单独指定节点并保持国内流量直连。
---

# Clash 策略组与规则分流实战

> **更新时间**：2026-12-18 ｜ **适用对象**：希望精细控制不同网站走不同地区节点、避免自动切换 IP 的桌面端与 Stash 用户

很多机场下发的默认订阅虽然已经自带分流规则，但有时你希望更精细地控制流量：例如让 **ChatGPT 固定走日本或新加坡节点**、让 **Netflix 固定走香港/台湾节点**、同时让 **公司内部域名强制直连**。掌握策略组（`proxy-groups`）与规则（`rules`）的组合方式，就能轻松实现按业务自动分流。

---

## 一、三类最常用的策略组配置模板

在 Clash YAML 语法中，日常 90% 的场景只需用到 `select`、`url-test` 和 `fallback`：

```yaml
proxy-groups:
  - name: "节点选择"
    type: select
    proxies:
      - "自动选择"
      - "故障转移"
      - "香港节点"
      - "日本节点"
      - "新加坡节点"

  - name: "自动选择"
    type: url-test
    url: "http://www.gstatic.com/generate_204"
    interval: 300
    tolerance: 50
    proxies:
      - "香港-01"
      - "日本-01"
      - "新加坡-01"

  - name: "AI工具"
    type: select
    proxies:
      - "新加坡-01"
      - "日本-01"
      - "美国-01"
```

### 参数要点解析
- **`tolerance: 50`**：在 `url-test` 中非常重要！表示只有当新节点比当前节点延迟低 **50ms 以上** 才切换，防止两台节点延迟接近时来回频繁跳变。
- **AI 分组务必用 `select`**：把 `AI工具` 设为手动选择，并把香港节点排除在外或置于非默认位置，即可彻底避免访问 Claude / ChatGPT 时出口 IP 乱跳。

---

## 二、常见分流规则指令速查

| 规则关键字 | 匹配方式 | 典型示例 | 说明 |
| :--- | :--- | :--- | :--- |
| `DOMAIN` | 完整域名精确匹配 | `DOMAIN,api.openai.com,AI工具` | 仅命中完全一致的域名 |
| `DOMAIN-SUFFIX` | 域名后缀匹配（最常用） | `DOMAIN-SUFFIX,github.com,节点选择` | 命中 `github.com` 及其所有子域名 |
| `DOMAIN-KEYWORD` | 域名关键词模糊匹配 | `DOMAIN-KEYWORD,openai,AI工具` | 域名中包含该词即命中，注意别过宽误伤 |
| `IP-CIDR` | 目标 IP 网段匹配 | `IP-CIDR,192.168.0.0/16,DIRECT,no-resolve` | 局域网段必加 `no-resolve` 跳过 DNS |
| `GEOSITE` | 内置域名分类库 | `GEOSITE,cn,DIRECT` | Mihomo 内置海量国内域名自动直连 |
| `GEOIP` | 目标 IP 归属国家 | `GEOIP,CN,DIRECT` | 放在规则底部拦截剩余国内 IP |
| `MATCH` | 全局兜底规则 | `MATCH,节点选择` | 必须位于 `rules` 最后一行 |

---

## 三、如何安全添加自定义规则（不丢失修改）

千万不要直接打开机场下载的配置文件修改 `rules`，因为订阅一更新就会被覆盖。请按客户端选用对应覆写方式：
- **Clash Verge Rev**：在「订阅」页右键该配置 → 选择 **「编辑覆写 / Merge」**，通过 `prepend-rules` 将自定义规则插到最顶部。
- **Stash**：在「覆写 (Overrides)」中新建规则片段并绑定到当前订阅，详见 [Stash 规则覆写高级用法](/tutorials/stash/overrides)。

---

## 四、常见问题 FAQ

### 1. 我加了一条 `DOMAIN-SUFFIX,example.com,AI工具`，为什么没生效？
请检查该规则是否写在了 `MATCH` 或 `GEOIP,CN` 的后面，或者未放在 `prepend-rules` 顶部。Clash 规则按从上到下顺序执行，先命中即停止。

### 2. `no-resolve` 参数在 `IP-CIDR` 规则里是干什么用的？
当规则里出现 `IP-CIDR` 或 `GEOIP` 时，如果用户访问的是域名，内核通常需要先解析出 IP 才能匹配；加上 `no-resolve` 后，若当前仅针对域名阶段匹配，则不触发额外 DNS 解析，可减少不必要的解析延迟。

### 3. 如何查看某个网页当前到底走了哪个策略组和节点？
打开客户端的 **「连接 (Connections)」** 实时面板，在顶部搜索框输入目标网站域名，即可直观看到它命中的规则名称（Rule）以及最终出口节点（Chain）。
