# 验证记录

最近复跑：2026-12-31 · Node.js v24.21.0 · 仓库独立化后（数据源改为随仓库携带的 `sources/` 快照）

## 1. 自动化检查

| 检查 | 命令 | 结果 |
|---|---|---|
| case 数据生成 + 26 项自检 | `node tools/gen-cases.mjs --check` | PASS：26 checks；42 cases；`ALG_SET_VERSION=2a5b5a8b5d14-2026-11-10` |
| case 数据独立测试 | `node tools/test-cases.mjs` | PASS：15/15 checks，1967 assertions |
| 纯逻辑（计划/会话/调度/统计/持久化/渲染数据 + 自定义公式集 + 存储键迁移） | `node tools/test-core.mjs` | PASS：31/31 checks，10127 assertions |
| bundle 打包 / 新鲜度 | `node tools/build.mjs --check` | PASS：384544 bytes，42 cases，zh/en 各 592 条字符串 |
| bundle 装配（ModuleLoader 契约 / slots / locale / 内嵌数据） | `node tools/test-client.mjs` | PASS：4/4 checks |
| bundle 静态 no-undef（可选） | `node tools/lint-bundle.mjs` | PASS：8713 references / 1002 declarations；需要 `acorn`（设 `DSH_PROFILE_DIR` 或本地安装） |

数据自检覆盖：case 与 `sources/algset/roux-algset.json` 的逐条一致性、与 `sources/validation/signatures.json` 的 `caseState` 一致性、正向施加公式后角块复原、Roux 固定块 + 中心保持、42 个等价类全覆盖且不重复、确定性生成与新鲜度。完整断言由 `node tools/test-cases.mjs` 复跑。

自定义公式集测试覆盖：完整 54 贴纸面模拟器（标准面转、宽层、`M/E/S` 切片、整体转动、逆操作回环与群阶）、严格转动解析、文本 / JSON 两种导入格式与别名、逐行错误与重复名称 / 公式警告、导入 / 覆盖（保留统计） / 删除、导出 / 备份往返、旧备份迁移、启用开关与调度优先级、自定义 case 禁用随机 AUF 与随机棱块场景、完整 3D 与六面展开图布局。UI 另在本地无头 React harness 中验证了设置列表、导入预览（正常与报错）、自定义 case 的 3D 训练 / 揭示页以及统计页自定义集合卡片。

包名 / id 迁移测试覆盖：旧 `dsh.cmll-trainer.v1` 中的统计、设置、自定义公式集与旧活动会话 `dsh.cmll-trainer.active.v1` 自动迁移到 `dsh.rubiks-cube.v1` / `dsh.rubiks-cube.active.v1`，新键写入成功后删除旧键，新键损坏时回退旧键并修复，旧 `app: dsh-cmll-trainer` 备份仍可导入；bundle / slot 测试确认包名、模块 id、Loader id、面板 id 与 locale 命名空间全部切换为 `dsh-rubiks-cube` / `rubiksCube`。

v1.1.1 在 v1.1.0 基础上把界面显示名也统一；v1.1.2 进一步把中文界面标题与侧边栏改为「魔方训练营」（英文界面保持「Rubik's Cube Trainer」/「Rubik's Cube」）。README 截图已按新文案重新生成，测试与构建全部复跑通过。

v1.1.3 将许可证从 MIT 切换为 GNU General Public License v3.0（`GPL-3.0-only`）：`LICENSE` 替换为官方 GPLv3 全文，`package.json`、README 徽章与许可证说明同步更新；不涉及运行时代码，bundle 与测试结果不变。

## 2. 仓库独立化说明

- 将生成/测试所需的两份只读数据快照随仓库带上：`sources/algset/roux-algset.json`、`sources/validation/signatures.json`，脚本路径改为相对仓库根目录解析，不再依赖外部 Roux 工作区。
- 公开的 `roux-algset.json` 副本移除了 `source.collectionPath`（本机 Anki 数据库路径）；公式与 case 数据未变。因 `ALG_SET_VERSION` 是 algset 文件字节的哈希，版本号随之更新为 `2a5b5a8b5d14-2026-11-10`，不影响调度与训练记录（case id 未变）。哈希前会把行尾统一规范化为 LF，保证 Windows / Linux 检出一致（此前 CI 已发现并覆盖了 CRLF 差异问题）。
- `tools/tmp-focus.mjs` 为开发期临时脚本，不纳入版本库（已在 `.gitignore` 中忽略）。

## 3. 在线验证（历史记录）

v1.0.0 曾在 desktop profile 中以旧包名 `@local/dsh-cmll-trainer`（Loader row id `cmll-trainer`）安装；v1.1.0 已改为 `dsh-rubiks-cube`（Loader row id / 面板 id `dsh-rubiks-cube`）。插件管理器显示 `enabled: true, installed: true`，`sidebar.panellist` 与 `main` 槽均注册对应面板。

## 4. 建议的人工验收路径

1. 打开 DSH 左侧边栏的「CMLL 训练」→ 看到品牌栏、五个 tab、今日 hero。
2. 点「开始今日训练 / 30:00」→ 今日安排逐环节推进；切到别的面板再回来 → 出现「训练已暂停」并可继续。
3. 自由训练 → 观察复原 / 执行模式 → 揭示答案，按 `1 / 2 / 3` 自评进入下一题。
4. 计划 tab → 14 天节奏表与 case 掌握度点；统计 tab → 42 格热力图，点开单 case 详情。
5. 设置 → 切换配色（黄顶/白顶）与减少动画；导出 JSON → 重置 → 再导入，统计应恢复。
6. 刷新页面后训练数据仍在（localStorage `dsh.rubiks-cube.v1`）；从旧版升级时旧键 `dsh.cmll-trainer.v1` 会自动迁移一次。
