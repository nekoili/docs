---
title: 贡献指南
description: Ikaros 开源参与指南：协作流程规范、代码贡献步骤、提交与 PR 规范
---

# 贡献指南

> 本文整理自 Ikaros 主仓库根目录 `CONTRIBUTING.md`，
> 原文见 https://github.com/ikaros-dev/ikaros/blob/main/CONTRIBUTING.md
>
> 仓库开发环境的搭建（JDK 21 + Gradle + PostgreSQL + Vue 3）见
> [快速开始（安装）](/docs/getting-started/prepare) 与项目 README。

## 协作流程规范

新需求、新交互（特别是偏向破坏性的更新）：**确定的先提 issue，不确定的提 discussion**，
确定后再创建或转为 issue；issue 定了之后，再 fork 切新分支提 PR。

- 一个 discussion 对应多个 issue
- 一个 issue 对应一个问题，一个 PR 解决一个问题

```mermaid
flowchart TD
    S([新需求 / 新交互<br/>特别是破坏性更新]) --> Q{是否确定？}
    Q -->|确定| I1[创建 issue]
    Q -->|不确定| D1[创建 discussion 讨论]
    D1 --> Q2{讨论后确定？}
    Q2 -->|是| I2[创建或转为 issue]
    Q2 -->|否| D1
    I2 --> I1
    I1 --> F[fork 仓库切新分支<br/>进行开发]
    F --> P[提交 PR]
    P --> M[合并，issue 关闭]
    D1 -.->|一个 discussion 可衍生多个 issue| I1
    I1 -.->|一个 issue 对应一个问题| P
```

## 代码贡献步骤

### 1. Fork 仓库

点击 [Ikaros 仓库](https://github.com/ikaros-dev/ikaros) 主页右上角 `Fork` 按钮。

### 2. Clone 仓库到本地

```bash
git clone https://github.com/{YOUR_USERNAME}/ikaros --recursive
```

### 3. 添加主仓库（upstream）

方便未来同步主仓库最新 commits，并基于最新代码创建分支：

```bash
git remote add upstream https://github.com/ikaros-dev/ikaros.git
git fetch upstream
```

### 4. 初始化 git submodule

主题模板通过 git submodule 关联了另一个仓库：

```bash
git submodule init
git submodule update
```

### 5. 创建新的开发分支

从主仓库的主分支（main）创建：

```bash
git checkout upstream/main
git checkout -b {YOU_BRANCH_NAME}
```

### 6. 开发

在新分支上进行开发。

### 7. 提交代码

```bash
git add .
git commit -s -m "Fix a bug or issue"
```

### 8. 推送到你的 fork 库

提交 PR 前尽量与上游保持同步：

```bash
git fetch upstream main
git merge upstream/main   # 有冲突需手动解决
git push origin {YOU_BRANCH_NAME}
```

### 9. 创建 Pull Request

完成代码编写、测试与自测后，在自己的 fork 页面选择 `New pull request`，
向主仓库的 `main` 分支提交 PR，等待 Code Review。

注意事项：

- 提交 PR 前请充分自测
- 每个 PR 尽量只解决一个 issue
- 应尽可能多地添加单元测试，集成测试和 E2E 测试视情况添加

### 10. Review 后更新 commits

直接在当前分支 commit 并 push 即可，无需关闭重开 PR：

```bash
git add .
git commit -s -m "Refactor some code according code review"
git push origin bug/xxx
```

> 进入 Code Review 阶段后**不要强制推送**（force push），否则 Reviewers 需要从头 Review。

### 11. PR 合并后的操作

```bash
# 删本地分支
git checkout main
git branch -D {YOU_BRANCH_NAME}
# 删远端 fork 分支
git push origin --delete {YOU_BRANCH_NAME}
# 清理远端分支引用
git remote prune origin
# 更新本地与 fork 主分支
git pull upstream main
git push origin main
```

## 提交 / PR 规范（补充约定）

Ikaros 主仓库在协作实践中还遵循以下约定（见项目内 `AGENTS.md` / 提交记录）：

- Commit 消息格式：`type(scope): 中文描述`，如 `fix(attachment): 附件流接口重定向由 302 改为 307`
- type 取值：feat / fix / refactor / chore / docs / config / style / perf / test
- 服务实现类命名：`XxxService` + `DefaultXxxService`；所有类/方法/属性加中文 Javadoc
- 必须添加单元测试；必须更新 `CHANGELOG.md`
- 不使用 `Signed-off-by` / `Co-Authored-By` 尾部签名

## 参考

- 本指南参考 [开源项目 Halo 贡献指南](https://github.com/halo-dev/halo/blob/master/CONTRIBUTING.md)