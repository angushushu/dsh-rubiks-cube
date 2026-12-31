# 验证记录

最近复跑：2026-12-31 · Node.js v24.21.0 · 仓库独立化后（数据源改为随仓库携带的 `sources/` 快照）

## 1. 自动化检查

| 检查 | 命令 | 结果 |
|---|---|---|
| case 数据生成 + 26 项自检 | `node tools/gen-cases.mjs --check` | PASS：26 checks；42 cases；`ALG_SET_VERSION=2a5b5a8b5d14-2026-11-10` |
| case 数据独立测试 | `node tools/test-cases.mjs` | PASS：15/15 checks，1967 assertions |
| 纯逻辑（计划/会话/调度/统计/持久化/渲染数据） | `node tools/test-core.mjs` | PASS：27/27 checks，9938 assertions |
| bundle 打包 / 新鲜度 | `node tools/build.mjs --check` | PASS：313482 bytes，42 cases，zh/en 各 519 条字符串 |
| bundle 装配（ModuleLoader 契约 / slots / locale / 内嵌数据） | `node tools/test-client.mjs` | PASS：4/4 checks |
| bundle 静态 no-undef（可选） | `node tools/lint-bundle.mjs` | PASS：6844 references / 844 declarations；需要 `acorn`（设 `DSH_PROFILE_DIR` 或本地安装） |

数据自检覆盖：case 与 `sources/algset/roux-algset.json` 的逐条一致性、与 `sources/validation/signatures.json` 的 `caseState` 一致性、正向施加公式后角块复原、Roux 固定块 + 中心保持、42 个等价类全覆盖且不重复、确定性生成与新鲜度。完整断言由 `node tools/test-cases.mjs` 复跑。

## 2. 仓库独立化说明

- 将生成/测试所需的两份只读数据快照随仓库带上：`sources/algset/roux-algset.json`、`sources/validation/signatures.json`，脚本路径改为相对仓库根目录解析，不再依赖外部 Roux 工作区。
- 公开的 `roux-algset.json` 副本移除了 `source.collectionPath`（本机 Anki 数据库路径）；公式与 case 数据未变。因 `ALG_SET_VERSION` 是 algset 文件字节的哈希，版本号随之更新为 `2a5b5a8b5d14-2026-11-10`，不影响调度与训练记录（case id 未变）。哈希前会把行尾统一规范化为 LF，保证 Windows / Linux 检出一致（此前 CI 已发现并覆盖了 CRLF 差异问题）。
- `tools/tmp-focus.mjs` 为开发期临时脚本，不纳入版本库（已在 `.gitignore` 中忽略）。

## 3. 在线验证（历史记录）

v1.0.0 已在本机 DSH Desktop 的 desktop profile 中作为本地 bundle（`@local/dsh-cmll-trainer@1.0.0`，Loader row id `cmll-trainer`）安装；插件管理器显示 `enabled: true, installed: true`，`sidebar.panellist` 与 `main` 槽均出现对应注册。此次仓库独立化未改运行时逻辑，仅更新注释、数据路径与文档。

## 4. 建议的人工验收路径

1. 打开 DSH 左侧边栏的「CMLL 训练」→ 看到品牌栏、五个 tab、今日 hero。
2. 点「开始今日训练 / 30:00」→ 今日安排逐环节推进；切到别的面板再回来 → 出现「训练已暂停」并可继续。
3. 自由训练 → 观察复原 / 执行模式 → 揭示答案，按 `1 / 2 / 3` 自评进入下一题。
4. 计划 tab → 14 天节奏表与 case 掌握度点；统计 tab → 42 格热力图，点开单 case 详情。
5. 设置 → 切换配色（黄顶/白顶）与减少动画；导出 JSON → 重置 → 再导入，统计应恢复。
6. 刷新页面后训练数据仍在（localStorage `dsh.cmll-trainer.v1`）。
