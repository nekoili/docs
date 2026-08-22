---
title: 系统架构
description: Ikaros 分层架构、模块划分与关键技术决策（ADR）摘要
---

# 系统架构

> 本文是对 Ikaros 主仓库《概要设计文档（HLD）》第 2 章"系统架构"的提炼总结，
> 完整内容见 [ikaros-dev/ikaros](https://github.com/ikaros-dev/ikaros) `docs/High-Level-Design.md`。

## 分层架构

```
┌─────────────────────────────────────────────────────────────────┐
│                        客户端层 (Clients)                        │
│  Web Console (Vue3 SPA) │ App (Flutter 六端) │ Subsonic 客户端    │
│  App：Windows/Android/iOS/macOS/Linux/Web，含视频/音乐/阅读      │
└───────────────────────────────┬─────────────────────────────────┘
                                │ HTTPS / HTTP
┌───────────────────────────────┴─────────────────────────────────┐
│                       接入层 (Security)                          │
│  SecurityWebFilterChain：Basic / Form / JWT / OAuth2 / TOTP      │
│  匿名用户 → RequestAuthorizationManager(RBAC) → 端点路由         │
├───────────────────────────────┬─────────────────────────────────┤
│                    路由层 (Router / Endpoint)                    │
│  CoreEndpointsBuilder (函数式路由 + SpringDoc)                   │
│  CustomEndpointsBuilder (自定义Scheme动态端点)                   │
│  PluginCompositeRouterFunction (插件端点)                        │
│  SubsonicRouter (/rest/** 协议分发)                              │
├───────────────────────────────┼─────────────────────────────────┤
│                    领域服务层 (Core Services)                    │
│  Subject/Episode/Collection/Attachment/Tag/Binding/Music/...     │
│  ★ 服务接口(api模块) + 默认实现(server模块, XxxService/Default)  │
├───────────────────────────────┼─────────────────────────────────┤
│                    横切能力层 (Infrastructure)                   │
│  缓存(CacheAspect: 内存/Redis) │ 任务(Task) │ 事件(Event)        │
│  Lucene搜索 │ 邮件通知 │ WebClient │ 全局异常处理                 │
├───────────────────────────────┼─────────────────────────────────┤
│                      数据访问层 (Store)                          │
│  R2DBC Repository (Spring Data R2DBC + 响应式 R2dbcTemplate)     │
├───────────────────────────────┼─────────────────────────────────┤
│                       数据存储层                                 │
│  PostgreSQL 18 │ Redis(可选) │ Lucene索引(工作目录/indices)      │
│  文件系统(附件) │ 工作目录(~/.ikaros: plugins/themes/statics)    │
└─────────────────────────────────────────────────────────────────┘
```

## 模块架构（Gradle 多模块）

```
ikaros
├── api/          ★ API契约层（独立可被插件依赖）
│   ├── constant/     常量（OpenApi/Security/String/File/App）
│   ├── core/         领域模型与操作接口（subject/episode/attachment/collection/
│   │                 tag/authority/role/user/meta/music/subsonic/binding/...）
│   ├── custom/       自定义Scheme模型（Custom注解/客户端/异常）
│   ├── endpoint/     端点接口（Endpoint/CustomEndpoint）
│   ├── infra/        工具（utils）与异常体系（exception）
│   ├── plugin/       插件API（BasePlugin/ExtensionPoint/事件/常量）
│   ├── search/       搜索契约（SearchParam/Result/SubjectDoc/Hint/Service）
│   ├── store/        枚举（enums）与仓库接口约定
│   └── wrap/         统一包装（CommonResult/PagingWrap）
│
├── server/        ★ 服务端实现（Spring Boot 应用）
│   ├── core/         领域服务实现（subject/attachment/binding/music/subsonic/...）
│   │                 ├── <domain>/endpoint    函数式路由端点
│   │                 ├── <domain>/service     服务接口+impl实现
│   │                 ├── <domain>/listener    事件监听
│   │                 └── <domain>/handler     责任链步骤/处理器
│   ├── security/     认证授权（basicauth/formlogin/jwt/oauth2/totp/logout）
│   ├── plugin/       PF4J 插件管理（加载器/扩展点发现/上下文隔离）
│   ├── search/       Lucene 索引实现
│   ├── cache/        缓存抽象（Aspect + 内存/Redis Manager）
│   ├── store/        实体（entity）+ 仓库（repository）
│   ├── custom/       自定义Scheme运行时
│   ├── console/      Console 静态资源托管
│   ├── theme/        主题服务
│   ├── config/       R2DBC/任务/异步/调度/全局异常等配置
│   └── resources/db/migration/   版本化 SQL 迁移
│
├── console/       ★ Web 控制台（Vue 3 SPA，构建产物嵌入 bootJar）
│   └── packages/     shared（共享类型/菜单）/ api-client（生成的API客户端）
│
├── platform/      平台相关模块
└── config/        Checkstyle 等构建配置
```

## 关键技术决策（ADR 摘要）

| 决策 | 方案 | 理由 |
|------|------|------|
| ADR-01 响应式栈 | Spring WebFlux + R2DBC | IO 密集场景（流媒体/大目录扫描）下高并发、低资源占用 |
| ADR-02 函数式路由 | RouterFunction + SpringDoc 编程式文档 | 与 WebFlux 契合，端点定义集中、便于插件聚合 |
| ADR-03 插件框架 | PF4J（org.pf4j） | 成熟、类加载器隔离、状态机完整（RESOLVED→STARTED→STOPPED/DISABLED/FAILED） |
| ADR-04 数据库迁移 | 版本化 SQL 迁移（Flyway 风格） | 无缝升级、破坏性变更受控（全面 PostgreSQL） |
| ADR-05 搜索 | Lucene + IKAnalyzer（中文分词） | 毫秒级全文检索，索引落盘工作目录，支持重建 |
| ADR-06 缓存 | 注解切面（Mono/Flux Cacheable/Evict）+ 内存/Redis 可切换 | 对业务代码侵入小，可开关 |
| ADR-07 ID 生成 | UUID v7（时间有序）为主键默认值 | 分布式友好、索引性能优于 UUID v4 |
| ADR-08 附件驱动 | Fetcher 扩展点 + 挂载服务 | 本地/WebDAV/插件自定义统一抽象，安全校验集中 |
| ADR-09 授权模型 | 权限目标字符串（Authority Target）+ 角色绑定 | 细粒度到接口路径，MASTER 超管兜底 |

## 核心机制（要点）

- **端点聚合**：`CoreEndpoint` 统一收集；`CustomEndpoint` 支持自定义 Scheme 动态生成端点；插件端点经 `PluginCompositeRouterFunction` 聚合。
- **领域服务模式**：`XxxService`（接口，位于 api 模块）+ `DefaultXxxService`（实现，位于 server 模块），类/方法/属性要求中文 Javadoc。
- **附件驱动**：`AttachmentDriverFetcher` 扩展点是本地/WebDAV/插件（如 S3）驱动的统一接入点，流式接口支持 Range（206）与外部直链 307 重定向。
- **目录绑定工作流**：通过责任链步骤（`DirectoryBindingStep`）将本地目录扫描结果绑定为条目/剧集。

> 更多设计细节（核心设计模式与机制、部署架构、接口总览）请参考 HLD 原文。