# Cube Algs · dsh-cube-algs

在 DeepSeek Harness（DSH）Web GUI 侧边栏里直接练魔方公式的自适应训练器。纯前端插件：所有训练数据只保存在浏览器 `localStorage`，不写任何服务器；host half 只有一个空 `apply()`。

当前 v1 内置 **Roux CMLL 42 例**（8 组：O / T / U / L / S / aS / H / Pi）。路线图见 [Roadmap](#roadmap)：下一步将允许用户导入自己的公式列表，不限于 CMLL。

![icon](./icon.svg)

## 命名与当前状态

- 仓库 / 产品名：**dsh-cube-algs**（Cube Algs）。
- 当前运行时包名 / Loader id 仍保留为 `@local/dsh-cmll-trainer` / `cmll-trainer`，以兼容已有安装与 `localStorage` 训练数据；等自定义公式集里程碑落地时再统一迁移。

## 功能

| 模块 | 说明 |
|---|---|
| 自由训练（主训练台） | 打开即练，无需固定每日时间或打卡计划。默认 **观察复原**（类 Anki 流程，不设秒表）：复习题正面只显示 **打乱与 case 图**（不提前显示公式）→ 照打乱摆好并在手中直接复原 → 按 `Space` 翻面显示公式与答案 → 按 `1 做错 / 2 卡住 / 3 做对`（按钮上实时预览各自下次复习间隔）直接进入下一题。首次遇到新公式自动展开公式练习，按 `Space` 后约 3 分钟自动安排隐藏公式抽查。也保留 **自评 / 选择题** 识别模式。 |
| 自适应学习与复习调度 | 自动根据你的实际使用安排学习与复习：轻量 FSRS 遗忘曲线 + 错题回炉。有到期复习或错题时优先巩固；队列空闲且未巩固的新公式/错题少于上限时，按 **2-look 基础 9 例（S1/aS1/H1/Pi1/T5/L4/U3/O3/O6）→ T → U → L → S → aS → H → Pi** 顺序自动解锁下一个新 case。学习节奏（同时在学上限 0/2/4/6）可在设置里调整。 |
| 数据统计 | 执行正确率（自评）、平均执行/决策时间（EMA）、累计训练时长、今日/总题数、待复习数、连续天数、错题池；**自适应学习路线**（8 阶段解锁与到期状态）；8 组进度条；42 case 掌握热力图（点开看单 case 稳定度、记忆度、下次复习时间，并支持直接练习、设为已学或重置）；近 14 天活跃度；最近尝试。 |
| 设置 | 组开关、新公式学习节奏（同时在学上限）、随机 AUF、随机棱块场景、音效、组别提示、错题优先、减少动画、默认视图（展开图 / 3D）、配色方案（黄顶 = 你的 Anki 卡片 / 白顶标准 / 自定义顶色 U + 前面色 F，其余四面自动推导）、JSON 导出/导入、重置。 |

动机设计：克制的 Apple 式界面（中性表面、细线分隔、单一强调色）+ 柔和动效：等级/XP 条、连续天数、连击、升级动画、以及可关闭的「减少动画」。

## 学习与掌握规则

- **自适应解锁**：`自动学练` 模式下，优先处理到期复习与错题；当没有到期复习且当前「未巩固/错题」数量低于上限（默认 4 个）时，自动引入下一个未学公式。
- **新公式首次学习**：首次遇到的 case 自动展开公式并标记「新学公式」，在魔方上练熟后按 `Space`，会在约 3 分钟后以隐藏公式的方式自动安排一次抽查；也可以点「本来就会，明天再复习」直接入复习库。
- **类 Anki 复习流程**：复习题正面隐藏公式且不设秒表，观察并复原后按 `Space` 显示公式对照自评，按 `1 / 2 / 3` 直接进入下一题。
- **掌握判定**：不看公式连续 3 次顺利复原（`3 做对`；选择题/自评模式下同时要求决策 ≤2 秒），且成功分布在至少 2 个不同日期，升为 `已掌握`。`2 卡住` 会缩短间隔安排再巩固，`1 做错` 进入错题池并 90 秒后重练。

## Roadmap

- [x] 内置 Roux CMLL 42 例，覆盖 8 组 42 个等价类，并带构建期公式自检。
- [x] 自适应调度、观察复原、随机 AUF、随机棱块场景、错题池、统计与 JSON 导出/导入。
- [ ] **自定义公式列表导入（下一里程碑）**：允许用户上传/粘贴自己的公式列表，不限于 CMLL——例如 CFOP OLL/PLL、COLL、LSE、2-look、ZBLL 等。计划支持本地文件导入（JSON，以及便于手工维护的文本格式）、按集合/分组管理、逐条公式校验、错误提示、与内置 CMLL 共存；所有数据仍只保存在本机浏览器。
- [ ] 统一包名与插件 id 为 `dsh-cube-algs`，并迁移已有训练数据。
- [ ] 可选：公式集分享/导出、更多训练模式。

## 安装与开发

运行时是 DSH Web GUI（插件注册到 `sidebar.panellist` 与 `main` 槽）；插件本身没有第三方运行时依赖。

### 作为 DSH 插件安装

- 在 DSH 的插件管理器中用本地目录安装本仓库（`plugin_manager.install_bundle`，或先 `pnpm pack` 得到 tgz 再安装）；安装后左侧边栏出现「CMLL 训练」。
- 开发时也可以在 profile 的 `cordis.patch.yml` 里插入指向本目录 `index.js` 的绝对路径（见 `cordis.patch.yml` 中的 row 示例，id 为 `cmll-trainer`）。改 `client.js` 后，DSH 的 client HMR 会轮询其 mtime 并热替换，无需刷新页面。

### 本地构建与测试

需要 Node.js 20+，无需 `npm install`，不联网：

```powershell
node tools/gen-cases.mjs           # 重新生成 case 数据（带自检）
node tools/gen-cases.mjs --check   # 只校验
node tools/build.mjs               # 重新打包 client.js
node tools/build.mjs --check       # 校验打包是否最新
node tools/test-cases.mjs          # case 数据 / 公式校验
node tools/test-core.mjs           # 纯逻辑测试
node tools/test-client.mjs         # bundle 装配测试
```

也可以直接 `npm run check` / `npm test`。`tools/lint-bundle.mjs` 是可选的 no-undef 静态检查，需要 profile 中带有 `acorn`（找不到时自动跳过）。

## 数据与校验

- **场景化打乱**：`inverse(纯公式) + 随机 U/M 序列 + 修正 U`，最后统一走 `simplifyTokens` 化简：合并相邻同层转动（`M' M2 → M`、`U U2 → U'`），相消的直接删除（`U U'`、`U2 U2`）。U/M 只动 U 层和 M 层：两块、DR/DL、F2L 棱、中心都不动，但 6 条 LSE 棱被随机打乱；修正 U 保证角块图案和显示 AUF 一致。同一 case 每次是不同真实场景——执行 AUF + 公式后角块复原、棱块仍乱（真实 CMLL）。设置里可关闭回退到固定代表打乱。
- 42 个 CMLL 来自 `sources/algset/roux-algset.json`（用户 Anki「娱乐」deck 的导出快照；公开副本已移除本机 `collectionPath`）。`tools/gen-cases.mjs` 用独立的 3×3 状态模型，把纯公式的逆施加到复原态生成 case 状态，并做构建期自检：
  - 42/42 case 的 `cornerPerm/cornerTwist` 与 `sources/validation/signatures.json` 完全一致
  - 正向施加公式后 8 个角块全部复原；Roux 固定块 + 中心保持
  - 组别 = 角块朝向循环类，42 个 case 在 U 共轭下互不相同且覆盖全部 42 类
  - 生成文件确定性（`--check` 检测过期/被篡改）
- 渲染：两种视角 —— ① **展开图**：U 面 3×3 + 四侧顶行（与 Anki 案例图同构，聚焦角块）；② **3D 视图**：真正的透视立方体，可拖动旋转/双击复位，显示两块已复原的侧面 + U 层角块状态（未知棱块灰色）。默认视图可在设置里切换。
- 只渲染确定信息：U 层棱块在 LSE 阶段前是任意状态，展开图只画角块贴纸（其余灰色）；3D 视图把已复原的块画实、把 DF/DB/四条 U 棱等未知块画灰，避免训练出错误关联。
- **掌握判定**：连续 3 次「≤2 秒答对」，且成功分布在至少 2 个不同日期，才升为 mastered；>2 秒的答对仍计入正确率，但会清零连对、不计达标天数。避免同一 session 的短时记忆冒充掌握。

校验与测试记录见 [VERIFICATION.md](./VERIFICATION.md)。

## 结构

```
dsh-cube-algs/
├─ package.json          # dsh.bundle.patch + dsh.client(platform: web)
├─ cordis.patch.yml      # 插入 Loader row（id: cmll-trainer）
├─ index.js              # host half：空 apply（纯前端插件）
├─ icon.svg / locale/    # 插件管理器的展示元数据 + 运行时 zh/en 字典
├─ client.js             # 打包产物（build.mjs 生成，勿手改）
├─ src/
│  ├─ cases.generated.js # gen-cases.mjs 生成（42 case，勿手改）
│  ├─ core.js            # 纯逻辑：渲染数据、AUF、自适应调度、FSRS 记忆、统计、持久化
│  ├─ styles.js          # 全部样式 + 动画（组件内 <style> 注入）
│  ├─ shared.js          # 图标 / SVG / Ring / Confetti / 音效 / 通用组件
│  ├─ tabs-train.js      # 自由训练（自适应学习 + 复习主界面）
│  ├─ tabs-stats.js      # 数据统计 + 自适应路线 + case 详情
│  ├─ tabs-settings.js   # 设置
│  └─ app.js             # 页面外壳、全局快捷键与 Cordis 注册
├─ tools/                # 数据生成、打包、测试（不进入运行时）
├─ sources/
│  ├─ algset/roux-algset.json        # 公式源数据快照（只读）
│  └─ validation/signatures.json     # 独立校验签名（只读）
├─ README.md
└─ VERIFICATION.md
```

## 已知边界

- 「观察复原」模式下的自评（`1 做对 / 2 卡住 / 3 做错`）依赖主观判断；如果你在复习题上按 `A` 查看了公式，系统会自动将其计为需要短时巩固。
- 「观察复原」的 setup 使用「逆公式 + AUF」以保证执行正确后魔方回到复原态，方便连续刷题；做错或卡住时请先手动复原魔方再按 `Space` 进入下一题。
- 随机棱块场景（`U/M` 序列）保留在选择题 / 自评 / case 详情的打乱预览里；图中灰色格仍表示「与 case 无关的未知贴纸」。
- 轻量 FSRS 间隔调度采用固定经验参数，无需联网或云端拟合；所有记录保存在本机 `localStorage`。
