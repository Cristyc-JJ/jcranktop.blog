---
title: 更新记录｜机场TOP榜（jcranktop.blog）V4.0 架构级升级与核验日志
description: 完整记录机场TOP榜从 V1.0 到 V4.0 全站统一三栏架构、全局机场推荐侧边栏、Hero 立体重设计与深度文章扩充的演进历程。
---

# 全站更新记录

## 2026-12-18｜V4.0 全站架构级深度重构

- **全站统一三栏布局上线**：重构 [GlobalLayout.vue](file:///c:/Users/Administrator/Desktop/jcranktop.blog/docs/.vitepress/theme/components/GlobalLayout.vue) 与 [HomePageLayout.vue](file:///c:/Users/Administrator/Desktop/jcranktop.blog/docs/.vitepress/theme/components/HomePageLayout.vue)，使**首页与全站所有核心页面**均拥有统一的左侧全局机场推荐导航栏（7 大分区）、中间弹性主内容区及右侧上下文感知辅助栏（桌面端 `1540px` 宽幅三栏，移动端自动切换为顶部导航 + 抽屉侧栏）。
- **统一数据源与侧边栏管理**：抽离 [sidebar.ts](file:///c:/Users/Administrator/Desktop/jcranktop.blog/docs/.vitepress/data/sidebar.ts) 作为全局唯一侧边栏数据源，实现全站 7 大分区（推荐/品牌/套餐/线路/客户端/排障/知识中心）与 71 篇真实文档的精确同步。
- **首页 Hero 与 16 模块重构**：升级 3D 全球网络 Hero（更大尺度地球 Canvas + 坐标网格 + 多意图搜索 + 边缘节点直达条），首页补齐 16 项完整内容模块。
- **核心文档深度扩充**：全面扩写套餐价格大全、流量倍率机制、CN2 GT/GIA 线路、Shadowrocket/V2RayN/Stash 完整实战教程及 DNS/宽带差异深度排查指南。

## 2026-12-18｜V3.0 20 大分类侧边栏与 Hero 重设计

- 建立 20 个一级目录与 3 级嵌套侧边栏，新增 AI/流媒体、安全隐私、新手入门、订阅格式与 Clash Verge 分平台安装等 8 篇专题。

## 2026-12-18｜V2.0 品牌真实资料与交互对比系统上线

- 导入 12 家品牌 `.webp` 官方标识与结构化套餐数据，建立六态数据治理与交互式套餐比较系统。

## 2026-12-18｜V1.0 站点初始化

- 完成 VitePress + Vue 3 + TypeScript 基础工程、自动 Sitemap 与 Apache 静态部署配置。
