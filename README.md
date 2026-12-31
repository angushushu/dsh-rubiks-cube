<p align="center">
  <img src="assets/readme-hero.png" alt="dsh-rubiks-cube — Roux 优先的 3D 魔方公式训练器" width="100%">
</p>

<p align="center">
  <a href="https://github.com/angushushu/dsh-rubiks-cube/actions/workflows/ci.yml"><img src="https://github.com/angushushu/dsh-rubiks-cube/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://github.com/angushushu/dsh-rubiks-cube/releases/latest"><img src="https://img.shields.io/github/v/release/angushushu/dsh-rubiks-cube?style=flat-square&label=release" alt="Latest release"></a>
  <img src="https://img.shields.io/badge/DSH-%5E0.4.0--rc.2-4c8dff?style=flat-square" alt="DeepSeek Harness compatibility">
  <a href="LICENSE"><img src="https://img.shields.io/github/license/angushushu/dsh-rubiks-cube?style=flat-square" alt="GPL-3.0 License"></a>
  <img src="https://img.shields.io/badge/dependencies-0-2ea44f?style=flat-square" alt="zero dependencies">
  <img src="https://img.shields.io/badge/data-local--first-6b7a90?style=flat-square" alt="local-first">
</p>

<p align="center">
  <b>在 DeepSeek Harness 侧边栏里直接练魔方公式的 3D 自适应训练器。</b><br>
  内置 Roux CMLL 42 例；导入你自己的 OLL / PLL / COLL / LSE / ZBLL 等任意公式列表。<br>
  观察 → 复原 → 自评，轻量 FSRS 安排复习；纯前端、零依赖，所有数据只留在本机浏览器。
</p>

> **图标就是 Roux 的起手式。** 白色方块上，红 / 蓝两座桥已经搭好；顶层与前后中心留白——先把两个 1×2×3 块做好，剩下的交给 CMLL 与 LSE。

## 📸 界面预览

<table>
  <tr>
    <td width="50%" align="center"><img src="assets/screenshot-train.png" alt="自定义公式的 3D 训练与揭示"></td>
    <td width="50%" align="center"><img src="assets/screenshot-import.png" alt="导入公式列表与逐条校验"></td>
  </tr>
  <tr>
    <td align="center"><sub><b>自定义公式 · 3D 观察复原与揭示</b><br>完整 54 贴纸状态，精确逆公式打乱</sub></td>
    <td align="center"><sub><b>导入自己的公式列表</b><br>JSON / 文本、逐条校验、即时预览，不限 CMLL</sub></td>
  </tr>
  <tr>
    <td width="50%" align="center"><img src="assets/screenshot-stats.png" alt="统计页的自定义集合进度"></td>
    <td width="50%" align="center"><img src="assets/screenshot-settings.png" alt="设置页 - 自定义公式集管理"></td>
  </tr>
  <tr>
    <td align="center"><sub><b>统计</b> · 自定义集合进度、到期与正确率</sub></td>
    <td align="center"><sub><b>公式集管理</b> · 模板、导入、启用、导出、删除</sub></td>
  </tr>
</table>

## ✨ v1.1 发布亮点

- **自定义公式列表导入** — JSON / TXT / CSV / TSV 或直接粘贴，不限于 CMLL；逐条语法与回环校验，错误定位到行；同名覆盖保留进度。
- **完整 3D 状态渲染** — 自定义公式由内置 54 贴纸 3×3 模拟器生成 case，完整 3D 魔方与六面展开图，支持 `R/L/U/D/F/B`、宽层、`M/E/S`、`x/y/z`。
- **统一包名与插件 id** — 包名、Loader id、面板 id、客户端模块 id 全部统一为 `dsh-rubiks-cube`。
- **界面显示名统一** — 中文界面标题与侧边栏统一为「魔方训练营」；英文界面为 Rubik's Cube Trainer / Rubik's Cube。
- **数据自动迁移** — 旧 `dsh.cmll-trainer.v1` / `.active.v1` 自动迁移到 `dsh.rubiks-cube.v1` / `.active.v1`；旧备份仍可导入。
- **Roux 优先** — 内置 42 个 CMLL，带随机 AUF、随机 `U/M` 棱块场景、轻量 FSRS、错题池与掌握度热力图。

## 🚀 快速开始

**环境要求**：DeepSeek Harness `^0.4.0-rc.2`（已在 DSH Desktop 0.4.0-rc.2 上验证）；Node.js 20+ 仅本地构建 / 测试需要。插件运行时无第三方依赖。

1. 在 DSH 的插件管理器中安装本仓库（可选本地目录，或从 [Releases](https://github.com/angushushu/dsh-rubiks-cube/releases) 下载 `.tgz` 包安装）。
2. 按提示重启 DSH（如需要），左侧边栏会出现 **「魔方训练营」**。
3. 打开侧边栏即可开始；自定义公式在 **设置 → 自定义公式集** 导入。

> 从旧版 `@local/dsh-cmll-trainer` 升级：把本目录重新安装为 bundle（新包名 `dsh-rubiks-cube`）并重启一次，旧训练数据会自动迁移，不需要重新导入。

## ✨ 功能一览

| | 功能 | 说明 |
|:--:|---|---|
| 🧩 | **自定义公式集** | 导入 JSON / 文本公式列表，不限于 CMLL（OLL、PLL、COLL、LSE、ZBLL……）；逐条校验、完整 3D / 展开图、本地保存，与内置 42 例共存。 |
| 🧊 | **真 3D case** | 内置 3D 透视投影，可拖动旋转、双击复位；也可切换展开图。内置 CMLL 只渲染确定信息，自定义公式渲染完整 54 贴纸状态。 |
| 🎲 | **真实场景打乱（CMLL）** | 逆公式 + 随机 `U/M` 序列 + 随机 AUF，每次都是不同的真实 CMLL 场景。 |
| 🧠 | **自适应复习** | 轻量 FSRS 遗忘曲线 + 错题回炉；到期复习优先，空闲时按路线自动解锁新 case；自定义集合启用后排在队列前面。 |
| 🎯 | **观察复原** | 正面只给打乱与 case 图，不提前露公式；`Space` 翻面，`1 / 2 / 3` 自评，直接下一题。 |
| 📊 | **进度统计** | 8 组 CMLL 进度、42 case 热力图、自定义集合进度卡片、到期复习、正确率、近 14 天活跃度与最近尝试。 |
| 🔒 | **本地优先** | 纯前端、无后端、零第三方依赖；`localStorage` 自动保存，支持 JSON 导出 / 导入与单集合导出。 |

## 🧩 自定义公式列表

入口：**设置 → 自定义公式集 → 导入公式列表**。可以上传文件或直接粘贴，支持 JSON 与便于手写的文本格式；**不限于 CMLL**：CFOP OLL / PLL、COLL、LSE、2-look、ZBLL 等任意公式列表都可以。

**文本格式**（每行 `名称 | 公式 | 分组`；分组可省略，也支持 Tab 或 `名称: 公式`）：

```text
# name: CFOP PLL
# description: 可选说明
Aa | R U R' F' R U R' U' R' F R2 U' R' | PLL
Ab | F R U' R' U' R U R' F' R U R' U' R' F R F' | PLL
```

**JSON 格式**（对象或顶层 case 数组均可；字段别名 `title` / `formula` / `algorithm` / `category` 等也兼容）：

```json
{
  "name": "My OLL",
  "description": "Optional",
  "cases": [
    { "name": "OLL 21", "alg": "R U2 R' U' R U R' U' R U' R'", "group": "OLL" }
  ]
}
```

- **支持的记号**：`R L U D F B`、宽层 `r` / `Rw`、切片 `M E S`、整体转动 `x y z`，以及 `'`、`2`、`2'` 后缀；括号仅作分组忽略。未知记号、空公式、等价于复原 / 整体转动的公式都会逐条报错；有错误的列表仍可只导入通过校验的条目。
- **校验方式**：每个公式经过完整 54 贴纸 3×3 模拟器验证：`inverse(公式)` 生成 case，正向执行必须回到复原态。
- **渲染**：自定义 case 自动生成完整 3D 魔方与六面展开图，可用于观察复原、自评、选择题、执行 drill 与统计详情。
- **打乱**：自定义 case 使用精确的 `inverse(公式)` 打乱，不叠加随机 AUF 或随机 `U/M` 棱块场景（这两项只作用于内置 CMLL）。
- **管理**：启用 / 停用、导出单个集合为 JSON、删除集合（同时清理其统计）；同名集合再次导入会覆盖并更新内容，相同 case 名称保留已有统计；单集合上限 500 条、最多 50 个集合、单条公式 400 字符、文件 512 KB。
- **模板**：导入弹窗内可直接下载模板（`alg-list-template.txt`）；也可以在设置里点「下载模板」。

## 🧭 训练怎么运作

1. **观察复原（默认）** — 复习题正面只显示打乱与 case 图。照着打乱摆好、在真实魔方上复原后按 `Space` 翻面看公式，再按 `1 做错 / 2 卡住 / 3 做对` 自评，按钮上会实时预览各自的下一复习时间。
2. **第一次遇到新公式** — 自动展开公式练习；在魔方上练熟后按 `Space`，约 3 分钟后会以隐藏公式的方式安排一次抽查。也可以点「本来就会，明天再复习」直接入复习库。
3. **自适应解锁** — 到期复习与错题优先；当没有到期复习、且未巩固 / 错题数量低于上限（默认 4）时，按 **2-look 基础 9 例 → T → U → L → S → aS → H → Pi** 自动解锁下一个新 case（仅作用于内置 CMLL）；学习节奏可在设置里调整。启用的自定义集合排在自动学练队列前面。
4. **掌握判定** — 不看公式连续 3 次顺利复原（选择题 / 自评模式下同时要求决策 ≤ 2 秒），且成功分布在至少 2 个不同日期，才升为 `已掌握`。避免同一 session 的短时记忆冒充掌握。

也保留了 **自评 / 选择题** 识别模式、**3D / 展开图** 切换，以及自由训练里的执行 drill。

## 🗺️ Roadmap

- [x] 内置 Roux CMLL 42 例，覆盖 8 组 42 个等价类，并带构建期公式自检。
- [x] 自适应调度、观察复原、随机 AUF、随机棱块场景、错题池、统计与 JSON 导出 / 导入。
- [x] 自定义公式列表导入（JSON / 文本、逐条校验、完整 3D / 六面展开图、集合管理、与内置 CMLL 共存）。
- [x] 统一包名与插件 id 为 `dsh-rubiks-cube`，并自动迁移已有训练数据（旧 `localStorage` 键 → 新键）。
- [ ] 公式集分享 / 导入链接、更多训练模式。
- [ ] 可选的 Anki / 云端同步。

## 🛠️ 开发与测试

需要 Node.js 20+，**无需 `npm install`，不联网**：

```bash
node tools/gen-cases.mjs           # 重新生成 CMLL case 数据（带自检）
node tools/build.mjs               # 重新打包 client.js
npm run check                      # gen-cases --check + build --check
npm test                           # case 数据 / 纯逻辑 / bundle 装配测试
```

`tools/lint-bundle.mjs` 是可选的 no-undef 静态检查，需要 profile 中带有 `acorn`（找不到时自动跳过）。

**作为 DSH 插件安装 / 开发**

- 在 DSH 插件管理器中用本地目录安装本仓库（或 `pnpm pack` 得到 tgz 再安装）；安装后左侧边栏出现「魔方训练营」。
- 开发时也可以在 profile 的 `cordis.patch.yml` 里插入指向本目录 `index.js` 的绝对路径（见 `cordis.patch.yml`，Loader id 为 `dsh-rubiks-cube`）。改 `client.js` 后，DSH 的 Client HMR 会轮询其 mtime 并热替换，无需刷新页面。

<details>
<summary><b>项目结构</b></summary>

```text
dsh-rubiks-cube/
├─ package.json          # dsh.bundle.patch + dsh.client(platform: web)
├─ cordis.patch.yml      # 插入 Loader row（id: dsh-rubiks-cube）
├─ index.js              # host half：空 apply（纯前端插件）
├─ icon.svg              # 3D 红蓝白双桥图标（暗色底）
├─ assets/               # 横幅、图标、界面截图
├─ screenshots.json      # 商店截图清单
├─ locale/               # 插件管理器元数据 + 运行时 zh/en 字典
├─ client.js             # 打包产物（build.mjs 生成，勿手改）
├─ src/
│  ├─ cases.generated.js # gen-cases.mjs 生成（42 case，勿手改）
│  ├─ core.js            # 纯逻辑：布局、AUF、调度、FSRS、统计、持久化、自定义公式解析 / 面贴纸模拟器
│  ├─ styles.js          # 样式 + 动画
│  ├─ shared.js          # 图标 / SVG / 通用组件
│  ├─ tabs-train.js      # 自由训练
│  ├─ tabs-stats.js      # 数据统计
│  ├─ tabs-settings.js   # 设置 + 自定义公式集导入 / 管理
│  └─ app.js             # 页面外壳、快捷键与 Cordis 注册
├─ tools/                # 数据生成、打包、测试
├─ sources/              # 只读公式 / 校验数据快照
├─ README.md
├─ VERIFICATION.md
└─ LICENSE
```

</details>

<details>
<summary><b>完整能力清单</b></summary>

- **3D / 展开图**：3D 视图是真正的透视立方体，可拖动旋转、双击复位；内置 CMLL 只渲染确定信息（U 层未知棱块画灰），自定义公式渲染完整的 54 贴纸状态与六面展开图。
- **统计**：执行正确率、平均执行 / 决策时间、累计训练时长、连续天数、错题池、8 阶段自适应学习路线、8 组进度条、42 case 掌握热力图、自定义集合进度、近 14 天活跃度、最近尝试。
- **自定义公式集**：导入 / 下载模板 / 导出 / 删除、启用开关、分组与进度概览；支持 JSON 与文本格式、逐条校验与即时预览。
- **设置**：组开关、在学上限、随机 AUF、随机棱块场景、音效、组别提示、错题优先、减少动画、默认视图（展开图 / 3D）、配色方案（黄顶 / 白顶 / 自定义顶色 + 前面色）、JSON 导出 / 导入、重置。
- **动效**：等级 / XP 条、连续天数、连击、升级动画，以及可关闭的「减少动画」。

</details>

## 🧪 数据与校验

- 42 个 CMLL 来自 `sources/algset/roux-algset.json`（Anki「娱乐」deck 导出的公开快照；已移除本机 `collectionPath`）。
- `tools/gen-cases.mjs` 用独立的 3×3 状态模型把纯公式的逆施加到复原态生成 case 状态，构建期自检：42/42 的 `cornerPerm / cornerTwist` 与 `sources/validation/signatures.json` 一致、正向施加后角块复原、Roux 固定块与中心保持、42 个等价类全覆盖且不重复、生成结果确定。
- **场景化打乱**：`inverse(纯公式) + 随机 U/M 序列 + 修正 U` 后统一化简——只动 U 层和 M 层，两块、DR/DL、F2L 棱、中心都不动；执行 AUF + 公式后角块复原、棱块仍乱，和真实 CMLL 一致。
- **自定义公式校验**：完整 54 贴纸 3×3 模拟器（支持 `R/L/U/D/F/B`、宽层、`M/E/S`、`x/y/z`）；每个导入公式由 `inverse(公式)` 生成 case，再正向执行验证回到复原态。
- 校验与测试记录见 [VERIFICATION.md](./VERIFICATION.md)。

## ❓ FAQ

**Q：自定义公式为什么没有随机 AUF？**  
A：随机 AUF 只在 U 层是「未完成层」时有确定含义（内置 Roux CMLL）。自定义公式集可能操作任意层，随机转动 U 会改变或破坏公式对应的 case，所以统一使用精确的 `inverse(公式)` 打乱。

**Q：从旧版本升级后数据会丢失吗？**  
A：不会。首次加载会自动读取旧键 `dsh.cmll-trainer.v1` 与 `dsh.cmll-trainer.active.v1`，迁移到 `dsh.rubiks-cube.v1` 与 `dsh.rubiks-cube.active.v1` 并保留统计、设置、自定义公式集与活动会话；旧备份文件也仍可导入。

**Q：数据会上传到云端吗？**  
A：不会。所有训练数据只保存在浏览器 `localStorage`，没有后端与第三方运行时依赖；换机器或清理缓存前请先用「导出训练数据」备份。

**Q：可以导入多少公式？**  
A：单个集合最多 500 条，最多保存 50 个自定义集合，单条公式 400 字符，导入文本 512 KB。单条公式无效时会逐条提示，仍可只导入通过校验的条目。

**Q：导入后如何只练自定义公式？**  
A：在设置或训练筛选里关闭自定义集合的启用开关即可排除；只练自定义时，把内置 8 组全部关闭（允许 0 组），并保持对应自定义集合启用。

## 📌 项目状态与兼容性

- **当前版本**：`1.1.3`（[Releases](https://github.com/angushushu/dsh-rubiks-cube/releases)）
- **包名 / 插件 id**：`dsh-rubiks-cube`（Loader id、面板 id、客户端模块 id 同名）
- **兼容性**：DSH `^0.4.0-rc.2`（`package.json` → `engines.dsh`；在 DSH Desktop 0.4.0-rc.2 实测）
- **存储键**：`dsh.rubiks-cube.v1`、`dsh.rubiks-cube.active.v1`（旧 `dsh.cmll-trainer.*` 自动迁移）
- **许可证**：[GPL-3.0-only](./LICENSE)

## 🤝 反馈与贡献

- 遇到 bug、想请求新公式集格式或训练模式？请开 [GitHub Issue](https://github.com/angushushu/dsh-rubiks-cube/issues)。
- 欢迎 PR 改进公式解析、导入格式或界面；提交前请运行 `npm test` 与 `npm run check`。

## 📄 许可证

本项目以 **GNU General Public License v3.0（GPL-3.0-only）** 发布。你可以使用、修改和分发本插件，但分发本插件或其衍生作品时，必须以同一许可证开放完整对应源码并保留版权与许可声明。完整条款见 [LICENSE](./LICENSE)。

<p align="center"><sub>Built with ❤️ for Roux · <a href="https://github.com/angushushu/dsh-rubiks-cube">github.com/angushushu/dsh-rubiks-cube</a></sub></p>
