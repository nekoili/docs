---
title: 产品需求
description: Ikaros 产品需求概述：目标用户、功能需求编号体系、非功能需求与数据模型概览
---

# 产品需求

> 本文是对 Ikaros 主仓库《产品需求文档（PRD）》的提炼总结，
> 完整内容见 [ikaros-dev/ikaros](https://github.com/ikaros-dev/ikaros) `docs/Product-Requirements-Document.md`。

## 产品概述

Ikaros 是一款自托管的番剧 / 漫画 / 音乐 / 小说内容管理与播放系统，面向个人与家庭场景：

- 统一管理多类媒体内容（动画、漫画、游戏、音乐、小说、现实影视、其他）
- 支持本地目录扫描绑定与在线资源下载（插件生态）
- 多端消费：Web Console、Flutter 客户端（Windows/Android/iOS/macOS/Linux/Web）
- 兼容 Subsonic 客户端（音乐流媒体协议）

## 目标用户与使用场景

| 用户 | 场景 |
|------|------|
| 个人媒体爱好者 | 收藏/整理本地番剧、漫画、音乐、小说，跨设备观看 |
| 家庭用户 | 集中部署（NAS/1Panel），家庭成员共享收藏与进度 |
| 轻度折腾用户 | 使用插件接入在线源（bgm.tv 同步、115、Jellyfin、Mikan 等） |

## 功能需求编号体系

PRD 按域编号功能需求，格式为 `FR-<域>-<序号>`，主要域：

| 域 | 覆盖内容 |
|----|----------|
| FR-APP | 客户端 App：看番/听歌/阅读/追番等场景 |
| FR-SUBJECT / FR-EPISODE | 条目与剧集管理 |
| FR-ATTACHMENT | 附件与附件驱动管理 |
| FR-COLLECTION | 收藏、进度、评分 |
| FR-PLUGIN | 插件体系 |
| FR-SYNC | 外部平台同步（bgm.tv / TMDB / AniDB / TVDB / VNDB / 豆瓣） |

> 该编号体系同时用于需求与设计文档的追溯（LLD 各模块章节引用对应 FR）。

## 非功能需求（NFR）要点

- 响应式性能：流媒体播放与目录扫描场景低资源占用、高吞吐（技术选型见[系统架构](./architecture.md)）
- 可部署性：Docker / 1Panel / 快速启动 Jar 三种方式
- 数据安全：默认强制登录，匿名访问可配置；附件访问鉴权集中
- 可扩展性：插件（PF4J）与自定义 Scheme 双通道扩展

## 数据模型概览（PRD 视角）

PRD 中描述的数据模型与主仓库《内容数据结构文档》一致：

- **条目（Subject）**：统一模型，`type` 区分 ANIME/COMIC/GAME/MUSIC/NOVEL/REAL/OTHER
- **剧集（Episode）**：条目的二级结构（集/歌曲/话/章节），`group` + `sequence` 组织
- **附件（Attachment）**：文件实体，经 `attachment_reference` 绑定条目/剧集

> 详细结构见[数据模型](./data-model.md)。

## 版本规划与里程碑（摘要）

| 版本 | 重点 |
|------|------|
| v1.0 | 条目/剧集/附件基础模型、Web Console、本地附件驱动 |
| v1.1 | 附件驱动扩展（WebDAV）、目录绑定、收藏进度 |
| v1.2 | 音乐模块、子索尼克（Subsonic）兼容、目录绑定工作流、搜索 |
| 后续 | 客户端 App 六端、漫画/小说阅读体验完善、插件生态扩充 |

> 详细章节（风险与约束、成功指标、附录）请参考 PRD 原文。