---
title: 模块详细设计
description: Ikaros 各核心模块详细设计摘要：安全认证、条目剧集附件、收藏、目录绑定、搜索、插件、音乐、客户端 App 与测试设计
---

# 模块详细设计

> 本文是对 Ikaros 主仓库《详细设计文档（LLD）》的模块级提炼总结，
> 完整内容见 [ikaros-dev/ikaros](https://github.com/ikaros-dev/ikaros) `docs/Low-Level-Design.md`。

## 模块设计总则

- 分层：`api`（契约）→ `server`（`endpoint` 路由 → `service` 领域服务 → `store` 数据访问）
- 服务接口与实现分离：`XxxService` / `DefaultXxxService`
- 响应式全链路：`Mono` / `Flux` 从端点贯通到 R2DBC 数据访问
- 端点函数式注册：`SpringdocRouteBuilder` 同时生成 OpenAPI 文档

## 核心模块要点

### 安全与认证

- 认证链：Basic / Form / JWT / OAuth2 / TOTP（多因素可选）
- 授权：`RequestAuthorizationManager` 基于权限目标字符串做 RBAC 判定；`MASTER` 角色兜底
- 匿名访问按端点配置（如条目列表可匿名读）

### 用户 / 角色

- `ikuser` 表承载账号（username 唯一），角色（role）+ 权限目标（authority）绑定
- 用户头像经 `attachment_reference(type=USER_AVATAR)` 绑定附件

### 条目（Subject）模块

- 统一条目模型 + `SubjectType` 枚举；`Subject` DTO 必填：`type` / `name` / `nsfw`
- `infobox` 为 `key: value` 逐行文本（前端解析为 Map 展示）
- 关联：收藏（subject_collection）、关系（subject_relation）、同步（subject_sync）、人员/角色
- 聚合视图 `SubjectRecord`：条目 + 剧集（含资源）+ 标签 + 同步信息 + 扩展

### 剧集（Episode）模块

- 唯一约束 `(subject_id, ep_group, sequence, name)`
- 资源绑定：`attachment_reference(type=EPISODE)`，按附件 ID（uuidv7 时间序）排序返回 `EpisodeResource`
- `episode_sequence_regular`：正则责任链自动从附件文件名解析剧集序号/分组
- 自定义剧集列表：`episode_list` 系列表

### 附件（Attachment）模块

- 目录树组织（`parent_id` 指向父目录，虚拟根 `V_ROOT_DIRECTORY_PARENT_ID`）
- 附件驱动：LOCAL / WEBDAV / CUSTOM（插件，如 S3），驱动表存挂载与凭证
- 流式接口：`GET /attachment/stream/id/{id}`，本地代理流（Range 206）或外部直链 307 重定向
- 附件间关系：`attachment_relation(type=VIDEO_SUBTITLE)` 视频↔字幕

### 收藏（Collection）模块

- 条目收藏：WISH / DOING / DONE / SHELVE / DISCARD + 私密 + 短评 + 评分
- 剧集进度：finish / progress / duration，驱动"看到第几集"

### 目录绑定工作流

- 责任链步骤（`DirectoryBindingStep`）：扫描预览 → 媒体探测（视频/音频/字幕轨道）→ 确认分配 → 幂等写入条目/剧集/音乐

### 搜索与缓存

- Lucene + IKAnalyzer 中文分词；索引落盘工作目录，支持重建
- 注解缓存（Mono/Flux Cacheable/Evict），内存/Redis 可切换

### 插件系统

- PF4J 生命周期管理；扩展点：附件驱动 Fetcher、端点注册、事件监听、自定义 Scheme
- 插件打包为独立 jar 放入 `~/.ikaros/plugins`

### 音乐模块（v1.2）

- 专辑=Subject(MUSIC)，歌曲=Episode，音频附件经 attachment_reference 绑定
- Subsonic 兼容端点（`/rest/**`）复用同一数据源

### 客户端 App

- Flutter 六端（Windows/Android/iOS/macOS/Linux/Web）
- 看番（视频流+字幕）、听歌（音频流）、阅读（漫画逐页/小说文本）

## 数据库表结构（LLD 第 13 章摘要）

核心表：`subject` / `episode` / `attachment` / `attachment_driver` / `attachment_reference` /
`attachment_relation` / `subject_collection` / `episode_collection` / `subject_relation` /
`subject_sync` / `subject_person` / `subject_character` / `person` / `character` / `tag` /
`episode_list` 系列 / `episode_sequence_regular` / `custom` + `custom_metadata` / `task` / `ikuser`

> 各表字段、约束与 ER 图见[数据模型](./data-model.md)与主仓库 `docs/data-structure/` 文档族。

## 关键时序图（LLD 第 14 章示例）

```mermaid
sequenceDiagram
    participant C as Console
    participant E as SubjectEndpoint
    participant S as SubjectService
    participant R as SubjectRepository

    C->>E: GET /subject/{id}
    E->>S: findById(id)
    S->>R: findById(id)
    R-->>S: SubjectEntity
    S->>S: 转换 DTO + 聚合 Episode/资源
    S-->>E: SubjectRecord
    E-->>C: JSON
```

## 测试设计（LLD 第 16 章摘要）

- 单元测试：Mockito 单测为主（服务层、端点路由行为）
- 集成测试：R2DBC + 内存库（H2 PG 兼容模式）
- E2E：Console 关键链路（条目增删改、附件上传、播放）

> 各模块完整类图、字段说明与详细时序请参考 LLD 原文。