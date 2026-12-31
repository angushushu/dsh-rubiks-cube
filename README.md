<p align="center">
  <img src="assets/readme-hero.png" alt="dsh-rubiks-cube — Roux 优先的 3D 魔方公式训练器" width="100%">
</p>

<p align="center">
  <a href="https://github.com/angushushu/dsh-rubiks-cube/actions/workflows/ci.yml"><img src="https://github.com/angushushu/dsh-rubiks-cube/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <img src="https://img.shields.io/badge/DSH-Web%20plugin-2f7fe0?style=flat-square" alt="DSH Web plugin">
  <img src="https://img.shields.io/badge/Roux-CMLL%2042-f0564d?style=flat-square" alt="Roux CMLL 42">
  <img src="https://img.shields.io/badge/dependencies-0-2ea44f?style=flat-square" alt="zero dependencies">
  <img src="https://img.shields.io/badge/data-local--first-6b7a90?style=flat-square" alt="local-first">
</p>

<p align="center">
  <b>在 DeepSeek Harness 侧边栏里直接练魔方公式的 3D 自适应训练器：Roux CMLL 优先，也支持导入你自己的公式列表。</b><br>
  观察 → 复原 → 自评，轻量 FSRS 安排复习；纯前端、零依赖，所有数据只留在本机浏览器。
</p>

> **图标就是 Roux 的起手式。** 白色方块上，红 / 蓝两座桥已经搭好；顶层与前后中心留白——先把两个 1×2×3 块做好，剩下的交给 CMLL 与 LSE。

## ✨ 一眼看懂

| | 亮点 | 是什么 |
|:--:|---|---|
| 🧊 | **真 3D case** | CMLL 与自定义公式都用内置 3D 透视投影实时渲染，可拖动旋转、双击复位；也可切换成展开图。 |
| 🧩 | **自定义公式集** | 导入 JSON / 文本公式列表，不限于 CMLL（OLL、PLL、COLL、LSE、ZBLL……）；逐条校验、完整 3D / 展开图、本地保存，与内置 42 例共存。 |
| 🎲 | **真实场景打乱** | 逆公式 + 随机 `U/M` 序列 + 随机 AUF，每次都是不同的真实 CMLL 场景。 |
| 🧠 | **自适应复习** | 轻量 FSRS 遗忘曲线 + 错题回炉；到期复习优先，空闲时按路线自动解锁新 case。 |
| 🎯 | **观察复原** | 正面只给打乱与 case 图，不提前露公式；`Space` 翻面，`1 / 2 / 3` 自评，直接下一题。 |
| 📊 | **42 case 热力图** | 8 组进度、掌握度、下次复习时间、近 14 天活跃度与完整统计。 |
| 🔒 | **本地优先** | 纯前端、无后端、无第三方依赖；`localStorage` 自动保存，支持 JSON 导出 / 导入。 |

## 🧭 训练怎么运作

1. **观察复原（默认）** — 复习题正面只显示打乱与 case 图。照着打乱摆好、在真实魔方上复原后按 `Space` 翻面看公式，再按 `1 做错 / 2 卡住 / 3 做对` 自评，按钮上会实时预览各自的下一复习时间。
2. **第一次遇到新公式** — 自动展开公式练习；在魔方上练熟后按 `Space`，约 3 分钟后会以隐藏公式的方式安排一次抽查。也可以点「本来就会，明天再复习」直接入复习库。
3. **自适应解锁** — 到期复习与错题优先；当没有到期复习、且未巩固 / 错题数量低于上限（默认 4）时，按 **2-look 基础 9 例 → T → U → L → S → aS → H → Pi** 自动解锁下一个新 case。学习节奏可在设置里调整。
4. **掌握判定** — 不看公式连续 3 次顺利复原（选择题 / 自评模式下同时要求决策 ≤ 2 秒），且成功分布在至少 2 个不同日期，才升为 `已掌握`。避免同一 session 的短时记忆冒充掌握。

也保留了 **自评 / 选择题** 识别模式、**3D / 展开图** 切换，以及自由训练里的执行 drill。

## 🗺️ Roadmap

- [x] 内置 Roux CMLL 42 例，覆盖 8 组 42 个等价类，并带构建期公式自检。
- [x] 自适应调度、观察复原、随机 AUF、随机棱块场景、错题池、统计与 JSON 导出 / 导入。
- [x] **自定义公式列表导入** — 支持本地文件（JSON / TXT / CSV / TSV）或直接粘贴，按集合 / 分组管理，逐条校验公式并生成完整 3D / 六面展开图；与内置 CMLL 共存，所有数据仍只保存在本机浏览器。
- [x] 统一包名与插件 id 为 `dsh-rubiks-cube`，并自动迁移已有训练数据（旧 `localStorage` 键 → 新键）。
- [ ] 可选：公式集分享 / 导出、更多训练模式。

## 🧩 自定义公式列表

入口：**设置 → 自定义公式集 → 导入公式列表**。可以上传文件或直接粘贴，支持 JSON 与便于手写的文本格式；**不限于 CMLL**，CFOP OLL / PLL、COLL、LSE、2-look、ZBLL 等任意公式列表都可以。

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

支持标准转动记号：`R L U D F B`、宽层 `r` / `Rw`、`M E S`、整体转动 `x y z`，以及 `'`、`2`、`2'` 后缀；括号仅作分组忽略。每个公式都会经过完整的 54 贴纸 3×3 模拟器校验：`inverse(公式)` 生成 case，正向执行公式必须回到复原态；未知转动、空公式、等价于复原 / 整体转动的公式都会在预览中逐条报错，可只导入通过校验的条目。

- **自动生成 3D 与六面展开图**：不限于 Roux 角块状态，任意层 / 棱 / 角 / 整体转动都能渲染。
- **精确打乱**：自定义 case 的 setup 就是 `inverse(公式)`，不叠加随机 AUF 或随机 `U/M` 棱块场景（这两项只作用于内置 CMLL）。
- **自适应队列优先**：启用的自定义集合排在自动学练队列前面；在设置或训练筛选里可以按集合启用 / 停用，也可以把内置 8 组全部关掉只练自定义公式。
- **进度可保留**：同名集合再次导入会覆盖并更新内容，相同 case 名称保留已有统计；可以导出单个集合为 JSON，或删除集合（同时清理它的训练统计）。
- **本地与限制**：随训练数据一起保存在浏览器 `localStorage`；单集合上限 500 条、最多 50 个集合、单个算法 400 字符。

## 🚀 安装与开发

运行时是 DSH Web GUI（插件注册到 `sidebar.panellist` 与 `main` 槽）；插件本身没有第三方运行时依赖。

### 作为 DSH 插件安装

- 在 DSH 的插件管理器中用本地目录安装本仓库（`plugin_manager.install_bundle`，或先 `pnpm pack` 得到 tgz 再安装）；安装后左侧边栏出现「CMLL 训练」。
- 开发时也可以在 profile 的 `cordis.patch.yml` 里插入指向本目录 `index.js` 的绝对路径（见 `cordis.patch.yml` 中的 row 示例，id 为 `dsh-rubiks-cube`）。改 `client.js` 后，DSH 的 Client HMR 会轮询其 mtime 并热替换，无需刷新页面。
- 从旧版 `@local/dsh-cmll-trainer` 升级：把本目录重新安装为 bundle（新包名 `dsh-rubiks-cube`）即可，首次打开会自动迁移旧 `localStorage` 数据。

### 本地构建与测试

需要 Node.js 20+，**无需 `npm install`，不联网**：

```bash
node tools/gen-cases.mjs           # 重新生成 case 数据（带自检）
node tools/gen-cases.mjs --check   # 只校验生成数据是否最新
node tools/build.mjs               # 重新打包 client.js
node tools/build.mjs --check       # 校验打包产物是否最新
npm test                           # case 数据 / 纯逻辑 / bundle 装配测试
```

`npm run check` 等价于 `gen-cases --check` + `build --check`；`tools/lint-bundle.mjs` 是可选的 no-undef 静态检查，需要 profile 中带有 `acorn`（找不到时自动跳过）。

## 🧪 数据与校验

- 42 个 CMLL 来自 `sources/algset/roux-algset.json`（Anki「娱乐」deck 导出的公开快照；已移除本机 `collectionPath`）。
- `tools/gen-cases.mjs` 用独立的 3×3 状态模型把纯公式的逆施加到复原态生成 case 状态，构建期自检：42/42 的 `cornerPerm / cornerTwist` 与 `sources/validation/signatures.json` 一致、正向施加后角块复原、Roux 固定块与中心保持、42 个等价类全覆盖且不重复、生成结果确定。
- **场景化打乱**：`inverse(纯公式) + 随机 U/M 序列 + 修正 U` 后统一化简——只动 U 层和 M 层，两块、DR/DL、F2L 棱、中心都不动；执行 AUF + 公式后角块复原、棱块仍乱，和真实 CMLL 一致。
- **自定义公式校验**：内置一套完整的 3×3 面贴纸模拟器（支持 `R/L/U/D/F/B`、宽层、`M/E/S` 与 `x/y/z`）；导入的每个公式都会由 `inverse(公式)` 生成 case，再正向执行验证回到复原态。测试覆盖常见转动组合的阶、逆操作回环与 3D / 六面展开图布局。
- 校验与测试记录见 [VERIFICATION.md](./VERIFICATION.md)。

<details>
<summary><b>查看完整能力清单</b></summary>

- **3D / 展开图**：3D 视图是真正的透视立方体，可拖动旋转、双击复位；内置 CMLL 只渲染确定信息（U 层未知棱块画灰），自定义公式渲染完整的 54 贴纸状态与六面展开图。
- **统计**：执行正确率、平均执行 / 决策时间、累计训练时长、连续天数、错题池、8 阶段自适应学习路线、8 组进度条、42 case 掌握热力图、近 14 天活跃度、最近尝试。
- **自定义公式集**：导入 / 下载模板 / 导出 / 删除、启用开关、分组与进度概览；支持 JSON 与文本格式、逐条校验与即时预览。
- **设置**：组开关、在学上限、随机 AUF、随机棱块场景、音效、组别提示、错题优先、减少动画、默认视图（展开图 / 3D）、配色方案（黄顶 / 白顶 / 自定义顶色 + 前面色）、JSON 导出 / 导入、重置。
- **动效**：等级 / XP 条、连续天数、连击、升级动画，以及可关闭的「减少动画」。

</details>

## 📁 项目结构

<details>
<summary><b>展开目录树</b></summary>

```text
dsh-rubiks-cube/
├─ package.json          # dsh.bundle.patch + dsh.client(platform: web)
├─ cordis.patch.yml      # 插入 Loader row（id: dsh-rubiks-cube）
├─ index.js              # host half：空 apply（纯前端插件）
├─ icon.svg              # 3D 红蓝白双桥图标（暗色底）
├─ assets/               # README 横幅与 logo 资源
├─ locale/               # 插件管理器元数据 + 运行时 zh/en 字典
├─ client.js             # 打包产物（build.mjs 生成，勿手改）
├─ src/
│  ├─ cases.generated.js # gen-cases.mjs 生成（42 case，勿手改）
│  ├─ core.js            # 纯逻辑：渲染布局、AUF、自适应调度、FSRS、统计、持久化、自定义公式解析 / 面贴纸模拟器
│  ├─ styles.js          # 样式 + 动画（组件内 <style> 注入）
│  ├─ shared.js          # 图标 / SVG / Ring / Confetti / 音效 / 通用组件
│  ├─ tabs-train.js      # 自由训练（自适应学习 + 复习主界面）
│  ├─ tabs-stats.js      # 数据统计 + 自适应路线 + case 详情
│  ├─ tabs-settings.js   # 设置 + 自定义公式集导入 / 管理
│  └─ app.js             # 页面外壳、全局快捷键与 Cordis 注册
├─ tools/                # 数据生成、打包、测试（不进入运行时）
├─ sources/
│  ├─ algset/roux-algset.json        # 公式源数据快照（只读）
│  └─ validation/signatures.json     # 独立校验签名（只读）
├─ README.md
└─ VERIFICATION.md
```

</details>

## ⚠️ 已知边界

- 「观察复原」模式下的自评（`1 做对 / 2 卡住 / 3 做错`）依赖主观判断；如果你在复习题上按 `A` 查看了公式，系统会自动将其计为需要短时巩固。
- 「观察复原」的 setup 使用「逆公式 + AUF」以保证执行正确后魔方回到复原态，方便连续刷题；做错或卡住时请先手动复原魔方再按 `Space` 进入下一题。
- 随机棱块场景（`U/M` 序列）保留在选择题 / 自评 / case 详情的打乱预览里；图中灰色格表示「与 case 无关的未知贴纸」。
- 自定义公式集目前只做**精确逆公式 setup**，不做随机 AUF / 随机棱块场景；公式列表中的 case 以「公式从该状态执行后回到复原态」定义。
- 自定义集合与内置 CMLL 一样只保存在本机浏览器：导入 50 个集合 / 每集合 500 条以内；清理浏览器数据前请先用「导出训练数据」备份。
- 轻量 FSRS 间隔调度采用固定经验参数，无需联网或云端拟合；所有记录保存在本机 `localStorage`。

## 📌 项目状态

包名与插件 id 已统一为 **`dsh-rubiks-cube`**（Loader id / 面板 id 同名）。训练数据保存在 `localStorage` 的 `dsh.rubiks-cube.v1`；首次加载会自动把旧版 `dsh.cmll-trainer.v1` 及 `dsh.cmll-trainer.active.v1` 迁移到新键并保留全部统计、设置、自定义公式集与活动会话，旧备份文件也仍可导入。
