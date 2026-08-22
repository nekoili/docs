---
title: 数据模型
description: Ikaros 内容数据模型：Subject/Episode/Attachment 统一模型、ER 图与音乐/漫画/小说映射
---

# 数据模型

> 本文整合自 Ikaros 主仓库《内容数据结构文档》文档族\n> （`docs/data-structure/README.md` 及 subject/music/comic/novel 分篇）。\n> 主仓库原文：https://github.com/ikaros-dev/ikaros/tree/main/docs/data-structure

## 核心设计思想

Ikaros 的内容数据采用 **"一种条目、二级剧集、通用附件"** 的统一模型，而不是为每种媒体类型分别建表：

```
Subject（条目，type 区分 ANIME/COMIC/GAME/MUSIC/NOVEL/REAL/OTHER）
   └── Episode（剧集/歌曲/话/章节，group + sequence 组织）
          └── Attachment（附件/文件，经 attachment_reference 绑定）
```

| 内容类型 | 条目 | 剧集 | 附件绑定 | 前端绑定方式 |
|----------|------|------|----------|--------------|
| 动画 ANIME | Subject | 集（MAIN 正片 / OP / ED / SP…） | 每集 1 个视频（可选字幕） | 单资源 |
| 音乐 MUSIC | Subject（专辑） | 歌曲（MAIN，sequence=曲序） | 每首歌 1 音频（可多资源：音频+歌词） | 多资源 |
| 漫画 COMIC | Subject | 话/卷（MAIN，sequence=话序） | 每话多张页面图片（按附件 ID 排序） | 多资源 |
| 小说 NOVEL | Subject | 章节（MAIN，sequence=章序） | 每章 1 个文本文件 | 单资源 |

> 单/多资源判定：前端 `SubjectDetails.vue#initEpisodeHasMultiResource` —— ANIME/GAME/NOVEL 单资源，其余多资源。

## 全局 ER 图

```mermaid
erDiagram
    SUBJECT ||--o{ EPISODE : "包含"
    SUBJECT ||--o{ SUBJECT_COLLECTION : "被收藏"
    SUBJECT ||--o{ SUBJECT_RELATION : "关联(出)"
    SUBJECT ||--o{ SUBJECT_SYNC : "同步"
    SUBJECT ||--o{ SUBJECT_PERSON : "参与人员"
    SUBJECT ||--o{ SUBJECT_CHARACTER : "登场角色"
    SUBJECT ||--o{ ATTACHMENT_REFERENCE : "绑定附件"
    EPISODE ||--o{ EPISODE_COLLECTION : "观看进度"
    EPISODE ||--o{ ATTACHMENT_REFERENCE : "绑定附件"
    ATTACHMENT ||--o{ ATTACHMENT_REFERENCE : "被引用"
    ATTACHMENT ||--o{ ATTACHMENT_RELATION : "附件间关系"
    ATTACHMENT }o--|| ATTACHMENT_DRIVER : "由驱动提供"
    PERSON }o--o{ CHARACTER : "person_character"
    PERSON }o--o{ SUBJECT : "subject_person"
    CHARACTER }o--o{ SUBJECT : "subject_character"
    IKUSER ||--o{ SUBJECT_COLLECTION : "收藏"
    IKUSER ||--o{ EPISODE_COLLECTION : "进度"

    SUBJECT {
        uuid id PK
        varchar type "SubjectType"
        varchar name
        varchar name_cn
        varchar cover
        varchar infobox "key:value 逐行"
        varchar summary
        boolean nsfw
        timestamp air_time
        double score
    }
    EPISODE {
        uuid id PK
        uuid subject_id FK
        varchar name
        varchar ep_group "EpisodeGroup"
        real sequence
        varchar description
        timestamp air_time
    }
    ATTACHMENT {
        uuid id PK
        uuid parent_id "目录树父节点"
        varchar type "File/Directory/Driver_*"
        varchar url / path / fs_path
        varchar name
        bigint size
        boolean deleted
        uuid driver_id
        varchar sha1
    }
    ATTACHMENT_REFERENCE {
        uuid id PK
        varchar type "SUBJECT/EPISODE/USER_AVATAR"
        uuid attachment_id
        uuid reference_id
    }
```

## 核心表与约束

| 表 | 作用 | 关键约束 |
|----|------|----------|
| `subject` | 条目主表 | `type`/`name`/`nsfw` 必填 |
| `episode` | 剧集/歌曲/话/章节 | **唯一 `(subject_id, ep_group, sequence, name)`** |
| `attachment` | 附件（文件） | 唯一 `(type, parent_id, name)`；不含审计字段 |
| `attachment_driver` | 附件驱动（LOCAL/WEBDAV/CUSTOM） | — |
| `attachment_reference` | 附件↔条目/剧集绑定 | `type` ∈ SUBJECT/EPISODE/USER_AVATAR |
| `attachment_relation` | 附件间关系（视频↔字幕） | `type=VIDEO_SUBTITLE` |
| `subject_collection` | 用户收藏 | `type` ∈ WISH/DOING/DONE/SHELVE/DISCARD |
| `episode_collection` | 剧集进度 | finish/progress/duration |
| `subject_relation` | 条目关系（前传/续集/OST…） | `relation_type` + 目标条目 |
| `subject_sync` | 外部同步 | **唯一 `(platform, platform_id)`** |
| `tag` | 标签（SUBJECT/EPISODE/ATTACHMENT） | — |

> 通用约定：主键均为 uuidv7（时间有序）；业务实体默认含审计字段\n> （create_time/create_uid/update_time/update_uid/ol_version/delete_status），`attachment` 除外。

## 聚合视图（API 层）

- `EpisodeRecord(episode, List<EpisodeResource>)`：剧集 + 附件资源（attachmentId/url/canRead/name/tags）
- `SubjectRecord(subject, List<EpisodeRecord>, List<Tag>, List<SubjectSync>, extra)`：条目完整聚合
- 资源按 **attachment_id（uuidv7 时间序）** 排序 —— 漫画页序、字幕顺序即绑定顺序

## 各内容类型详细文档

- 条目结构：见主仓库 `docs/data-structure/subject.md`（含 infobox 约定、收藏/同步/关系/人员/角色关联）
- 音乐：`docs/data-structure/music.md`（专辑=Subject(MUSIC)、歌曲=Episode 映射、播放数据流）
- 漫画：`docs/data-structure/comic.md`（卷/话/页三级结构、页序约定、阅读流程）
- 小说：`docs/data-structure/novel.md`（章节=Episode、每章单文本附件、阅读流程）