/* dsh-rubiks-cube — generated browser bundle. Do not edit by hand.
 * Build: node tools/build.mjs   (sources: src/*.js, src/cases.generated.js, locale/*.json)
 * algset: 2a5b5a8b5d14-2026-11-10 · cases: 42
 */
window.__ModuleLoader__.load({
  id: "dsh-rubiks-cube",
  factory(require) {
    'use strict';
    const React = require('react');
    const h = React.createElement;
    const NS = 'rubiksCube';
    const PANEL_ID = 'dsh-rubiks-cube';
    const ALG_SET_VERSION = "2a5b5a8b5d14-2026-11-10";
    const CASES = [{"id":"CMLL-O3","name":"O3","group":"O","alg":"R U R' F' R U R' U' R' F R2 U' R'","auf":null,"fullAlg":"R U R' F' R U R' U' R' F R2 U' R'","steps":13,"cornerPerm":["URF","ULB","UBR","UFL"],"cornerTwist":[0,0,0,0],"signature":"twist=<0,0,0,0>|perm=<UBR,UFL,ULB,URF>"},{"id":"CMLL-O6","name":"O6","group":"O","alg":"F R U' R' U' R U R' F' R U R' U' R' F R F'","auf":null,"fullAlg":"F R U' R' U' R U R' F' R U R' U' R' F R F'","steps":17,"cornerPerm":["ULB","UFL","URF","UBR"],"cornerTwist":[0,0,0,0],"signature":"twist=<0,0,0,0>|perm=<UBR,ULB,UFL,URF>"},{"id":"CMLL-T1","name":"T1","group":"T","alg":"R U2 R' U' R U' R2 U2 R U R' U R","auf":null,"fullAlg":"R U2 R' U' R U' R2 U2 R U R' U R","steps":13,"cornerPerm":["URF","UFL","ULB","UBR"],"cornerTwist":[0,0,1,2],"signature":"twist=<0,0,1,2>|perm=<UBR,URF,UFL,ULB>"},{"id":"CMLL-T2","name":"T2","group":"T","alg":"r' U r U2' R2' F R F' R","auf":null,"fullAlg":"r' U r U2' R2' F R F' R","steps":9,"cornerPerm":["ULB","UBR","UFL","URF"],"cornerTwist":[0,0,1,2],"signature":"twist=<0,0,1,2>|perm=<UBR,URF,ULB,UFL>"},{"id":"CMLL-T3","name":"T3","group":"T","alg":"L' U' L U L F' L' F","auf":"U","fullAlg":"(U) L' U' L U L F' L' F","steps":9,"cornerPerm":["ULB","UFL","UBR","URF"],"cornerTwist":[2,0,0,1],"signature":"twist=<0,0,1,2>|perm=<UBR,UFL,ULB,URF>"},{"id":"CMLL-T4","name":"T4","group":"T","alg":"r' D' r U r' D r U' r U r'","auf":null,"fullAlg":"r' D' r U r' D r U' r U r'","steps":11,"cornerPerm":["UBR","ULB","URF","UFL"],"cornerTwist":[0,0,1,2],"signature":"twist=<0,0,1,2>|perm=<UBR,ULB,URF,UFL>"},{"id":"CMLL-T5","name":"T5","group":"T","alg":"R U R' U' R' F R F'","auf":"U'","fullAlg":"(U') R U R' U' R' F R F'","steps":9,"cornerPerm":["URF","UBR","UFL","ULB"],"cornerTwist":[0,1,2,0],"signature":"twist=<0,0,1,2>|perm=<UBR,UFL,URF,ULB>"},{"id":"CMLL-T6","name":"T6","group":"T","alg":"r2 D' r U r' D r2 U' r' U' r","auf":"U2","fullAlg":"(U2) r2 D' r U r' D r2 U' r' U' r","steps":12,"cornerPerm":["URF","UBR","ULB","UFL"],"cornerTwist":[1,2,0,0],"signature":"twist=<0,0,1,2>|perm=<UBR,ULB,UFL,URF>"},{"id":"CMLL-U1","name":"U1","group":"U","alg":"R' U' R U' R' U2 R2 U R' U R U2 R'","auf":null,"fullAlg":"R' U' R U' R' U2 R2 U R' U R U2 R'","steps":13,"cornerPerm":["URF","UFL","ULB","UBR"],"cornerTwist":[0,0,2,1],"signature":"twist=<0,0,2,1>|perm=<UBR,URF,UFL,ULB>"},{"id":"CMLL-U2","name":"U2","group":"U","alg":"F R2 D R' U R D' R2' U' F'","auf":"U'","fullAlg":"(U') F R2 D R' U R D' R2' U' F'","steps":11,"cornerPerm":["UFL","UBR","ULB","URF"],"cornerTwist":[0,2,1,0],"signature":"twist=<0,0,2,1>|perm=<UBR,URF,ULB,UFL>"},{"id":"CMLL-U3","name":"U3","group":"U","alg":"R2 D R' U2 R D' R' U2 R'","auf":"U2","fullAlg":"(U2) R2 D R' U2 R D' R' U2 R'","steps":10,"cornerPerm":["UFL","UBR","ULB","URF"],"cornerTwist":[2,1,0,0],"signature":"twist=<0,0,2,1>|perm=<UBR,UFL,ULB,URF>"},{"id":"CMLL-U4","name":"U4","group":"U","alg":"r U' r' U r' D' r U' r' D r","auf":"U2","fullAlg":"(U2) r U' r' U r' D' r U' r' D r","steps":12,"cornerPerm":["ULB","UBR","UFL","URF"],"cornerTwist":[2,1,0,0],"signature":"twist=<0,0,2,1>|perm=<UBR,ULB,URF,UFL>"},{"id":"CMLL-U5","name":"U5","group":"U","alg":"R2' D' R U2 R' D R U2 R","auf":null,"fullAlg":"R2' D' R U2 R' D R U2 R","steps":9,"cornerPerm":["UBR","UFL","URF","ULB"],"cornerTwist":[0,0,2,1],"signature":"twist=<0,0,2,1>|perm=<UBR,UFL,URF,ULB>"},{"id":"CMLL-U6","name":"U6","group":"U","alg":"F R U R' U' F'","auf":"U'","fullAlg":"(U') F R U R' U' F'","steps":7,"cornerPerm":["UFL","URF","UBR","ULB"],"cornerTwist":[0,2,1,0],"signature":"twist=<0,0,2,1>|perm=<UBR,ULB,UFL,URF>"},{"id":"CMLL-L1","name":"L1","group":"L","alg":"R U R' U R U' R' U R U' R' U R U2 R'","auf":"U2","fullAlg":"(U2) R U R' U R U' R' U R U' R' U R U2 R'","steps":16,"cornerPerm":["ULB","UBR","URF","UFL"],"cornerTwist":[0,2,0,1],"signature":"twist=<0,1,0,2>|perm=<UBR,URF,UFL,ULB>"},{"id":"CMLL-L2","name":"L2","group":"L","alg":"R U2 R D R' U2 R D' R2","auf":null,"fullAlg":"R U2 R D R' U2 R D' R2","steps":9,"cornerPerm":["UBR","URF","ULB","UFL"],"cornerTwist":[0,1,0,2],"signature":"twist=<0,1,0,2>|perm=<UBR,URF,ULB,UFL>"},{"id":"CMLL-L3","name":"L3","group":"L","alg":"F R' F' r U R U' r'","auf":null,"fullAlg":"F R' F' r U R U' r'","steps":8,"cornerPerm":["URF","ULB","UBR","UFL"],"cornerTwist":[0,1,0,2],"signature":"twist=<0,1,0,2>|perm=<UBR,UFL,ULB,URF>"},{"id":"CMLL-L4","name":"L4","group":"L","alg":"F' r U R' U' r' F R","auf":"U","fullAlg":"(U) F' r U R' U' r' F R","steps":9,"cornerPerm":["UBR","UFL","URF","ULB"],"cornerTwist":[2,0,1,0],"signature":"twist=<0,1,0,2>|perm=<UBR,ULB,URF,UFL>"},{"id":"CMLL-L5","name":"L5","group":"L","alg":"R' U2 R' D' R U2 R' D R2","auf":"U'","fullAlg":"(U') R' U2 R' D' R U2 R' D R2","steps":10,"cornerPerm":["ULB","UFL","UBR","URF"],"cornerTwist":[1,0,2,0],"signature":"twist=<0,1,0,2>|perm=<UBR,UFL,URF,ULB>"},{"id":"CMLL-L6","name":"L6","group":"L","alg":"r U2 R2 F R F' R U2 r'","auf":null,"fullAlg":"r U2 R2 F R F' R U2 r'","steps":9,"cornerPerm":["UBR","ULB","UFL","URF"],"cornerTwist":[0,1,0,2],"signature":"twist=<0,1,0,2>|perm=<UBR,ULB,UFL,URF>"},{"id":"CMLL-S1","name":"S1","group":"S","alg":"R U R' U R U2 R'","auf":"U","fullAlg":"(U) R U R' U R U2 R'","steps":8,"cornerPerm":["ULB","UBR","URF","UFL"],"cornerTwist":[2,0,2,2],"signature":"twist=<0,2,2,2>|perm=<UBR,URF,UFL,ULB>"},{"id":"CMLL-S2","name":"S2","group":"S","alg":"r' F2 r U2 r U' r' F","auf":"U","fullAlg":"(U) r' F2 r U2 r U' r' F","steps":9,"cornerPerm":["UBR","URF","ULB","UFL"],"cornerTwist":[2,0,2,2],"signature":"twist=<0,2,2,2>|perm=<UBR,UFL,URF,ULB>"},{"id":"CMLL-S3","name":"S3","group":"S","alg":"F R' F' R U2 R U2 R'","auf":"U","fullAlg":"(U) F R' F' R U2 R U2 R'","steps":9,"cornerPerm":["ULB","URF","UFL","UBR"],"cornerTwist":[2,0,2,2],"signature":"twist=<0,2,2,2>|perm=<UBR,URF,ULB,UFL>"},{"id":"CMLL-S4","name":"S4","group":"S","alg":"R U R' U' R' F R F' R U R' U R U2 R'","auf":"U","fullAlg":"(U) R U R' U' R' F R F' R U R' U R U2 R'","steps":16,"cornerPerm":["ULB","UFL","UBR","URF"],"cornerTwist":[2,0,2,2],"signature":"twist=<0,2,2,2>|perm=<UBR,UFL,ULB,URF>"},{"id":"CMLL-S5","name":"S5","group":"S","alg":"R U' L' U R' U' L","auf":"U","fullAlg":"(U) R U' L' U R' U' L","steps":8,"cornerPerm":["ULB","URF","UBR","UFL"],"cornerTwist":[2,0,2,2],"signature":"twist=<0,2,2,2>|perm=<UBR,ULB,URF,UFL>"},{"id":"CMLL-S6","name":"S6","group":"S","alg":"R U R' U R' F R F' R U2 R'","auf":"U'","fullAlg":"(U') R U R' U R' F R F' R U2 R'","steps":12,"cornerPerm":["UFL","URF","UBR","ULB"],"cornerTwist":[2,2,2,0],"signature":"twist=<0,2,2,2>|perm=<UBR,ULB,UFL,URF>"},{"id":"CMLL-aS1","name":"aS1","group":"aS","alg":"R U2 R' U' R U' R'","auf":"U2","fullAlg":"(U2) R U2 R' U' R U' R'","steps":8,"cornerPerm":["ULB","UBR","URF","UFL"],"cornerTwist":[1,1,1,0],"signature":"twist=<0,1,1,1>|perm=<UBR,URF,UFL,ULB>"},{"id":"CMLL-aS2","name":"aS2","group":"aS","alg":"R U2 R' U2 R' F R F'","auf":"U'","fullAlg":"(U') R U2 R' U2 R' F R F'","steps":9,"cornerPerm":["UFL","ULB","URF","UBR"],"cornerTwist":[0,1,1,1],"signature":"twist=<0,1,1,1>|perm=<UBR,URF,ULB,UFL>"},{"id":"CMLL-aS3","name":"aS3","group":"aS","alg":"L' U R U' L U R'","auf":"U'","fullAlg":"(U') L' U R U' L U R'","steps":8,"cornerPerm":["UFL","UBR","URF","ULB"],"cornerTwist":[0,1,1,1],"signature":"twist=<0,1,1,1>|perm=<UBR,UFL,ULB,URF>"},{"id":"CMLL-aS4","name":"aS4","group":"aS","alg":"R2 D R' U R D' R' U R' U' R U' R'","auf":"U'","fullAlg":"(U') R2 D R' U R D' R' U R' U' R U' R'","steps":14,"cornerPerm":["URF","UBR","UFL","ULB"],"cornerTwist":[0,1,1,1],"signature":"twist=<0,1,1,1>|perm=<UBR,ULB,URF,UFL>"},{"id":"CMLL-aS5","name":"aS5","group":"aS","alg":"F' L F L' U2 L' U2 L","auf":"U'","fullAlg":"(U') F' L F L' U2 L' U2 L","steps":9,"cornerPerm":["UFL","UBR","ULB","URF"],"cornerTwist":[0,1,1,1],"signature":"twist=<0,1,1,1>|perm=<UBR,UFL,URF,ULB>"},{"id":"CMLL-aS6","name":"aS6","group":"aS","alg":"R U R' F' R U2 R' U' R U' R' F R U' R'","auf":"U","fullAlg":"(U) R U R' F' R U2 R' U' R U' R' F R U' R'","steps":16,"cornerPerm":["UFL","URF","UBR","ULB"],"cornerTwist":[1,1,0,1],"signature":"twist=<0,1,1,1>|perm=<UBR,ULB,UFL,URF>"},{"id":"CMLL-H1","name":"H1","group":"H","alg":"R U2 R' U' R U R' U' R U' R'","auf":null,"fullAlg":"R U2 R' U' R U R' U' R U' R'","steps":11,"cornerPerm":["URF","UFL","ULB","UBR"],"cornerTwist":[2,1,2,1],"signature":"twist=<1,2,1,2>|perm=<UBR,URF,UFL,ULB>"},{"id":"CMLL-H2","name":"H2","group":"H","alg":"r U' r' F U2' r2' F r U' r","auf":null,"fullAlg":"r U' r' F U2' r2' F r U' r","steps":10,"cornerPerm":["URF","UBR","UFL","ULB"],"cornerTwist":[2,1,2,1],"signature":"twist=<1,2,1,2>|perm=<UBR,UFL,ULB,URF>"},{"id":"CMLL-H3","name":"H3","group":"H","alg":"F R U R' U' F' R U R' U' R' F R F'","auf":"U","fullAlg":"(U) F R U R' U' F' R U R' U' R' F R F'","steps":15,"cornerPerm":["UBR","URF","ULB","UFL"],"cornerTwist":[1,2,1,2],"signature":"twist=<1,2,1,2>|perm=<UBR,ULB,URF,UFL>"},{"id":"CMLL-H6","name":"H6","group":"H","alg":"F R U R' U' R U R' U' R U R' U' F'","auf":null,"fullAlg":"F R U R' U' R U R' U' R U R' U' F'","steps":14,"cornerPerm":["UFL","URF","UBR","ULB"],"cornerTwist":[2,1,2,1],"signature":"twist=<1,2,1,2>|perm=<UBR,ULB,UFL,URF>"},{"id":"CMLL-Pi1","name":"Pi1","group":"Pi","alg":"F R U R' U' R U R' U' F'","auf":null,"fullAlg":"F R U R' U' R U R' U' F'","steps":10,"cornerPerm":["URF","UFL","ULB","UBR"],"cornerTwist":[2,2,1,1],"signature":"twist=<1,1,2,2>|perm=<UBR,URF,UFL,ULB>"},{"id":"CMLL-Pi2","name":"Pi2","group":"Pi","alg":"F R' F' R U2 R U' R' U R U2' R'","auf":"U","fullAlg":"(U) F R' F' R U2 R U' R' U R U2' R'","steps":13,"cornerPerm":["URF","ULB","UBR","UFL"],"cornerTwist":[1,2,2,1],"signature":"twist=<1,1,2,2>|perm=<UBR,ULB,URF,UFL>"},{"id":"CMLL-Pi3","name":"Pi3","group":"Pi","alg":"R' F R U F U' R U R' U' F'","auf":"U'","fullAlg":"(U') R' F R U F U' R U R' U' F'","steps":12,"cornerPerm":["URF","UFL","UBR","ULB"],"cornerTwist":[2,1,1,2],"signature":"twist=<1,1,2,2>|perm=<UBR,UFL,URF,ULB>"},{"id":"CMLL-Pi4","name":"Pi4","group":"Pi","alg":"R U2 R' U' R U R' U2' R' F R F'","auf":null,"fullAlg":"R U2 R' U' R U R' U2' R' F R F'","steps":12,"cornerPerm":["URF","UBR","UFL","ULB"],"cornerTwist":[2,2,1,1],"signature":"twist=<1,1,2,2>|perm=<UBR,URF,ULB,UFL>"},{"id":"CMLL-Pi5","name":"Pi5","group":"Pi","alg":"R' U R U' R2' F R2 U R' U' F' R","auf":"U2","fullAlg":"(U2) R' U R U' R2' F R2 U R' U' F' R","steps":13,"cornerPerm":["URF","ULB","UBR","UFL"],"cornerTwist":[1,1,2,2],"signature":"twist=<1,1,2,2>|perm=<UBR,UFL,ULB,URF>"},{"id":"CMLL-Pi6","name":"Pi6","group":"Pi","alg":"R' U' R' F R F' R U' R' U2 R","auf":"U'","fullAlg":"(U') R' U' R' F R F' R U' R' U2 R","steps":12,"cornerPerm":["UBR","ULB","UFL","URF"],"cornerTwist":[2,1,1,2],"signature":"twist=<1,1,2,2>|perm=<UBR,ULB,UFL,URF>"}];
    const CASE_BY_ID = Object.fromEntries(CASES.map((c) => [c.id, c]));
    const DICT_ZH = {"appTitle":"Rubik's Cube 训练场","tagline":"Roux 优先的 3D 魔方公式训练 · 观察即复原","panel":"Rubik's Cube","tab.today":"今日训练","tab.train":"自由训练","tab.plan":"14 天计划","tab.stats":"数据统计","tab.settings":"设置","greet.night":"夜深了，来一组轻量识别","greet.morning":"早上好，开始今天的手感","greet.afternoon":"下午好，练一组识别吧","greet.evening":"晚上好，收下今天的进度","head.streakUnit":"天连胜","head.streakTitle":"连续训练天数","head.live":"训练进行中","head.paused":"训练已暂停","head.resume":"继续训练","bucket.unseen":"未学","bucket.learning":"学习中","bucket.mastered":"已掌握","auf.none":"无 AUF","common.cancel":"取消","common.close":"关闭","hero.day":"第 {n} 天","hero.start":"开始今日训练","hero.quick":"15 分钟快速版","hero.freeTrain":"自由训练","hero.daysDone":"计划完成","hero.streakDays":"连续天数","hero.minutesToday":"今日分钟","hero.todayGoal":"今日目标","today.planKicker":"今日安排","today.planTitle":"30 分钟怎么练","today.newCases":"今日新公式：","today.noNewCases":"今天没有新公式，专注复习与完整复原。","today.tip":"小提示：看到模式就直接做动作，不用命名；决策目标 ≤2 秒。","today.behindTitle":"计划已落后 {n} 天","today.behindBody":"没关系，按自己的节奏来：今天从当前进度继续，未学完的公式会自动顺延到下一次训练。","block.warmup":"热身识别","block.warmup.desc":"用已学公式快速热身，找回识别手感。","block.learn":"学新公式","block.learn.desc":"看图、看公式，在真实魔方上盲做几遍；三项检查通过才算学会。","block.recognize":"识别 drill","block.recognize.desc":"随机 AUF 出题，只练「这是哪个 case」。","block.test":"阶段测验","block.test.desc":"限时识别测试，检验这一阶段的成果。","block.solve":"完整复原","block.solve.desc":"用真实魔方完整复原，记录总时间与 CMLL 段。","block.wrap":"收尾结算","block.wrap.desc":"汇总今日进度，领取 XP 与连击奖励。","block.questions":"{n} 题","block.cards":"{n} 个公式","block.solves":"{n} 次复原","block.blockStats":"完成 {n} 题 · 用时 {s}s","block.testResult":"答对 {c}/{n}","block.doneTitle":"完成","block.next":"下一环节","block.finish":"结束训练","block.nextKicker":"接下来","block.start":"开始本环节","block.skip":"跳过本环节","session.pause":"暂停","session.end":"结束训练","session.left":"剩余","session.day":"第","session.quick":"快速版","session.total":"已训练","q.kicker":"识别","q.prompt":"这是哪个 case？先说出组名和编号。","q.hint":"按 1–4 选择，或直接点击选项。","q.recognition":"识别用时","q.correct":"答对了","q.wrong":"答错了","q.next":"下一题","q.answerAlg":"正确答案与公式","q.yourRecog":"识别用时","q.autoNext":"答对，正在进入下一题…","q.wrongTip":"把 AUF 和公式一起记：先摆正 U 层，再执行。","q.keyboard":"1–4 选择 · Space 继续","quiz.kicker":"阶段测验","quiz.prompt":"限时识别：说出 case 后选择答案。","learn.subtitle":"先看图和公式，再在真实魔方上做几遍。","learn.aufNote":"公式本身不含前导 AUF；实战中先做 AUF 再执行。","learn.sourceAuf":"卡片原 AUF：","learn.groupHint":"组别提示：{g} 组。回忆这个组的朝向特征，再确认编号。","learn.learned":"学会了，下一个","learn.skip":"先跳过","solve.kicker":"完整复原","solve.title":"第 {i}/{n} 次复原","solve.start":"开始复原","solve.stop":"停表","solve.hint":"慢一点：两个桥 → CMLL → LSE，先把流程走顺，再提速。","solve.recorded":"本次记录","solve.none":"还没有记录","solve.ao5":"本次 ao5","solve.endBlock":"完成本环节","solveEntry.kicker":"本次复原","solveEntry.total":"总用时","solveEntry.cmllLabel":"CMLL 段（秒，可留空）","solveEntry.stuckLabel":"最卡的 case（可留空）","solveEntry.none":"无","solveEntry.save":"保存记录","wrap.kicker":"今日训练","wrap.title":"训练完成！","wrap.body":"收下今天的进度，明天继续保持。","wrap.partialTitle":"进度已保存","wrap.partialBody":"训练时长不足 55%，本次不计入计划完成；状态已保存，明天接着来。","wrap.time":"训练时长","wrap.accuracy":"动作正确","wrap.learned":"新学会","wrap.solves":"完整复原","wrap.claim":"领取奖励 · 完成今日训练","done.kicker":"恭喜","done.title":"今日训练完成！","done.partialTitle":"本次训练已保存","done.day":"第","done.time":"用时","done.testScore":"阶段测验","done.levelUp":"升级","done.accuracy":"动作正确率","done.learned":"新公式","done.solves":"复原次数","done.viewPlan":"查看 14 天计划","done.freeTrain":"自由训练","done.backHome":"回到今日","pause.title":"训练已暂停","pause.body":"总时长还剩 {t}。离开面板会自动暂停，数据会保留。","pause.resume":"继续训练","pause.settle":"结束并结算","pause.discard":"放弃本次","pause.endTitle":"结束本次训练？","pause.endBody":"将按当前进度结算：进度 ≥ 55% 记为今日完成，否则只保存进度。","pause.discardTitle":"放弃本次训练？","pause.discardBody":"本次训练的题目、新公式与复原记录都会丢失。","pause.restored":"已恢复上次未完成的训练。","train.kicker":"自适应自由训练","train.title":"观察与复原训练","train.modeChoice":"选择题","train.modeSelf":"自评","train.start":"开始","train.restart":"重新开始","train.pool":"可练 pool","train.cases":"个 case","train.wrongPool":"错题池","train.groups":"练习组：","train.aufHint":"随机 AUF 会让同一个公式以不同方向出现，避免背图。","train.emptyTitle":"先点开始","train.emptyBody":"出题会根据你的练习进度自动安排复习与新学 case。","train.choiceKicker":"识别选择题","train.choicePrompt":"看图，选 case（可先用 2 秒想组名）。","train.selfKicker":"自评模式","train.selfPrompt":"先自己想出动作或 case，再按空格揭示答案。","train.selfHint":"Space 揭示答案，然后 1/2/3 自评。","train.reveal":"揭示答案","train.gradePrompt":"这次识别与动作怎么样？","train.selfAfterReveal":"对照公式自评，然后进入下一题。","train.combo":"连击","train.noLearnedTitle":"当前没有已学 case","train.noLearnedBody":"你还没有已学公式；切到「自动学练」会自动从 2-look 基础公式开始安排学习与复习。","train.goToday":"去今日训练","train.switchAuto":"切到自动学练","train.sessionAsked":"本次题数","train.sessionAccuracy":"正确率","train.sessionAvg":"平均识别","train.wrongHint":"Space 翻看答案 / 新公式完成 · 1 错 / 2 卡 / 3 对 并下一题","plan.kicker":"两周冲刺","plan.title":"第 {n} 天 · 今天练什么","plan.days":"完成天数","plan.calendar":"日历第","plan.finish":"计划截止","plan.behind":"落后 {n} 天","plan.learned":"已学","plan.mastered":"已掌握","plan.continueSession":"继续今日训练","plan.startToday":"开始今日训练","plan.budgetNote":"每天约 {n} 分钟 · 训练中可随时暂停","plan.roadmapKicker":"完整路线","plan.roadmapTitle":"14 天节奏表","plan.legend":"颜色 = case 掌握度","plan.todayBadge":"今天","plan.testBadge":"测验 {n} 题","plan.statusDone":"已完成","plan.statusActive":"训练中","plan.statusCurrent":"当前","plan.statusPartial":"部分完成","plan.statusPending":"待开始","plan.rulesTitle":"落后 / 时间不够怎么办","plan.rule1":"某天没完成：第二天不堆新公式，未学完的会自动顺延到下一次训练。","plan.rule2":"时间不够：用「15 分钟快速版」，保留学新公式与执行 drill，缩短复原环节。","plan.rule3":"执行正确率低于 85%：先不加新公式，只做错题 drill + 完整复原。","plan.rule4":"T / U / L 三组必须练到条件反射；H / Pi 出现频率低，可以顺延。","plan.footer":"计划只是节奏建议，case 掌握度才是真实进度","plan.started":"开始日期","plan.d1.title":"重启手感 · 2-look 兜底","plan.d1.focus":"把 9 个兜底公式过熟（S1/aS1/H1/Pi1/T5/L4/U3/O3/O6），慢速完整复原 3 次，确认能从头走到尾。","plan.d2.title":"T 组（一）","plan.d2.focus":"学 T1–T3；识别重点：U 面亮 2 盏且相邻，就是 T 形。","plan.d3.title":"T 组收尾 + U 起步","plan.d3.focus":"学 T4、T6、U1；T 组随机 AUF 执行，直到 2 秒内开始做动作。","plan.d4.title":"U 组（二）","plan.d4.focus":"学 U2、U4、U5；T 组复习 + U 组认图，注意 T/U 的侧面差异。","plan.d5.title":"U 收尾 + L 起步","plan.d5.focus":"学 U6、L1、L2；T/U 混合抽测，错的进错题池。","plan.d6.title":"L 组（二）","plan.d6.focus":"学 L3、L5、L6；L 组识别 + U 组复习，先把高频三组打牢。","plan.d7.title":"周测 · 半程检查","plan.d7.focus":"T/U/L 识别测试 20 题，目标 ≥85%；完整复原 2 次并记录 CMLL 段。","plan.d8.title":"S 组","plan.d8.focus":"学 S4–S6；S 组识别（U 面亮 1 盏的 Sune 形）。","plan.d9.title":"aS 组（一）","plan.d9.focus":"学 aS2、aS3；T/U/L/S 混合识别，开始区分 S 与 aS。","plan.d10.title":"aS 组（二）","plan.d10.focus":"学 aS4–aS6；S/aS 对比识别，1 盏亮灯的左右方向要一眼分清。","plan.d11.title":"H 组","plan.d11.focus":"学 H2、H3；0 盏亮灯的 H 形识别（两对对称）。","plan.d12.title":"H 收尾 + Pi 起步","plan.d12.focus":"学 H6、Pi2；高频组 T/U/L 错题重练，把弱 case 清掉。","plan.d13.title":"Pi 组","plan.d13.focus":"学 Pi3–Pi5；H/Pi 区分 + 高频抽测，识别慢的 case 进错题池。","plan.d14.title":"终测 · 全 42 例","plan.d14.focus":"学 Pi6；42 case 识别测试 30 题，目标 ≥90%；完整复原并记录分段。","stats.accuracy":"正确率（自评）","stats.avgRecog":"平均决策","stats.ema":"指数平均","stats.today":"今日题数","stats.total":"总题数","stats.minutes":"分钟","stats.questions":"题","stats.learned":"已学公式","stats.mastered":"已掌握","stats.streak":"连续天数","stats.best":"最佳","stats.wrongPool":"错题池","stats.wrongHint":"错题优先","stats.groupsKicker":"分组掌握","stats.groupsTitle":"8 个组的学习进度","stats.groupsHint":"已学 / 该组总数 · 正确率","stats.heatKicker":"42 个 case","stats.heatTitle":"逐 case 掌握热力图","stats.inWrongPool":"错题池","stats.activityKicker":"近 14 天","stats.activityTitle":"训练活跃度","stats.activityHint":"柱子高度 = 当天题数","stats.todayShort":"今天","stats.wrongTitle":"错题回炉","stats.attempts":"尝试次数","stats.case":"case","stats.group":"组","stats.missCount":"错误次数","stats.actions":"操作","stats.view":"查看","stats.noWrong":"错题池是空的，保持住","stats.practiceWrong":"去自由训练练错题","stats.solvesTitle":"完整复原记录","stats.solveTime":"总时间","stats.cmll":"CMLL","stats.stuck":"卡住的 case","stats.noSolves":"还没有复原记录，去今日训练完成一次","stats.recentTitle":"最近尝试","stats.time":"时间","stats.result":"结果","stats.recog":"识别","stats.noRecent":"开始训练后这里会有记录","stats.caseDetail":"case 详情","settings.groupsKicker":"训练范围","settings.groupsTitle":"启用哪些组","settings.groupsHint":"关闭某个组后，自动学练和所有训练模式都不会抽到它；全部关闭也没问题，可以只练启用的自定义集合。","settings.drillTitle":"训练行为","settings.learnPace":"新公式学习节奏（同时在学上限）","settings.learnPaceDesc":"未巩固的新公式与错题达到上限或有待复习时，自动暂停解锁新 case，优先安排复习巩固。","settings.pacePause":"暂停新学","settings.paceSteady":"稳健 (2)","settings.paceNormal":"标准 (4)","settings.paceFast":"快速 (6)","settings.auf":"随机 AUF","settings.aufDesc":"每次出题随机旋转 U 层，避免只背固定图。","settings.sound":"提示音","settings.soundDesc":"答对/答错/连击/升级的音效。","settings.hints":"组别提示","settings.hintsDesc":"出现新公式或展开提示时显示该组的朝向识别特征。","settings.wrongFirst":"错题优先","settings.wrongFirstDesc":"在「仅复习 / 全部 42」智能抽题中优先抽错题池与慢题。","settings.reduceMotion":"减少动画","settings.reduceMotionDesc":"关闭浮动、彩带等较重的动画（低配设备友好）。","settings.lookTitle":"外观","settings.palette":"配色方案","settings.paletteDesc":"case 图使用哪套贴纸颜色。","settings.paletteAnki":"黄顶（你的卡）","settings.paletteStandard":"白顶（标准）","settings.paletteNote":"黄顶预设与你 Anki 卡片一致：U 黄、D 白、F 蓝、B 绿、R 红、L 橙；也可以自定义顶色/前面色匹配你手里魔方的配色。","settings.previewCase":"预览","settings.budget":"每日时长","settings.budgetDesc":"目标训练时长。","settings.dataTitle":"数据","settings.export":"导出训练数据","settings.exportDesc":"下载 JSON 备份，换机器/清缓存前记得导出。","settings.exportBtn":"导出 JSON","settings.import":"导入训练数据","settings.importDesc":"从备份恢复全部统计、学习记录与 XP。","settings.importBtn":"选择文件","settings.reset":"重置训练进度","settings.resetDesc":"清空统计、错题池与学习记录（保留配色偏好）。","settings.resetBtn":"重置","settings.resetConfirmTitle":"确定重置？","settings.resetConfirmBody":"所有统计、错题、记忆曲线与 XP 会被清空，且无法撤销（导入的自定义公式集会保留）。建议先导出备份。","settings.resetConfirm":"确认重置","settings.storage":"本地数据","settings.algset":"公式库","settings.localOnly":"所有数据只存在本机浏览器 localStorage 中，不上传任何服务器。","settings.keysTitle":"键盘快捷键","settings.keySpace":"翻看公式 / 确认新学","settings.keyDigits":"选择题选项","settings.keyGrade":"1 错 / 2 卡住 / 3 做对 并下一题","settings.keyAlg":"展开/隐藏公式","settings.keyPause":"关闭弹窗","settings.keyEnter":"确认","settings.about":"公式来自你的 Anki「娱乐」deck，42 条 CMLL 已通过独立校验（42/42）。自由训练采用类 Anki 流程与轻量 FSRS 调度：打乱后观察复原，Space 翻看公式，按 1 错 / 2 卡住 / 3 做对 自评并直接进入下一题。有到期复习或错题时优先巩固；空闲且未巩固公式少于上限时，按「2-look 基础 9 例 → T → U → L → S → aS → H → Pi」自动引入新公式。掌握条件：不看公式连续 3 次顺利复原（选择题/自评模式下需 ≤2 秒），且成功分布在至少 2 个不同日期。 还可以在「自定义公式集」里导入自己的公式列表（不限 CMLL），逐条校验并实时渲染 3D case。","toast.exported":"已导出 JSON 备份","toast.exportFailed":"导出失败，请重试","toast.imported":"训练数据已恢复","toast.importFailed":"导入失败：文件格式不对","toast.reset":"训练进度已重置","levelUp.kicker":"升级！","levelUp.body":"继续练，下一级就在眼前","group.O.hint":"U 面 4 盏全亮：只判断换位（O3 / O6）。","group.T.hint":"U 面亮 2 盏且相邻：T 形。","group.U.hint":"U 面亮 2 盏：U 形，注意与 T / L 的侧面差异。","group.L.hint":"U 面亮 2 盏：L 形，与 T / U 靠侧面朝向区分。","group.S.hint":"U 面亮 1 盏：Sune 形（S 组）。","group.aS.hint":"U 面亮 1 盏：反 Sune 形（aS 组）。","group.H.hint":"U 面 0 盏亮：H 形，两对对称。","group.Pi.hint":"U 面 0 盏亮：Pi 形，与 H 的对称方式不同。","view.net":"展开图","view.cube3d":"3D 视图","view.dragHint":"拖动旋转视角 · 双击复位","scramble.title":"打乱成这个状态","scramble.setup":"从复原魔方打乱","scramble.setupHint":"照着这个顺序打乱复原的魔方，就能得到和图里完全一致的状态，再练习公式。","scramble.copy":"复制","learn.practiceHint":"Enter 下一个","settings.view":"默认视图","settings.viewDesc":"训练、学新公式时使用哪种 case 图。","settings.paletteCustom":"自定义","settings.topColor":"顶面 U 颜色","settings.frontColor":"正面 F 颜色","settings.customHint":"选好顶色和前面色，其余四面色会按标准配色自动推导；3D 预览可以拖动检查视角。","stats.timeTrained":"累计训练","stats.allTime":"全部时间","color.white":"白","color.yellow":"黄","color.red":"红","color.orange":"橙","color.green":"绿","color.blue":"蓝","face.U":"U","face.F":"F","face.R":"R","face.B":"B","face.L":"L","face.D":"D","learn.goalTitle":"过关检查","learn.goalText":"不用背符号：遮住公式后，在真实魔方上连续盲做 3 次（慢一点没关系），就算学会。","learn.gate1":"遮住公式，在真实魔方上完成第 1 次","learn.gate2":"不看书，连续做第 2 次","learn.gate3":"不看书，连续做第 3 次","learn.checkStart":"开始自测","learn.checkReady":"完成三项检查后，「学会了」才会激活","learn.notYet":"还不熟，下次再学","learn.revealAgain":"再看一遍公式","learn.formulaHidden":"公式已隐藏 —— 直接在真实魔方上做，不用背符号","q.slowBadge":"超时（>2s）","q.slowTip":"答对但超过 2 秒：不计入掌握连对，建议再练快一点。","stats.successDays":"达标天数","learn.checkKeys":"Space / Enter：开始自测 → 逐项勾选 → 再按确认学会 · 1–3 可单独勾选","settings.randomEdges":"随机棱块场景","settings.randomEdgesDesc":"在选择题 / 自评 / 详情页打乱时同时随机化 6 条 LSE 棱；「观察复原」模式使用纯逆公式，执行正确后魔方回到复原以便连续刷题。","scramble.randomTag":"随机棱块","scramble.scenarioHint":"LSE 棱块已随机化：打乱只保证角块图案与图一致；执行 AUF + 公式后角块复原、棱块仍乱。","block.drill":"执行 drill","block.drill.desc":"看视觉模式，在真实魔方上直接执行；记录决策/执行时间并自评，不要求命名字母。","block.items":"执行 {n} 题","drill.noNaming":"不用说出 case 名，直接做动作","drill.target":"目标","drill.targetHint":"决策 ≤ 2s","drill.setupTitle":"打乱并独立复原","drill.setupHint":"从复原状态照下方打乱魔方，在手里观察并完成复原；无需计时，做完（或想不起来）按 Space 翻看公式并自评。","drill.setupNote":"打乱完成后按 Space 开始看模式。","drill.setupDone":"已摆好，开始","drill.readyTitle":"看模式，准备执行","drill.readyHint":"看到 case 后，准备好就按 Space 开始；不用命名它。","drill.runTitle":"观察并复原","drill.runHint":"在真实魔方上完成 AUF + 公式复原；完成后按 Space 停表。","drill.decision":"决策","drill.exec":"执行","drill.startExec":"开始复原","drill.finishExec":"复原完成","drill.aufNote":"本题先用 AUF：","drill.aufValue":"U×{n}","drill.aufNone":"无 AUF","drill.gradeHint":"只需核对或复原 1 次；无需原地反复刷，直接按 1 / 2 / 3 评分并下一题。","drill.correct":"做对了","drill.stuck":"卡住","drill.wrong":"做错了","drill.wrongNote":"做错/卡住：先把魔方复原，再继续下一题。","stats.avgExec":"平均执行","train.modeExec":"观察复原","train.poolAuto":"自动学练","train.poolLearned":"仅复习","train.poolAll":"全部 42","train.execKicker":"观察复原","train.showAnswer":"不会，看答案","train.notRecorded":"本次只看答案，未记录时间","drill.setupBadge":"打乱","train.pickSmart":"智能优先","train.pickRandom":"随机","train.autoHint":"自动根据练习情况安排复习、错题巩固与新公式解锁：到期复习与错题优先，稳定后自动解锁下一个新 case。","train.smartHint":"按遗忘曲线 + 错题/慢题加权抽题：久未练、错过的、慢的优先；仍保持组筛选和交错。","train.randomHint":"纯随机抽题，不做优先级调度。","train.showAlg":"不会，看公式","train.hideAlg":"隐藏公式","train.algHint":"想不起来时按 A 原地展开公式，不用切页。","train.algOnPage":"打乱、视图、公式都在这一页","train.skipCase":"换一题","train.queueLearned":"已学","train.queueDue":"待复习","train.nextLearn":"下一新学","train.allUnlocked":"全部已解锁","train.reasonNew":"新学公式","train.reasonRelearn":"错题回炉","train.reasonDue":"到期复习","train.reasonConsolidate":"巩固强化","train.reasonManual":"指定练习","train.reasonPractice":"自由练习","train.newSetupTitle":"首次学习","train.newSetupHint":"照下方打乱摆好后按分块顺 2~3 遍，约 3 分钟后会隐藏公式盲抽；不要只靠死记字母。","train.newDoneNext":"练好了，稍后抽查","train.frontNoPeekHint":"观察色块特征并凭记忆复原；想不起或做完后按 Space 核对公式。","train.flipReveal":"显示公式与答案","train.lastCard":"上一题","train.newAlgHint":"首次学习默认展开公式。","train.alreadyKnown":"本来就会，明天再复习","train.markedKnownToast":"已将 {name} 设为已学，安排明天复习","train.peekedWarning":"已展开公式：本次将计为需巩固，稍后会自动再次抽查盲做。","train.peekedBadge":"已看公式","train.peekedResult":"已看公式需巩固","train.newGradeHint":"首次试做完成！按 1 记住动作 · 2 有点卡 · 3 没记住","train.peekedGradeHint":"因为看过了公式，按 1 会安排短时后再测一次盲做；按 3 记入错题。","train.nextReview":"下次复习","train.newGraduatedHint":"稍后会自动隐藏公式抽查一次","due.now":"已到期","due.sec":"{n} 秒后","due.min":"{n} 分钟后","due.hour":"{n} 小时后","due.day":"{n} 天后","stats.dueReviews":"待复习","stats.dueBadge":"待复习","stats.attemptsAccuracy":"尝试 · 正确率","stats.stability":"稳定度","stats.retention":"记忆度","stats.daysUnit":"天","stats.shortConsolidate":"短时巩固","stats.practiceThis":"立即练习此题","stats.markKnown":"设为已学","stats.resetCase":"重置为未学","stats.caseResetToast":"已重置 {name} 为未学状态","stats.queueKicker":"自适应学习路线","stats.queueTitle":"解锁与复习顺序","stats.queueHint":"颜色表示掌握度，橙框为待复习，虚线框为下一个待解锁 case；点击任意格子可查看或单独练习。","stats.stageBase":"基础 9 例","train.filterToggle":"筛选 / 模式","train.modeLabel":"模式","train.setupSlotLabel":"打乱魔方（从复原态）","train.solveSlotLabel":"复原公式","train.onceBadge":"核对或还原 1 次即可，无需原地连刷","train.newSlotTip":"按分块慢做 2~3 遍顺手感","train.cueLabel":"识别看点","train.setupRefLabel":"本次打乱：","cue.O3":"4 顶黄；仅 1 条同色短边（左侧），邻角换位（类似 T-Perm）。","cue.O6":"4 顶黄；四侧全为对色、无任何同色短边（对角互换）。","cue.T1":"前 2 顶黄；前侧同色、后侧对色（且后顶两角同色）。","cue.T2":"前 2 顶黄；前后两侧都同色（双同色条、后顶两角对色）。","cue.T3":"左 2 顶黄 + 右侧黄贴外翻（左手 L-Sexy + L-Sledge）。","cue.T4":"前 2 顶黄；前后两侧都对色（后顶两角同色）。","cue.T5":"右 2 顶黄 + 左侧黄贴外翻（右手 Sexy + Sledge）。","cue.T6":"后 2 顶黄；前侧同色条 + 前顶两角对色（双宽转公式）。","cue.U1":"后头灯（前 2 顶黄）；前侧同色条，后顶两角对色。","cue.U2":"左头灯（右 2 顶黄）；右侧同色条，前后两侧都对色。","cue.U3":"前头灯（后 2 顶黄）；右后左三面均邻色（无同色无对色）。","cue.U4":"前头灯（后 2 顶黄）；右后左三面外贴全对色。","cue.U5":"后头灯（前 2 顶黄）；前侧邻色，后顶两角也是邻色。","cue.U6":"左头灯（右 2 顶黄）；右侧对色，前后两侧邻色（F Sexy F'）。","cue.L1":"主斜顶黄（左后+右前）；前右两侧邻色，另两顶角也是邻色。","cue.L2":"主斜顶黄（左后+右前）；顶面另两角同色（左侧对色）。","cue.L3":"主斜顶黄（左后+右前）；顶面另两角对色（后侧对色）。","cue.L4":"副斜顶黄（右后+左前）；顶面另两角对色（L3 镜像）。","cue.L5":"副斜顶黄（右后+左前）；顶面另两角同色（L2 镜像）。","cue.L6":"主斜顶黄（左后+右前）；前右黄贴外翻，后左两侧与顶余两角皆邻色。","cue.S1":"左前 1 角顶黄；顶面斜对角对色，前左外色与右前外色同色（纯 Sune）。","cue.S2":"左前 1 角顶黄；右顶对色，顶左后色与右前外贴对色。","cue.S3":"左前 1 角顶黄；后顶对色，顶左后色与右前外贴对色。","cue.S4":"左前 1 角顶黄；右顶对色，但顶左后色与右前外贴同色（T5 + Sune）。","cue.S5":"左前 1 角顶黄；后顶对色，但顶左后色与右前外贴同色（右手 Niklas）。","cue.S6":"右后 1 角独立顶黄（S 组里唯一顶黄落在右后角的形态）。","cue.aS1":"右后 1 角顶黄；左前顶色与后左外贴同色（纯反 Sune）。","cue.aS2":"右前 1 角顶黄；右侧外两贴对色，顶左后色与右前外贴同色。","cue.aS3":"右前 1 角顶黄；右侧外两贴邻色，顶左后色与右前外贴同色（左手 Niklas）。","cue.aS4":"右前 1 角顶黄；右侧外两贴对色，但顶左后色与右前外贴对色。","cue.aS5":"右前 1 角顶黄；右侧外两贴邻色，但顶左后色与右前外贴对色。","cue.aS6":"左后 1 角独立顶黄（aS 组里唯一顶黄落在左后角的形态）。","cue.H1":"前后双头灯；顶面左列与右列皆同色、横行对色。","cue.H2":"前后双头灯；顶面前横同色、后横对色。","cue.H3":"左右双头灯；顶面前横同色、后横对色（U6 + T5）。","cue.H6":"前后双头灯；顶面前横与后横皆同色（F 3×Sexy F'）。","cue.Pi1":"左头灯；右侧外两贴对色，顶面右列同色（F 2×Sexy F'）。","cue.Pi2":"后头灯；顶面右后-左前斜对角同色，另一条斜对角对色。","cue.Pi3":"前头灯；后侧同色条，顶面两条斜对角皆同色。","cue.Pi4":"左头灯；右侧外两贴邻色，顶面右后-左前斜对角同色。","cue.Pi5":"右头灯；顶面左列与右列皆同色、前横后横皆对色。","cue.Pi6":"前头灯；后侧同色条，顶面前横同色、后横对色。","train.customSets":"自定义集合：","stats.customKicker":"自定义公式集","stats.customTitle":"自定义集合进度","stats.customHint":"随训练数据保存在本机","custom.kicker":"自定义公式集","custom.title":"导入你自己的公式列表","custom.intro":"支持 JSON 与纯文本（名称 | 公式 | 分组），不限于 CMLL：CFOP OLL / PLL、COLL、LSE、ZBLL 都可以。导入的公式会随训练数据一起保存在本机。","custom.importOpen":"导入公式列表","custom.templateBtn":"下载模板","custom.templateDownloadedToast":"模板已下载","custom.templateFailed":"模板下载失败","custom.casesUnit":"条公式","custom.enabled":"已启用","custom.disabled":"已停用","custom.progress":"进度","custom.due":"到期","custom.exportBtn":"导出","custom.exportedToast":"已导出「{name}」","custom.deleteBtn":"删除","custom.emptyTitle":"还没有自定义公式集","custom.emptyDesc":"点「导入公式列表」，上传 JSON / TXT 或直接粘贴自己的公式。","custom.priorityHint":"启用的自定义集合会排在自动学练队列前面；自定义公式不做随机 AUF / 随机棱块场景，而是按逆公式精确打乱。","custom.modalKicker":"自定义公式集","custom.modalTitle":"导入公式列表","custom.modalDesc":"支持 JSON 与纯文本；导入前会逐条校验公式并预览。只保存在本机浏览器。","custom.nameLabel":"集合名称","custom.namePlaceholder":"例如：CFOP OLL / 我的 PLL 公式集","custom.fileLabel":"从文件导入","custom.chooseFile":"选择文件","custom.textLabel":"或粘贴公式列表","custom.placeholder":"# 每行：名称 | 公式 | 分组（分组可省略）\n# name: 我的公式集\nOLL 21 | R U2 R' U' R U R' U' R U' R' | OLL\nPLL 1 | R U R' F' R U R' U' R' F R2 U' R' | PLL","custom.previewReady":"解析通过 · {n} 条可导入","custom.previewBlocked":"存在需要修正的问题","custom.validUnit":"条有效","custom.willReplace":"将覆盖已有集合「{name}」","custom.moreIssues":"还有 {n} 条问题未显示","custom.moreCases":"还有 {n} 条公式未预览","custom.importBtn":"导入 {n} 条公式","custom.replaceBtn":"覆盖并导入 {n} 条","custom.keepLocalHint":"所有数据只保存在本机 localStorage；可用「导出训练数据」备份。","custom.emptyHint":"粘贴公式列表或选择文件后，会在这里显示校验结果与预览。","custom.linePrefix":"第 {n} 行","custom.itemPrefix":"第 {n} 条","custom.importedToast":"已导入「{name}」· {n} 条公式","custom.replacedToast":"已更新「{name}」· {n} 条公式","custom.importFailedToast":"导入失败：","custom.fileReadFailed":"读取文件失败","custom.deleteTitle":"删除这个公式集？","custom.deleteBody":"「{name}」及其训练统计会被删除，内置 CMLL 进度不受影响。此操作无法撤销。","custom.deleteConfirm":"删除集合","custom.deletedToast":"已删除「{name}」","custom.err.invalid-token":"无法识别的转动「{token}」","custom.err.empty-alg":"公式为空","custom.err.alg-too-long":"公式太长（上限 {max} 字符）","custom.err.trivial-alg":"公式等价于复原或整体转动，没有可练的 case","custom.err.missing-case-name":"缺少 case 名称","custom.err.case-name-too-long":"case 名称太长（上限 {max} 字符）","custom.err.missing-set-name":"请填写集合名称","custom.err.set-name-too-long":"集合名称太长（上限 {max} 字符）","custom.err.too-many-cases":"单个集合最多 {max} 条公式","custom.err.too-many-sets":"最多只能保存 {max} 个自定义集合","custom.err.no-valid-cases":"没有可导入的有效公式","custom.err.bad-json":"JSON 解析失败：{detail}","custom.err.missing-cases":"JSON 需要包含 cases 数组","custom.err.no-cases":"列表里没有有效公式","custom.err.bad-format":"无法识别的数据格式","custom.err.bad-line":"格式不对：每行应为「名称 | 公式 | 分组」","custom.err.too-many-columns":"列太多：最多「名称 | 公式 | 分组」三列","custom.err.bad-case":"不是有效的公式条目","custom.err.duplicate-name":"名称重复：{name}","custom.err.duplicate-alg":"公式与「{other}」重复","custom.err.empty-input":"请先粘贴公式列表或选择文件","custom.err.text-too-large":"文件太大（上限 {max} 字符）"};
    const DICT_EN = {"appTitle":"Rubik's Cube Trainer","tagline":"Roux-first 3D cubing drills · observe & solve","panel":"Rubik's Cube","tab.today":"Today","tab.train":"Free drill","tab.plan":"14-day plan","tab.stats":"Stats","tab.settings":"Settings","greet.night":"Late night — how about a light recognition set?","greet.morning":"Good morning. Let's warm up.","greet.afternoon":"Good afternoon. A quick recognition set?","greet.evening":"Good evening. Bank today's progress.","head.streakUnit":"day streak","head.streakTitle":"Consecutive training days","head.live":"Session running","head.paused":"Session paused","head.resume":"Resume","bucket.unseen":"Unseen","bucket.learning":"Learning","bucket.mastered":"Mastered","auf.none":"No AUF","common.cancel":"Cancel","common.close":"Close","hero.day":"Day {n}","hero.start":"Start today's session","hero.quick":"15-minute quick mode","hero.freeTrain":"Free drill","hero.daysDone":"Plan done","hero.streakDays":"Day streak","hero.minutesToday":"Minutes today","hero.todayGoal":"Today's goal","today.planKicker":"Today's plan","today.planTitle":"How the 30 minutes run","today.newCases":"New cases today:","today.noNewCases":"No new formulas today — focus on review and full solves.","today.tip":"Tip: act directly on the pattern — no naming needed; aim for a ≤2s decision.","today.behindTitle":"You are {n} day(s) behind","today.behindBody":"No problem — keep your own pace. Today continues from your current progress, and unfinished cases carry over automatically.","block.warmup":"Warm-up recognition","block.warmup.desc":"Fast recognition questions on cases you have already learned.","block.learn":"Learn new formulas","block.learn.desc":"Read the diagram and formula, then blind-execute a few times on the real cube; three checks make it learned.","block.recognize":"Recognition drill","block.recognize.desc":"Random-AUF questions: which case is it?","block.test":"Stage test","block.test.desc":"A timed recognition test to check this stage.","block.solve":"Full solves","block.solve.desc":"Solve on a real cube and record total + CMLL split.","block.wrap":"Wrap-up","block.wrap.desc":"Collect today's progress, XP and combo rewards.","block.questions":"{n} questions","block.cards":"{n} formulas","block.solves":"{n} solves","block.blockStats":"{n} questions · {s}s","block.testResult":"Correct {c}/{n}","block.doneTitle":"completed","block.next":"Next block","block.finish":"Finish session","block.nextKicker":"Next up","block.start":"Start this block","block.skip":"Skip this block","session.pause":"Pause","session.end":"End session","session.left":"left","session.day":"Day","session.quick":"quick","session.total":"Trained","q.kicker":"Recognition","q.prompt":"Which case is this? Name the group and case first.","q.hint":"Press 1–4 or click an option.","q.recognition":"Recognition time","q.correct":"Correct","q.wrong":"Wrong","q.next":"Next","q.answerAlg":"Answer and algorithm","q.yourRecog":"Recognition","q.autoNext":"Correct — moving on…","q.wrongTip":"Learn AUF + algorithm together: align the U layer first, then execute.","q.keyboard":"1–4 to answer · Space to continue","quiz.kicker":"Stage test","quiz.prompt":"Timed recognition: name the case, then pick the answer.","learn.subtitle":"Study the diagram and formula, then drill it on a real cube.","learn.aufNote":"The algorithm has no leading AUF; in a real solve you align U first, then execute.","learn.sourceAuf":"Source-card AUF:","learn.groupHint":"Group hint: {g}. Recall this group's orientation pattern, then confirm the case.","learn.learned":"Got it — next","learn.skip":"Skip for now","solve.kicker":"Full solve","solve.title":"Solve {i}/{n}","solve.start":"Start solve","solve.stop":"Stop","solve.hint":"Go slow: two blocks → CMLL → LSE. Get the flow first, speed later.","solve.recorded":"Recorded","solve.none":"Nothing recorded yet","solve.ao5":"Session ao5","solve.endBlock":"Finish this block","solveEntry.kicker":"This solve","solveEntry.total":"Total time","solveEntry.cmllLabel":"CMLL split (seconds, optional)","solveEntry.stuckLabel":"Stuck case (optional)","solveEntry.none":"None","solveEntry.save":"Save solve","wrap.kicker":"Today's session","wrap.title":"Session done!","wrap.body":"Take today's progress and keep going tomorrow.","wrap.partialTitle":"Progress saved","wrap.partialBody":"Under 55% of the budget, so this does not count as the day's completion — your progress is saved for next time.","wrap.time":"Time","wrap.accuracy":"Execution","wrap.learned":"New cases","wrap.solves":"Solves","wrap.claim":"Claim rewards · finish today","done.kicker":"Nice work","done.title":"Today's session complete!","done.partialTitle":"Session saved","done.day":"Day","done.time":"Time","done.testScore":"Stage test","done.levelUp":"level up","done.accuracy":"Execution accuracy","done.learned":"New formulas","done.solves":"Solves","done.viewPlan":"View the 14-day plan","done.freeTrain":"Free drill","done.backHome":"Back to today","pause.title":"Session paused","pause.body":"{t} left. Leaving the panel pauses automatically and keeps your data.","pause.resume":"Resume","pause.settle":"End and settle","pause.discard":"Discard","pause.endTitle":"End this session?","pause.endBody":"Progress is settled now: ≥55% of the budget counts as today's completion, otherwise progress is only saved.","pause.discardTitle":"Discard this session?","pause.discardBody":"Questions, newly learned cases and solve records from this session will be lost.","pause.restored":"Restored an unfinished session.","train.kicker":"Adaptive free drill","train.title":"Observe & solve drill","train.modeChoice":"Multiple choice","train.modeSelf":"Self-graded","train.start":"Start","train.restart":"Restart","train.pool":"Pool","train.cases":"cases","train.wrongPool":"Wrong pool","train.groups":"Groups:","train.aufHint":"Random AUF shows the same case from different angles so you cannot memorize one picture.","train.emptyTitle":"Press start","train.emptyBody":"Questions automatically schedule new cases and spaced reviews based on your practice.","train.choiceKicker":"Recognition choice","train.choicePrompt":"Look, then pick the case (name the group in your head first).","train.selfKicker":"Self-graded","train.selfPrompt":"Recall the move or case, then press Space to reveal the answer.","train.selfHint":"Space reveals the answer; press 1/2/3 to self-grade.","train.reveal":"Reveal answer","train.gradePrompt":"How did it go?","train.selfAfterReveal":"Compare with the formula, then grade yourself.","train.combo":"Combo","train.noLearnedTitle":"No learned cases yet","train.noLearnedBody":"You have no learned formulas yet — switch to Auto learn & review to unlock base cases and schedule reviews automatically.","train.goToday":"Go to today","train.switchAuto":"Switch to Auto learn","train.sessionAsked":"Questions","train.sessionAccuracy":"Accuracy","train.sessionAvg":"Avg recognition","train.wrongHint":"Space flip / finish new · 1 wrong / 2 stuck / 3 correct","plan.kicker":"Two-week sprint","plan.title":"Day {n} · what to train today","plan.days":"Days done","plan.calendar":"Calendar day","plan.finish":"Plan ends","plan.behind":"{n} day(s) behind","plan.learned":"Learned","plan.mastered":"Mastered","plan.continueSession":"Resume today's session","plan.startToday":"Start today's session","plan.budgetNote":"About {n} minutes a day · pause any time","plan.roadmapKicker":"Full roadmap","plan.roadmapTitle":"The 14-day schedule","plan.legend":"Colour = case mastery","plan.todayBadge":"today","plan.testBadge":"test {n}","plan.statusDone":"Done","plan.statusActive":"In session","plan.statusCurrent":"Current","plan.statusPartial":"Partial","plan.statusPending":"Upcoming","plan.rulesTitle":"Behind or short on time?","plan.rule1":"Missed a day: do not pile new formulas. Unfinished cases carry into the next session.","plan.rule2":"Short on time: use the 15-minute quick mode — it keeps new formulas and the execution drill, and trims solves.","plan.rule3":"Execution accuracy below 85%: pause new formulas and run wrong-case drills plus full solves.","plan.rule4":"T / U / L must become reflex; H / Pi are rare and can be postponed.","plan.footer":"The plan is a pace guide — case mastery is the real progress","plan.started":"Started","plan.d1.title":"Rebuild feel · 2-look base","plan.d1.focus":"Drill the 9 fallback formulas (S1/aS1/H1/Pi1/T5/L4/U3/O3/O6), then do 3 slow full solves to confirm the whole flow.","plan.d2.title":"T group (1)","plan.d2.focus":"Learn T1–T3. Recognition cue: two U-stickers up and adjacent = T shape.","plan.d3.title":"T wrap-up + U start","plan.d3.focus":"Learn T4, T6, U1. Random-AUF T execution until the move starts within 2 seconds.","plan.d4.title":"U group (2)","plan.d4.focus":"Learn U2, U4, U5. Review T plus U diagrams; compare T and U side stickers.","plan.d5.title":"U wrap-up + L start","plan.d5.focus":"Learn U6, L1, L2. Mixed T/U quiz; misses go to the wrong pool.","plan.d6.title":"L group (2)","plan.d6.focus":"Learn L3, L5, L6. L recognition plus U review; lock in the three high-frequency groups.","plan.d7.title":"Weekly test · halfway check","plan.d7.focus":"20-question T/U/L recognition test, target ≥85%; 2 full solves with a CMLL split recorded.","plan.d8.title":"S group","plan.d8.focus":"Learn S4–S6; S recognition (one U sticker up, Sune shape).","plan.d9.title":"aS group (1)","plan.d9.focus":"Learn aS2, aS3. Mixed T/U/L/S recognition; start telling S and aS apart.","plan.d10.title":"aS group (2)","plan.d10.focus":"Learn aS4–aS6. S/aS comparison drills; the one-up-sticker direction must be instant.","plan.d11.title":"H group","plan.d11.focus":"Learn H2, H3; H recognition with zero U stickers up (two symmetric pairs).","plan.d12.title":"H wrap-up + Pi start","plan.d12.focus":"Learn H6, Pi2. Re-drill weak cases from the high-frequency groups T/U/L.","plan.d13.title":"Pi group","plan.d13.focus":"Learn Pi3–Pi5; H/Pi discrimination plus mixed high-frequency quiz.","plan.d14.title":"Final test · all 42","plan.d14.focus":"Learn Pi6; 30-question all-case recognition test, target ≥90%; full solves with splits recorded.","stats.accuracy":"Accuracy (self-graded)","stats.avgRecog":"Avg decision","stats.ema":"exponential avg","stats.today":"Questions today","stats.total":"Total questions","stats.minutes":"min","stats.questions":"questions","stats.learned":"Formulas learned","stats.mastered":"Mastered","stats.streak":"Day streak","stats.best":"best","stats.wrongPool":"Wrong pool","stats.wrongHint":"priority drills","stats.groupsKicker":"Group mastery","stats.groupsTitle":"Progress across the 8 groups","stats.groupsHint":"learned / total · accuracy","stats.heatKicker":"42 cases","stats.heatTitle":"Per-case mastery heatmap","stats.inWrongPool":"Wrong pool","stats.activityKicker":"Last 14 days","stats.activityTitle":"Training activity","stats.activityHint":"bar height = questions that day","stats.todayShort":"today","stats.wrongTitle":"Wrong-case reviews","stats.attempts":"Attempts","stats.case":"case","stats.group":"group","stats.missCount":"Misses","stats.actions":"Actions","stats.view":"View","stats.noWrong":"Wrong pool is empty — keep it that way","stats.practiceWrong":"Drill wrong cases","stats.solvesTitle":"Full-solve log","stats.solveTime":"Total","stats.cmll":"CMLL","stats.stuck":"Stuck case","stats.noSolves":"No solves yet — do one in today's session","stats.recentTitle":"Recent attempts","stats.time":"Time","stats.result":"Result","stats.recog":"Recognition","stats.noRecent":"Attempts will appear here once you train","stats.caseDetail":"case detail","settings.groupsKicker":"Training scope","settings.groupsTitle":"Enabled groups","settings.groupsHint":"Disabled groups are excluded from adaptive learning and all drills. You can turn all of them off to practise only your enabled custom sets.","settings.drillTitle":"Drill behaviour","settings.learnPace":"Learning pace (active new-case cap)","settings.learnPaceDesc":"When due reviews exist or un-consolidated / wrong cases reach this cap, new formulas pause so reviews come first.","settings.pacePause":"Pause new","settings.paceSteady":"Steady (2)","settings.paceNormal":"Standard (4)","settings.paceFast":"Fast (6)","settings.auf":"Random AUF","settings.aufDesc":"Rotate the U layer randomly for each question so you cannot memorise a single picture.","settings.sound":"Sounds","settings.soundDesc":"Correct / wrong / combo / level-up bleeps.","settings.hints":"Group hints","settings.hintsDesc":"Show the orientation hint for the group when learning a new formula.","settings.wrongFirst":"Wrong cases first","settings.wrongFirstDesc":"In Learned / All 42 smart mode, prioritise the wrong pool and slow or overdue cases.","settings.reduceMotion":"Reduce motion","settings.reduceMotionDesc":"Turn off floating, confetti and other heavy animations (low-end friendly).","settings.lookTitle":"Appearance","settings.palette":"Colour scheme","settings.paletteDesc":"Which sticker palette the case diagrams use.","settings.paletteAnki":"Yellow top (your deck)","settings.paletteStandard":"White top (standard)","settings.paletteNote":"The yellow-top preset matches your Anki cards (U yellow, D white, F blue, B green, R red, L orange); choose Custom to match your own cube.","settings.previewCase":"Preview","settings.budget":"Daily budget","settings.budgetDesc":"Target session length.","settings.dataTitle":"Data","settings.export":"Export training data","settings.exportDesc":"Download a JSON backup — do this before switching machines or clearing storage.","settings.exportBtn":"Export JSON","settings.import":"Import training data","settings.importDesc":"Restore all stats, memory schedule and XP from a backup.","settings.importBtn":"Choose file","settings.reset":"Reset training progress","settings.resetDesc":"Clear stats, wrong pool and learning history (colour preference is kept).","settings.resetBtn":"Reset","settings.resetConfirmTitle":"Reset everything?","settings.resetConfirmBody":"All stats, wrong cases, memory states and XP will be cleared and cannot be recovered (imported custom sets are kept). Export a backup first.","settings.resetConfirm":"Yes, reset","settings.storage":"Local data","settings.algset":"Algset","settings.localOnly":"Everything is stored in this browser's localStorage only; nothing is uploaded.","settings.keysTitle":"Keyboard shortcuts","settings.keySpace":"flip answer / finish new card","settings.keyDigits":"pick an option","settings.keyGrade":"1 wrong / 2 stuck / 3 correct & next","settings.keyAlg":"show / hide formula","settings.keyPause":"close dialog","settings.keyEnter":"confirm","settings.about":"Formulas come from your Anki “娱乐” deck; all 42 CMLL algorithms passed an independent validation (42/42). Free drill uses an Anki-style flow with lightweight FSRS scheduling: scramble, observe & solve on your cube, press Space to reveal the formula, and press 1 wrong / 2 stuck / 3 correct to grade and move straight to the next card. Due reviews and mistakes take priority; when caught up and active un-consolidated cases are below your cap, the next unseen formula unlocks automatically (2-look base 9 → T → U → L → S → aS → H → Pi). Mastery requires 3 clean unaided passes (≤2s for timed choice/self) across at least 2 distinct days. You can also import your own algorithm lists (not limited to CMLL) in Custom alg sets, with per-formula validation and live 3D cases.","toast.exported":"JSON backup exported","toast.exportFailed":"Export failed, please retry","toast.imported":"Training data restored","toast.importFailed":"Import failed: unrecognised file","toast.reset":"Training progress reset","levelUp.kicker":"Level up!","levelUp.body":"Keep drilling — the next level is close","group.O.hint":"All 4 U stickers up: only permutation to judge (O3 / O6).","group.T.hint":"2 U stickers up and adjacent: the T shape.","group.U.hint":"2 U stickers up: the U shape — compare side stickers with T / L.","group.L.hint":"2 U stickers up: the L shape — tell it from T / U by the sides.","group.S.hint":"1 U sticker up: Sune shape (S group).","group.aS.hint":"1 U sticker up: anti-Sune shape (aS group).","group.H.hint":"0 U stickers up: H shape, two symmetric pairs.","group.Pi.hint":"0 U stickers up: Pi shape, symmetries differ from H.","view.net":"Flat","view.cube3d":"3D","view.dragHint":"Drag to rotate · double-click to reset","scramble.title":"Scramble into this state","scramble.setup":"Scramble from solved","scramble.setupHint":"Apply this sequence to a solved cube to set up exactly the state in the diagram, then practise the algorithm.","scramble.copy":"Copy","learn.practiceHint":"Enter = next","settings.view":"Default view","settings.viewDesc":"Which case diagram training and learning use.","settings.paletteCustom":"Custom","settings.topColor":"Top (U) colour","settings.frontColor":"Front (F) colour","settings.customHint":"Pick the top and front colours; the other four faces follow automatically. Drag the 3D preview to check angles.","stats.timeTrained":"Total training","stats.allTime":"all time","color.white":"White","color.yellow":"Yellow","color.red":"Red","color.orange":"Orange","color.green":"Green","color.blue":"Blue","face.U":"U","face.F":"F","face.R":"R","face.B":"B","face.L":"L","face.D":"D","learn.goalTitle":"Before marking learned","learn.goalText":"No notation to memorise: cover the formula, then execute it blind three times in a row on the real cube (slow is fine).","learn.gate1":"Cover the formula and execute it once on the cube","learn.gate2":"Second blind execution, back to back","learn.gate3":"Third blind execution, back to back","learn.checkStart":"Start self-check","learn.checkReady":"“Learned” unlocks after all three checks","learn.notYet":"Not yet — review next time","learn.revealAgain":"Show the formula again","learn.formulaHidden":"Formula hidden — just execute on the cube, no recitation needed","q.slowBadge":"Slow (>2s)","q.slowTip":"Correct but over 2s: it does not extend the mastery streak — try to get faster.","stats.successDays":"Success days","learn.checkKeys":"Space / Enter: start the check → tick each step → confirm when ready · 1–3 toggles one step","settings.randomEdges":"Random LSE edges","settings.randomEdgesDesc":"Randomises the 6 LSE edges in choice, self-graded and detail scrambles. Observe & solve keeps clean inverse setups so the cube returns to solved after each rep.","scramble.randomTag":"random LSE","scramble.scenarioHint":"LSE edges are randomised: the setup only guarantees the corner pattern; after AUF + alg the corners are solved and the edges stay scrambled.","block.drill":"Execution drill","block.drill.desc":"See the pattern, execute directly on the real cube, record decision/execution times and self-grade. No naming step.","block.items":"{n} executions","drill.noNaming":"No case name needed — just execute","drill.target":"Target","drill.targetHint":"decision ≤ 2s","drill.setupTitle":"Scramble & solve from memory","drill.setupHint":"Apply this setup to a solved cube, then observe and solve it directly in your hands — no timer needed. Press Space when done (or if stuck) to reveal the formula and grade.","drill.setupNote":"Press Space when the setup is done.","drill.setupDone":"Set up, start","drill.readyTitle":"Read the pattern","drill.readyHint":"When you know the move, press Space to start the timer. No naming.","drill.runTitle":"Observe & solve","drill.runHint":"Execute AUF + algorithm on your real cube; press Space when solved.","drill.decision":"Decision","drill.exec":"Execution","drill.startExec":"Start solving","drill.finishExec":"Solved, stop","drill.aufNote":"Apply AUF first:","drill.aufValue":"U x {n}","drill.aufNone":"no AUF","drill.gradeHint":"Verify or execute once to recover — avoid grinding in place. Rate 1 / 2 / 3 for the next card.","drill.correct":"Correct","drill.stuck":"Stuck","drill.wrong":"Wrong","drill.wrongNote":"If wrong or stuck, solve the cube before the next item.","stats.avgExec":"Avg execution","train.modeExec":"Observe & solve","train.poolAuto":"Auto learn","train.poolLearned":"Review only","train.poolAll":"All 42","train.execKicker":"Observe & solve","train.showAnswer":"Not sure — show answer","train.notRecorded":"Answer-only round, not recorded","drill.setupBadge":"Scramble","train.pickSmart":"Smart order","train.pickRandom":"Random","train.autoHint":"Automatically schedules reviews, mistake repair and new cases based on your usage: due reviews and mistakes first, unlocking new cases once steady.","train.smartHint":"Priority sampling from a forgetting curve + error/slow weighting: overdue, wrong and slow cases first; group filters and interleaving still apply.","train.randomHint":"Pure random sampling, no priority scheduling.","train.showAlg":"Show formula","train.hideAlg":"Hide formula","train.algHint":"Press A to expand the formula in place if stuck — no page switch.","train.algOnPage":"Scramble, view and formula all on this page","train.skipCase":"Skip case","train.queueLearned":"Learned","train.queueDue":"Due","train.nextLearn":"Next new","train.allUnlocked":"All unlocked","train.reasonNew":"New formula","train.reasonRelearn":"Mistake repair","train.reasonDue":"Review due","train.reasonConsolidate":"Consolidate","train.reasonManual":"Targeted drill","train.reasonPractice":"Free practice","train.newSetupTitle":"New Case","train.newSetupHint":"Set up with the scramble below and run 2–3 smooth chunked reps; a hidden check returns in ~3 min.","train.newDoneNext":"Practised — quiz me soon","train.frontNoPeekHint":"Recognise the visual pattern and solve from memory; press Space to check.","train.flipReveal":"Show formula & answer","train.lastCard":"Last","train.newAlgHint":"Formula is shown automatically for brand-new cases.","train.alreadyKnown":"Already know it — review tomorrow","train.markedKnownToast":"Marked {name} as learned — scheduled for tomorrow","train.peekedWarning":"Formula expanded: this round counts as needing review and will return soon.","train.peekedBadge":"Peeked","train.peekedResult":"Peeked (needs review)","train.newGradeHint":"First pass done! 1 got the moves · 2 hesitant · 3 forgot","train.peekedGradeHint":"Since you checked the formula, 1 schedules a quick blind re-check; 3 adds to wrong pool.","train.nextReview":"Next review","train.newGraduatedHint":"will return shortly with formula hidden","due.now":"Due now","due.sec":"in {n}s","due.min":"in {n}m","due.hour":"in {n}h","due.day":"in {n}d","stats.dueReviews":"Due reviews","stats.dueBadge":"Due","stats.attemptsAccuracy":"Attempts · accuracy","stats.stability":"Stability","stats.retention":"Retention","stats.daysUnit":"d","stats.shortConsolidate":"Short-term","stats.practiceThis":"Practice now","stats.markKnown":"Mark learned","stats.resetCase":"Reset to unseen","stats.caseResetToast":"Reset {name} back to unseen","stats.queueKicker":"Adaptive learning queue","stats.queueTitle":"Unlock & review order","stats.queueHint":"Colour = mastery, amber border = due for review, dashed = next case to unlock. Click any tile to inspect or drill it.","stats.stageBase":"2-look base (9)","train.filterToggle":"Filters / Mode","train.modeLabel":"Mode","train.setupSlotLabel":"Setup scramble (from solved)","train.solveSlotLabel":"Solve algorithm","train.onceBadge":"Verify or recover once — skip grinding","train.newSlotTip":"2–3 slow chunked reps for muscle flow","train.cueLabel":"Recognition cue","train.setupRefLabel":"Setup:","cue.O3":"All 4 U corners solved orientation; only 1 side bar (left), adjacent T-perm style swap.","cue.O6":"All 4 U corners solved orientation; opposite colors on all 4 sides, diagonal swap.","cue.T1":"Front 2 U top; front bar, back opposite (and back U pair matches).","cue.T2":"Front 2 U top; bars on both front & back (back U pair opposite).","cue.T3":"Left 2 U top with right pair facing out (left-hand L-Sexy + L-Sledge).","cue.T4":"Front 2 U top; front & back both opposite (back U pair matches).","cue.T5":"Right 2 U top with left pair facing out (right-hand Sexy + Sledge).","cue.T6":"Back 2 U top; front bar with front U pair opposite (wide-r commutator).","cue.U1":"Back headlights (front 2 U top); front bar and back U pair opposite.","cue.U2":"Left headlights (right 2 U top); right bar with front & back both opposite.","cue.U3":"Front headlights (back 2 U top); right, back and left sides are all adjacent.","cue.U4":"Front headlights (back 2 U top); right, back and left pairs are all opposite.","cue.U5":"Back headlights (front 2 U top); front adjacent and back U pair adjacent.","cue.U6":"Left headlights (right 2 U top); right opposite, front & back adjacent (F Sexy F').","cue.L1":"Main diagonal U top (ULB+URF); front & right sides adjacent and non-U diagonal adjacent.","cue.L2":"Main diagonal U top (ULB+URF); the other two U stickers match (left opposite).","cue.L3":"Main diagonal U top (ULB+URF); the other two U stickers are opposite (back opposite).","cue.L4":"Anti-diagonal U top (UBR+UFL); the other two U stickers are opposite (mirror of L3).","cue.L5":"Anti-diagonal U top (UBR+UFL); the other two U stickers match (mirror of L2).","cue.L6":"Main diagonal U top (ULB+URF); back, left and non-U diagonal are all adjacent.","cue.S1":"UFL U top; U main diagonal opposite & F-left matches R-front (pure Sune).","cue.S2":"UFL U top; right U col opposite & ULB-top opposite to R-front side.","cue.S3":"UFL U top; back U row opposite & ULB-top opposite to R-front side.","cue.S4":"UFL U top; right U col opposite & ULB-top matches R-front side (T5 + Sune).","cue.S5":"UFL U top; back U row opposite & ULB-top matches R-front side (right Niklas).","cue.S6":"Only UBR on top — unique Sune orientation among S1–S6.","cue.aS1":"UBR U top; UFL-top matches ULB-back (pure Anti-Sune).","cue.aS2":"URF U top; right outer pair opposite & ULB-top matches R-front side.","cue.aS3":"URF U top; right outer pair adjacent & ULB-top matches R-front side (left Niklas).","cue.aS4":"URF U top; right outer pair opposite & ULB-top opposite to R-front side.","cue.aS5":"URF U top; right outer pair adjacent & ULB-top opposite to R-front side.","cue.aS6":"Only ULB on top — unique orientation among aS1–aS6.","cue.H1":"Front & back headlights; both left & right U columns match, U rows opposite.","cue.H2":"Front & back headlights; front U row matches, back U row opposite.","cue.H3":"Left & right headlights; front U row matches, back U row opposite (U6 + T5).","cue.H6":"Front & back headlights; both front & back U rows match (F 3xSexy F').","cue.Pi1":"Left headlights; right outers opposite and right U column matches (F 2xSexy F').","cue.Pi2":"Back headlights; UBR-UFL diagonal matches, ULB-URF diagonal opposite.","cue.Pi3":"Front headlights; back bar and both U diagonals match (X pattern).","cue.Pi4":"Left headlights; right outers adjacent and UBR-UFL diagonal matches.","cue.Pi5":"Right headlights; both left & right U columns match, U rows opposite.","cue.Pi6":"Front headlights; back bar, front U row matches and back U row opposite.","train.customSets":"Custom sets:","stats.customKicker":"Custom alg sets","stats.customTitle":"Custom set progress","stats.customHint":"Stored with your local training data","custom.kicker":"Custom alg sets","custom.title":"Import your own algorithm lists","custom.intro":"Accepts JSON or plain text (name | alg | group), not limited to CMLL: CFOP OLL / PLL, COLL, LSE, ZBLL and more. Imported sets are stored locally with your training data.","custom.importOpen":"Import alg list","custom.templateBtn":"Download template","custom.templateDownloadedToast":"Template downloaded","custom.templateFailed":"Template download failed","custom.casesUnit":"algs","custom.enabled":"Enabled","custom.disabled":"Paused","custom.progress":"Progress","custom.due":"Due","custom.exportBtn":"Export","custom.exportedToast":"Exported “{name}”","custom.deleteBtn":"Delete","custom.emptyTitle":"No custom sets yet","custom.emptyDesc":"Click “Import alg list” to upload a JSON / TXT file or paste your own formulas.","custom.priorityHint":"Enabled custom sets come first in the adaptive queue. Custom formulas use their exact inverse scramble and skip random AUF / random LSE scenarios.","custom.modalKicker":"Custom alg sets","custom.modalTitle":"Import an algorithm list","custom.modalDesc":"JSON or plain text; every formula is validated and previewed before import. Stored only in this browser.","custom.nameLabel":"Set name","custom.namePlaceholder":"e.g. CFOP OLL / My PLL algs","custom.fileLabel":"Import from file","custom.chooseFile":"Choose file","custom.textLabel":"Or paste a list","custom.placeholder":"# One per line: name | alg | group (group optional)\n# name: My alg set\nOLL 21 | R U2 R' U' R U R' U' R U' R' | OLL\nPLL 1 | R U R' F' R U R' U' R' F R2 U' R' | PLL","custom.previewReady":"Parsed · {n} ready to import","custom.previewBlocked":"Fix the issues below","custom.validUnit":"valid","custom.willReplace":"Will replace existing set “{name}”","custom.moreIssues":"{n} more issues not shown","custom.moreCases":"{n} more algs not previewed","custom.importBtn":"Import {n} algs","custom.replaceBtn":"Replace with {n} algs","custom.keepLocalHint":"Stored only in this browser’s localStorage; use “Export training data” for backups.","custom.emptyHint":"Paste a list or choose a file to see validation results and a preview here.","custom.linePrefix":"Line {n}","custom.itemPrefix":"Item {n}","custom.importedToast":"Imported “{name}” · {n} algs","custom.replacedToast":"Updated “{name}” · {n} algs","custom.importFailedToast":"Import failed:","custom.fileReadFailed":"Could not read the file","custom.deleteTitle":"Delete this alg set?","custom.deleteBody":"“{name}” and its training stats will be removed. Built-in CMLL progress is untouched. This cannot be undone.","custom.deleteConfirm":"Delete set","custom.deletedToast":"Deleted “{name}”","custom.err.invalid-token":"Unrecognized move “{token}”","custom.err.empty-alg":"The algorithm is empty","custom.err.alg-too-long":"The algorithm is too long (max {max} characters)","custom.err.trivial-alg":"This algorithm is a solved state or whole-cube rotation; there is no case to train","custom.err.missing-case-name":"Missing case name","custom.err.case-name-too-long":"Case name is too long (max {max} characters)","custom.err.missing-set-name":"Enter a set name","custom.err.set-name-too-long":"Set name is too long (max {max} characters)","custom.err.too-many-cases":"At most {max} algorithms per set","custom.err.too-many-sets":"At most {max} custom sets can be stored","custom.err.no-valid-cases":"No valid algorithms to import","custom.err.bad-json":"JSON parse error: {detail}","custom.err.missing-cases":"JSON must contain a cases array","custom.err.no-cases":"No algorithms found in the list","custom.err.bad-format":"Unrecognized data format","custom.err.bad-line":"Bad line: expected “name | alg | group”","custom.err.too-many-columns":"Too many columns: at most name | alg | group","custom.err.bad-case":"Not a valid algorithm entry","custom.err.duplicate-name":"Duplicate name: {name}","custom.err.duplicate-alg":"Same algorithm as “{other}”","custom.err.empty-input":"Paste an algorithm list or choose a file first","custom.err.text-too-large":"File is too large (max {max} characters)"};

    /* ---------- src/core.js ---------- */
    /**
     * CMLL trainer — pure logic core.
     *
     * This file is authored as a plain script fragment: the browser bundle concatenates
     * it inside the ModuleLoader factory, while the Node test harness imports it as an
     * ES module and reads the `CMLLCore` global. It must not touch the DOM.
     *
     * Contents:
     *   1. small utilities / formatting
     *   2. 42-case metadata: groups, palettes, corner-state -> sticker colors, SVG layout data
     *   3. random-AUF question generation and the weighted case scheduler
     *   4. the 14-day / 30-minute plan and session skeletons
     *   5. persistence schema (localStorage store + active session), statistics, XP, streak
     */

    const CMLLCore = (() => {
      'use strict';

      // ==========================================================================
      // 1. utilities
      // ==========================================================================

      const SCHEMA = 1;
      const STORE_KEY = 'dsh.rubiks-cube.v1';
      const ACTIVE_KEY = 'dsh.rubiks-cube.active.v1';
      const LEGACY_STORE_KEY = 'dsh.cmll-trainer.v1';
      const LEGACY_ACTIVE_KEY = 'dsh.cmll-trainer.active.v1';
      const CASE_ORDER_HINT = 0;

      const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
      const pad2 = (n) => String(n).padStart(2, '0');
      const sum = (arr) => arr.reduce((a, b) => a + b, 0);

      /** Local calendar date `YYYY-MM-DD`. */
      function localDate(ts) {
        const d = new Date(ts == null ? Date.now() : ts);
        return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
      }

      function dateToUtc(s) {
        const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || '');
        if (!m) return NaN;
        return Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
      }

      /** Whole-day distance between two `YYYY-MM-DD` strings (b - a). */
      function dayDiff(a, b) {
        const ua = dateToUtc(a);
        const ub = dateToUtc(b);
        if (!Number.isFinite(ua) || !Number.isFinite(ub)) return 0;
        return Math.round((ub - ua) / 86400000);
      }

      /** Format an epoch-ms instant as a UTC calendar date (for date arithmetic only). */
      function utcDateString(ms) {
        const d = new Date(ms);
        return `${d.getUTCFullYear()}-${pad2(d.getUTCMonth() + 1)}-${pad2(d.getUTCDate())}`;
      }

      /** Shift a `YYYY-MM-DD` date by whole days without local-timezone drift. */
      function shiftDate(dateStr, days) {
        return utcDateString(dateToUtc(dateStr) + (days || 0) * 86400000);
      }

      function fmtMs(ms) {
        if (ms == null || !Number.isFinite(ms)) return '\u2014';
        if (ms < 1000) return `${Math.round(ms)}ms`;
        if (ms < 10000) return `${(ms / 1000).toFixed(2)}s`;
        return `${(ms / 1000).toFixed(1)}s`;
      }

      function fmtClock(ms) {
        const total = Math.max(0, Math.round((ms || 0) / 1000));
        const m = Math.floor(total / 60);
        const s = total % 60;
        return `${pad2(m)}:${pad2(s)}`;
      }

      function fmtClockTenths(ms) {
        const clamped = Math.max(0, ms || 0);
        const total = Math.floor(clamped / 100);
        const m = Math.floor(total / 600);
        const s = Math.floor((total % 600) / 10);
        const d = total % 10;
        return `${pad2(m)}:${pad2(s)}.${d}`;
      }

      function fmtMinutes(ms) {
        const mins = Math.round((ms || 0) / 60000);
        if (mins < 1) return '1';
        return String(mins);
      }

      /** Structured relative interval until `dueAt` (for localized UI display). */
      function dueInterval(dueAt, now) {
        if (!Number.isFinite(dueAt) || dueAt <= 0) return { unit: 'now', value: 0 };
        const delta = dueAt - (now || Date.now());
        if (delta <= 0) return { unit: 'now', value: 0 };
        if (delta < 90000) return { unit: 'sec', value: Math.max(10, Math.round(delta / 1000)) };
        if (delta < 3600000) return { unit: 'min', value: Math.max(1, Math.round(delta / 60000)) };
        if (delta < DAY_MS) return { unit: 'hour', value: Math.max(1, Math.round(delta / 3600000)) };
        const days = delta / DAY_MS;
        return { unit: 'day', value: days >= 10 ? Math.round(days) : Number(days.toFixed(1)) };
      }

      function pct(part, whole) {
        if (!whole) return 0;
        return Math.round((part / whole) * 100);
      }

      function ratio(part, whole) {
        if (!whole) return 0;
        return part / whole;
      }

      /** Deterministic small PRNG (mulberry32) for tests and seeded shuffles. */
      function seededRng(seed) {
        let a = (seed >>> 0) || 0x9e3779b9;
        return function rng() {
          a |= 0;
          a = (a + 0x6d2b79f5) | 0;
          let t = Math.imul(a ^ (a >>> 15), 1 | a);
          t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
          return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
        };
      }

      function randInt(n, rng) {
        return Math.floor((rng || Math.random)() * n);
      }

      function shuffle(arr, rng) {
        const out = arr.slice();
        for (let i = out.length - 1; i > 0; i -= 1) {
          const j = randInt(i + 1, rng);
          const tmp = out[i];
          out[i] = out[j];
          out[j] = tmp;
        }
        return out;
      }

      function pickOne(arr, rng) {
        if (!arr.length) return null;
        return arr[randInt(arr.length, rng)];
      }

      function deepClone(value) {
        return JSON.parse(JSON.stringify(value));
      }

      // ==========================================================================
      // 2. case metadata, palettes and SVG layout data
      // ==========================================================================

      /** Display order (also the natural teaching order of the orientation patterns). */
      const GROUPS = [
        { key: 'O', color: '#ff9500', color2: '#ffb340' },
        { key: 'T', color: '#32ade6', color2: '#64d2ff' },
        { key: 'U', color: '#af52de', color2: '#bf5af2' },
        { key: 'L', color: '#34c759', color2: '#30d158' },
        { key: 'S', color: '#ff3b30', color2: '#ff6961' },
        { key: 'aS', color: '#ff2d55', color2: '#ff6482' },
        { key: 'H', color: '#0071e3', color2: '#0a84ff' },
        { key: 'Pi', color: '#ffcc00', color2: '#ffd60a' },
      ];
      const GROUP_ORDER = GROUPS.map((g) => g.key);
      /** Learning order from the two-week plan; O lands on day 1 as part of the 2-look base. */
      const PLAN_ORDER = ['T', 'U', 'L', 'S', 'aS', 'H', 'Pi', 'O'];
      const GROUP_BY_KEY = Object.fromEntries(GROUPS.map((g) => [g.key, g]));

      /** U-layer corner positions used by validation/signatures.json (caseState order). */
      const POS_ORDER = ['URF', 'UFL', 'ULB', 'UBR'];
      /** Kociemba corner face order: the U/D-colour sticker points at face order[twist]. */
      const FACE_ORDER = {
        URF: ['U', 'R', 'F'],
        UFL: ['U', 'F', 'L'],
        ULB: ['U', 'L', 'B'],
        UBR: ['U', 'B', 'R'],
      };

      /**
       * Sticker colour of every cube face.
       * `anki` reproduces the user's own Anki diagrams (yellow U, white D, blue F,
       * green B, red R, orange L). `standard` is the classic white-top scheme.
       * A custom scheme is derived from the cube's top + front colour (see
       * `paletteFromSettings`), so the diagram always matches the physical cube.
       */
      const PALETTES = {
        anki: { U: '#ffd94a', D: '#f4f4f4', F: '#2f7fe0', B: '#2fbf71', R: '#e8443f', L: '#ff9f2e' },
        standard: { U: '#f4f4f4', D: '#ffd94a', F: '#2fbf71', B: '#2f7fe0', R: '#e8443f', L: '#ff9f2e' },
      };
      const PALETTE_KEYS = ['anki', 'standard'];
      const PRESET_COLORS = { anki: { top: 'yellow', front: 'blue' }, standard: { top: 'white', front: 'green' } };
      const COLOR_HEX = {
        white: '#f4f4f4',
        yellow: '#ffd94a',
        red: '#e8443f',
        orange: '#ff9f2e',
        green: '#2fbf71',
        blue: '#2f7fe0',
      };
      const COLOR_IDS = ['white', 'yellow', 'red', 'orange', 'green', 'blue'];
      const OPPOSITE_COLOR = { white: 'yellow', yellow: 'white', red: 'orange', orange: 'red', green: 'blue', blue: 'green' };
      /** Reference cube orientation: which direction each colour points at on a solved standard cube. */
      const COLOR_DIRS = {
        white: [0, 1, 0], yellow: [0, -1, 0],
        green: [0, 0, 1], blue: [0, 0, -1],
        red: [1, 0, 0], orange: [-1, 0, 0],
      };
      const FACE_DIRS = {
        U: [0, 1, 0], D: [0, -1, 0], F: [0, 0, 1], B: [0, 0, -1], R: [1, 0, 0], L: [-1, 0, 0],
      };
      const DIR_TO_FACE = Object.fromEntries(Object.entries(FACE_DIRS).map(([face, dir]) => [dir.join(','), face]));

      function matMul3(A, B) {
        return [
          [A[0][0] * B[0][0] + A[0][1] * B[1][0] + A[0][2] * B[2][0], A[0][0] * B[0][1] + A[0][1] * B[1][1] + A[0][2] * B[2][1], A[0][0] * B[0][2] + A[0][1] * B[1][2] + A[0][2] * B[2][2]],
          [A[1][0] * B[0][0] + A[1][1] * B[1][0] + A[1][2] * B[2][0], A[1][0] * B[0][1] + A[1][1] * B[1][1] + A[1][2] * B[2][1], A[1][0] * B[0][2] + A[1][1] * B[1][2] + A[1][2] * B[2][2]],
          [A[2][0] * B[0][0] + A[2][1] * B[1][0] + A[2][2] * B[2][0], A[2][0] * B[0][1] + A[2][1] * B[1][1] + A[2][2] * B[2][1], A[2][0] * B[0][2] + A[2][1] * B[1][2] + A[2][2] * B[2][2]],
        ];
      }
      function matVec3(A, v) {
        return [
          A[0][0] * v[0] + A[0][1] * v[1] + A[0][2] * v[2],
          A[1][0] * v[0] + A[1][1] * v[1] + A[1][2] * v[2],
          A[2][0] * v[0] + A[2][1] * v[1] + A[2][2] * v[2],
        ];
      }
      const RX90 = [[1, 0, 0], [0, 0, -1], [0, 1, 0]];
      const RY90 = [[0, 0, 1], [0, 1, 0], [-1, 0, 0]];
      const RZ90 = [[0, -1, 0], [1, 0, 0], [0, 0, 1]];
      /** The 24 orientation-preserving orientations of a cube (integer rotation matrices). */
      const CUBE_ROTATIONS = (() => {
        const identity = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
        const key = (m) => m.map((row) => row.join(',')).join(';');
        const queue = [identity];
        const seen = new Set([key(identity)]);
        const out = [];
        while (queue.length) {
          const matrix = queue.shift();
          out.push(matrix);
          [RX90, RY90, RZ90].forEach((turn) => {
            const next = matMul3(turn, matrix);
            const nextKey = key(next);
            if (!seen.has(nextKey)) {
              seen.add(nextKey);
              queue.push(next);
            }
          });
        }
        return out;
      })();

      /**
       * Build a full six-face palette from the cube's top (U) and front (F) colours.
       * The remaining faces follow from the cube's orientation handedness. Returns
       * null when the pair cannot exist on a real cube (same hue or opposite faces).
       */
      function customPalette(topColor, frontColor) {
        if (!COLOR_HEX[topColor] || !COLOR_HEX[frontColor]) return null;
        if (topColor === frontColor || OPPOSITE_COLOR[topColor] === frontColor) return null;
        const rot = CUBE_ROTATIONS.find((matrix) => {
          const top = matVec3(matrix, COLOR_DIRS[topColor]);
          const front = matVec3(matrix, COLOR_DIRS[frontColor]);
          return top.join(',') === '0,1,0' && front.join(',') === '0,0,1';
        });
        if (!rot) return null;
        const palette = {};
        COLOR_IDS.forEach((color) => {
          const dir = matVec3(rot, COLOR_DIRS[color]);
          const face = DIR_TO_FACE[dir.join(',')];
          if (face) palette[face] = COLOR_HEX[color];
        });
        return Object.keys(palette).length === 6 ? palette : null;
      }

      /** Resolve a palette name, palette object or settings object into a face->hex palette. */
      function resolvePalette(palette) {
        if (typeof palette === 'string') return PALETTES[palette] || PALETTES.anki;
        if (palette && typeof palette === 'object') {
          if (palette.settings) return paletteFromSettings(palette.settings);
          if (palette.U && palette.D) return palette;
        }
        return PALETTES.anki;
      }

      /** Palette for the current settings: preset scheme or a custom top/front pair. */
      function paletteFromSettings(settings) {
        const s = settings || {};
        const scheme = s.palette || 'anki';
        if (scheme === 'custom') {
          const custom = customPalette(s.topColor || 'yellow', s.frontColor || 'blue');
          if (custom) return custom;
          const fallback = PRESET_COLORS.anki;
          return customPalette(fallback.top, fallback.front) || PALETTES.anki;
        }
        const preset = PRESET_COLORS[scheme] || PRESET_COLORS.anki;
        return customPalette(preset.top, preset.front) || PALETTES[scheme] || PALETTES.anki;
      }

      /** Face colours currently used, as a stable key for memoisation. */
      function paletteKey(palette) {
        const p = resolvePalette(palette);
        return ['U', 'D', 'F', 'B', 'R', 'L'].map((face) => p[face]).join('|');
      }

      const UNKNOWN_FILL = '#3b4252';
      const STICKER_STROKE = '#0b1220';
      const CUBE_BASE_FILL = '#1c1c1e';

      /** Soft recognition target: slower correct answers do not build mastery streak. */
      const RECOG_TARGET_MS = 2000;
      /** Mastery needs three consecutive fast answers across at least two different days. */
      const MASTERY_MIN_STREAK = 3;
      const MASTERY_MIN_DAYS = 2;

      /** AUF label for a pre-rotation k: the U turn needed before the alg. */
      function aufLabel(k) {
        const n = ((k % 4) + 4) % 4;
        if (n === 0) return '';
        if (n === 1) return "U'";
        if (n === 2) return 'U2';
        return 'U';
      }

      /** Prepend the leading AUF turn (when non-zero) so executing the displayed moves solves the scrambled state directly. */
      function solveAlgWithAuf(alg, auf) {
        const prefix = aufLabel(auf || 0);
        if (!alg) return prefix;
        return prefix ? `${prefix} ${alg}` : alg;
      }

      const ALG_TRIGGERS = [
        { name: 'Sune', seq: ['R', 'U', "R'", 'U', 'R', 'U2', "R'"] },
        { name: 'Anti-Sune', seq: ['R', 'U2', "R'", "U'", 'R', "U'", "R'"] },
        { name: 'Niklas', seq: ['R', "U'", "L'", 'U', "R'", "U'", 'L'] },
        { name: 'Niklas-L', seq: ["L'", 'U', 'R', "U'", 'L', 'U', "R'"] },
        { name: 'Sexy', seq: ['R', 'U', "R'", "U'"] },
        { name: 'Inv-Sexy', seq: ['U', 'R', "U'", "R'"] },
        { name: 'L-Sexy', seq: ["L'", "U'", 'L', 'U'] },
        { name: 'r-Sexy', seq: ['r', 'U', "R'", "U'"] },
        { name: 'r-InvSexy', seq: ['U', 'R', "U'", "r'"] },
        { name: 'Sledge', seq: ["R'", 'F', 'R', "F'"] },
        { name: 'L-Sledge', seq: ['L', "F'", "L'", 'F'] },
        { name: 'Hedge', seq: ['F', "R'", "F'", 'R'] },
        { name: 'r-Hedge', seq: ['F', "R'", "F'", 'r'] },
        { name: null, seq: ["r'", "D'", 'r'] },
        { name: null, seq: ["r'", 'D', 'r'] },
        { name: null, seq: ['r', 'U', "r'"] },
        { name: null, seq: ['r', "U'", "r'"] },
        { name: null, seq: ["r'", 'U', 'r'] },
        { name: null, seq: ["r'", "U'", 'r'] },
        { name: null, seq: ['r2', "D'", 'r'] },
        { name: null, seq: ["r'", 'D', 'r2'] },
        { name: null, seq: ['R2', 'D', "R'"] },
        { name: null, seq: ["R2", "D'", 'R'] },
        { name: null, seq: ['R', "D'", 'R' ] },
        { name: null, seq: ["R'", 'D', 'R'] },
      ];

      /** Split an algorithm string into memorable trigger/commutator chunks while keeping exact move text. */
      function algChunks(alg) {
        const raw = (alg || '').trim().split(/\s+/).filter(Boolean);
        const norm = (tok) => tok.replace("2'", '2');
        const out = [];
        let plain = [];
        const flushPlain = () => {
          while (plain.length > 0) {
            if (plain.length <= 4) {
              out.push({ label: null, tokens: plain });
              plain = [];
            } else {
              out.push({ label: null, tokens: plain.slice(0, 3) });
              plain = plain.slice(3);
            }
          }
        };
        let i = 0;
        while (i < raw.length) {
          let matched = null;
          for (let tIdx = 0; tIdx < ALG_TRIGGERS.length; tIdx += 1) {
            const trig = ALG_TRIGGERS[tIdx];
            if (i + trig.seq.length <= raw.length) {
              let ok = true;
              for (let j = 0; j < trig.seq.length; j += 1) {
                if (norm(raw[i + j]) !== trig.seq[j]) { ok = false; break; }
              }
              if (ok) { matched = trig; break; }
            }
          }
          if (matched) {
            flushPlain();
            out.push({ label: matched.name, tokens: raw.slice(i, i + matched.seq.length) });
            i += matched.seq.length;
          } else {
            plain.push(raw[i]);
            i += 1;
          }
        }
        flushPlain();
        return out;
      }

      /** The U turn that recreates a displayed AUF state from the plain case (scramble suffix). */
      function aufScrambleToken(k) {
        const n = ((k % 4) + 4) % 4;
        if (n === 0) return null;
        return { base: 'U', turns: n === 2 ? 2 : 1, prime: n === 3 };
      }

      // ---- alg parsing: the inverse of a formula sets the case up from solved ------

      const MOVE_BASES = 'RLUDFBrludfbMESxyz';
      function parseAlg(text) {
        const cleaned = String(text || '')
          .replace(/[\u2019\u2018]/g, "'")
          .replace(/[()]/g, ' ');
        const tokens = [];
        cleaned.split(/\s+/).forEach((raw) => {
          const token = raw.replace(/[,;]/g, '');
          if (!token) return;
          const match = /^([RLUDFBrludfbMESxyz])(2?)('?)$/.exec(token);
          if (!match) return;
          tokens.push({ base: match[1], turns: match[2] ? 2 : 1, prime: match[2] ? false : match[3] === "'" });
        });
        return tokens;
      }

      function invertTokens(tokens) {
        return tokens.slice().reverse().map((token) => ({
          base: token.base,
          turns: token.turns === 2 ? 2 : 1,
          prime: token.turns === 2 ? false : !token.prime,
        }));
      }

      function tokenAmount(token) {
        return token.turns === 2 ? 2 : token.prime ? 3 : 1;
      }

      /** Merge adjacent turns of the same layer (U U2 -> U', M' M2 -> M, U U' -> gone). */
      function simplifyTokens(tokens) {
        const stack = [];
        (tokens || []).forEach((token) => {
          const amount = tokenAmount(token);
          if (stack.length && stack[stack.length - 1].base === token.base) {
            const previous = stack.pop();
            const total = (tokenAmount(previous) + amount) % 4;
            if (total === 0) return;
            if (total === 2) stack.push({ base: token.base, turns: 2, prime: false });
            else stack.push({ base: token.base, turns: 1, prime: total === 3 });
          } else {
            stack.push(token);
          }
        });
        return stack;
      }

      function tokensToString(tokens) {
        return tokens.map((token) => (token.turns === 2 ? `${token.base}2` : `${token.base}${token.prime ? "'" : ''}`)).join(' ');
      }

      /** Scramble from a solved cube into a case state (optionally with a random AUF). */
      function scrambleFor(caseObj, auf) {
        if (!caseObj || !caseObj.alg) return '';
        const tokens = invertTokens(parseAlg(caseObj.alg));
        const suffix = aufScrambleToken(auf || 0);
        if (suffix) tokens.push(suffix);
        return tokensToString(simplifyTokens(tokens));
      }

      /** Simplify any scramble/algorithm string (merge adjacent same-layer turns, cancel pairs). */
      function simplifyAlgText(text) {
        return tokensToString(simplifyTokens(parseAlg(text)));
      }

      /** Inverse of a pure alg as a string (used by tests and the learn card). */
      function inverseAlg(text) {
        return tokensToString(invertTokens(parseAlg(text)));
      }

      // ---- full 3x3 facelet model: arbitrary imported algorithms ----------------
      // The built-in CMLL renderer only needs U-layer corners + solved blocks.
      // Imported algorithm sets can touch any layer, so these helpers simulate a
      // complete 54-sticker cube (6 faces x 3x3) using the same geometric
      // conventions as CUBE3D below. Sticker colours are face letters (U/R/F/D/L/B).

      const FACELET_FACES = ['U', 'R', 'F', 'D', 'L', 'B'];
      const FACELET_VECTORS = {
        U: [0, 1, 0], R: [1, 0, 0], F: [0, 0, 1],
        D: [0, -1, 0], L: [-1, 0, 0], B: [0, 0, -1],
      };

      /** Rotate an integer 3D vector around an axis by +90° (dir=1) or -90° (dir=-1). */
      function rotateFaceletVector(v, axis, dir) {
        if (axis === 'x') return dir === 1 ? [v[0], -v[2], v[1]] : [v[0], v[2], -v[1]];
        if (axis === 'y') return dir === 1 ? [v[2], v[1], -v[0]] : [-v[2], v[1], v[0]];
        return dir === 1 ? [-v[1], v[0], v[2]] : [v[1], -v[0], v[2]];
      }

      /** Cubie position + outward normal of one facelet (row/col 0..2, row 0 = top). */
      function faceletCell(face, row, col) {
        const r = row - 1;
        const c = col - 1;
        if (face === 'U') return { pos: [c, 1, r], normal: FACELET_VECTORS.U };
        if (face === 'D') return { pos: [c, -1, -r], normal: FACELET_VECTORS.D };
        if (face === 'F') return { pos: [c, -r, 1], normal: FACELET_VECTORS.F };
        if (face === 'B') return { pos: [-c, -r, -1], normal: FACELET_VECTORS.B };
        if (face === 'R') return { pos: [1, -r, -c], normal: FACELET_VECTORS.R };
        return { pos: [-1, -r, c], normal: FACELET_VECTORS.L };
      }

      const FACELET_TABLE = (() => {
        const coords = [];
        const byKey = new Map();
        FACELET_FACES.forEach((face) => {
          for (let row = 0; row < 3; row += 1) {
            for (let col = 0; col < 3; col += 1) {
              const cell = faceletCell(face, row, col);
              const index = coords.length;
              coords.push({ face, normal: cell.normal, pos: cell.pos });
              byKey.set(`${cell.normal.join(',')}|${cell.pos.join(',')}`, index);
            }
          }
        });
        return { coords, byKey, solved: coords.map((coord) => coord.face) };
      })();

      function solvedFacelets() {
        return FACELET_TABLE.solved.join('');
      }

      /**
       * Move specs use standard Singmaster directions (clockwise looking at that
       * face from outside). Lower-case R/L/U/D/F/B are wide moves; M/E/S slices
       * follow L/D/F; x/y/z are whole-cube rotations following R/U/F.
       */
      const FACE_MOVE_SPEC = {
        R: { axis: 'x', dir: -1, layer: (p) => p[0] === 1 },
        L: { axis: 'x', dir: 1, layer: (p) => p[0] === -1 },
        U: { axis: 'y', dir: -1, layer: (p) => p[1] === 1 },
        D: { axis: 'y', dir: 1, layer: (p) => p[1] === -1 },
        F: { axis: 'z', dir: -1, layer: (p) => p[2] === 1 },
        B: { axis: 'z', dir: 1, layer: (p) => p[2] === -1 },
        r: { axis: 'x', dir: -1, layer: (p) => p[0] >= 0 },
        l: { axis: 'x', dir: 1, layer: (p) => p[0] <= 0 },
        u: { axis: 'y', dir: -1, layer: (p) => p[1] >= 0 },
        d: { axis: 'y', dir: 1, layer: (p) => p[1] <= 0 },
        f: { axis: 'z', dir: -1, layer: (p) => p[2] >= 0 },
        b: { axis: 'z', dir: 1, layer: (p) => p[2] <= 0 },
        M: { axis: 'x', dir: 1, layer: (p) => p[0] === 0 },
        E: { axis: 'y', dir: 1, layer: (p) => p[1] === 0 },
        S: { axis: 'z', dir: -1, layer: (p) => p[2] === 0 },
        x: { axis: 'x', dir: -1, layer: () => true },
        y: { axis: 'y', dir: -1, layer: () => true },
        z: { axis: 'z', dir: -1, layer: () => true },
      };

      /** Apply one parsed move token to a 54-char facelet string (returns a new string). */
      function applyFaceletMove(state, token) {
        const spec = FACE_MOVE_SPEC[token.base];
        if (!spec) return state;
        let cur = String(state).split('');
        if (cur.length !== 54) cur = FACELET_TABLE.solved.slice();
        const amount = tokenAmount(token);
        for (let step = 0; step < amount; step += 1) {
          const next = cur.slice();
          FACELET_TABLE.coords.forEach((coord, index) => {
            if (!spec.layer(coord.pos)) return;
            const pos = rotateFaceletVector(coord.pos, spec.axis, spec.dir);
            const normal = rotateFaceletVector(coord.normal, spec.axis, spec.dir);
            const target = FACELET_TABLE.byKey.get(`${normal.join(',')}|${pos.join(',')}`);
            if (target != null) next[target] = cur[index];
          });
          cur = next;
        }
        return cur.join('');
      }

      /** Apply an alg (text or token list) to a facelet state. */
      function applyAlgToFacelets(facelets, alg) {
        let tokens;
        if (typeof alg === 'string') {
          const parsed = parseAlgStrict(alg);
          if (!parsed.ok) return null;
          tokens = parsed.tokens;
        } else {
          tokens = Array.isArray(alg) ? alg : [];
        }
        let state = typeof facelets === 'string' ? facelets : (facelets || []).join('');
        tokens.forEach((token) => { state = applyFaceletMove(state, token); });
        return state;
      }

      /** True when every face shows a single colour (solved or a whole-cube rotation). */
      function isUniformFacelets(facelets) {
        const state = String(facelets || '');
        if (state.length !== 54) return true;
        for (let face = 0; face < 6; face += 1) {
          const start = face * 9;
          for (let i = 1; i < 9; i += 1) {
            if (state[start + i] !== state[start]) return false;
          }
        }
        return true;
      }

      /**
       * Strict tokenizer for imported algorithms. Accepts standard Singmaster
       * faces, wide moves (r or Rw), slices (M/E/S), rotations (x/y/z), and
       * prime / 2 / 2' suffixes. Grouping brackets are ignored; anything else is
       * rejected with a positional error so the import UI can point at the token.
       */
      function parseAlgStrict(text) {
        const raw = String(text == null ? '' : text);
        if (raw.length > 400) return { ok: false, error: { code: 'alg-too-long', max: 400 } };
        const cleaned = raw
          .replace(/[\u2019\u2018\u0060]/g, "'")
          .replace(/[()\[\]{}]/g, ' ')
          .replace(/[,;]/g, ' ');
        const parts = cleaned.trim().split(/\s+/).filter(Boolean);
        if (!parts.length) return { ok: false, error: { code: 'empty-alg' } };
        const tokens = [];
        for (let i = 0; i < parts.length; i += 1) {
          const rawTok = parts[i];
          const match = /^([RLUDFBrludfbMESxyzXYZ])(w)?(.*)$/.exec(rawTok);
          if (!match) return { ok: false, error: { code: 'invalid-token', token: rawTok, tokenIndex: i } };
          let base = match[1];
          const suffix = match[3];
          if (match[2]) {
            if ('RLUDFB'.indexOf(base) < 0) return { ok: false, error: { code: 'invalid-token', token: rawTok, tokenIndex: i } };
            base = base.toLowerCase();
          }
          if ('XYZ'.indexOf(base) >= 0) base = base.toLowerCase();
          if (suffix === '') tokens.push({ base, turns: 1, prime: false });
          else if (suffix === "'") tokens.push({ base, turns: 1, prime: true });
          else if (suffix === '2' || suffix === "2'") tokens.push({ base, turns: 2, prime: false });
          else return { ok: false, error: { code: 'invalid-token', token: rawTok, tokenIndex: i } };
        }
        return { ok: true, tokens, alg: tokensToString(tokens) };
      }

      /** Facelets of the case solved by `alg`: inverse(alg) applied to a solved cube. */
      function customFaceletsForAlg(alg) {
        const parsed = parseAlgStrict(alg);
        if (!parsed.ok) return null;
        return applyAlgToFacelets(solvedFacelets(), invertTokens(parsed.tokens));
      }

      // ---- scenario setup: randomise the free LSE edges, keep the corner case ----

      /** One random turn of one given LSE layer (U or M), amount 1 / 2 / prime. */
      function randomLseToken(rng, base) {
        const layer = base === 'M' ? 'M' : 'U';
        const roll = Math.floor((rng || Math.random)() * 3);
        if (roll === 0) return { base: layer, turns: 1, prime: false };
        if (roll === 1) return { base: layer, turns: 2, prime: false };
        return { base: layer, turns: 1, prime: true };
      }

      /** Net U-layer quarter-turn exponent of a token list (M moves do not touch corners). */
      function uExponent(tokens) {
        return (tokens || []).reduce((total, token) => {
          if (token.base !== 'U') return total;
          const amount = token.turns === 2 ? 2 : token.prime ? 3 : 1;
          return (total + amount) % 4;
        }, 0);
      }

      function uTokenFor(exponent) {
        if (exponent === 0) return null;
        if (exponent === 1) return { base: 'U', turns: 1, prime: false };
        if (exponent === 2) return { base: 'U', turns: 2, prime: false };
        return { base: 'U', turns: 1, prime: true };
      }

      /**
       * Build a full setup scramble for one CMLL case in a random "application
       * scenario": the two blocks and all fixed pieces stay solved, the corner
       * state is exactly `U^auf · C`, and the six LSE edges are scrambled to a
       * random state (as they are in a real solve, where CMLL does NOT solve the
       * whole cube). Each call produces a different setup for the same case.
       *
       * returns { scramble, tokens, suffix, netU, correction, auf }
       */
      function scrambleScenario(caseObj, auf, opts) {
        const o = opts || {};
        const rng = o.rng || Math.random;
        const base = invertTokens(parseAlg(caseObj.alg));
        const suffix = [];
        const length = 10 + Math.floor(rng() * 5);
        let previousBase = null;
        for (let index = 0; index < length; index += 1) {
          // Alternate the layer so the simplified word keeps its length (no same-layer
          // cancellations inside the LSE part; only the final AUF correction can merge).
          const base = previousBase === 'U' ? 'M' : previousBase === 'M' ? 'U' : (rng() < 0.5 ? 'U' : 'M');
          suffix.push(randomLseToken(rng, base));
          previousBase = base;
        }
        const netU = uExponent(suffix);
        const target = ((Number(auf) || 0) % 4 + 4) % 4;
        const correction = (target - netU + 4) % 4;
        const finalSuffix = suffix.slice();
        const uCorrection = uTokenFor(correction);
        if (uCorrection) finalSuffix.push(uCorrection);
        const tokens = simplifyTokens(base.concat(finalSuffix));
        return {
          scramble: tokensToString(tokens),
          tokens,
          suffix: simplifyTokens(finalSuffix),
          netU,
          correction,
          auf: target,
        };
      }

      /** Setup scramble used by the UI: random LSE edges when enabled, otherwise the fixed representative. */
      function setupScramble(caseObj, auf, opts) {
        const o = opts || {};
        if (caseObj && caseObj.custom) {
          // Imported algorithms are self-contained: inverse(alg) from solved is the
          // exact case. Random AUF / random LSE slices belong to the built-in CMLL
          // model and would change (or break) arbitrary imported algorithms.
          return { scramble: scrambleFor(caseObj, 0), auf: 0, randomEdges: false };
        }
        if (o.randomEdges === false) {
          return { scramble: scrambleFor(caseObj, auf), auf: ((Number(auf) || 0) % 4 + 4) % 4, randomEdges: false };
        }
        const result = scrambleScenario(caseObj, auf, o);
        result.randomEdges = true;
        return result;
      }

      /**
       * Rotate a corner case state by U^k (k quarter turns).
       * U maps position index i -> i+1 (URF -> UFL -> ULB -> UBR); twists are invariant.
       */
      function aufCorner(corner, k) {
        const n = ((k % 4) + 4) % 4;
        const perm = [];
        const twist = [];
        for (let i = 0; i < 4; i += 1) {
          const j = (i - n + 4) % 4;
          perm.push(corner.perm[j]);
          twist.push(corner.twist[j]);
        }
        return { perm, twist };
      }

      /**
       * Color of every corner sticker of a U-layer corner state.
       * Returns { u: {URF..}, sides: { F: {...}, R: {...}, B: {...}, L: {...} } }
       * where side maps only contain the two corner stickers that face that side.
       */
      function caseCells(corner, paletteInput) {
        const palette = resolvePalette(paletteInput);
        const out = { u: {}, sides: { F: {}, R: {}, B: {}, L: {} } };
        for (let i = 0; i < 4; i += 1) {
          const pos = POS_ORDER[i];
          const piece = corner.perm[i];
          const twist = corner.twist[i];
          const posOrder = FACE_ORDER[pos];
          const homeOrder = FACE_ORDER[piece];
          if (!posOrder || !homeOrder) continue;
          const colorAt = (j) => palette[homeOrder[(((j - twist) % 3) + 3) % 3]];
          out.u[pos] = colorAt(0);
          ['F', 'R', 'B', 'L'].forEach((face) => {
            const j = posOrder.indexOf(face);
            if (j >= 0) out.sides[face][pos] = colorAt(j);
          });
        }
        return out;
      }

      /** Orientation-pattern class derived from the twist tuple (cyclic class). */
      const TWIST_CLASS = {
        '0,0,0,0': 'O',
        '0,0,1,2': 'T',
        '0,0,2,1': 'U',
        '0,1,0,2': 'L',
        '0,2,2,2': 'S',
        '0,1,1,1': 'aS',
        '1,2,1,2': 'H',
        '1,1,2,2': 'Pi',
      };

      function groupFromTwist(twist) {
        const n = twist.length;
        for (let r = 0; r < n; r += 1) {
          const rotated = twist.map((_, i) => twist[(i + r) % n]).join(',');
          if (TWIST_CLASS[rotated]) return TWIST_CLASS[rotated];
        }
        return null;
      }

      // ---- 2D folded "net" layout (matches the user's Anki diagrams) -----------

      const NET = { cell: 44, gap: 4, pad: 6, u0: 90, flap: 40, right: 236, lower: 236 };

      function netCells(corner, paletteKey) {
        const cells = caseCells(corner, paletteKey);
        const cell = NET.cell;
        const step = cell + NET.gap;
        const out = [];
        const cornerCols = [0, 2];
        const rowOf = { ULB: 0, UBR: 0, UFL: 2, URF: 2 };
        const colOf = { ULB: 0, UFL: 0, UBR: 2, URF: 2 };
        // U face 3x3: corners coloured, edges + centre unknown.
        for (let r = 0; r < 3; r += 1) {
          for (let c = 0; c < 3; c += 1) {
            const x = NET.u0 + c * step;
            const y = NET.u0 + r * step;
            let color = UNKNOWN_FILL;
            let kind = 'unknown';
            POS_ORDER.forEach((pos) => {
              if (rowOf[pos] === r && colOf[pos] === c) {
                color = cells.u[pos];
                kind = 'corner';
              }
            });
            out.push({ key: `u-${r}-${c}`, x, y, w: cell, h: cell, color, kind });
          }
        }
        // F flap (below): UFL, edge, UFR
        out.push(
          { key: 'f-left', x: NET.u0, y: NET.lower, w: cell, h: cell, color: cells.sides.F.UFL, kind: 'corner' },
          { key: 'f-mid', x: NET.u0 + step, y: NET.lower, w: cell, h: cell, color: UNKNOWN_FILL, kind: 'unknown' },
          { key: 'f-right', x: NET.u0 + 2 * step, y: NET.lower, w: cell, h: cell, color: cells.sides.F.URF, kind: 'corner' },
        );
        // B flap (above): ULB, edge, UBR
        out.push(
          { key: 'b-left', x: NET.u0, y: NET.flap - 8, w: cell, h: cell, color: cells.sides.B.ULB, kind: 'corner' },
          { key: 'b-mid', x: NET.u0 + step, y: NET.flap - 8, w: cell, h: cell, color: UNKNOWN_FILL, kind: 'unknown' },
          { key: 'b-right', x: NET.u0 + 2 * step, y: NET.flap - 8, w: cell, h: cell, color: cells.sides.B.UBR, kind: 'corner' },
        );
        // L flap (left, top -> bottom): ULB, edge, UFL
        out.push(
          { key: 'l-top', x: NET.flap - 8, y: NET.u0, w: cell, h: cell, color: cells.sides.L.ULB, kind: 'corner' },
          { key: 'l-mid', x: NET.flap - 8, y: NET.u0 + step, w: cell, h: cell, color: UNKNOWN_FILL, kind: 'unknown' },
          { key: 'l-bot', x: NET.flap - 8, y: NET.u0 + 2 * step, w: cell, h: cell, color: cells.sides.L.UFL, kind: 'corner' },
        );
        // R flap (right, top -> bottom): UBR, edge, UFR
        out.push(
          { key: 'r-top', x: NET.right, y: NET.u0, w: cell, h: cell, color: cells.sides.R.UBR, kind: 'corner' },
          { key: 'r-mid', x: NET.right, y: NET.u0 + step, w: cell, h: cell, color: UNKNOWN_FILL, kind: 'unknown' },
          { key: 'r-bot', x: NET.right, y: NET.u0 + 2 * step, w: cell, h: cell, color: cells.sides.R.URF, kind: 'corner' },
        );
        return { viewBox: '0 0 320 320', cells: out, cornerCount: out.filter((c) => c.kind === 'corner').length };
      }

      // ---- pseudo-3D isometric cube layout (U + F + R, like looking at a real cube) --

      const ISO = {
        ULB: [160, 48],
        UBR: [268, 102],
        UFL: [52, 102],
        UFR: [160, 156],
        drop: 108,
      };

      function bilinear(p00, p10, p01, p11, u, v) {
        const topX = p00[0] + (p10[0] - p00[0]) * u;
        const topY = p00[1] + (p10[1] - p00[1]) * u;
        const botX = p01[0] + (p11[0] - p01[0]) * u;
        const botY = p01[1] + (p11[1] - p01[1]) * u;
        return [topX + (botX - topX) * v, topY + (botY - topY) * v];
      }

      function isoFaceQuad(p00, p10, p01, p11, row, col) {
        const u1 = col / 3;
        const u2 = (col + 1) / 3;
        const v1 = row / 3;
        const v2 = (row + 1) / 3;
        const a = bilinear(p00, p10, p01, p11, u1, v1);
        const b = bilinear(p00, p10, p01, p11, u2, v1);
        const c = bilinear(p00, p10, p01, p11, u2, v2);
        const d = bilinear(p00, p10, p01, p11, u1, v2);
        return [a, b, c, d];
      }

      function isoCells(corner, paletteInput) {
        const cells = caseCells(corner, paletteInput);
        const palette = resolvePalette(paletteInput);
        const polys = [];
        const push = (points, fill, kind, opacity) => polys.push({ points, fill, kind, opacity: opacity == null ? 1 : opacity });
        const fmt = (pts) => pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');

        // Top face: p00 = ULB (far), p10 = UBR, p01 = UFL, p11 = UFR.
        const uQuad = { p00: ISO.ULB, p10: ISO.UBR, p01: ISO.UFL, p11: ISO.UFR };
        const uGrid = {
          ULB: [0, 0], UB: [0, 1], UBR: [0, 2],
          UL: [1, 0], U: [1, 1], UR: [1, 2],
          UFL: [2, 0], UF: [2, 1], URF: [2, 2],
        };
        Object.keys(uGrid).forEach((name) => {
          const [r, c] = uGrid[name];
          const points = isoFaceQuad(uQuad.p00, uQuad.p10, uQuad.p01, uQuad.p11, r, c);
          const color = cells.u[name] || UNKNOWN_FILL;
          push(points, color, cells.u[name] ? 'corner' : 'unknown', 1);
        });

        // F face: top row = UFL, UF, UFR; solved block below.
        const fQuad = {
          p00: ISO.UFL,
          p10: ISO.UFR,
          p01: [ISO.UFL[0], ISO.UFL[1] + ISO.drop],
          p11: [ISO.UFR[0], ISO.UFR[1] + ISO.drop],
        };
        for (let r = 0; r < 3; r += 1) {
          for (let c = 0; c < 3; c += 1) {
            const points = isoFaceQuad(fQuad.p00, fQuad.p10, fQuad.p01, fQuad.p11, r, c);
            if (r === 0) {
              if (c === 0) push(points, cells.sides.F.UFL, 'corner', 1);
              else if (c === 2) push(points, cells.sides.F.URF, 'corner', 1);
              else push(points, UNKNOWN_FILL, 'unknown', 1);
            } else {
              push(points, palette.F, 'block', 1);
            }
          }
        }

        // R face: top row = UFR, UR, UBR; solved block below.
        const rQuad = {
          p00: ISO.UFR,
          p10: ISO.UBR,
          p01: [ISO.UFR[0], ISO.UFR[1] + ISO.drop],
          p11: [ISO.UBR[0], ISO.UBR[1] + ISO.drop],
        };
        for (let r = 0; r < 3; r += 1) {
          for (let c = 0; c < 3; c += 1) {
            const points = isoFaceQuad(rQuad.p00, rQuad.p10, rQuad.p01, rQuad.p11, r, c);
            if (r === 0) {
              if (c === 0) push(points, cells.sides.R.URF, 'corner', 1);
              else if (c === 2) push(points, cells.sides.R.UBR, 'corner', 1);
              else push(points, UNKNOWN_FILL, 'unknown', 1);
            } else {
              push(points, palette.R, 'block', 1);
            }
          }
        }

        // Cube outline for a crisp silhouette.
        const outline = fmt([
          ISO.ULB,
          ISO.UBR,
          [ISO.UBR[0], ISO.UBR[1] + ISO.drop],
          [ISO.UFR[0], ISO.UFR[1] + ISO.drop],
          [ISO.UFL[0], ISO.UFL[1] + ISO.drop],
          ISO.UFL,
        ]);
        return {
          viewBox: '0 0 320 320',
          polys,
          outline,
          centered: true,
        };
      }

      // ---- true 3D cube view: perspective projection + orbitable viewpoint -------

      const CUBE3D = {
        scale: 72,
        perspective: 8,
        cx: 160,
        cy: 162,
        /** screen-right and screen-down axes for each face, as seen from outside. */
        grid: {
          U: { normal: [0, 1, 0], u: [1, 0, 0], v: [0, 0, 1] },
          D: { normal: [0, -1, 0], u: [1, 0, 0], v: [0, 0, -1] },
          F: { normal: [0, 0, 1], u: [1, 0, 0], v: [0, -1, 0] },
          B: { normal: [0, 0, -1], u: [-1, 0, 0], v: [0, -1, 0] },
          R: { normal: [1, 0, 0], u: [0, 0, -1], v: [0, -1, 0] },
          L: { normal: [-1, 0, 0], u: [0, 0, 1], v: [0, -1, 0] },
        },
      };

      function add3(a, b, c) {
        return [a[0] + b[0] + c[0], a[1] + b[1] + c[1], a[2] + b[2] + c[2]];
      }

      function scale3(v, k) {
        return [v[0] * k, v[1] * k, v[2] * k];
      }

      /** Rotate a 3D point by yaw (around Y) then pitch (around X). */
      function orbitPoint(point, yaw, pitch) {
        const cy = Math.cos(yaw);
        const sy = Math.sin(yaw);
        const cp = Math.cos(pitch);
        const sp = Math.sin(pitch);
        const x = point[0] * cy + point[2] * sy;
        const y = point[1];
        const z = -point[0] * sy + point[2] * cy;
        return [x, y * cp - z * sp, y * sp + z * cp];
      }

      function projectPoint(point, yaw, pitch) {
        const p = orbitPoint(point, yaw, pitch);
        const k = CUBE3D.perspective / (CUBE3D.perspective - p[2]);
        return [
          CUBE3D.cx + p[0] * CUBE3D.scale * k,
          CUBE3D.cy - p[1] * CUBE3D.scale * k,
        ];
      }

      function hexToRgb(hex) {
        const value = String(hex || '').replace('#', '');
        if (value.length !== 6) return { r: 128, g: 128, b: 128 };
        return {
          r: parseInt(value.slice(0, 2), 16),
          g: parseInt(value.slice(2, 4), 16),
          b: parseInt(value.slice(4, 6), 16),
        };
      }

      function shadeHex(hex, factor) {
        const { r, g, b } = hexToRgb(hex);
        const clampByte = (v) => Math.max(0, Math.min(255, Math.round(v)));
        return `rgb(${clampByte(r * factor)},${clampByte(g * factor)},${clampByte(b * factor)})`;
      }

      /** Sticker colour at one 3D cubie position for a given face. */
      function stickerColor3d(face, cubie, cornerCells, palette) {
        const x = Math.round(cubie[0]);
        const y = Math.round(cubie[1]);
        const z = Math.round(cubie[2]);
        const rank = Math.abs(x) + Math.abs(y) + Math.abs(z);
        if (rank <= 1) return palette[face];
        if (rank === 2) {
          if (y === 1) return UNKNOWN_FILL; // U-layer edges can be anywhere before LSE
          if (y === -1 && x === 0) return UNKNOWN_FILL; // DF / DB belong to LSE
          return palette[face]; // the two blocks are solved
        }
        if (y === 1) {
          const pos = x === 1 ? (z === 1 ? 'URF' : 'UBR') : (z === 1 ? 'UFL' : 'ULB');
          if (face === 'U') return cornerCells.u[pos] || UNKNOWN_FILL;
          return cornerCells.sides[face] ? cornerCells.sides[face][pos] || UNKNOWN_FILL : UNKNOWN_FILL;
        }
        return palette[face];
      }

      /**
       * Render the cube as a real 3D object seen through an orbitable camera.
       * Only the U layer carries unknown stickers (grey); block faces are solved
       * colours, so the picture matches a physical cube at the CMLL stage.
       *
       * opts: { yaw, pitch } in radians; yaw -0.55 / pitch 0.5 shows U+F+R.
       */
      function cube3dLayout(corner, paletteInput, opts) {
        const o = opts || {};
        const yaw = typeof o.yaw === 'number' ? o.yaw : -0.55;
        const pitch = typeof o.pitch === 'number' ? o.pitch : 0.5;
        const palette = resolvePalette(paletteInput);
        const cornerCells = caseCells(corner, palette);
        const baseFaces = [];
        const stickers = [];

        Object.keys(CUBE3D.grid).forEach((face) => {
          const spec = CUBE3D.grid[face];
          const rotatedNormal = orbitPoint(spec.normal, yaw, pitch);
          if (rotatedNormal[2] <= 0.02) return; // back-face cull
          const light = Math.max(0, rotatedNormal[0] * 0.32 + rotatedNormal[1] * 0.78 + rotatedNormal[2] * 0.54);
          const factor = 0.8 + 0.2 * light; // 0.8 .. 1.0
          const cornerQuad = [
            add3(spec.normal, spec.u, spec.v),
            add3(spec.normal, scale3(spec.u, -1), spec.v),
            add3(spec.normal, scale3(spec.u, -1), scale3(spec.v, -1)),
            add3(spec.normal, spec.u, scale3(spec.v, -1)),
          ].map((point) => projectPoint(point, yaw, pitch).map((value) => Number(value.toFixed(1))).join(','));
          baseFaces.push({ key: `base-${face}`, points: cornerQuad.join(' '), fill: shadeHex(CUBE_BASE_FILL, 1) });

          const half = 1 / 3 - 0.045;
          for (let row = 0; row < 3; row += 1) {
            for (let col = 0; col < 3; col += 1) {
              const center = add3(
                spec.normal,
                scale3(spec.u, (col - 1) * (2 / 3)),
                scale3(spec.v, (row - 1) * (2 / 3)),
              );
              const color = stickerColor3d(face, center, cornerCells, palette);
              const quad = [
                add3(center, scale3(spec.u, -half), scale3(spec.v, -half)),
                add3(center, scale3(spec.u, half), scale3(spec.v, -half)),
                add3(center, scale3(spec.u, half), scale3(spec.v, half)),
                add3(center, scale3(spec.u, -half), scale3(spec.v, half)),
              ];
              const rotatedCenter = orbitPoint(center, yaw, pitch);
              stickers.push({
                key: `${face}-${row}-${col}`,
                points: quad.map((point) => projectPoint(point, yaw, pitch).map((value) => Number(value.toFixed(1))).join(',')).join(' '),
                fill: shadeHex(color, factor),
                depth: rotatedCenter[2],
                unknown: color === UNKNOWN_FILL,
              });
            }
          }
        });

        stickers.sort((left, right) => left.depth - right.depth);
        return { viewBox: '0 0 320 320', baseFaces, stickers, yaw, pitch, kind: 'cube3d' };
      }

      /** Render a full 54-sticker state through the same 3D camera as cube3dLayout. */
      function facelet3dLayout(facelets, paletteInput, opts) {
        const o = opts || {};
        const yaw = typeof o.yaw === 'number' ? o.yaw : -0.55;
        const pitch = typeof o.pitch === 'number' ? o.pitch : 0.5;
        const palette = resolvePalette(paletteInput);
        const colors = typeof facelets === 'string' ? facelets.split('') : (facelets || []).slice();
        const baseFaces = [];
        const stickers = [];
        Object.keys(CUBE3D.grid).forEach((face) => {
          const spec = CUBE3D.grid[face];
          const rotatedNormal = orbitPoint(spec.normal, yaw, pitch);
          if (rotatedNormal[2] <= 0.02) return;
          const light = Math.max(0, rotatedNormal[0] * 0.32 + rotatedNormal[1] * 0.78 + rotatedNormal[2] * 0.54);
          const factor = 0.8 + 0.2 * light;
          const cornerQuad = [
            add3(spec.normal, spec.u, spec.v),
            add3(spec.normal, scale3(spec.u, -1), spec.v),
            add3(spec.normal, scale3(spec.u, -1), scale3(spec.v, -1)),
            add3(spec.normal, spec.u, scale3(spec.v, -1)),
          ].map((point) => projectPoint(point, yaw, pitch).map((value) => Number(value.toFixed(1))).join(','));
          baseFaces.push({ key: `base-${face}`, points: cornerQuad.join(' '), fill: shadeHex(CUBE_BASE_FILL, 1) });

          const half = 1 / 3 - 0.045;
          for (let row = 0; row < 3; row += 1) {
            for (let col = 0; col < 3; col += 1) {
              const center = add3(
                spec.normal,
                scale3(spec.u, (col - 1) * (2 / 3)),
                scale3(spec.v, (row - 1) * (2 / 3)),
              );
              const pos = center.map((value) => Math.round(value));
              const idx = FACELET_TABLE.byKey.get(`${spec.normal.join(',')}|${pos.join(',')}`);
              const letter = idx == null ? '' : colors[idx];
              const color = palette[letter] || UNKNOWN_FILL;
              const quad = [
                add3(center, scale3(spec.u, -half), scale3(spec.v, -half)),
                add3(center, scale3(spec.u, half), scale3(spec.v, -half)),
                add3(center, scale3(spec.u, half), scale3(spec.v, half)),
                add3(center, scale3(spec.u, -half), scale3(spec.v, half)),
              ];
              const rotatedCenter = orbitPoint(center, yaw, pitch);
              stickers.push({
                key: `${face}-${row}-${col}`,
                points: quad.map((point) => projectPoint(point, yaw, pitch).map((value) => Number(value.toFixed(1))).join(',')).join(' '),
                fill: shadeHex(color, factor),
                depth: rotatedCenter[2],
                unknown: !palette[letter],
              });
            }
          }
        });
        stickers.sort((left, right) => left.depth - right.depth);
        return { viewBox: '0 0 320 320', baseFaces, stickers, yaw, pitch, kind: 'cube3d' };
      }

      /** Full six-face unfolded net for arbitrary algorithms (standard cross layout). */
      function faceletNetLayout(facelets, paletteInput) {
        const palette = resolvePalette(paletteInput);
        const colors = typeof facelets === 'string' ? facelets.split('') : (facelets || []).slice();
        const net = { U: [3, 0], L: [0, 3], F: [3, 3], R: [6, 3], B: [9, 3], D: [3, 6] };
        const cell = 22;
        const gap = 2.5;
        const x0 = 14;
        const y0 = 51;
        const cells = [];
        FACELET_FACES.forEach((face, faceIndex) => {
          const [baseCol, baseRow] = net[face];
          for (let row = 0; row < 3; row += 1) {
            for (let col = 0; col < 3; col += 1) {
              const color = palette[colors[faceIndex * 9 + row * 3 + col]] || UNKNOWN_FILL;
              cells.push({
                x: Number((x0 + (baseCol * 3 + col) * (cell + gap)).toFixed(2)),
                y: Number((y0 + (baseRow * 3 + row) * (cell + gap)).toFixed(2)),
                w: cell,
                h: cell,
                rx: 3.2,
                fill: color,
              });
            }
          }
        });
        return { viewBox: '0 0 320 320', cells, kind: 'facelet-net' };
      }

      /** View dispatcher for custom facelet cases (3d or full-net). */
      function faceletCaseView(facelets, view, paletteInput, opts) {
        if (view === 'net') return faceletNetLayout(facelets, paletteInput);
        return facelet3dLayout(facelets, paletteInput, opts);
      }

      function caseView(corner, view, paletteInput, opts) {
        if (view === 'net') return netCells(corner, paletteInput);
        if (view === '3d') return cube3dLayout(corner, paletteInput, opts);
        return isoCells(corner, paletteInput);
      }

      // ==========================================================================
      // 3. questions + scheduler
      // ==========================================================================

      /**
       * Weight of a case in the recognition pool.
       * wrong-pool cases dominate; learning cases outrank mastered ones; slow or
       * low-accuracy cases get a boost. Unseen cases never enter recognition pools.
       */
      function caseWeight(caseId, store) {
        const st = (store.stats && store.stats[caseId]) || null;
        if (!st || st.bucket === 'unseen') return 0;
        let w = st.bucket === 'learning' ? 1.7 : 0.45;
        const wrong = store.wrongPool && store.wrongPool[caseId];
        if (wrong && wrong.count > 0) w *= 1 + 2 * wrong.count;
        if (st.avgRecogMs && st.avgRecogMs > 2500) w *= 1.8;
        if (st.attempts >= 2 && st.correct / st.attempts < 0.5) w *= 1.6;
        return w;
      }

      // Lightweight spacing scheduler -------------------------------------------------
      // FSRS-inspired, deliberately tiny: per-case stability in days, difficulty
      // estimate, due timestamp, and a power-law retrievability curve (FSRS-4.5 style).
      // Supports usage-driven adaptive scheduling: introduces new cases only when
      // overdue reviews are clear and active fragile load is below cap.
      const DAY_MS = 86400000;
      const MIN_MS = 60000;

      function legacyStabilityDays(st) {
        const streak = st.streak || 0;
        let s = Math.min(45, Math.max(0.6, 0.6 * Math.pow(1.8, Math.min(streak, 7))));
        if (st.bucket === 'mastered') s += 6;
        return s;
      }

      function legacyDifficulty(st, wrongCount) {
        const attempts = st.attempts || 0;
        const accuracy = attempts ? st.correct / attempts : 0.5;
        return Math.min(10, Math.max(1,
          1 + 9 * (1 - accuracy) + 1.2 * Math.min(wrongCount, 3) + (st.lastSlow ? 1.5 : 0)));
      }

      /** Estimated retrievability and sampling priority for one case at a given time. */
      function caseMemory(store, caseId, now) {
        const at = now || Date.now();
        const st = (store.stats && store.stats[caseId]) || null;
        if (!st || st.bucket === 'unseen') {
          return {
            bucket: 'unseen',
            stabilityDays: 0,
            difficulty: 5,
            retrievability: 0,
            elapsedDays: 0,
            dueAt: 0,
            urgency: 0.55,
            priority: 0.55,
            due: false,
            dueNow: false,
            fragile: false,
          };
        }
        const lastAt = st.lastAt || st.learnedAt || at;
        const elapsedDays = Math.max(0, (at - lastAt) / DAY_MS);
        const wrong = (store.wrongPool && store.wrongPool[caseId]) || null;
        const wrongCount = wrong ? wrong.count || 0 : 0;
        const stabilityDays = (Number.isFinite(st.stabilityDays) && st.stabilityDays > 0)
          ? st.stabilityDays
          : legacyStabilityDays(st);
        const difficulty = Number.isFinite(st.difficulty)
          ? clamp(st.difficulty, 1, 10)
          : legacyDifficulty(st, wrongCount);
        const dueAt = Number.isFinite(st.dueAt) ? st.dueAt : (lastAt + stabilityDays * DAY_MS);
        // FSRS-4.5 power forgetting curve: R = 1 at t=0, R≈0.9 at t=S.
        const retrievability = Math.pow(1 + elapsedDays / (9 * Math.max(0.01, stabilityDays)), -1);
        const dueNow = at >= dueAt || retrievability <= 0.9;
        const due = wrongCount > 0 || dueNow;
        const fragile = st.bucket !== 'mastered' && (wrongCount > 0 || stabilityDays < 0.8 || (st.streak || 0) < 1);
        let urgency = 1 - retrievability;
        if (at >= dueAt) {
          const overdueRatio = (at - dueAt) / Math.max(MIN_MS, stabilityDays * DAY_MS);
          urgency += clamp(0.18 + 0.22 * overdueRatio, 0.18, 0.75);
        }
        if (wrongCount > 0) urgency += Math.min(0.45, 0.15 + 0.1 * wrongCount);
        if (st.lastSlow) urgency += 0.12;
        const priority = Math.max(0.02, urgency) * (1 + 0.08 * difficulty);
        return {
          bucket: st.bucket,
          stabilityDays,
          difficulty,
          retrievability,
          elapsedDays,
          dueAt,
          urgency,
          priority,
          due,
          dueNow,
          fragile,
        };
      }

      /** Sampling priority used by the smart free-practice picker. */
      function casePriority(store, caseId, now) {
        return caseMemory(store, caseId, now).priority;
      }

      /**
       * Weighted pick that prefers overdue / weak / wrong-pool cases, avoids the
       * last few cases, and mildly de-prioritises repeating the same group back to
       * back (interleaving). Every case keeps a small floor so nothing is starved.
       * opts: { recent, lastGroup, rng, extraIds, ids }
       */
      function pickSmartCase(store, cases, opts) {
        const o = opts || {};
        const rng = o.rng || Math.random;
        const recent = o.recent || [];
        const pool = Array.isArray(o.ids) ? o.ids.slice() : poolFor(store, cases, o);
        if (!pool.length) return null;
        const recentLimit = Math.min(2, Math.max(0, pool.length - 1));
        const recentBlock = recent.slice(0, recentLimit);
        let candidates = pool.filter((id) => recentBlock.indexOf(id) < 0);
        if (!candidates.length) candidates = pool.slice();
        const groupOf = {};
        cases.forEach((c) => { groupOf[c.id] = c.group; });
        const states = {};
        candidates.forEach((id) => { states[id] = caseMemory(store, id, o.now); });
        const scoreOf = (id) => {
          let score = states[id].priority;
          if (o.lastGroup && groupOf[id] === o.lastGroup && candidates.length > 1) score *= 0.35;
          return Math.max(0.01, score);
        };
        // Small jitter keeps the same due set from appearing in the same order.
        return weightedPick(candidates, (id) => scoreOf(id) * (0.9 + rng() * 0.2), rng);
      }

      function weightedPick(items, weightOf, rng) {
        const weights = items.map((item) => Math.max(0, weightOf(item) || 0));
        const total = sum(weights);
        if (!total) return null;
        let roll = (rng || Math.random)() * total;
        for (let i = 0; i < items.length; i += 1) {
          roll -= weights[i];
          if (roll <= 0) return items[i];
        }
        return items[items.length - 1];
      }

      function poolFor(store, cases, opts) {
        const extra = (opts && opts.extraIds) || [];
        const ids = [];
        cases.forEach((c) => {
          if (isCaseEnabled(store, c)) ids.push(c.id);
        });
        extra.forEach((id) => {
          if (ids.indexOf(id) < 0) ids.push(id);
        });
        return ids;
      }

      /**
       * Pick the next case for a drill.
       * opts: { extraIds, recent: [], onlyLearned: boolean, rng }
       */
      function pickTrainCase(store, cases, opts) {
        const o = opts || {};
        const rng = o.rng || Math.random;
        const pool = poolFor(store, cases, o);
        const recent = o.recent || [];
        const candidates = pool.filter((id) => recent.indexOf(id) < 0);
        if (!candidates.length) return null;
        const weighted = candidates.filter((id) => caseWeight(id, store) > 0);
        if (!weighted.length) {
          // Everything in the pool is unseen: only fall back during a test/quiz.
          return o.allowUnseen ? pickOne(candidates, rng) : null;
        }
        return weightedPick(weighted, (id) => caseWeight(id, store), rng);
      }

      /**
       * Build one recognition question.
       * Returns { caseId, auf, options: [ids], correctIndex, poolSize } or null.
       */
      function makeQuestion(store, cases, opts) {
        const o = opts || {};
        const rng = o.rng || Math.random;
        const caseId = o.caseId || pickTrainCase(store, cases, o);
        if (!caseId) return null;
        const pickedCase = cases.find((c) => c.id === caseId);
        const custom = !!(pickedCase && pickedCase.custom);
        const auf = o.aufEnabled === false || custom ? 0 : randInt(4, rng);
        let options = [];
        if (o.choices !== false) {
          const count = o.optionCount || 4;
          const correctCase = cases.find((c) => c.id === caseId);
          const sameGroup = cases.filter((c) => c.group === correctCase.group && c.id !== caseId).map((c) => c.id);
          const others = cases.filter((c) => c.id !== caseId).map((c) => c.id);
          const distractors = [];
          shuffle(sameGroup, rng).forEach((id) => {
            if (distractors.length < Math.min(2, count - 1)) distractors.push(id);
          });
          shuffle(others, rng).forEach((id) => {
            if (distractors.length < count - 1 && distractors.indexOf(id) < 0) distractors.push(id);
          });
          options = shuffle([caseId, ...distractors], rng);
        }
        return {
          caseId,
          auf,
          options,
          correctIndex: options.indexOf(caseId),
          poolSize: 0,
        };
      }

      // ==========================================================================
      // 4. curriculum order + usage-driven adaptive scheduling
      // ==========================================================================

      const ID = (name) => `CMLL-${name}`;

      const BASE = ['S1', 'aS1', 'H1', 'Pi1', 'T5', 'L4', 'U3', 'O3', 'O6'].map(ID);

      /** Pedagogical learning stages: 2-look base first, then T -> U -> L -> S -> aS -> H -> Pi. */
      const CURRICULUM_STAGES = [
        { key: 'base', group: 'O', cases: BASE.slice() },
        { key: 'T', group: 'T', cases: ['T1', 'T2', 'T3', 'T4', 'T6'].map(ID) },
        { key: 'U', group: 'U', cases: ['U1', 'U2', 'U4', 'U5', 'U6'].map(ID) },
        { key: 'L', group: 'L', cases: ['L1', 'L2', 'L3', 'L5', 'L6'].map(ID) },
        { key: 'S', group: 'S', cases: ['S2', 'S3', 'S4', 'S5', 'S6'].map(ID) },
        { key: 'aS', group: 'aS', cases: ['aS2', 'aS3', 'aS4', 'aS5', 'aS6'].map(ID) },
        { key: 'H', group: 'H', cases: ['H2', 'H3', 'H6'].map(ID) },
        { key: 'Pi', group: 'Pi', cases: ['Pi2', 'Pi3', 'Pi4', 'Pi5', 'Pi6'].map(ID) },
      ];
      const CURRICULUM_ORDER = CURRICULUM_STAGES.reduce((acc, stage) => acc.concat(stage.cases), []);

      /** Two-week sprint adapted to a hard 30-minute daily ceiling (kept for data/test compat). */
      const PLAN_DAYS = [
        { day: 1, learn: BASE.slice(), review: [], solves: 3, test: 0, titleKey: 'plan.d1.title', focusKey: 'plan.d1.focus' },
        { day: 2, learn: ['T1', 'T2', 'T3'].map(ID), review: ['T'], solves: 2, test: 0, titleKey: 'plan.d2.title', focusKey: 'plan.d2.focus' },
        { day: 3, learn: ['T4', 'T6', 'U1'].map(ID), review: ['T', 'U'], solves: 2, test: 0, titleKey: 'plan.d3.title', focusKey: 'plan.d3.focus' },
        { day: 4, learn: ['U2', 'U4', 'U5'].map(ID), review: ['T', 'U'], solves: 2, test: 0, titleKey: 'plan.d4.title', focusKey: 'plan.d4.focus' },
        { day: 5, learn: ['U6', 'L1', 'L2'].map(ID), review: ['T', 'U', 'L'], solves: 2, test: 0, titleKey: 'plan.d5.title', focusKey: 'plan.d5.focus' },
        { day: 6, learn: ['L3', 'L5', 'L6'].map(ID), review: ['U', 'L'], solves: 2, test: 0, titleKey: 'plan.d6.title', focusKey: 'plan.d6.focus' },
        { day: 7, learn: ['S2', 'S3'].map(ID), review: ['T', 'U', 'L'], solves: 2, test: 20, titleKey: 'plan.d7.title', focusKey: 'plan.d7.focus' },
        { day: 8, learn: ['S4', 'S5', 'S6'].map(ID), review: ['S', 'T', 'U', 'L'], solves: 2, test: 0, titleKey: 'plan.d8.title', focusKey: 'plan.d8.focus' },
        { day: 9, learn: ['aS2', 'aS3'].map(ID), review: ['T', 'U', 'L', 'S'], solves: 2, test: 0, titleKey: 'plan.d9.title', focusKey: 'plan.d9.focus' },
        { day: 10, learn: ['aS4', 'aS5', 'aS6'].map(ID), review: ['S', 'aS'], solves: 2, test: 0, titleKey: 'plan.d10.title', focusKey: 'plan.d10.focus' },
        { day: 11, learn: ['H2', 'H3'].map(ID), review: ['T', 'U', 'L', 'S'], solves: 2, test: 0, titleKey: 'plan.d11.title', focusKey: 'plan.d11.focus' },
        { day: 12, learn: ['H6', 'Pi2'].map(ID), review: ['T', 'U', 'L'], solves: 2, test: 0, titleKey: 'plan.d12.title', focusKey: 'plan.d12.focus' },
        { day: 13, learn: ['Pi3', 'Pi4', 'Pi5'].map(ID), review: ['H', 'Pi'], solves: 2, test: 0, titleKey: 'plan.d13.title', focusKey: 'plan.d13.focus' },
        { day: 14, learn: ['Pi6'].map(ID), review: ['T', 'U', 'L', 'S', 'aS', 'H', 'Pi', 'O'], solves: 3, test: 30, titleKey: 'plan.d14.title', focusKey: 'plan.d14.focus' },
      ];

      const PLAN_DAY_BY_NUM = Object.fromEntries(PLAN_DAYS.map((d) => [d.day, d]));

      /** Next plan day to play = number of completed days + 1. */
      function currentPlanDay(plan) {
        const completed = (plan && plan.completed) || [];
        for (let d = 1; d <= PLAN_DAYS.length; d += 1) {
          if (completed.indexOf(d) < 0) return d;
        }
        return PLAN_DAYS.length;
      }

      function planDayFor(plan) {
        return PLAN_DAY_BY_NUM[currentPlanDay(plan)] || PLAN_DAYS[0];
      }

      /** Cases that should be learned in a session: today's list plus a small carry-over. */
      function learnQueueFor(store, day) {
        const ids = day.learn.slice();
        const current = currentPlanDay(store.plan);
        for (let d = 1; d < current && ids.length < day.learn.length + 2; d += 1) {
          PLAN_DAY_BY_NUM[d].learn.forEach((id) => {
            const st = store.stats[id];
            const unseen = !st || st.bucket === 'unseen';
            if (unseen && ids.indexOf(id) < 0) ids.push(id);
          });
        }
        const maxCards = day.day === 1 ? 9 : 5;
        return ids.slice(0, maxCards);
      }

      const BLOCK_MIN_MS = 60000;

      /**
       * Build a session skeleton for the next plan day.
       * opts: { budgetMin: 30, quick: false, cases: CASES }
       * The returned object is a plan; the UI expands it into the live session state.
       */
      function buildSession(store, opts) {
        const o = opts || {};
        const budgetMin = o.budgetMin || 30;
        const quick = !!o.quick;
        const total = budgetMin * BLOCK_MIN_MS;
        const day = planDayFor(store.plan);
        const learnIds = learnQueueFor(store, day);
        const isTestDay = (day.test || 0) > 0;
        const blocks = [];

        const learnedCount = Object.keys(store.stats || {}).filter((id) => store.stats[id] && store.stats[id].bucket !== 'unseen').length;
        const hasLearned = learnedCount > 0;

        // Daily shape: learn → (test) → execution drill → real solve → wrap.
        // The warm-up recognition block is gone: the drill is execution-first
        // (visual pattern -> real cube response), not naming practice.
        let learnMs = learnIds.length
          ? clamp(learnIds.length * (quick ? 170000 : 200000), 240000, total * (hasLearned ? 0.42 : 0.58))
          : 0;

        const testN = day.test || 0;
        let testFinal = testN ? clamp(testN * 14000, 180000, total * 0.42) : 0;

        let solveTarget = day.solves;
        if (quick) solveTarget = Math.max(1, day.solves - 1);
        let solveFinal = clamp(solveTarget * 160000, 90000, total * 0.34);

        const wrapMs = quick ? 60000 : 120000;

        let learnFinal = learnIds.length ? Math.round(learnMs) : 0;
        let drillFinal = total - (learnFinal + testFinal + solveFinal + wrapMs);
        if (drillFinal < 90000) {
          let need = 90000 - drillFinal;
          const take = (available) => {
            const amount = Math.min(need, Math.max(0, available));
            need -= amount;
            return amount;
          };
          learnFinal -= take(learnFinal - 240000);
          solveFinal -= take(solveFinal - 90000);
          testFinal -= take(testFinal);
          learnFinal -= take(learnFinal - 180000);
          drillFinal = total - (learnFinal + testFinal + solveFinal + wrapMs);
        }
        if (drillFinal < 0) drillFinal = 0;

        if (learnIds.length && learnFinal > 0) blocks.push({ kind: 'learn', budgetMs: learnFinal, cases: learnIds, labelKey: 'block.learn' });
        if (testFinal > 0) blocks.push({ kind: 'test', budgetMs: testFinal, count: testN, labelKey: 'block.test' });
        if (drillFinal > 0) blocks.push({ kind: 'drill', budgetMs: drillFinal, count: Math.max(6, Math.round(drillFinal / 30000)), labelKey: 'block.drill' });
        if (solveFinal > 0) blocks.push({ kind: 'solve', budgetMs: solveFinal, target: solveTarget, labelKey: 'block.solve' });
        blocks.push({ kind: 'wrap', budgetMs: wrapMs, labelKey: 'block.wrap' });

        return {
          dayNum: day.day,
          dayTitleKey: day.titleKey,
          dayFocusKey: day.focusKey,
          testMode: isTestDay,
          testTarget: testN,
          budgetMin,
          budgetMs: total,
          quick,
          learnIds,
          blocks,
        };
      }

      /**
       * Snapshot of the user's adaptive curriculum queue for the enabled groups.
       */
      function adaptiveQueueSummary(store, cases, now) {
        const at = now || Date.now();
        const byId = Object.fromEntries((cases || []).map((c) => [c.id, c]));
        // Enabled custom sets come first (importing one means "start training it"),
        // followed by the built-in CMLL curriculum for the enabled groups.
        const customOrder = (cases || []).filter((c) => c.custom && isCaseEnabled(store, c)).map((c) => c.id);
        const builtInOrder = CURRICULUM_ORDER.filter((id) => byId[id] && !byId[id].custom && isCaseEnabled(store, byId[id]));
        const order = customOrder.concat(builtInOrder);
        const unseenQueue = [];
        const learnedIds = [];
        const dueIds = [];
        const dueNowIds = [];
        const relearnIds = [];
        const fragileIds = [];
        let masteredCount = 0;
        let wrongCount = 0;

        order.forEach((id) => {
          const mem = caseMemory(store, id, at);
          if (mem.bucket === 'unseen') {
            unseenQueue.push(id);
            return;
          }
          learnedIds.push(id);
          if (mem.bucket === 'mastered') masteredCount += 1;
          const inWrong = !!(store.wrongPool && store.wrongPool[id]);
          if (inWrong) wrongCount += 1;
          if (mem.due) dueIds.push(id);
          if (mem.dueNow) dueNowIds.push(id);
          if (mem.dueNow && (inWrong || mem.stabilityDays < 0.2)) relearnIds.push(id);
          if (mem.fragile) fragileIds.push(id);
        });

        return {
          total: order.length,
          learned: learnedIds.length,
          mastered: masteredCount,
          unseen: unseenQueue.length,
          due: dueIds.length,
          dueNow: dueNowIds.length,
          fragile: fragileIds.length,
          wrong: wrongCount,
          nextLearnId: unseenQueue[0] || null,
          unseenQueue,
          learnedIds,
          dueIds,
          dueNowIds,
          relearnIds,
          fragileIds,
        };
      }

      /**
       * Usage-driven adaptive picker for Free Training ("自动学练"):
       *  1. Immediate short-term relearns / wrong-pool items that are due right now
       *  2. Overdue spaced-repetition reviews (priority weighted + group interleaving)
       *  3. Automatically introduces the next unseen case in CURRICULUM_ORDER when
       *     no reviews are currently due and active fragile load < maxActiveLearn
       *  4. Continuous consolidation fallback (fragile / soonest-due learned cases)
       *
       * Returns { caseId, reason, summary } where reason is one of:
       *   'new' | 'relearn' | 'due' | 'consolidate' | 'practice' | 'empty'
       */
      function pickAdaptiveCase(store, cases, opts) {
        const o = opts || {};
        const at = o.now || Date.now();
        const rng = o.rng || Math.random;
        const recent = o.recent || [];
        const summary = adaptiveQueueSummary(store, cases, at);
        if (!summary.total) return { caseId: null, reason: 'empty', summary };

        const recentLimit = Math.min(2, Math.max(0, summary.learned - 1));
        const recentBlock = recent.slice(0, recentLimit);
        const excludeRecent = (ids) => ids.filter((id) => recentBlock.indexOf(id) < 0);
        const cap = store.settings && store.settings.maxActiveLearn != null
          ? clamp(Number(store.settings.maxActiveLearn), 0, 12)
          : 4;

        // 1. Short-term relearns / wrong-pool items due right now.
        const relearnReady = excludeRecent(summary.relearnIds);
        if (relearnReady.length) {
          const caseId = pickSmartCase(store, cases, {
            ids: relearnReady, recent: [], lastGroup: o.lastGroup, now: at, rng,
          }) || relearnReady[0];
          const inWrong = !!(store.wrongPool && store.wrongPool[caseId]);
          const mem = caseMemory(store, caseId, at);
          const reason = inWrong ? 'relearn' : (at - mem.dueAt > 3600000 ? 'due' : 'consolidate');
          return { caseId, reason, summary };
        }

        // 2. Overdue reviews (spaced repetition).
        const dueReady = excludeRecent(summary.dueNowIds);
        if (dueReady.length) {
          const caseId = pickSmartCase(store, cases, {
            ids: dueReady, recent: [], lastGroup: o.lastGroup, now: at, rng,
          }) || dueReady[0];
          const inWrong = !!(store.wrongPool && store.wrongPool[caseId]);
          return { caseId, reason: inWrong ? 'relearn' : 'due', summary };
        }

        // 3. Auto-introduce the next unseen case when backlog is clear and load < cap.
        const unseenReady = summary.unseenQueue.filter((id) => recent.indexOf(id) < 0);
        const nextUnseen = (unseenReady.length ? unseenReady : summary.unseenQueue)[0] || null;
        const effectiveCap = summary.learned === 0 ? 1 : cap;
        if (nextUnseen && (summary.learned === 0 || (effectiveCap > 0 && summary.fragile < effectiveCap))) {
          return { caseId: nextUnseen, reason: 'new', summary };
        }

        // 4. Ahead-of-schedule consolidation of fragile cases, then general learned practice.
        const fragileReady = excludeRecent(summary.fragileIds);
        if (fragileReady.length) {
          const caseId = pickSmartCase(store, cases, {
            ids: fragileReady, recent: [], lastGroup: o.lastGroup, now: at, rng,
          }) || fragileReady[0];
          return { caseId, reason: 'consolidate', summary };
        }

        if (summary.learnedIds.length) {
          const learnedReady = excludeRecent(summary.learnedIds);
          const candidates = learnedReady.length ? learnedReady : summary.learnedIds;
          const caseId = pickSmartCase(store, cases, {
            ids: candidates, recent: [], lastGroup: o.lastGroup, now: at, rng,
          }) || candidates[0];
          return { caseId, reason: 'practice', summary };
        }

        // Only reachable if cap === 0 and somehow learned === 0 (guarded above, but safe).
        return nextUnseen
          ? { caseId: nextUnseen, reason: 'new', summary }
          : { caseId: null, reason: 'empty', summary };
      }

      // ==========================================================================
      // 5. store, statistics, XP, streak
      // ==========================================================================

      function defaultSettings() {
        return {
          groups: GROUP_ORDER.slice(),
          auf: false,
          view: '3d',
          palette: 'anki',
          topColor: 'yellow',
          frontColor: 'blue',
          sound: true,
          budgetMin: 30,
          maxActiveLearn: 4,
          showHints: true,
          reduceMotion: false,
          wrongFirst: true,
          randomEdges: true,
        };
      }

      function emptyStore() {
        return {
          schema: SCHEMA,
          createdAt: Date.now(),
          algsetVersion: null,
          migrations: { aufDefaultOff: true },
          settings: defaultSettings(),
          customSets: [],
          stats: {},
          wrongPool: {},
          history: [],
          solves: [],
          days: {},
          plan: { startDate: null, completed: [], partial: [], current: 1 },
          xp: 0,
          bestStreak: 0,
          agg: { attempts: 0, correct: 0, recogEma: null, execEma: null },
        };
      }

      function emptyCaseStats() {
        return {
          attempts: 0,
          correct: 0,
          streak: 0,
          bestRecogMs: null,
          avgRecogMs: null,
          bestExecMs: null,
          avgExecMs: null,
          bucket: 'unseen',
          learnedAt: null,
          lastAt: null,
          lastResult: null,
          lastGrade: null,
          lastSlow: false,
          stabilityDays: null,
          difficulty: null,
          dueAt: null,
          successDays: [],
        };
      }

      function emptyDay() {
        return { questions: 0, correct: 0, minutes: 0, activeMs: 0, xp: 0, sessions: 0 };
      }

      /** Repair a parsed store: fill missing fields without dropping user data. */
      function sanitizeStore(raw) {
        const base = emptyStore();
        if (!raw || typeof raw !== 'object') return base;
        if (raw.schema !== SCHEMA) {
          // Unknown future schema: keep memory-only copy so the page still works.
          return base;
        }
        const out = base;
        out.createdAt = raw.createdAt || base.createdAt;
        out.algsetVersion = raw.algsetVersion || null;
        const hasAufDefaultMigration = !!(raw.migrations && raw.migrations.aufDefaultOff);
        out.migrations = Object.assign({}, base.migrations, raw.migrations || {}, { aufDefaultOff: true });
        out.settings = Object.assign({}, base.settings, raw.settings || {});
        if (!hasAufDefaultMigration) out.settings.auf = false;
        if (Array.isArray(raw.settings && raw.settings.groups)) {
          const seenGroups = new Set();
          out.settings.groups = raw.settings.groups.filter((g) => {
            if (GROUP_ORDER.indexOf(g) < 0 || seenGroups.has(g)) return false;
            seenGroups.add(g);
            return true;
          });
        } else {
          out.settings.groups = GROUP_ORDER.slice();
        }
        out.settings.budgetMin = clamp(Number(out.settings.budgetMin) || 30, 5, 60);
        out.settings.maxActiveLearn = raw.settings && raw.settings.maxActiveLearn != null && Number.isFinite(Number(raw.settings.maxActiveLearn))
          ? clamp(Math.round(Number(raw.settings.maxActiveLearn)), 0, 12)
          : 4;
        if (PALETTE_KEYS.indexOf(out.settings.palette) < 0 && out.settings.palette !== 'custom') out.settings.palette = 'anki';
        if (out.settings.view !== 'net') out.settings.view = '3d';
        out.settings.randomEdges = out.settings.randomEdges !== false;
        if (COLOR_IDS.indexOf(out.settings.topColor) < 0) out.settings.topColor = 'yellow';
        if (COLOR_IDS.indexOf(out.settings.frontColor) < 0 || !customPalette(out.settings.topColor, out.settings.frontColor)) {
          out.settings.frontColor = COLOR_IDS.find((color) => customPalette(out.settings.topColor, color)) || 'blue';
        }
        out.stats = raw.stats && typeof raw.stats === 'object' ? raw.stats : {};
        Object.keys(out.stats).forEach((id) => {
          const merged = Object.assign(emptyCaseStats(), out.stats[id]);
          if (!Array.isArray(merged.successDays)) merged.successDays = [];
          merged.successDays = merged.successDays.filter((day) => /^\d{4}-\d{2}-\d{2}$/.test(day)).slice(-10);
          merged.lastSlow = !!merged.lastSlow;
          if (merged.stabilityDays != null && !Number.isFinite(Number(merged.stabilityDays))) merged.stabilityDays = null;
          if (merged.difficulty != null && !Number.isFinite(Number(merged.difficulty))) merged.difficulty = null;
          if (merged.dueAt != null && !Number.isFinite(Number(merged.dueAt))) merged.dueAt = null;
          out.stats[id] = merged;
        });
        out.wrongPool = raw.wrongPool && typeof raw.wrongPool === 'object' ? raw.wrongPool : {};
        out.history = Array.isArray(raw.history) ? raw.history.slice(-500) : [];
        out.solves = Array.isArray(raw.solves) ? raw.solves.slice(-300) : [];
        out.days = raw.days && typeof raw.days === 'object' ? raw.days : {};
        Object.keys(out.days).forEach((k) => {
          const d = Object.assign(emptyDay(), out.days[k]);
          if (!d.activeMs && d.minutes) d.activeMs = d.minutes * MIN_MS;
          out.days[k] = d;
        });
        if (raw.plan && typeof raw.plan === 'object') {
          out.plan = {
            startDate: raw.plan.startDate || null,
            completed: Array.isArray(raw.plan.completed) ? raw.plan.completed.filter((d) => d >= 1 && d <= 14) : [],
            partial: Array.isArray(raw.plan.partial) ? raw.plan.partial.filter((d) => d >= 1 && d <= 14) : [],
            current: clamp(Number(raw.plan.current) || 1, 1, 14),
          };
        }
        out.xp = Math.max(0, Number(raw.xp) || 0);
        out.bestStreak = Math.max(0, Number(raw.bestStreak) || 0);
        out.agg = Object.assign({}, base.agg, raw.agg || {});
        out.customSets = sanitizeCustomSets(raw.customSets);
        return out;
      }

      function storageGet(key) {
        try {
          if (typeof localStorage === 'undefined') return null;
          return localStorage.getItem(key);
        } catch (e) {
          return null;
        }
      }

      function storageSet(key, value) {
        try {
          if (typeof localStorage === 'undefined') return false;
          localStorage.setItem(key, value);
          return true;
        } catch (e) {
          return false;
        }
      }

      function storageRemove(key) {
        try {
          if (typeof localStorage === 'undefined') return false;
          localStorage.removeItem(key);
          return true;
        } catch (e) {
          return false;
        }
      }

      /** Load training data, migrating the legacy `dsh.cmll-trainer.v1` key once. */
      function loadStore() {
        const keys = [[STORE_KEY, false], [LEGACY_STORE_KEY, true]];
        for (let i = 0; i < keys.length; i += 1) {
          const raw = storageGet(keys[i][0]);
          if (!raw) continue;
          try {
            const store = sanitizeStore(JSON.parse(raw));
            if (keys[i][1] && storageSet(STORE_KEY, JSON.stringify(store))) storageRemove(LEGACY_STORE_KEY);
            return store;
          } catch (e) {
            // Corrupt current key: fall back to the legacy key if it is still around.
          }
        }
        return emptyStore();
      }

      function saveStore(store) {
        return storageSet(STORE_KEY, JSON.stringify(store));
      }

      function loadActive() {
        const currentRaw = storageGet(ACTIVE_KEY);
        const legacyRaw = currentRaw == null ? storageGet(LEGACY_ACTIVE_KEY) : null;
        const raw = currentRaw != null ? currentRaw : legacyRaw;
        if (!raw) return null;
        try {
          const value = JSON.parse(raw);
          if (!value || value.v !== SCHEMA || !Array.isArray(value.blocks)) return null;
          if (value.phase === 'running') value.phase = 'paused';
          if (legacyRaw != null && storageSet(ACTIVE_KEY, JSON.stringify(value))) storageRemove(LEGACY_ACTIVE_KEY);
          return value;
        } catch (e) {
          return null;
        }
      }

      function saveActive(session) {
        if (!session) return storageSet(ACTIVE_KEY, 'null');
        return storageSet(ACTIVE_KEY, JSON.stringify(session));
      }

      function clearActive() {
        return storageSet(ACTIVE_KEY, 'null');
      }

      function exportStoreData(store) {
        return JSON.stringify(
          {
            app: 'dsh-rubiks-cube',
            schema: SCHEMA,
            exportedAt: new Date().toISOString(),
            data: store,
          },
          null,
          2,
        );
      }

      /** Import a backup. Returns { ok, store?, error? }. */
      function importStoreData(text) {
        try {
          const parsed = JSON.parse(text);
          const data = parsed && parsed.data ? parsed.data : parsed;
          if (!data || typeof data !== 'object') return { ok: false, error: 'not-object' };
          if (data.schema !== SCHEMA) return { ok: false, error: 'schema' };
          return { ok: true, store: sanitizeStore(data) };
        } catch (e) {
          return { ok: false, error: 'parse' };
        }
      }

      // ==========================================================================
      // 5b. custom algorithm sets (import / validate / enable / persist / render)
      // ==========================================================================

      const CUSTOM_LIMITS = {
        sets: 50,
        casesPerSet: 500,
        textChars: 512 * 1024,
        nameChars: 80,
        descriptionChars: 500,
      };

      function normalizeCustomName(value) {
        return String(value == null ? '' : value).replace(/\s+/g, ' ').trim();
      }

      function normalizeCustomDescription(value) {
        return String(value == null ? '' : value).replace(/\r\n?/g, '\n').trim().slice(0, CUSTOM_LIMITS.descriptionChars);
      }

      /** URL/file-safe stable id part; non-Latin names get a deterministic hash suffix. */
      function customSlug(input, fallback) {
        const source = String(input == null ? '' : input).trim();
        const ascii = source.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
        const slug = ascii.replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 48);
        if (slug) return slug;
        let hash = 5381;
        for (let i = 0; i < source.length; i += 1) hash = ((hash * 33) ^ source.charCodeAt(i)) >>> 0;
        return `${fallback || 'item'}-${hash.toString(36)}`;
      }

      function firstCustomString() {
        for (let i = 0; i < arguments.length; i += 1) {
          const value = arguments[i];
          if (typeof value === 'string' && value.trim()) return value.trim();
        }
        return '';
      }

      function isCaseEnabled(store, caseObj) {
        if (!caseObj) return false;
        if (caseObj.custom) {
          const sets = (store && Array.isArray(store.customSets)) ? store.customSets : [];
          const set = sets.find((item) => item.id === caseObj.setId);
          return !!(set && set.enabled !== false);
        }
        const groups = store && store.settings && Array.isArray(store.settings.groups)
          ? store.settings.groups
          : GROUP_ORDER;
        return groups.indexOf(caseObj.group) >= 0;
      }

      /** Built-in CMLL cases followed by every stored custom case (enabled or not). */
      function collectCases(store, builtins) {
        const base = Array.isArray(builtins) ? builtins : [];
        const sets = (store && Array.isArray(store.customSets)) ? store.customSets : [];
        const custom = [];
        sets.forEach((set) => {
          (set.cases || []).forEach((item) => {
            custom.push({
              id: item.id,
              name: item.name,
              group: item.group || set.name,
              set: set.name,
              setId: set.id,
              setName: set.name,
              custom: true,
              alg: item.alg,
              fullAlg: item.alg,
              facelets: item.facelets || customFaceletsForAlg(item.alg),
            });
          });
        });
        return base.concat(custom);
      }

      /** Parse one "name | alg | group" / tab / "name: alg" text row. */
      function splitCustomCaseLine(line) {
        const text = String(line == null ? '' : line).trim();
        if (!text) return { error: 'bad-line' };
        let cols;
        if (text.indexOf('|') >= 0 || text.indexOf('｜') >= 0) {
          cols = text.replace(/｜/g, '|').split('|').map((part) => part.trim());
        } else if (text.indexOf('\t') >= 0) {
          cols = text.split('\t').map((part) => part.trim());
        } else {
          const match = /^([^:：]+)[:：]\s*(.+)$/.exec(text);
          if (match) cols = [match[1].trim(), match[2].trim()];
        }
        if (!cols) return { error: 'bad-line' };
        if (cols.length < 2) return { error: 'bad-line' };
        if (cols.length > 3) return { error: 'too-many-columns' };
        return { name: cols[0], alg: cols[1], group: cols[2] || '' };
      }

      /** Validate one case draft and compute its full 54-facelet case state. */
      function validateCustomCaseEntry(entry, defaultGroup) {
        const name = normalizeCustomName(entry && entry.name);
        const algRaw = String(entry && entry.alg != null ? entry.alg : '').trim();
        if (!name) return { ok: false, error: { code: 'missing-case-name' } };
        if (name.length > 100) return { ok: false, error: { code: 'case-name-too-long', max: 100 } };
        if (!algRaw) return { ok: false, error: { code: 'empty-alg' } };
        const parsed = parseAlgStrict(algRaw);
        if (!parsed.ok) return { ok: false, error: parsed.error };
        const facelets = applyAlgToFacelets(solvedFacelets(), invertTokens(parsed.tokens));
        if (isUniformFacelets(facelets)) return { ok: false, error: { code: 'trivial-alg' } };
        const group = normalizeCustomName(entry && entry.group) || normalizeCustomName(defaultGroup) || '';
        return {
          ok: true,
          value: {
            id: entry && entry.id ? customSlug(entry.id, 'case') : null,
            name,
            group,
            alg: parsed.alg,
            facelets,
          },
        };
      }

      function uniqueCustomGroups(cases) {
        const out = [];
        (cases || []).forEach((item) => {
          if (item.group && out.indexOf(item.group) < 0) out.push(item.group);
        });
        return out;
      }

      function finalizeParsedCustomSet(input) {
        const errors = (input.errors || []).slice();
        const warnings = (input.warnings || []).slice();
        const name = normalizeCustomName(input.nameOverride) || normalizeCustomName(input.rawName) || normalizeCustomName(input.fallbackName);
        if (!name) errors.push({ code: 'missing-set-name', fatal: true });
        if (name && name.length > CUSTOM_LIMITS.nameChars) errors.push({ code: 'set-name-too-long', max: CUSTOM_LIMITS.nameChars, fatal: true });
        const defaultGroup = normalizeCustomName(input.rawGroup) || name;
        const entries = input.entries || [];
        if (entries.length > CUSTOM_LIMITS.casesPerSet) {
          errors.push({ code: 'too-many-cases', max: CUSTOM_LIMITS.casesPerSet, fatal: true });
        }
        const cases = [];
        const names = {};
        const algs = {};
        entries.slice(0, CUSTOM_LIMITS.casesPerSet).forEach((entry, index) => {
          const meta = entry.meta || { index: index + 1 };
          const checked = validateCustomCaseEntry(entry, defaultGroup);
          if (!checked.ok) {
            errors.push(Object.assign({}, meta, checked.error));
            return;
          }
          const nameKey = checked.value.name.toLowerCase();
          if (names[nameKey]) {
            errors.push(Object.assign({ code: 'duplicate-name', name: checked.value.name }, meta));
            return;
          }
          names[nameKey] = true;
          if (algs[checked.value.alg]) {
            warnings.push(Object.assign({ code: 'duplicate-alg', name: checked.value.name, other: algs[checked.value.alg] }, meta));
          } else {
            algs[checked.value.alg] = checked.value.name;
          }
          cases.push(checked.value);
        });
        if (!cases.length && !errors.length) errors.push({ code: 'no-cases' });
        const fatal = errors.some((item) => item.fatal);
        return {
          ok: cases.length > 0 && !fatal,
          format: input.format || 'text',
          id: input.id || null,
          name,
          description: normalizeCustomDescription(input.description),
          cases,
          groups: uniqueCustomGroups(cases),
          errors,
          warnings,
          validCount: cases.length,
          invalidCount: errors.length,
          fatal,
        };
      }

      function parseCustomTextSet(text, opts) {
        const o = opts || {};
        const lines = text.replace(/\r\n?/g, '\n').split('\n');
        let rawName = '';
        let rawDescription = '';
        let rawGroup = '';
        const entries = [];
        const errors = [];
        lines.forEach((raw, lineIndex) => {
          const line = raw.replace(/^\uFEFF/, '').trim();
          if (!line) return;
          if (line.indexOf('#') === 0 || line.indexOf('//') === 0) {
            const body = line.replace(/^(\/\/|#)+\s*/, '').trim();
            const match = /^(name|title|名称|标题|description|desc|描述|说明|group|分组|组)\s*[:：]\s*(.*)$/i.exec(body);
            if (!match) return;
            const key = match[1].toLowerCase();
            const value = match[2].trim();
            if (key === 'name' || key === 'title' || key === '名称' || key === '标题') rawName = rawName || value;
            else if (key === 'group' || key === '分组' || key === '组') rawGroup = rawGroup || value;
            else rawDescription = rawDescription || value;
            return;
          }
          const split = splitCustomCaseLine(line);
          if (split && split.error) {
            errors.push({ line: lineIndex + 1, code: split.error });
            return;
          }
          entries.push({ name: split.name, alg: split.alg, group: split.group, meta: { line: lineIndex + 1 } });
        });
        const fallbackName = o.fileName ? String(o.fileName).replace(/\.[^.]+$/, '') : '';
        return finalizeParsedCustomSet({
          format: 'text',
          id: null,
          nameOverride: o.name,
          rawName,
          rawGroup,
          description: rawDescription,
          entries,
          errors,
          warnings: [],
          fallbackName,
        });
      }

      function parseCustomJsonSet(text, opts) {
        const o = opts || {};
        const fallbackName = o.fileName ? String(o.fileName).replace(/\.[^.]+$/, '') : '';
        let root;
        try {
          root = JSON.parse(text);
        } catch (error) {
          return finalizeParsedCustomSet({
            format: 'json',
            nameOverride: o.name,
            entries: [],
            errors: [{ code: 'bad-json', detail: String(error && error.message ? error.message : error), fatal: true }],
            fallbackName,
          });
        }
        let rawName = '';
        let rawDescription = '';
        let rawGroup = '';
        let rawId = null;
        let rawCases = null;
        if (Array.isArray(root)) {
          rawCases = root;
        } else if (root && typeof root === 'object') {
          rawCases = Array.isArray(root.cases) ? root.cases
            : Array.isArray(root.items) ? root.items
              : Array.isArray(root.algs) ? root.algs : null;
          rawName = firstCustomString(root.name, root.title, root.setName, root.set);
          rawDescription = firstCustomString(root.description, root.desc);
          rawGroup = firstCustomString(root.group, root.defaultGroup);
          rawId = firstCustomString(root.id, root.key);
        }
        if (!rawCases) {
          return finalizeParsedCustomSet({
            format: 'json',
            nameOverride: o.name,
            entries: [],
            errors: [{ code: 'missing-cases', fatal: true }],
            fallbackName,
          });
        }
        const entries = [];
        const errors = [];
        const warnings = [];
        rawCases.forEach((item, index) => {
          const meta = { index: index + 1 };
          let entry = null;
          if (typeof item === 'string') {
            const split = splitCustomCaseLine(item);
            if (split && split.error) {
              errors.push(Object.assign({}, meta, { code: split.error }));
              return;
            }
            entry = { name: split.name, alg: split.alg, group: split.group };
          } else if (Array.isArray(item)) {
            entry = { name: item[0], alg: item[1] != null ? item[1] : item[3], group: item[2] };
          } else if (item && typeof item === 'object') {
            entry = {
              name: firstCustomString(item.name, item.title, item.case, item.label),
              alg: firstCustomString(item.alg, item.algorithm, item.formula, item.moves, item.sequence),
              group: firstCustomString(item.group, item.category, item.section, item.part),
              id: firstCustomString(item.id, item.key),
            };
          } else {
            errors.push(Object.assign({}, meta, { code: 'bad-case' }));
            return;
          }
          entry.meta = meta;
          entries.push(entry);
        });
        return finalizeParsedCustomSet({
          format: 'json',
          nameOverride: o.name,
          id: rawId ? customSlug(rawId, 'set') : null,
          rawName,
          rawGroup,
          description: rawDescription,
          entries,
          errors,
          warnings,
          fallbackName,
        });
      }

      /**
       * Parse + validate an imported custom algorithm list (JSON or plain text).
       * Never throws. Returns a draft with valid cases, per-row errors and warnings.
       * opts: { name?, fileName? } — used when the list does not carry a set name.
       */
      function parseCustomAlgList(text, opts) {
        const o = opts || {};
        const rawText = String(text == null ? '' : text).replace(/^\uFEFF/, '');
        const fallbackName = o.fileName ? String(o.fileName).replace(/\.[^.]+$/, '') : '';
        if (!rawText.trim()) {
          return finalizeParsedCustomSet({
            format: 'text',
            nameOverride: o.name,
            entries: [],
            errors: [{ code: 'empty-input', fatal: true }],
            fallbackName,
          });
        }
        if (rawText.length > CUSTOM_LIMITS.textChars) {
          return finalizeParsedCustomSet({
            format: 'text',
            nameOverride: o.name,
            entries: [],
            errors: [{ code: 'text-too-large', max: CUSTOM_LIMITS.textChars, fatal: true }],
            fallbackName,
          });
        }
        const trimmed = rawText.trim();
        if (trimmed[0] === '{' || trimmed[0] === '[') return parseCustomJsonSet(trimmed, Object.assign({}, o, { name: o.name, fileName: o.fileName }));
        return parseCustomTextSet(rawText, o);
      }

      function customAlgTemplate() {
        return [
          '# dsh-rubiks-cube 自定义公式列表',
          '# 每行一条：名称 | 公式 | 分组（分组可省略；也支持 Tab 分隔或「名称: 公式」）',
          '# name 与 description 指令可省略；JSON 支持 { "name": "...", "cases": [{ "name": "...", "alg": "...", "group": "..." }] }',
          '# name: 我的公式集',
          '# description: 例如 CFOP OLL / PLL、COLL、LSE、ZBLL ……',
          "OLL 21 | R U2 R' U' R U R' U' R U' R' | OLL",
          "OLL 22 | R U2 R2 U' R2 U' R2 U2 R | OLL",
          '',
        ].join('\n');
      }

      /** Export a stored custom set in the public JSON import format (without generated ids). */
      function exportCustomSetJson(set) {
        const s = set || {};
        return JSON.stringify({
          name: s.name || '',
          description: s.description || '',
          cases: (s.cases || []).map((item) => ({ name: item.name, alg: item.alg, group: item.group || '' })),
        }, null, 2);
      }

      /** Repair persisted custom sets; recomputes facelets so stale artefacts cannot render. */
      function sanitizeCustomSets(rawSets) {
        if (!Array.isArray(rawSets)) return [];
        const out = [];
        const usedSetIds = new Set();
        rawSets.slice(0, CUSTOM_LIMITS.sets).forEach((raw) => {
          if (!raw || typeof raw !== 'object') return;
          const name = normalizeCustomName(raw.name);
          if (!name) return;
          const wantedId = customSlug(raw.id || name, 'set');
          let id = wantedId;
          let suffix = 2;
          while (usedSetIds.has(id)) id = `${wantedId}-${suffix++}`;
          usedSetIds.add(id);
          const cases = [];
          const usedCaseIds = new Set();
          (Array.isArray(raw.cases) ? raw.cases : []).slice(0, CUSTOM_LIMITS.casesPerSet).forEach((rawCase) => {
            if (!rawCase || typeof rawCase !== 'object') return;
            const checked = validateCustomCaseEntry(rawCase, normalizeCustomName(raw.group) || name);
            if (!checked.ok) return;
            const storedId = typeof rawCase.id === 'string' ? rawCase.id : '';
            let slugPart = storedId;
            if (slugPart.indexOf('custom:') === 0) {
              const parts = slugPart.split(':');
              slugPart = parts.length >= 3 ? parts.slice(2).join(':') : '';
            }
            const baseSlug = customSlug(slugPart || checked.value.name, 'case');
            let caseSlug = baseSlug;
            let caseSuffix = 2;
            while (usedCaseIds.has(caseSlug)) caseSlug = `${baseSlug}-${caseSuffix++}`;
            usedCaseIds.add(caseSlug);
            cases.push({
              id: `custom:${id}:${caseSlug}`,
              name: checked.value.name,
              group: checked.value.group,
              alg: checked.value.alg,
              facelets: checked.value.facelets,
            });
          });
          if (!cases.length) return;
          const created = Number(raw.createdAt);
          const updated = Number(raw.updatedAt);
          out.push({
            id,
            name,
            description: normalizeCustomDescription(raw.description),
            enabled: raw.enabled !== false,
            createdAt: Number.isFinite(created) ? created : Date.now(),
            updatedAt: Number.isFinite(updated) ? updated : Date.now(),
            cases,
          });
        });
        return out;
      }

      /**
       * Add or replace a custom set. Replacing matches by set name (case-insensitive)
       * or explicit id and keeps createdAt / enabled; case stats with the same
       * deterministic case ids survive a re-import.
       */
      function importCustomSet(store, draft) {
        const base = store && typeof store === 'object' ? store : emptyStore();
        const d = draft || {};
        const name = normalizeCustomName(d.name);
        if (!name) return { ok: false, error: { code: 'missing-set-name' } };
        if (name.length > CUSTOM_LIMITS.nameChars) return { ok: false, error: { code: 'set-name-too-long', max: CUSTOM_LIMITS.nameChars } };
        const existingSets = Array.isArray(base.customSets) ? base.customSets : [];
        const nameKey = name.toLowerCase();
        const requestedId = d.id ? customSlug(d.id, 'set') : null;
        const existing = existingSets.find((item) => item.name.trim().toLowerCase() === nameKey)
          || (requestedId ? existingSets.find((item) => item.id === requestedId) : null)
          || null;
        if (!existing && existingSets.length >= CUSTOM_LIMITS.sets) {
          return { ok: false, error: { code: 'too-many-sets', max: CUSTOM_LIMITS.sets } };
        }
        let id = existing ? existing.id : (requestedId || customSlug(name, 'set'));
        if (!existing) {
          const wanted = id;
          let suffix = 2;
          while (existingSets.some((item) => item.id === id)) id = `${wanted}-${suffix++}`;
        }
        const rawCases = Array.isArray(d.cases) ? d.cases : [];
        const built = [];
        const usedSlugs = new Set();
        let skipped = 0;
        rawCases.slice(0, CUSTOM_LIMITS.casesPerSet).forEach((rawCase) => {
          const checked = validateCustomCaseEntry(rawCase, normalizeCustomName(d.group) || name);
          if (!checked.ok) {
            skipped += 1;
            return;
          }
          const baseSlug = customSlug(rawCase && rawCase.id ? rawCase.id : checked.value.name, 'case');
          let slug = baseSlug;
          let suffix = 2;
          while (usedSlugs.has(slug)) slug = `${baseSlug}-${suffix++}`;
          usedSlugs.add(slug);
          built.push({
            id: `custom:${id}:${slug}`,
            name: checked.value.name,
            group: checked.value.group,
            alg: checked.value.alg,
            facelets: checked.value.facelets,
          });
        });
        if (!built.length) return { ok: false, error: { code: 'no-valid-cases' } };
        const now = Date.now();
        const setObj = {
          id,
          name,
          description: normalizeCustomDescription(d.description),
          enabled: existing ? existing.enabled !== false : true,
          createdAt: existing && Number.isFinite(Number(existing.createdAt)) ? Number(existing.createdAt) : now,
          updatedAt: now,
          cases: built,
        };
        const next = deepClone(base);
        if (!Array.isArray(next.customSets)) next.customSets = [];
        const at = existing ? next.customSets.findIndex((item) => item.id === existing.id) : -1;
        if (at >= 0) next.customSets[at] = setObj;
        else next.customSets.push(setObj);
        if (existing) {
          const kept = new Set(built.map((item) => item.id));
          const nextStats = next.stats || {};
          const nextWrong = next.wrongPool || {};
          (existing.cases || []).forEach((item) => {
            if (!kept.has(item.id)) {
              delete nextStats[item.id];
              delete nextWrong[item.id];
            }
          });
        }
        return { ok: true, store: next, set: setObj, replaced: !!existing, skipped, total: built.length };
      }

      function removeCustomSet(store, setId) {
        const next = deepClone(store);
        const sets = Array.isArray(next.customSets) ? next.customSets : [];
        const set = sets.find((item) => item.id === setId);
        next.customSets = sets.filter((item) => item.id !== setId);
        if (set) {
          (set.cases || []).forEach((item) => {
            if (next.stats) delete next.stats[item.id];
            if (next.wrongPool) delete next.wrongPool[item.id];
          });
        }
        return next;
      }

      function setCustomSetEnabled(store, setId, enabled) {
        const sets = Array.isArray(store.customSets) ? store.customSets : [];
        return Object.assign({}, store, {
          customSets: sets.map((item) => (item.id === setId ? Object.assign({}, item, { enabled: !!enabled }) : item)),
        });
      }

      function customSetSummaries(store, now) {
        const at = now || Date.now();
        return (store.customSets || []).map((set) => {
          let learned = 0;
          let mastered = 0;
          let attempts = 0;
          let correct = 0;
          let due = 0;
          let wrong = 0;
          (set.cases || []).forEach((item) => {
            const st = store.stats && store.stats[item.id];
            if (!st) return;
            attempts += st.attempts || 0;
            correct += st.correct || 0;
            if (st.bucket !== 'unseen') learned += 1;
            if (st.bucket === 'mastered') mastered += 1;
            if (st.bucket !== 'unseen' && caseMemory(store, item.id, at).due) due += 1;
            if (store.wrongPool && store.wrongPool[item.id]) wrong += 1;
          });
          return {
            id: set.id,
            name: set.name,
            description: set.description || '',
            enabled: set.enabled !== false,
            total: (set.cases || []).length,
            learned,
            mastered,
            attempts,
            correct,
            accuracy: attempts ? Math.round((correct / attempts) * 100) : null,
            due,
            wrong,
            groups: uniqueCustomGroups(set.cases || []),
          };
        });
      }

      // ---- XP ------------------------------------------------------------------

      /** XP needed to advance from `level` to `level + 1`. */
      function levelNeed(level) {
        return 400 + (level - 1) * 200;
      }

      function levelInfo(xp) {
        let level = 1;
        let rest = Math.max(0, xp || 0);
        while (level < 99 && rest >= levelNeed(level)) {
          rest -= levelNeed(level);
          level += 1;
        }
        const need = levelNeed(level);
        return { level, cur: rest, need, pct: Math.round((rest / need) * 100), total: xp || 0 };
      }

      function addXp(store, amount) {
        store.xp = Math.max(0, (store.xp || 0) + Math.max(0, Math.round(amount)));
        return store;
      }

      // ---- attempts ------------------------------------------------------------

      function ema(previous, value, alpha) {
        if (value == null || !Number.isFinite(value)) return previous == null ? null : previous;
        if (previous == null) return value;
        return previous * (1 - alpha) + value * alpha;
      }

      function minOrNull(previous, value) {
        if (value == null) return previous == null ? null : previous;
        return previous == null ? value : Math.min(previous, value);
      }

      function touchDay(store, now) {
        const key = localDate(now);
        if (!store.days[key]) store.days[key] = emptyDay();
        return store.days[key];
      }

      function computeNextMemory(prevMem, opts) {
        const now = opts.now;
        const prevS = prevMem.stabilityDays > 0 ? prevMem.stabilityDays : 0.01;
        const prevD = prevMem.difficulty || 5;
        let nextS = prevS;
        let nextD = prevD;
        let nextDueAt = now + DAY_MS;

        if (opts.usedHint) {
          if (opts.wasUnseen && opts.grade === 'good') {
            nextS = 0.01;
            nextD = 5;
            nextDueAt = now + 3 * MIN_MS;
          } else {
            nextS = prevS < 0.2 ? 0.01 : clamp(prevS * 0.35, 0.01, 2);
            nextD = clamp(prevD + 1.2, 1, 10);
            nextDueAt = now + 2 * MIN_MS;
          }
        } else if (opts.grade === 'good') {
          if (opts.timed && !opts.fast) {
            nextS = clamp(Math.max(0.25, prevS) * 1.1, 0.25, 45);
            nextD = clamp(prevD + 0.2, 1, 10);
          } else {
            nextD = clamp(prevD - 0.35, 1, 10);
            if (opts.wasUnseen || prevS < 0.2) {
              nextS = 1.0;
            } else {
              const effort = clamp((1 - prevMem.retrievability) / 0.1, 0.05, 2.2);
              const gain = Math.max(0.25, (2.1 - 0.12 * nextD) * Math.pow(prevS, -0.12));
              nextS = clamp(prevS * (1 + effort * gain), 0.25, 90);
            }
          }
          nextDueAt = now + nextS * DAY_MS;
        } else if (opts.grade === 'hard') {
          nextD = clamp(prevD + 0.8, 1, 10);
          nextS = prevS < 0.2 ? 0.01 : clamp(prevS * 0.65, 0.01, 14);
          nextDueAt = now + 4 * MIN_MS;
        } else {
          nextD = clamp(prevD + 1.6, 1, 10);
          nextS = prevS < 0.2 ? 0.01 : clamp(prevS * 0.3, 0.01, 7);
          nextDueAt = now + 90 * 1000;
        }

        return {
          stabilityDays: Number(nextS.toFixed(4)),
          difficulty: Number(nextD.toFixed(2)),
          dueAt: Math.round(nextDueAt),
        };
      }

      /** Preview the next due timestamps for Anki-style grade buttons (1 / 2 / 3). */
      function previewGrades(store, caseId, now) {
        const at = now || Date.now();
        const prevMem = caseMemory(store, caseId, at);
        const wasUnseen = prevMem.bucket === 'unseen';
        return {
          good: computeNextMemory(prevMem, { now: at, wasUnseen, grade: 'good', usedHint: false, timed: false, fast: false }).dueAt,
          hard: computeNextMemory(prevMem, { now: at, wasUnseen, grade: 'hard', usedHint: false, timed: false, fast: false }).dueAt,
          wrong: computeNextMemory(prevMem, { now: at, wasUnseen, grade: 'wrong', usedHint: false, timed: false, fast: false }).dueAt,
        };
      }

      /**
       * Record one graded attempt and update FSRS-style memory state, wrong pool,
       * XP, streak, and active training time. Returns a NEW store.
       * attempt: { caseId, correct?, grade?: 'good'|'hard'|'wrong', usedHint?, recogMs?, execMs?, activeMs?, auf?, mode?, now? }
       */
      function recordAttempt(store, attempt) {
        const s = deepClone(store);
        const now = attempt.now || Date.now();
        const prevMem = caseMemory(s, attempt.caseId, now);
        const st = Object.assign(emptyCaseStats(), s.stats[attempt.caseId] || {});
        const wasUnseen = st.bucket === 'unseen';
        const rawGrade = attempt.grade || (attempt.correct ? 'good' : 'wrong');
        const grade = rawGrade === 'hard' ? 'hard' : rawGrade === 'wrong' ? 'wrong' : 'good';
        const usedHint = !!attempt.usedHint;
        const isPass = grade === 'good' && (!usedHint || wasUnseen);
        const timed = Number.isFinite(attempt.recogMs);
        const fast = timed && attempt.recogMs <= RECOG_TARGET_MS;
        const execTimed = Number.isFinite(attempt.execMs) && attempt.execMs > 0;

        st.attempts += 1;
        st.lastAt = now;
        if (!st.learnedAt) st.learnedAt = now;
        st.lastGrade = usedHint && !wasUnseen ? 'hint' : grade;
        st.lastResult = isPass ? 'correct' : 'wrong';

        if (usedHint) {
          st.streak = 0;
          if (wasUnseen && grade === 'good') {
            st.correct += 1;
            st.lastSlow = false;
          } else {
            st.lastSlow = true;
            st.bucket = 'learning';
          }
        } else if (grade === 'good') {
          st.correct += 1;
          if (timed && !fast) {
            st.lastSlow = true;
            st.streak = 0;
          } else {
            st.lastSlow = false;
            st.streak += 1;
            const dayKey = localDate(now);
            if (st.successDays.indexOf(dayKey) < 0) st.successDays = st.successDays.concat(dayKey).slice(-10);
          }
        } else if (grade === 'hard') {
          st.streak = 0;
          st.lastSlow = true;
          st.bucket = 'learning';
        } else {
          st.streak = 0;
          st.lastSlow = false;
          st.bucket = 'learning';
        }

        const memNext = computeNextMemory(prevMem, { now, wasUnseen, grade, usedHint, timed, fast });
        st.stabilityDays = memNext.stabilityDays;
        st.difficulty = memNext.difficulty;
        st.dueAt = memNext.dueAt;

        st.avgRecogMs = ema(st.avgRecogMs, attempt.recogMs, 0.22);
        st.bestRecogMs = minOrNull(st.bestRecogMs, attempt.recogMs);
        if (attempt.execMs != null) {
          st.avgExecMs = ema(st.avgExecMs, attempt.execMs, 0.22);
          st.bestExecMs = minOrNull(st.bestExecMs, attempt.execMs);
        }
        if (wasUnseen) st.bucket = 'learning';

        const shouldEnterWrongPool = grade === 'wrong' || (!wasUnseen && usedHint);
        if (shouldEnterWrongPool) {
          st.bucket = 'learning';
          const prev = s.wrongPool[attempt.caseId] || { count: 0, lastAt: null, lastRecogMs: null };
          s.wrongPool[attempt.caseId] = { count: prev.count + 1, lastAt: now, lastRecogMs: attempt.recogMs };
        } else if (isPass && !usedHint && s.wrongPool[attempt.caseId] && st.streak >= 2) {
          delete s.wrongPool[attempt.caseId];
        }

        const successDays = new Set(st.successDays || []).size;
        const recogSpeedOk = st.avgRecogMs == null || st.avgRecogMs <= RECOG_TARGET_MS;
        if (
          grade === 'good'
          && !usedHint
          && st.streak >= MASTERY_MIN_STREAK
          && recogSpeedOk
          && successDays >= MASTERY_MIN_DAYS
          && !s.wrongPool[attempt.caseId]
        ) {
          st.bucket = 'mastered';
        }
        s.stats[attempt.caseId] = st;

        s.agg.attempts += 1;
        if (isPass) s.agg.correct += 1;
        s.agg.recogEma = ema(s.agg.recogEma, attempt.recogMs, 0.15);
        if (attempt.execMs != null) s.agg.execEma = ema(s.agg.execEma, attempt.execMs, 0.15);

        s.history.push({
          caseId: attempt.caseId,
          ts: now,
          recogMs: attempt.recogMs == null ? null : Math.round(attempt.recogMs),
          execMs: attempt.execMs == null ? null : Math.round(attempt.execMs),
          correct: !!isPass,
          grade: st.lastGrade,
          usedHint,
          auf: attempt.auf || 0,
          mode: attempt.mode || 'train',
        });
        if (s.history.length > 500) s.history = s.history.slice(-500);

        const day = touchDay(s, now);
        day.questions += 1;
        if (isPass) day.correct += 1;
        if (Number.isFinite(attempt.activeMs) && attempt.activeMs > 0) {
          day.activeMs = (day.activeMs || 0) + clamp(attempt.activeMs, 1000, 120000);
          day.minutes = Math.max(day.minutes || 0, Math.round(day.activeMs / MIN_MS));
        } else if (execTimed || (timed && attempt.recogMs > 0)) {
          const est = clamp((attempt.execMs || attempt.recogMs || 0) + 5000, 2000, 90000);
          day.activeMs = (day.activeMs || 0) + est;
          day.minutes = Math.max(day.minutes || 0, Math.round(day.activeMs / MIN_MS));
        }
        const xpGain = isPass ? (wasUnseen ? 16 : 8) : 2;
        addXp(s, xpGain);
        day.xp += xpGain;
        const streak = computeStreak(s, now);
        if (streak.current > (s.bestStreak || 0)) s.bestStreak = streak.current;
        return s;
      }

      /** Mark an unseen case as already known (puts it into 1-day review queue). */
      function markCaseKnown(store, caseId, now) {
        const s = deepClone(store);
        const ts = now || Date.now();
        const st = Object.assign(emptyCaseStats(), s.stats[caseId] || {});
        if (st.bucket === 'unseen') {
          st.bucket = 'learning';
          st.learnedAt = ts;
          st.lastAt = ts;
          st.streak = 1;
          st.stabilityDays = 1.0;
          st.difficulty = 4.5;
          st.dueAt = ts + DAY_MS;
          s.stats[caseId] = st;
          delete s.wrongPool[caseId];
        }
        return s;
      }

      /** Reset a single case back to unseen so the adaptive queue re-teaches it. */
      function resetCaseProgress(store, caseId) {
        const s = deepClone(store);
        delete s.stats[caseId];
        delete s.wrongPool[caseId];
        return s;
      }

      /** Record that a new case was studied for the first time. */
      function recordLearn(store, caseId, now) {
        const s = deepClone(store);
        const st = Object.assign(emptyCaseStats(), s.stats[caseId] || {});
        if (st.bucket === 'unseen') {
          st.bucket = 'learning';
          st.learnedAt = now || Date.now();
          s.stats[caseId] = st;
          addXp(s, 40);
          const day = touchDay(s, now || Date.now());
          day.xp += 40;
        }
        return s;
      }

      /** Record one execution (hand-speed) repetition measured on a real cube. */
      function recordExec(store, caseId, execMs, now) {
        if (execMs == null || !Number.isFinite(execMs) || execMs <= 0) return store;
        const s = deepClone(store);
        const st = Object.assign(emptyCaseStats(), s.stats[caseId] || {});
        st.avgExecMs = ema(st.avgExecMs, execMs, 0.22);
        st.bestExecMs = minOrNull(st.bestExecMs, execMs);
        st.lastAt = now || Date.now();
        s.stats[caseId] = st;
        s.agg.execEma = ema(s.agg.execEma, execMs, 0.15);
        return s;
      }

      /** Record one full solve (times in ms). */
      function recordSolve(store, entry, now) {
        const s = deepClone(store);
        const ts = now || Date.now();
        const rec = {
          ts,
          totalMs: Math.round(entry.totalMs || 0),
          cmllMs: entry.cmllMs == null ? null : Math.round(entry.cmllMs),
          stuck: entry.stuck || null,
        };
        s.solves.push(rec);
        if (s.solves.length > 300) s.solves = s.solves.slice(-300);
        const day = touchDay(s, ts);
        addXp(s, 25);
        day.xp += 25;
        return s;
      }

      /** Minutes of training for today (used by the daily goal / streak). */
      function addTrainingMs(store, ms, now) {
        const s = deepClone(store);
        const day = touchDay(s, now || Date.now());
        day.minutes += Math.round((ms || 0) / 60000);
        return s;
      }

      /**
       * Close out a session: mark the plan day, streak, XP.
       * session: { dayNum, budgetMs, elapsedMs, questionsAsked, questionsCorrect, partial }
       */
      function finishSession(store, session, now) {
        const s = deepClone(store);
        const ts = now || Date.now();
        if (!s.plan.startDate) s.plan.startDate = localDate(ts);
        const dayNum = clamp(session.dayNum || currentPlanDay(s.plan), 1, 14);
        const ratioDone = session.budgetMs ? clamp((session.elapsedMs || 0) / session.budgetMs, 0, 1) : 0;
        const partial = ratioDone < 0.55 || session.partial === true;
        if (!partial) {
          if (s.plan.completed.indexOf(dayNum) < 0) s.plan.completed.push(dayNum);
          s.plan.completed.sort((a, b) => a - b);
          const p = s.plan.partial.indexOf(dayNum);
          if (p >= 0) s.plan.partial.splice(p, 1);
        } else if (s.plan.partial.indexOf(dayNum) < 0) {
          s.plan.partial.push(dayNum);
        }
        s.plan.current = currentPlanDay(s.plan);
        const day = touchDay(s, ts);
        day.sessions += 1;
        if (!partial) addXp(s, 100);
        else addXp(s, 20);
        day.xp += partial ? 20 : 100;
        const streak = computeStreak(s, ts);
        if (streak.current > (s.bestStreak || 0)) s.bestStreak = streak.current;
        return { store: s, partial, ratioDone };
      }

      // ---- derived statistics --------------------------------------------------

      function computeStreak(store, now) {
        const today = localDate(now || Date.now());
        const days = store.days || {};
        const active = (key) => {
          const d = days[key];
          return !!d && (d.questions > 0 || d.sessions > 0 || d.minutes > 0);
        };
        let cursor = today;
        let current = 0;
        if (!active(today)) {
          const y = shiftDate(today, -1);
          if (!active(y)) return { current: 0, best: store.bestStreak || 0, today: active(today) };
          cursor = y;
        }
        for (let i = 0; i < 400; i += 1) {
          if (!active(cursor)) break;
          current += 1;
          cursor = shiftDate(cursor, -1);
        }
        return { current, best: Math.max(current, store.bestStreak || 0), today: active(today) };
      }

      function caseStatus(store, caseId, now) {
        const st = store.stats[caseId] || emptyCaseStats();
        const mem = caseMemory(store, caseId, now);
        const accuracy = st.attempts ? Math.round((st.correct / st.attempts) * 100) : null;
        return {
          bucket: st.bucket,
          attempts: st.attempts,
          correct: st.correct,
          accuracy,
          avgRecogMs: st.avgRecogMs,
          bestRecogMs: st.bestRecogMs,
          avgExecMs: st.avgExecMs,
          bestExecMs: st.bestExecMs,
          streak: st.streak,
          successDays: Array.isArray(st.successDays) ? st.successDays.length : 0,
          lastSlow: !!st.lastSlow,
          lastGrade: st.lastGrade || null,
          lastAt: st.lastAt,
          inWrongPool: !!store.wrongPool[caseId],
          learnedAt: st.learnedAt,
          stabilityDays: mem.stabilityDays,
          difficulty: mem.difficulty,
          retrievability: mem.retrievability,
          dueAt: mem.dueAt,
          due: mem.due,
          dueNow: mem.dueNow,
          fragile: mem.fragile,
        };
      }

      function groupStats(store, cases) {
        return GROUPS.map((g) => {
          const groupCases = cases.filter((c) => !c.custom && c.group === g.key);
          let attempts = 0;
          let correct = 0;
          let learned = 0;
          let mastered = 0;
          let recogSum = 0;
          let recogN = 0;
          groupCases.forEach((c) => {
            const st = store.stats[c.id];
            if (!st) return;
            attempts += st.attempts || 0;
            correct += st.correct || 0;
            if (st.bucket !== 'unseen') learned += 1;
            if (st.bucket === 'mastered') mastered += 1;
            if (st.avgRecogMs != null) {
              recogSum += st.avgRecogMs;
              recogN += 1;
            }
          });
          return {
            key: g.key,
            total: groupCases.length,
            learned,
            mastered,
            attempts,
            correct,
            accuracy: attempts ? Math.round((correct / attempts) * 100) : null,
            avgRecogMs: recogN ? recogSum / recogN : null,
          };
        });
      }

      function overview(store, cases, now) {
        const at = now || Date.now();
        const todayKey = localDate(at);
        const today = store.days[todayKey] || emptyDay();
        const attempted = cases.filter((c) => store.stats[c.id] && store.stats[c.id].attempts > 0).length;
        const learned = cases.filter((c) => store.stats[c.id] && store.stats[c.id].bucket !== 'unseen').length;
        const mastered = cases.filter((c) => store.stats[c.id] && store.stats[c.id].bucket === 'mastered').length;
        const dueCount = cases.filter((c) => {
          const st = store.stats[c.id];
          return st && st.bucket !== 'unseen' && caseMemory(store, c.id, at).due;
        }).length;
        const totalAttempts = (store.agg && store.agg.attempts) || 0;
        const totalCorrect = (store.agg && store.agg.correct) || 0;
        const streak = computeStreak(store, at);
        const plan = planProgress(store, at);
        const level = levelInfo(store.xp);
        return {
          today,
          todayKey,
          attempted,
          learned,
          mastered,
          dueCount,
          total: cases.length,
          attempts: totalAttempts,
          correct: totalCorrect,
          accuracy: totalAttempts ? Math.round((totalCorrect / totalAttempts) * 100) : null,
          avgRecogMs: store.agg ? store.agg.recogEma : null,
          avgExecMs: store.agg ? store.agg.execEma : null,
          wrongCount: Object.keys(store.wrongPool || {}).length,
          streak,
          plan,
          level,
          minutesToday: today.minutes || 0,
          sessions: store.plan ? store.plan.completed.length : 0,
        };
      }

      function planProgress(store, now) {
        const plan = store.plan || { completed: [], startDate: null };
        const completed = plan.completed || [];
        const day = currentPlanDay(plan);
        const calendar = plan.startDate ? dayDiff(plan.startDate, localDate(now || Date.now())) + 1 : 1;
        const remainingDays = Math.max(1, 15 - day);
        const pending = PLAN_DAYS.length - completed.length;
        return {
          day,
          calendar: clamp(calendar, 1, 999),
          completed,
          partial: plan.partial || [],
          completedCount: completed.length,
          totalDays: PLAN_DAYS.length,
          pending,
          startDate: plan.startDate,
          behind: plan.startDate ? Math.max(0, calendar - day) : 0,
          finishDate: plan.startDate ? shiftDate(plan.startDate, 13) : null,
          remainingDays,
        };
      }

      function activitySeries(store, now, daysCount) {
        const n = daysCount || 14;
        const todayKey = localDate(now || Date.now());
        const out = [];
        for (let i = 0; i < n; i += 1) {
          const key = shiftDate(todayKey, i - (n - 1));
          const d = store.days[key] || emptyDay();
          out.push({ date: key, questions: d.questions || 0, minutes: d.minutes || 0, xp: d.xp || 0, sessions: d.sessions || 0 });
        }
        return out;
      }

      function recentWrong(store, cases, limit) {
        const byId = Object.fromEntries(cases.map((c) => [c.id, c]));
        return Object.keys(store.wrongPool || {})
          .map((id) => ({ id, case: byId[id], entry: store.wrongPool[id] }))
          .filter((x) => x.case)
          .sort((a, b) => (b.entry.count || 0) - (a.entry.count || 0) || (b.entry.lastAt || 0) - (a.entry.lastAt || 0))
          .slice(0, limit || 8);
      }

      function recentAttempts(store, cases, limit) {
        const byId = Object.fromEntries(cases.map((c) => [c.id, c]));
        return (store.history || [])
          .slice(-(limit || 12))
          .reverse()
          .map((a) => ({ attempt: a, case: byId[a.caseId] }))
          .filter((x) => x.case);
      }

      function solveAverage(store, count) {
        const list = (store.solves || []).slice(-(count || 5));
        if (!list.length) return null;
        return sum(list.map((s) => s.totalMs)) / list.length;
      }

      function caseGrid(store, cases, now) {
        return cases.map((c) => ({ case: c, status: caseStatus(store, c.id, now) }));
      }

      // ---- action-level helpers used by the UI --------------------------------

      const BUCKET_LABEL_KEY = {
        unseen: 'bucket.unseen',
        learning: 'bucket.learning',
        mastered: 'bucket.mastered',
      };

      const ACTION_XP = {
        correct: 8,
        wrong: 2,
        learn: 40,
        solve: 25,
        session: 100,
        sessionPartial: 20,
      };

      return {
        SCHEMA,
        STORE_KEY,
        ACTIVE_KEY,
        LEGACY_STORE_KEY,
        LEGACY_ACTIVE_KEY,
        CASE_ORDER_HINT,
        clamp,
        pad2,
        sum,
        localDate,
        dateToUtc,
        dayDiff,
        fmtMs,
        fmtClock,
        fmtClockTenths,
        fmtMinutes,
        dueInterval,
        pct,
        ratio,
        seededRng,
        randInt,
        shuffle,
        pickOne,
        deepClone,
        GROUPS,
        GROUP_ORDER,
        PLAN_ORDER,
        GROUP_BY_KEY,
        POS_ORDER,
        FACE_ORDER,
        PALETTES,
        PALETTE_KEYS,
        PRESET_COLORS,
        COLOR_HEX,
        COLOR_IDS,
        OPPOSITE_COLOR,
        UNKNOWN_FILL,
        STICKER_STROKE,
        RECOG_TARGET_MS,
        MASTERY_MIN_STREAK,
        MASTERY_MIN_DAYS,
        TWIST_CLASS,
        aufLabel,
        solveAlgWithAuf,
        algChunks,
        aufScrambleToken,
        aufCorner,
        resolvePalette,
        paletteFromSettings,
        paletteKey,
        customPalette,
        parseAlg,
        parseAlgStrict,
        invertTokens,
        simplifyTokens,
        simplifyAlgText,
        tokensToString,
        inverseAlg,
        solvedFacelets,
        applyFaceletMove,
        applyAlgToFacelets,
        customFaceletsForAlg,
        isUniformFacelets,
        facelet3dLayout,
        faceletNetLayout,
        faceletCaseView,
        scrambleFor,
        randomLseToken,
        uExponent,
        uTokenFor,
        scrambleScenario,
        setupScramble,
        caseCells,
        groupFromTwist,
        netCells,
        isoCells,
        cube3dLayout,
        caseView,
        CUSTOM_LIMITS,
        isCaseEnabled,
        collectCases,
        parseCustomAlgList,
        customAlgTemplate,
        exportCustomSetJson,
        sanitizeCustomSets,
        importCustomSet,
        removeCustomSet,
        setCustomSetEnabled,
        customSetSummaries,
        caseWeight,
        weightedPick,
        pickTrainCase,
        caseMemory,
        casePriority,
        pickSmartCase,
        makeQuestion,
        CURRICULUM_STAGES,
        CURRICULUM_ORDER,
        adaptiveQueueSummary,
        pickAdaptiveCase,
        PLAN_DAYS,
        PLAN_DAY_BY_NUM,
        currentPlanDay,
        planDayFor,
        learnQueueFor,
        buildSession,
        defaultSettings,
        emptyStore,
        emptyCaseStats,
        emptyDay,
        sanitizeStore,
        loadStore,
        saveStore,
        loadActive,
        saveActive,
        clearActive,
        exportStoreData,
        importStoreData,
        levelNeed,
        levelInfo,
        addXp,
        ema,
        previewGrades,
        recordAttempt,
        recordLearn,
        recordExec,
        recordSolve,
        addTrainingMs,
        finishSession,
        markCaseKnown,
        resetCaseProgress,
        computeStreak,
        caseStatus,
        groupStats,
        overview,
        planProgress,
        activitySeries,
        recentWrong,
        recentAttempts,
        solveAverage,
        caseGrid,
        BUCKET_LABEL_KEY,
        ACTION_XP,
      };
    })();

    if (typeof globalThis !== 'undefined') globalThis.CMLLCore = CMLLCore;


    /* ---------- src/styles.js ---------- */
    /**
     * CMLL trainer — stylesheet (injected as a React <style> element by the page,
     * so it disappears with the panel; all class names live under `.cmll`).
     *
     * Visual language: calm, Apple-like minimalism. Flat neutral surfaces, hairline
     * borders, a single accent (brand token), generous whitespace. Cube stickers and
     * confetti are the only saturated artwork; motion is kept but slowed and softened.
     */

    const CSS = `
    .cmll{--cmll-accent:var(--dsw-alias-brand-primary);--cmll-good:#34c759;--cmll-bad:#ff3b30;
      --cmll-gold:#ff9500;--cmll-rad:18px;--cmll-fill:color-mix(in srgb,var(--dsw-alias-bg-layer-2) 90%,var(--dsw-alias-label-primary) 10%);--cmll-fill-soft:color-mix(in srgb,var(--dsw-alias-bg-layer-2) 95%,var(--dsw-alias-label-primary) 5%);--cmll-surface:color-mix(in srgb,var(--dsw-alias-bg-layer-1) 97%,var(--dsw-alias-label-primary) 3%);--cmll-font:-apple-system,BlinkMacSystemFont,"SF Pro Display","SF Pro Text","PingFang SC","Hiragino Sans GB","Microsoft YaHei","Segoe UI",sans-serif;
      box-sizing:border-box;position:relative;display:flex;flex-direction:column;flex:1 1 0;min-width:0;min-height:0;
      height:100%;overflow:hidden;color:var(--dsw-alias-label-primary);background:var(--dsw-alias-bg-base);
      font-family:var(--cmll-font);font-size:13px;line-height:1.5;-webkit-font-smoothing:antialiased;
      container-type:inline-size;isolation:isolate;}
    .cmll *{box-sizing:border-box;}
    .cmll .cmll-bg{position:absolute;inset:0;z-index:-1;overflow:hidden;pointer-events:none;}
    .cmll .cmll-bg::before{content:"";position:absolute;left:50%;top:-120px;width:min(980px,120%);height:420px;transform:translateX(-50%);
      background:radial-gradient(ellipse at center,color-mix(in srgb,var(--dsw-alias-brand-primary) 7%,transparent),transparent 68%);
      opacity:.9;}
    .cmll .cmll-scroll{position:relative;flex:1 1 0;min-height:0;overflow-y:auto;overflow-x:hidden;padding:18px 20px 32px;}
    .cmll-scroll::-webkit-scrollbar{width:8px;}
    .cmll-scroll::-webkit-scrollbar-thumb{background:var(--dsw-alias-border-l2);border-radius:8px;border:2px solid transparent;background-clip:padding-box;}
    .cmll-wrap{max-width:1000px;margin:0 auto;display:flex;flex-direction:column;gap:18px;}

    /* ---------- header ---------- */
    .cmll-head{position:relative;z-index:2;display:flex;align-items:center;gap:14px;padding:14px 20px 10px;flex-wrap:wrap;
      border-bottom:1px solid var(--dsw-alias-border-l1);
      background:color-mix(in srgb,var(--dsw-alias-bg-base) 78%,transparent);backdrop-filter:saturate(180%) blur(18px);}
    .cmll-brand{display:flex;align-items:center;gap:10px;min-width:0;}
    .cmll-brand .cmll-logo{width:32px;height:32px;border-radius:9px;display:grid;place-items:center;color:var(--dsw-alias-label-primary);
      background:var(--dsw-alias-bg-layer-2);border:1px solid var(--dsw-alias-border-l1);}
    .cmll-brand h1{margin:0;font-size:15px;font-weight:650;letter-spacing:-.01em;white-space:nowrap;}
    .cmll-brand p{margin:0;font-size:11.5px;color:var(--dsw-alias-label-secondary);white-space:nowrap;}
    .cmll-head-chips{display:flex;align-items:center;gap:8px;margin-left:auto;flex-wrap:wrap;justify-content:flex-end;}
    .cmll-chip{display:inline-flex;align-items:center;gap:6px;padding:4px 10px;border-radius:999px;font-size:11px;font-weight:550;
      color:var(--dsw-alias-label-secondary);background:var(--cmll-fill-soft);border:1px solid var(--dsw-alias-border-l1);white-space:nowrap;}
    .cmll-chip.gold,.cmll-chip.cyan,.cmll-chip.violet,.cmll-chip.flame{color:var(--dsw-alias-label-secondary);background:var(--dsw-alias-bg-layer-2);border-color:var(--dsw-alias-border-l1);}
    .cmll-chip .cmll-flame{display:inline-block;animation:cmll-flicker 2.4s ease-in-out infinite;transform-origin:50% 90%;}
    .cmll-xp{display:flex;flex-direction:column;gap:4px;min-width:118px;}
    .cmll-xp-top{display:flex;justify-content:space-between;gap:8px;font-size:10.5px;color:var(--dsw-alias-label-secondary);}
    .cmll-xp-bar{height:4px;border-radius:999px;background:var(--cmll-fill);overflow:hidden;}
    .cmll-xp-bar>i{display:block;height:100%;border-radius:999px;background:var(--dsw-alias-brand-primary);transition:width .7s cubic-bezier(.22,1,.36,1);}

    /* ---------- tabs (segmented control) ---------- */
    .cmll-tabs{display:inline-flex;gap:2px;padding:3px;margin:12px 20px 0;align-self:flex-start;max-width:calc(100% - 40px);
      background:var(--cmll-fill-soft);border:1px solid var(--dsw-alias-border-l1);border-radius:11px;overflow-x:auto;scrollbar-width:none;}
    .cmll-tabs::-webkit-scrollbar{display:none;}
    .cmll-tab{display:inline-flex;align-items:center;gap:6px;border:0;cursor:pointer;white-space:nowrap;
      padding:6px 12px;border-radius:8px;background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;font-size:12px;font-weight:550;
      transition:color .18s,background .18s,box-shadow .18s;}
    .cmll-tab:hover{color:var(--dsw-alias-label-primary);}
    .cmll-tab.active{color:var(--dsw-alias-label-primary);background:var(--cmll-surface);box-shadow:0 1px 3px rgba(0,0,0,.06),0 0 0 .5px rgba(0,0,0,.04);}
    .cmll-tab .cmll-badge{min-width:16px;height:16px;padding:0 4px;border-radius:999px;font-size:9px;display:grid;place-items:center;
      background:var(--cmll-bad);color:#fff;font-weight:700;}

    /* ---------- surfaces ---------- */
    .cmll-card{position:relative;border-radius:var(--cmll-rad);border:1px solid var(--dsw-alias-border-l1);
      background:var(--cmll-surface);padding:20px;overflow:hidden;}
    .cmll-card.flat{background:transparent;border-color:transparent;padding:12px 2px;}
    .cmll-card.glow{background:var(--dsw-alias-bg-layer-1);}
    .cmll-row{display:flex;gap:12px;align-items:center;}
    .cmll-row.wrap{flex-wrap:wrap;}
    .cmll-grow{flex:1 1 0;min-width:0;}
    .cmll-muted{color:var(--dsw-alias-label-secondary);}
    .cmll-small{font-size:12px;}
    .cmll-tiny{font-size:11px;}
    .cmll-num{font-variant-numeric:tabular-nums;font-feature-settings:"tnum";}
    .cmll-h2{margin:0 0 2px;font-size:15px;font-weight:650;letter-spacing:-.01em;}
    .cmll-h3{margin:0;font-size:13px;font-weight:600;}
    .cmll-kicker{font-size:10.5px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:var(--dsw-alias-label-secondary);}
    .cmll-split{height:1px;background:var(--dsw-alias-border-l1);margin:14px 0;}
    .cmll-empty{padding:28px;text-align:center;color:var(--dsw-alias-label-secondary);}

    /* ---------- buttons ---------- */
    .cmll-btn{display:inline-flex;align-items:center;justify-content:center;gap:7px;border-radius:999px;cursor:pointer;font:inherit;
      font-size:12.5px;font-weight:550;padding:8px 15px;border:1px solid var(--dsw-alias-border-l1);background:var(--cmll-fill-soft);
      color:var(--dsw-alias-label-primary);transition:transform .16s cubic-bezier(.22,1,.36,1),opacity .16s,background .16s;user-select:none;}
    .cmll-btn:hover:not(:disabled){opacity:.9;}
    .cmll-btn:active:not(:disabled){transform:scale(.97);}
    .cmll-btn:disabled{opacity:.4;cursor:not-allowed;}
    .cmll-btn.primary{border:0;background:var(--dsw-alias-brand-primary);color:var(--dsw-alias-label-primary-foreground);}
    .cmll-btn.violet{border:0;background:var(--dsw-alias-brand-primary);color:var(--dsw-alias-label-primary-foreground);}
    .cmll-btn.big{padding:12px 24px;font-size:13.5px;font-weight:600;}
    .cmll-btn.ghost{background:var(--cmll-fill);border-color:transparent;color:var(--dsw-alias-label-primary);}
    .cmll-btn.soft{background:color-mix(in srgb,var(--dsw-alias-brand-primary) 12%,transparent);border-color:transparent;color:var(--dsw-alias-brand-primary);}
    .cmll-btn.good{background:color-mix(in srgb,var(--cmll-good) 14%,transparent);border-color:transparent;color:var(--dsw-alias-label-primary);}
    .cmll-btn.bad{background:color-mix(in srgb,var(--cmll-bad) 14%,transparent);border-color:transparent;color:var(--dsw-alias-label-primary);}
    .cmll-btn.icon{padding:7px;border-radius:9px;background:transparent;border-color:transparent;color:var(--dsw-alias-label-secondary);}
    .cmll-btn.icon:hover{background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary);}
    .cmll-key{display:inline-block;padding:1px 6px;border-radius:5px;font-size:10px;font-weight:600;letter-spacing:.02em;
      background:var(--cmll-fill-soft);border:1px solid var(--dsw-alias-border-l1);color:var(--dsw-alias-label-secondary);}
    .cmll-btn.primary .cmll-key,.cmll-btn.violet .cmll-key{background:color-mix(in srgb,var(--dsw-alias-label-primary-foreground) 16%,transparent);border-color:transparent;color:var(--dsw-alias-label-primary-foreground);}

    /* ---------- hero ---------- */
    .cmll-hero{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(190px,.9fr);gap:24px;padding:28px;align-items:center;}
    .cmll-hero-copy{min-width:0;}
    .cmll-greeting{font-size:12px;font-weight:500;color:var(--dsw-alias-label-secondary);}
    .cmll-hero h2{margin:6px 0 6px;font-size:28px;line-height:1.15;font-weight:650;letter-spacing:-.025em;}
    .cmll-hero .cmll-sub{color:var(--dsw-alias-label-secondary);font-size:13px;max-width:46ch;}
    .cmll-hero-stats{display:flex;gap:0;flex-wrap:wrap;margin:20px 0 22px;}
    .cmll-hero-stat{min-width:84px;padding:0 18px;border-left:1px solid var(--dsw-alias-border-l1);}
    .cmll-hero-stat:first-child{padding-left:0;border-left:0;}
    .cmll-hero-stat b{display:block;font-size:20px;line-height:1.2;font-weight:600;letter-spacing:-.02em;font-variant-numeric:tabular-nums;}
    .cmll-hero-stat span{font-size:11px;color:var(--dsw-alias-label-secondary);}
    .cmll-hero-actions{display:flex;gap:10px;flex-wrap:wrap;align-items:center;}
    .cmll-hero-art{position:relative;display:grid;place-items:center;min-height:200px;}
    .cmll-cube-stage{position:relative;width:100%;max-width:260px;filter:drop-shadow(0 20px 22px rgba(2,8,23,.16));animation:cmll-bob 8s ease-in-out infinite;}
    .cmll-cube-stage::before{content:"";position:absolute;inset:-10%;border-radius:50%;
      background:radial-gradient(circle,color-mix(in srgb,var(--dsw-alias-brand-primary) 10%,transparent),transparent 64%);}
    .cmll-case-label{position:absolute;left:50%;bottom:-2px;transform:translateX(-50%);font-size:10.5px;font-weight:550;letter-spacing:.02em;
      color:var(--dsw-alias-label-secondary);background:var(--cmll-surface);border:1px solid var(--dsw-alias-border-l1);
      padding:2px 9px;border-radius:999px;white-space:nowrap;}
    .cmll-block-row{padding:11px 13px;border-radius:12px;background:var(--cmll-fill-soft);border:1px solid var(--dsw-alias-border-l1);}
    .cmll-block-icon{width:30px;height:30px;border-radius:8px;display:grid;place-items:center;flex:0 0 auto;
      background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l1);color:var(--dsw-alias-label-secondary);}
    .cmll-block-icon.big{width:56px;height:56px;border-radius:16px;margin-bottom:10px;}
    .cmll-check-badge{width:54px;height:54px;border-radius:50%;display:grid;place-items:center;
      background:color-mix(in srgb,var(--cmll-good) 14%,transparent);color:var(--dsw-alias-label-primary);}

    /* ---------- progress ring ---------- */
    .cmll-ring{position:relative;display:grid;place-items:center;color:var(--dsw-alias-brand-primary);}
    .cmll-ring svg{transform:rotate(-90deg);overflow:visible;}
    .cmll-ring .cmll-ring-val{position:absolute;text-align:center;line-height:1.15;color:var(--dsw-alias-label-primary);}
    .cmll-ring .cmll-ring-val b{display:block;font-size:19px;font-weight:600;font-variant-numeric:tabular-nums;letter-spacing:-.02em;}
    .cmll-ring .cmll-ring-val span{font-size:10px;color:var(--dsw-alias-label-secondary);}
    .cmll-ring circle{transition:stroke-dashoffset .8s cubic-bezier(.22,1,.36,1);}

    /* ---------- session ---------- */
    .cmll-session{display:flex;flex-direction:column;gap:14px;}
    .cmll-session-top{display:flex;align-items:center;gap:16px;padding:16px 18px;flex-wrap:wrap;}
    .cmll-session-top .cmll-time{font-size:24px;font-weight:600;font-variant-numeric:tabular-nums;letter-spacing:-.02em;}
    .cmll-block-dots{display:flex;gap:4px;flex-wrap:wrap;}
    .cmll-block-dot{height:4px;border-radius:999px;background:var(--cmll-fill);flex:1 1 24px;min-width:20px;overflow:hidden;}
    .cmll-block-dot>i{display:block;height:100%;width:0;background:var(--dsw-alias-brand-primary);transition:width .5s cubic-bezier(.22,1,.36,1);}
    .cmll-block-dot.done>i{width:100%;opacity:.35;}
    .cmll-block-dot.active>i{width:100%;}
    .cmll-stage{display:grid;grid-template-columns:minmax(220px,.92fr) minmax(0,1.08fr);gap:24px;padding:24px;align-items:start;}
    .cmll-case-box{position:relative;display:grid;place-items:center;border-radius:16px;padding:6px;}
    .cmll-case-box .cmll-case-svg{width:100%;max-width:320px;filter:drop-shadow(0 14px 16px rgba(2,8,23,.14));animation:cmll-bob 9s ease-in-out infinite;}
    .cmll-case-box.reveal .cmll-case-svg{animation:cmll-case-pop .5s cubic-bezier(.22,1.2,.36,1);}
    .cmll-question-side{display:flex;flex-direction:column;gap:12px;min-width:0;}
    .cmll-timer-big{font-size:38px;font-weight:600;font-variant-numeric:tabular-nums;line-height:1;letter-spacing:-.03em;}
    .cmll-timer-big small{font-size:12px;font-weight:500;color:var(--dsw-alias-label-secondary);margin-left:3px;}
    .cmll-timer-row{display:flex;align-items:baseline;gap:18px;flex-wrap:wrap;}
    .cmll-timer-label{font-size:10.5px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:var(--dsw-alias-label-secondary);}
    .cmll-options{display:grid;grid-template-columns:1fr 1fr;gap:8px;}
    .cmll-option{position:relative;display:flex;align-items:center;gap:10px;text-align:left;padding:12px 14px;border-radius:12px;cursor:pointer;
      border:1px solid var(--dsw-alias-border-l1);background:var(--cmll-fill-soft);color:var(--dsw-alias-label-primary);
      font:inherit;font-size:13px;font-weight:550;transition:transform .16s,background .16s,border-color .16s;overflow:hidden;}
    .cmll-option .cmll-opt-key{width:18px;height:18px;border-radius:5px;display:grid;place-items:center;font-size:10px;font-weight:600;
      background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l1);color:var(--dsw-alias-label-secondary);flex:0 0 auto;}
    .cmll-option .cmll-opt-name{font-size:13.5px;font-weight:600;letter-spacing:-.01em;}
    .cmll-option .cmll-opt-group{margin-left:auto;font-size:10px;font-weight:500;color:var(--dsw-alias-label-secondary);}
    .cmll-option:hover:not(:disabled){transform:translateY(-1px);border-color:var(--dsw-alias-border-l2);}
    .cmll-option:disabled{cursor:default;}
    .cmll-option.correct{border-color:color-mix(in srgb,var(--cmll-good) 55%,transparent);background:color-mix(in srgb,var(--cmll-good) 12%,var(--dsw-alias-bg-layer-2));animation:cmll-pop .32s cubic-bezier(.22,1.3,.36,1);}
    .cmll-option.wrong{border-color:color-mix(in srgb,var(--cmll-bad) 55%,transparent);background:color-mix(in srgb,var(--cmll-bad) 12%,var(--dsw-alias-bg-layer-2));animation:cmll-shake .4s;}
    .cmll-option.faded{opacity:.4;}
    .cmll-reveal{display:flex;flex-direction:column;gap:10px;padding:14px;border-radius:14px;
      background:color-mix(in srgb,var(--dsw-alias-brand-primary) 7%,var(--dsw-alias-bg-layer-2));border:1px solid var(--dsw-alias-border-l1);
      animation:cmll-slide-up .32s cubic-bezier(.22,1,.36,1);}
    .cmll-reveal.bad{background:color-mix(in srgb,var(--cmll-bad) 7%,var(--dsw-alias-bg-layer-2));}
    .cmll-answer-head{display:flex;align-items:center;gap:9px;flex-wrap:wrap;}
    .cmll-answer-name{font-size:20px;font-weight:650;letter-spacing:-.01em;}
    .cmll-answer-auf{font-size:10.5px;font-weight:600;padding:2px 8px;border-radius:999px;background:var(--cmll-fill-soft);
      color:var(--dsw-alias-label-secondary);border:1px solid var(--dsw-alias-border-l1);}
    .cmll-alg{display:flex;gap:7px;flex-wrap:wrap;align-items:center;}
    .cmll-alg-chunk{display:inline-flex;align-items:center;gap:5px;padding:3px 7px;border-radius:10px;background:var(--cmll-fill-soft);border:1px solid var(--dsw-alias-border-l1);}
    .cmll-alg-chunk.is-trigger{border-color:color-mix(in srgb,var(--dsw-alias-brand-primary) 34%,var(--dsw-alias-border-l1));background:color-mix(in srgb,var(--dsw-alias-brand-primary) 7%,var(--dsw-alias-bg-layer-2));}
    .cmll-alg-chunk.is-auf{border-color:color-mix(in srgb,var(--cmll-warn) 45%,var(--dsw-alias-border-l1));background:color-mix(in srgb,var(--cmll-warn) 10%,var(--dsw-alias-bg-layer-2));}
    .cmll-chunk-tag{font-size:9.5px;font-weight:700;letter-spacing:.03em;color:var(--dsw-alias-brand-primary);padding:1px 5px;border-radius:5px;background:color-mix(in srgb,var(--dsw-alias-brand-primary) 12%,transparent);white-space:nowrap;}
    .cmll-alg-chunk.is-auf .cmll-chunk-tag{color:var(--cmll-warn);background:color-mix(in srgb,var(--cmll-warn) 16%,transparent);}
    .cmll-chunk-moves{display:inline-flex;gap:4px;flex-wrap:wrap;align-items:center;}
    .cmll-move{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:13px;font-weight:550;padding:2px 7px;border-radius:6px;
      background:var(--cmll-surface);border:1px solid var(--dsw-alias-border-l1);color:var(--dsw-alias-label-primary);}
    .cmll-move.prime,.cmll-move.two{color:var(--dsw-alias-label-primary);}
    .cmll-combo{position:absolute;right:10px;top:8px;display:flex;align-items:center;gap:5px;padding:3px 9px;border-radius:999px;
      font-weight:600;font-size:11px;color:var(--dsw-alias-label-primary);background:var(--dsw-alias-bg-layer-1);
      border:1px solid var(--dsw-alias-border-l1);animation:cmll-combo-pop .32s cubic-bezier(.22,1.4,.36,1);}
    .cmll-feedback{position:absolute;left:50%;top:42%;transform:translate(-50%,-50%);z-index:4;pointer-events:none;font-size:56px;font-weight:800;
      animation:cmll-feedback-rise .9s cubic-bezier(.22,1,.36,1) forwards;}
    .cmll-feedback.good{color:var(--cmll-good);}
    .cmll-feedback.bad{color:var(--cmll-bad);}

    /* ---------- learn ---------- */
    .cmll-learn{display:grid;grid-template-columns:minmax(200px,.88fr) minmax(0,1.12fr);gap:24px;padding:24px;}
    .cmll-learn h2{margin:6px 0 4px;font-size:24px;font-weight:650;letter-spacing:-.02em;}
    .cmll-learn .cmll-group-tag{display:inline-flex;align-items:center;gap:6px;padding:2px 9px;border-radius:999px;font-size:10.5px;font-weight:550;
      color:var(--dsw-alias-label-secondary);background:var(--dsw-alias-bg-layer-2);border:1px solid var(--dsw-alias-border-l1);}
    .cmll-learn .cmll-group-dot{width:7px;height:7px;border-radius:50%;}
    .cmll-learn .cmll-tip{font-size:12px;color:var(--dsw-alias-label-secondary);margin-top:8px;line-height:1.55;}
    .cmll-learn .cmll-learn-visual{display:grid;place-items:center;gap:10px;}
    .cmll-learn .cmll-learn-visual .cmll-case-svg{width:100%;max-width:300px;animation:cmll-bob 10s ease-in-out infinite;}
    .cmll-rep-box{display:flex;flex-direction:column;gap:8px;margin-top:12px;}
    .cmll-rep-timer{font-size:32px;font-weight:550;font-variant-numeric:tabular-nums;line-height:1;letter-spacing:-.02em;}
    .cmll-rep-list{display:flex;gap:5px;flex-wrap:wrap;}
    .cmll-rep-pill{font-size:10.5px;font-weight:550;padding:2px 8px;border-radius:999px;background:var(--cmll-fill-soft);
      border:1px solid var(--dsw-alias-border-l1);color:var(--dsw-alias-label-secondary);font-variant-numeric:tabular-nums;}
    .cmll-learn-actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:16px;}

    /* ---------- learn self-check gates ---------- */
    .cmll-timer-big.over{color:var(--cmll-bad);}
    .cmll-check{margin-top:12px;padding:12px;border-radius:12px;background:var(--cmll-fill-soft);border:1px solid var(--dsw-alias-border-l1);transition:border-color .2s;}
    .cmll-check.ready{border-color:color-mix(in srgb,var(--cmll-good) 45%,transparent);}
    .cmll-check-title{font-size:12.5px;font-weight:600;margin-bottom:2px;}
    .cmll-gates{display:flex;flex-direction:column;gap:6px;margin-top:10px;}
    .cmll-gate{display:flex;align-items:center;gap:9px;border:1px solid var(--dsw-alias-border-l1);background:var(--cmll-surface);border-radius:10px;
      padding:8px 10px;cursor:pointer;font:inherit;font-size:12px;color:var(--dsw-alias-label-secondary);text-align:left;
      transition:border-color .15s,color .15s,background .15s;}
    .cmll-gate:hover{border-color:var(--dsw-alias-border-l2);color:var(--dsw-alias-label-primary);}
    .cmll-gate.done{color:var(--dsw-alias-label-primary);border-color:color-mix(in srgb,var(--cmll-good) 45%,transparent);background:color-mix(in srgb,var(--cmll-good) 10%,var(--cmll-surface));}
    .cmll-gate-box{width:18px;height:18px;border-radius:5px;border:1px solid var(--dsw-alias-border-l2);display:grid;place-items:center;flex:0 0 auto;color:var(--cmll-good);}
    .cmll-gate.done .cmll-gate-box{background:color-mix(in srgb,var(--cmll-good) 18%,transparent);border-color:transparent;}
    .cmll-hidden-alg{display:flex;align-items:center;gap:7px;margin:10px 0 6px;padding:9px 11px;border-radius:10px;
      border:1px dashed var(--dsw-alias-border-l2);background:var(--cmll-fill-soft);font-size:12px;color:var(--dsw-alias-label-secondary);}

    /* ---------- 3D view + scramble + palette editor ---------- */
    .cmll-case-3d{animation:none!important;filter:drop-shadow(0 16px 18px rgba(2,8,23,.14));}
    .cmll-case-3d:active{cursor:grabbing;}
    .cmll-scramble{display:flex;flex-direction:column;gap:6px;padding:10px 12px;border-radius:12px;background:var(--cmll-fill-soft);border:1px solid var(--dsw-alias-border-l1);}
    .cmll-scramble.is-slot{gap:10px;padding:13px 14px;border-radius:14px;min-height:84px;}
    .cmll-scramble-head{display:flex;align-items:center;justify-content:space-between;gap:10px;min-height:18px;}
    .cmll-scramble-label{font-size:10px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:var(--dsw-alias-label-secondary);}
    .cmll-scramble-tokens{display:flex;gap:5px;flex-wrap:wrap;align-items:center;}
    .cmll-scramble-move{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:12px;font-weight:550;padding:1px 6px;border-radius:5px;
      background:var(--cmll-surface);border:1px solid var(--dsw-alias-border-l1);color:var(--dsw-alias-label-primary);}
    .cmll-scramble.is-slot .cmll-scramble-move{font-size:13px;padding:3px 7px;border-radius:6px;}
    .cmll-scramble-copy{display:inline-flex;align-items:center;gap:5px;border:0;background:transparent;cursor:pointer;
      font:inherit;font-size:10.5px;font-weight:550;color:var(--dsw-alias-label-secondary);padding:1px 0;}
    .cmll-scramble-copy:hover{color:var(--dsw-alias-label-primary);}
    .cmll-scramble-copy.copied{color:var(--cmll-good);}
    .cmll-scheme-editor{display:flex;flex-direction:column;gap:10px;margin-top:12px;padding:12px;border-radius:12px;
      background:var(--cmll-fill-soft);border:1px solid var(--dsw-alias-border-l1);}
    .cmll-swatches{display:flex;gap:6px;flex-wrap:wrap;}
    .cmll-swatch{display:inline-flex;align-items:center;gap:5px;padding:4px 9px 4px 5px;border-radius:999px;cursor:pointer;font:inherit;
      font-size:11px;font-weight:500;color:var(--dsw-alias-label-secondary);background:var(--cmll-surface);border:1px solid var(--dsw-alias-border-l1);transition:border-color .15s,color .15s,opacity .15s;}
    .cmll-swatch i{width:14px;height:14px;border-radius:50%;display:inline-block;box-shadow:inset 0 0 0 1px rgba(0,0,0,.12);}
    .cmll-swatch:hover{color:var(--dsw-alias-label-primary);border-color:var(--dsw-alias-border-l2);}
    .cmll-swatch.on{border-color:var(--dsw-alias-brand-primary);color:var(--dsw-alias-label-primary);}
    .cmll-swatch.disabled{opacity:.32;cursor:not-allowed;}

    /* ---------- solve log ---------- */
    .cmll-solve{display:flex;flex-direction:column;gap:12px;padding:24px;}
    .cmll-solve-clock{font-size:56px;font-weight:300;font-variant-numeric:tabular-nums;letter-spacing:-.03em;line-height:1;text-align:center;margin:14px 0;}
    .cmll-solve-clock.running{color:var(--dsw-alias-brand-primary);}
    .cmll-solves{display:flex;gap:8px;flex-wrap:wrap;}
    .cmll-solve-pill{font-size:11px;font-weight:550;padding:3px 9px;border-radius:999px;background:var(--cmll-fill-soft);
      border:1px solid var(--dsw-alias-border-l1);color:var(--dsw-alias-label-secondary);font-variant-numeric:tabular-nums;}
    .cmll-form{display:grid;grid-template-columns:1fr 1fr;gap:12px;}
    .cmll-field{display:flex;flex-direction:column;gap:5px;min-width:0;}
    .cmll-field label{font-size:10.5px;font-weight:600;letter-spacing:.05em;text-transform:uppercase;color:var(--dsw-alias-label-secondary);}
    .cmll-input,.cmll-select{width:100%;padding:9px 11px;border-radius:10px;font:inherit;color:var(--dsw-alias-label-primary);
      background:var(--dsw-alias-bg-base);border:1px solid var(--dsw-alias-border-l2);outline:none;transition:border-color .15s,box-shadow .15s;}
    .cmll-input:focus,.cmll-select:focus{border-color:var(--dsw-alias-brand-primary);box-shadow:0 0 0 3px color-mix(in srgb,var(--dsw-alias-brand-primary) 16%,transparent);}

    /* ---------- plan ---------- */
    .cmll-plan-hero{display:flex;align-items:center;gap:24px;flex-wrap:wrap;padding:24px;}
    .cmll-timeline{display:flex;flex-direction:column;}
    .cmll-day{display:grid;grid-template-columns:56px minmax(0,1fr) auto;gap:16px;align-items:center;padding:14px 6px;
      border-top:1px solid var(--dsw-alias-border-l1);transition:background .15s;}
    .cmll-timeline>.cmll-day:first-child{border-top:0;}
    .cmll-day.current{background:color-mix(in srgb,var(--dsw-alias-brand-primary) 5%,transparent);border-radius:12px;}
    .cmll-day.done{opacity:.72;}
    .cmll-day-no{display:grid;place-items:center;width:44px;height:44px;border-radius:50%;font-weight:550;font-size:13px;
      background:var(--cmll-fill-soft);border:1px solid var(--dsw-alias-border-l1);color:var(--dsw-alias-label-secondary);}
    .cmll-day.done .cmll-day-no{background:color-mix(in srgb,var(--cmll-good) 14%,transparent);border-color:transparent;color:var(--dsw-alias-label-primary);}
    .cmll-day.current .cmll-day-no{background:var(--dsw-alias-brand-primary);border-color:transparent;color:var(--dsw-alias-label-primary-foreground);}
    .cmll-day-main{min-width:0;}
    .cmll-day-title{font-weight:600;font-size:13px;display:flex;gap:8px;align-items:center;flex-wrap:wrap;letter-spacing:-.01em;}
    .cmll-day-meta{font-size:11.5px;color:var(--dsw-alias-label-secondary);margin-top:2px;}
    .cmll-day-cases{display:flex;gap:4px;flex-wrap:wrap;margin-top:6px;}
    .cmll-case-dot{width:18px;height:18px;border-radius:5px;display:grid;place-items:center;font-size:9px;font-weight:550;
      background:var(--cmll-fill-soft);border:1px solid var(--dsw-alias-border-l1);color:var(--dsw-alias-label-secondary);}
    .cmll-case-dot.learning{background:color-mix(in srgb,var(--dsw-alias-brand-primary) 12%,transparent);border-color:transparent;color:var(--dsw-alias-label-primary);}
    .cmll-case-dot.mastered{background:color-mix(in srgb,var(--cmll-good) 16%,transparent);border-color:transparent;color:var(--dsw-alias-label-primary);}
    .cmll-case-dot.due{box-shadow:inset 0 0 0 1.5px var(--cmll-gold);}
    .cmll-case-dot.next{border:1px dashed var(--dsw-alias-brand-primary);color:var(--dsw-alias-brand-primary);}
    .cmll-stage-row{display:grid;grid-template-columns:96px minmax(0,1fr);gap:10px;align-items:center;padding:6px 0;border-top:1px solid var(--dsw-alias-border-l1);}
    .cmll-stage-row:first-child{border-top:0;}
    .cmll-stage-label{display:flex;flex-direction:column;gap:1px;font-size:12px;}
    .cmll-day-status{font-size:10.5px;font-weight:550;padding:3px 9px;border-radius:999px;white-space:nowrap;color:var(--dsw-alias-label-secondary);}
    .cmll-day-status.done{background:color-mix(in srgb,var(--cmll-good) 14%,transparent);color:var(--dsw-alias-label-primary);}
    .cmll-day-status.current{background:var(--dsw-alias-brand-primary);color:var(--dsw-alias-label-primary-foreground);}
    .cmll-day-status.pending{background:var(--cmll-fill-soft);color:var(--dsw-alias-label-secondary);}
    .cmll-day-status.partial{background:color-mix(in srgb,var(--cmll-gold) 14%,transparent);color:var(--dsw-alias-label-primary);}

    /* ---------- stats ---------- */
    .cmll-stat-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;}
    .cmll-stat{padding:14px 16px;border-radius:14px;border:1px solid var(--dsw-alias-border-l1);background:var(--cmll-surface);}
    .cmll-stat .cmll-stat-value{font-size:22px;font-weight:600;line-height:1.2;letter-spacing:-.02em;font-variant-numeric:tabular-nums;}
    .cmll-stat .cmll-stat-label{font-size:10.5px;color:var(--dsw-alias-label-secondary);margin-top:3px;}
    .cmll-bars{display:flex;flex-direction:column;gap:10px;}
    .cmll-bar-row{display:grid;grid-template-columns:52px minmax(0,1fr) 84px;gap:12px;align-items:center;}
    .cmll-bar{height:5px;border-radius:999px;background:var(--cmll-fill);overflow:hidden;}
    .cmll-bar>i{display:block;height:100%;border-radius:999px;transition:width .7s cubic-bezier(.22,1,.36,1);}
    .cmll-heat{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:6px;}
    .cmll-heat-cell{position:relative;aspect-ratio:1;border-radius:8px;display:grid;place-items:center;font-size:10px;font-weight:550;
      border:1px solid var(--dsw-alias-border-l1);background:var(--cmll-fill-soft);color:var(--dsw-alias-label-secondary);
      cursor:default;transition:transform .14s,opacity .14s;}
    .cmll-heat-cell:hover{transform:translateY(-2px);opacity:.92;}
    .cmll-heat-legend{display:flex;gap:12px;flex-wrap:wrap;font-size:10.5px;color:var(--dsw-alias-label-secondary);align-items:center;}
    .cmll-legend-dot{width:8px;height:8px;border-radius:2px;display:inline-block;margin-right:4px;vertical-align:0;}
    .cmll-activity{display:grid;grid-template-columns:repeat(14,minmax(0,1fr));gap:6px;align-items:end;height:92px;}
    .cmll-act-col{display:flex;flex-direction:column;justify-content:flex-end;gap:4px;height:100%;}
    .cmll-act-bar{min-height:2px;border-radius:4px 4px 2px 2px;background:var(--dsw-alias-brand-primary);opacity:.45;transition:height .6s cubic-bezier(.22,1,.36,1);}
    .cmll-act-col.today .cmll-act-bar{opacity:.95;}
    .cmll-act-label{font-size:8px;text-align:center;color:var(--dsw-alias-label-secondary);white-space:nowrap;}
    .cmll-table{width:100%;border-collapse:collapse;font-size:11.5px;}
    .cmll-table th{text-align:left;font-size:10px;letter-spacing:.05em;text-transform:uppercase;color:var(--dsw-alias-label-secondary);
      padding:7px 8px;border-bottom:1px solid var(--dsw-alias-border-l1);font-weight:600;}
    .cmll-table td{padding:8px;border-bottom:1px solid var(--dsw-alias-border-l1);vertical-align:middle;}
    .cmll-table tr:last-child td{border-bottom:0;}
    .cmll-table tr:hover td{background:var(--dsw-alias-bg-layer-2);}
    .cmll-badge-soft{font-size:10px;font-weight:550;padding:1px 7px;border-radius:999px;background:var(--dsw-alias-bg-layer-2);
      border:1px solid var(--dsw-alias-border-l1);color:var(--dsw-alias-label-secondary);white-space:nowrap;}
    .cmll-badge-soft.good{background:color-mix(in srgb,var(--cmll-good) 14%,transparent);border-color:transparent;color:var(--dsw-alias-label-primary);}
    .cmll-badge-soft.bad{background:color-mix(in srgb,var(--cmll-bad) 13%,transparent);border-color:transparent;color:var(--dsw-alias-label-primary);}
    .cmll-badge-soft.warn{background:color-mix(in srgb,var(--cmll-gold) 14%,transparent);border-color:transparent;color:var(--dsw-alias-label-primary);}
    .cmll-badge-soft.brand{background:color-mix(in srgb,var(--dsw-alias-brand-primary) 14%,transparent);border-color:transparent;color:var(--dsw-alias-brand-primary);}

    /* ---------- settings ---------- */
    .cmll-set-row{display:flex;align-items:center;gap:16px;padding:13px 2px;border-bottom:1px solid var(--dsw-alias-border-l1);}
    .cmll-set-row:last-child{border-bottom:0;}
    .cmll-set-copy{flex:1 1 0;min-width:0;}
    .cmll-set-copy b{display:block;font-size:12.5px;font-weight:550;}
    .cmll-set-copy span{font-size:11px;color:var(--dsw-alias-label-secondary);}
    .cmll-switch{position:relative;width:44px;height:26px;border-radius:999px;border:0;background:var(--dsw-alias-border-l2);
      cursor:pointer;padding:0;transition:background .2s;flex:0 0 auto;}
    .cmll-switch::after{content:"";position:absolute;top:2px;left:2px;width:22px;height:22px;border-radius:50%;background:#fff;
      box-shadow:0 1px 3px rgba(0,0,0,.18);transition:transform .22s cubic-bezier(.22,1,.36,1);}
    .cmll-switch[aria-checked="true"]{background:var(--cmll-good);}
    .cmll-switch[aria-checked="true"]::after{transform:translateX(18px);}
    .cmll-seg{display:inline-flex;padding:2px;border-radius:10px;background:var(--cmll-fill-soft);border:1px solid var(--dsw-alias-border-l1);gap:2px;}
    .cmll-seg button{border:0;background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;font-weight:550;font-size:11.5px;
      padding:4px 10px;border-radius:8px;cursor:pointer;transition:background .18s,color .18s;}
    .cmll-seg button.on{background:var(--cmll-surface);color:var(--dsw-alias-label-primary);box-shadow:0 1px 2px rgba(0,0,0,.08);}
    .cmll-group-grid{display:flex;gap:6px;flex-wrap:wrap;}
    .cmll-group-toggle{padding:5px 11px;border-radius:8px;font:inherit;font-weight:550;font-size:11.5px;cursor:pointer;
      border:1px solid var(--dsw-alias-border-l1);background:var(--cmll-fill-soft);color:var(--dsw-alias-label-secondary);transition:all .16s;}
    .cmll-group-toggle.on{color:var(--dsw-alias-label-primary);background:var(--cmll-surface);border-color:var(--dsw-alias-border-l2);}
    .cmll-danger-zone{border-color:color-mix(in srgb,var(--cmll-bad) 40%,var(--dsw-alias-border-l1))!important;}

    /* ---------- custom algorithm sets / import ---------- */
    .cmll-custom-list{display:flex;flex-direction:column;gap:8px;margin-top:12px;}
    .cmll-custom-row{display:flex;align-items:center;gap:12px;flex-wrap:wrap;padding:11px 12px;border-radius:12px;
      background:var(--cmll-fill-soft);border:1px solid var(--dsw-alias-border-l1);}
    .cmll-custom-main{flex:1 1 240px;min-width:0;}
    .cmll-custom-name{font-size:13px;font-weight:600;letter-spacing:-.01em;}
    .cmll-custom-actions{display:flex;align-items:center;gap:6px;flex-wrap:wrap;}
    .cmll-custom-actions .cmll-btn{padding:7px 11px;font-size:11.5px;}
    .cmll-custom-empty{margin-top:12px;padding:16px;border:1px dashed var(--dsw-alias-border-l2);border-radius:12px;text-align:center;color:var(--dsw-alias-label-secondary);}
    .cmll-custom-stats{display:flex;flex-direction:column;gap:0;margin-top:8px;}
    .cmll-custom-stat-row{display:flex;align-items:center;gap:12px;flex-wrap:wrap;padding:10px 0;border-bottom:1px solid var(--dsw-alias-border-l1);}
    .cmll-custom-stat-row:last-child{border-bottom:0;}
    .cmll-custom-stat-nums{display:flex;gap:14px;flex-wrap:wrap;font-size:11px;color:var(--dsw-alias-label-secondary);font-variant-numeric:tabular-nums;}
    .cmll-modal.wide{max-width:680px;max-height:calc(100% - 24px);overflow:auto;}
    .cmll-import-body{display:flex;flex-direction:column;gap:12px;margin-top:14px;}
    .cmll-field{display:flex;flex-direction:column;gap:5px;min-width:0;}
    .cmll-field label{font-size:11px;font-weight:600;color:var(--dsw-alias-label-secondary);}
    .cmll-textarea{width:100%;min-height:150px;resize:vertical;padding:10px 11px;border-radius:10px;
      border:1px solid var(--dsw-alias-border-l1);background:var(--cmll-fill-soft);color:var(--dsw-alias-label-primary);
      font:11.5px/1.55 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;}
    .cmll-textarea:focus{outline:none;border-color:var(--dsw-alias-brand-primary);box-shadow:0 0 0 3px color-mix(in srgb,var(--dsw-alias-brand-primary) 16%,transparent);}
    .cmll-import-upload-row{display:flex;align-items:center;gap:8px;flex-wrap:wrap;}
    .cmll-import-preview{padding:11px 12px;border-radius:12px;background:var(--cmll-fill-soft);border:1px solid var(--dsw-alias-border-l1);}
    .cmll-import-issues{margin-top:8px;padding:9px 11px;border-radius:10px;font-size:11px;line-height:1.6;max-height:118px;overflow:auto;}
    .cmll-import-issues.bad{background:color-mix(in srgb,var(--cmll-bad) 9%,transparent);border:1px solid color-mix(in srgb,var(--cmll-bad) 28%,transparent);}
    .cmll-import-issues.warn{background:color-mix(in srgb,var(--cmll-gold) 10%,transparent);border:1px solid color-mix(in srgb,var(--cmll-gold) 28%,transparent);}
    .cmll-import-sample{margin-top:9px;display:flex;flex-direction:column;gap:4px;}
    .cmll-import-row{display:flex;align-items:center;gap:8px;min-width:0;font-size:11px;}
    .cmll-import-name{font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:32%;}
    .cmll-import-row code{flex:1;min-width:0;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;color:var(--dsw-alias-label-secondary);
      white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
    .cmll-import-empty{margin-top:2px;padding:18px;border:1px dashed var(--dsw-alias-border-l2);border-radius:12px;text-align:center;
      color:var(--dsw-alias-label-secondary);font-size:12px;}
    .cmll-import-footer{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-top:2px;}
    .cmll-import-footer .cmll-btn{padding:8px 14px;}

    /* ---------- overlays / toasts / confetti ---------- */
    .cmll-overlay{position:absolute;inset:0;z-index:20;display:grid;place-items:center;padding:24px;
      background:color-mix(in srgb,var(--dsw-alias-bg-base) 68%,transparent);backdrop-filter:blur(16px);animation:cmll-fade .22s;}
    .cmll-modal{max-width:440px;width:100%;padding:24px;border-radius:20px;background:var(--dsw-alias-bg-layer-1);
      border:1px solid var(--dsw-alias-border-l1);box-shadow:0 30px 80px -30px rgba(2,8,23,.5);animation:cmll-pop .28s cubic-bezier(.22,1.2,.36,1);}
    .cmll-center{text-align:center;}
    .cmll-celebrate{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:30;}
    .cmll-confetti{position:absolute;top:-12px;width:8px;height:12px;border-radius:1.5px;opacity:0;animation:cmll-confetti-fall linear forwards;}
    .cmll-levelup{position:absolute;inset:0;z-index:40;display:grid;place-items:center;pointer-events:none;
      background:radial-gradient(circle,color-mix(in srgb,var(--dsw-alias-bg-base) 40%,transparent),transparent 55%);animation:cmll-fade .25s;}
    .cmll-levelup-inner{text-align:center;animation:cmll-levelburst .7s cubic-bezier(.22,1.3,.36,1);}
    .cmll-levelup-inner b{display:block;font-size:52px;font-weight:750;letter-spacing:-.03em;color:var(--dsw-alias-label-primary);}
    .cmll-levelup-inner span{font-weight:600;letter-spacing:.16em;text-transform:uppercase;font-size:11px;color:var(--dsw-alias-label-secondary);}
    .cmll-toasts{position:absolute;right:18px;bottom:18px;z-index:50;display:flex;flex-direction:column;gap:8px;align-items:flex-end;}
    .cmll-toast{display:flex;align-items:center;gap:8px;padding:10px 14px;border-radius:12px;font-size:12px;font-weight:500;
      background:var(--dsw-alias-bg-overlay);border:1px solid var(--dsw-alias-border-l1);box-shadow:0 12px 40px -18px rgba(2,8,23,.45);
      animation:cmll-toast-in .26s cubic-bezier(.22,1,.36,1);}
    .cmll-toast.good,.cmll-toast.bad{border-color:var(--dsw-alias-border-l1);}
    .cmll-footer{display:flex;gap:12px;align-items:center;flex-wrap:wrap;padding:12px 2px 0;color:var(--dsw-alias-label-secondary);font-size:10.5px;}
    .cmll-footer .cmll-key{margin-right:2px;}

    /* ---------- animations (kept, softened) ---------- */
    @keyframes cmll-bob{0%,100%{transform:translateY(0) rotate(-.3deg);}50%{transform:translateY(-7px) rotate(.3deg);}}
    @keyframes cmll-flicker{0%,100%{transform:scale(1) rotate(-1deg);}50%{transform:scale(1.08) rotate(2deg);}}
    @keyframes cmll-fade{from{opacity:0;}to{opacity:1;}}
    @keyframes cmll-slide-up{from{opacity:0;transform:translateY(8px);}to{opacity:1;transform:translateY(0);}}
    @keyframes cmll-pop{0%{transform:scale(.94);}60%{transform:scale(1.03);}100%{transform:scale(1);}}
    @keyframes cmll-case-pop{0%{transform:scale(.96) rotate(-1deg);}55%{transform:scale(1.02) rotate(.5deg);}100%{transform:scale(1) rotate(0);}}
    @keyframes cmll-combo-pop{0%{transform:scale(.7);opacity:0;}70%{transform:scale(1.08);opacity:1;}100%{transform:scale(1);}}
    @keyframes cmll-shake{0%,100%{transform:translateX(0);}20%{transform:translateX(-5px);}40%{transform:translateX(4px);}60%{transform:translateX(-2px);}80%{transform:translateX(1px);}}
    @keyframes cmll-blink{50%{opacity:.4;}}
    @keyframes cmll-feedback-rise{0%{opacity:0;transform:translate(-50%,-30%) scale(.7);}25%{opacity:1;transform:translate(-50%,-52%) scale(1.05);}100%{opacity:0;transform:translate(-50%,-110%) scale(.98);}}
    @keyframes cmll-confetti-fall{0%{opacity:0;transform:translate3d(0,-10px,0) rotate(0);}8%{opacity:1;}100%{opacity:1;transform:translate3d(var(--dx,0px),108vh,0) rotate(var(--rot,720deg));}}
    @keyframes cmll-levelburst{0%{transform:scale(.7);opacity:0;}55%{transform:scale(1.04);opacity:1;}100%{transform:scale(1);opacity:1;}}
    @keyframes cmll-toast-in{from{opacity:0;transform:translateY(6px);}to{opacity:1;transform:translateY(0);}}
    @keyframes cmll-rotate-hint{from{transform:rotate(0);}to{transform:rotate(360deg);}}

    /* ---------- responsive ---------- */
    @container (max-width:840px){
      .cmll-hero{grid-template-columns:1fr;padding:22px;}
      .cmll-hero-art{order:-1;min-height:160px;max-height:210px;overflow:hidden;}
      .cmll-stage{grid-template-columns:1fr;gap:16px;padding:18px;}
      .cmll-learn{grid-template-columns:1fr;gap:16px;padding:18px;}
      .cmll-stat-grid{grid-template-columns:repeat(2,minmax(0,1fr));}
      .cmll-activity{height:76px;}
    }
    @container (max-width:560px){
      .cmll-head{padding:12px 14px 8px;}
      .cmll-brand h1{font-size:14px;}
      .cmll-brand p{display:none;}
      .cmll-tabs{margin:10px 14px 0;max-width:calc(100% - 28px);}
      .cmll-tab{padding:6px 9px;font-size:11.5px;}
      .cmll-tab .cmll-tab-label{display:none;}
      .cmll-scroll{padding:14px 14px 26px;}
      .cmll-wrap{gap:14px;}
      .cmll-hero{padding:18px;}
      .cmll-hero h2{font-size:22px;}
      .cmll-hero-stats{margin:16px 0 18px;}
      .cmll-hero-stat{padding:0 12px;min-width:70px;}
      .cmll-hero-stat b{font-size:17px;}
      .cmll-options{grid-template-columns:1fr;}
      .cmll-timer-big{font-size:32px;}
      .cmll-solve-clock{font-size:44px;}
      .cmll-day{grid-template-columns:44px minmax(0,1fr);gap:12px;padding:12px 2px;}
      .cmll-day .cmll-day-status{grid-column:2;justify-self:start;}
      .cmll-day-no{width:38px;height:38px;font-size:12px;}
      .cmll-form{grid-template-columns:1fr;}
      .cmll-bar-row{grid-template-columns:42px minmax(0,1fr) 66px;gap:8px;}
      .cmll-xp{display:none;}
      .cmll-activity{grid-template-columns:repeat(7,minmax(0,1fr));}
      .cmll-stat{padding:12px;}
      .cmll-stat .cmll-stat-value{font-size:19px;}
    }
    @media (prefers-reduced-motion: reduce){
      .cmll *{animation-duration:.001ms!important;animation-iteration-count:1!important;transition-duration:.001ms!important;}
    }
    .cmll.reduce-motion *{animation-duration:.001ms!important;animation-iteration-count:1!important;transition-duration:.001ms!important;}

    /* ---------- execution drill & anchored Anki slots ---------- */
    .cmll-drill .cmll-drill-visual{flex:0 0 auto;width:min(240px,40%);}
    .cmll-drill-timer{display:flex;gap:20px;align-items:flex-end;margin-top:12px;}
    .cmll-drill-timer .cmll-timer-big{font-size:30px;}
    .cmll-drill-timer .cmll-timer-label{font-size:11px;color:var(--dsw-alias-label-secondary);margin-bottom:2px;}
    .cmll-train-bar{display:flex;flex-direction:column;gap:10px;padding:11px 14px;}
    .cmll-train-bar-drawer{display:flex;flex-direction:column;gap:9px;padding-top:10px;border-top:1px solid var(--dsw-alias-border-l1);}
    .cmll-slot-head{display:flex;flex-direction:column;justify-content:center;gap:6px;min-height:58px;}
    .cmll-slot-head h2{margin:0;font-size:20px;line-height:1.3;font-weight:650;letter-spacing:-.01em;}
    .cmll-slot-head .cmll-answer-head{min-height:26px;}
    .cmll-action-slot{display:flex;flex-direction:column;gap:10px;padding:13px 14px;border-radius:14px;min-height:84px;
      border:1px solid var(--dsw-alias-border-l1);background:var(--cmll-fill-soft);}
    .cmll-action-slot.is-solve{border-color:color-mix(in srgb,var(--dsw-alias-brand-primary) 38%,var(--dsw-alias-border-l1));
      background:color-mix(in srgb,var(--dsw-alias-brand-primary) 6%,var(--dsw-alias-bg-layer-2));}
    .cmll-slot-tag{font-size:10px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--dsw-alias-label-secondary);}
    .cmll-slot-tag.solve{color:var(--dsw-alias-brand-primary);}
    .cmll-slot-sub{display:flex;flex-direction:column;gap:8px;min-height:42px;}
    .cmll-cue-box{display:flex;align-items:flex-start;gap:8px;padding:8px 11px;border-radius:10px;
      background:var(--cmll-fill-soft);border:1px solid var(--dsw-alias-border-l1);font-size:12px;line-height:1.45;color:var(--dsw-alias-label-primary);}
    .cmll-cue-label{display:inline-flex;align-items:center;gap:4px;font-size:10.5px;font-weight:700;color:var(--dsw-alias-brand-primary);white-space:nowrap;margin-top:1px;}
    .cmll-mini-setup{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 10px;border-radius:8px;
      background:var(--cmll-fill-soft);font-size:11px;color:var(--dsw-alias-label-secondary);}
    .cmll-mini-setup code{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:11px;color:var(--dsw-alias-label-primary);word-break:break-word;}
    `;


    /* ---------- src/shared.js ---------- */
    /**
     * CMLL trainer — shared UI primitives.
     * Rendered as React elements; no dependency on Harness Client packages.
     */

    const ICON_PATHS = {
      cube: [
        'M12 2.6 21 7v10l-9 4.4L3 17V7l9-4.4Z',
        'M3 7l9 4.4L21 7',
        'M12 11.4V21.4',
      ],
      target: ['M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z', 'M12 7.5a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9Z', 'M12 11a1 1 0 1 0 0 2 1 1 0 0 0 0-2Z'],
      bolt: ['M13.2 2.5 5.6 13.2h4.9l-1.7 8.3 7.6-10.7h-4.9l1.7-8.3Z'],
      calendar: ['M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z', 'M8 3v4M16 3v4M4 9h16', 'M8 13h3M13 13h3M8 17h3'],
      chart: ['M4 20V10M10 20V4M16 20v-7M22 20H2'],
      gear: ['M12 8.6a3.4 3.4 0 1 0 0 6.8 3.4 3.4 0 0 0 0-6.8Z', 'M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-1.87-.34 1.7 1.7 0 0 0-1.03 1.56V21a2 2 0 1 1-4 0v-.09A1.7 1.7 0 0 0 8.9 19.3a1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-1.56-1.03H3a2 2 0 1 1 0-4h.09A1.7 1.7 0 0 0 4.7 8.9a1.7 1.7 0 0 0-.34-1.87l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1.03-1.56V3a2 2 0 1 1 4 0v.09A1.7 1.7 0 0 0 15.1 4.7a1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.7 1.7 0 0 0 19.4 9v.09a1.7 1.7 0 0 0 1.56 1.03H21a2 2 0 1 1 0 4h-.09A1.7 1.7 0 0 0 19.4 15Z'],
      play: ['M8 5.2v13.6L19 12 8 5.2Z'],
      pause: ['M8 5h3v14H8zM13 5h3v14h-3z'],
      check: ['M4.5 12.5l5 5 10-11'],
      copy: ['M9 9h9.5v11H9z', 'M6 15H4.5V4H13v2.5'],
      close: ['M6 6l12 12M18 6L6 18'],
      flame: ['M12 22c4.4 0 7-2.7 7-6.4 0-2.5-1.3-4.7-3-6.4-.4 1.4-1.2 2.4-2.3 3 .2-2.7-.9-6-3.4-8.2 0 3-1.1 4.6-2.6 6.4-1.2 1.4-1.7 3-1.7 5.2C6 19.3 8.6 22 12 22Z'],
      star: ['M12 3l2.7 5.7 6.3.9-4.6 4.4 1.1 6.2L12 17.3 6.5 20.2l1.1-6.2L3 9.6l6.3-.9L12 3Z'],
      clock: ['M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z', 'M12 7.5V12l3.2 2'],
      arrow: ['M5 12h14M13 6l6 6-6 6'],
      skip: ['M6 5l9 7-9 7V5Z', 'M18 5v14'],
      volume: ['M4 9v6h3.5L13 20V4L7.5 9H4Z', 'M16.5 8.5a5 5 0 0 1 0 7', 'M19 6a8.5 8.5 0 0 1 0 12'],
      download: ['M12 3v12M7 10l5 5 5-5', 'M4 20h16'],
      upload: ['M12 21V9M7 14l5-5 5 5', 'M4 4h16'],
      refresh: ['M20 11a8 8 0 1 0-2.3 5.7', 'M20 5v6h-6'],
      trophy: ['M8 4h8v5a4 4 0 0 1-8 0V4Z', 'M8 5H4.5v2A3.5 3.5 0 0 0 8 10.5M16 5h3.5v2A3.5 3.5 0 0 1 16 10.5', 'M12 13v4M8.5 21h7M10 17h4v4h-4z'],
      sparkles: ['M12 3l1.4 4.1L17.5 8.5l-4.1 1.4L12 14l-1.4-4.1L6.5 8.5l4.1-1.4L12 3Z', 'M18.5 14l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2Z', 'M5.5 14.5l.6 1.7 1.7.6-1.7.6-.6 1.7-.6-1.7-1.7-.6 1.7-.6.6-1.7Z'],
      keyboard: ['M4 6h16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Z', 'M6 10h.01M9 10h.01M12 10h.01M15 10h.01M18 10h.01M7 14h10'],
      shuffle: ['M3 7h4l3 5 3 5h5', 'M3 17h4l3-5 3-5h5', 'M18 3l3 4-3 4M18 13l3 4-3 4'],
      info: ['M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z', 'M12 11v6M12 7.5h.01'],
      moon: ['M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z'],
      dot: ['M12 10.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Z'],
    };

    function Icon(props) {
      const name = props.name || 'cube';
      const size = props.size || 18;
      const paths = ICON_PATHS[name] || ICON_PATHS.cube;
      const filled = name === 'play' || name === 'pause' || name === 'flame' || name === 'star' || name === 'bolt' || name === 'skip' || name === 'trophy';
      return React.createElement(
        'svg',
        {
          width: size,
          height: size,
          viewBox: '0 0 24 24',
          fill: filled ? 'currentColor' : 'none',
          stroke: 'currentColor',
          strokeWidth: filled ? 0 : 1.8,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
          'aria-hidden': true,
          style: { display: 'block', flex: '0 0 auto' },
        },
        paths.map((d, i) => React.createElement('path', { key: i, d })),
      );
    }

    function Btn(props) {
      const variant = props.variant ? ` ${props.variant}` : '';
      const size = props.big ? ' big' : '';
      const cls = `cmll-btn${variant}${size}${props.className ? ` ${props.className}` : ''}`;
      const rest = Object.assign({}, props);
      delete rest.variant;
      delete rest.big;
      delete rest.icon;
      delete rest.className;
      delete rest.children;
      return React.createElement(
        'button',
        Object.assign({ type: 'button', className: cls }, rest),
        props.icon ? Icon({ name: props.icon, size: props.iconSize || 16 }) : null,
        props.children,
      );
    }

    function Chip(props) {
      const cls = `cmll-chip${props.tone ? ` ${props.tone}` : ''}`;
      return React.createElement('span', { className: cls, title: props.title },
        props.icon ? Icon({ name: props.icon, size: 13 }) : null,
        props.children);
    }

    /** Resolved sticker palette for the current settings. */
    function paletteOf(store) {
      return CMLLCore.paletteFromSettings(store && store.settings);
    }

    /** Copy text to the clipboard with a legacy fallback; resolves to a boolean. */
    function copyText(text) {
      const fallback = () => {
        try {
          const area = document.createElement('textarea');
          area.value = text;
          area.setAttribute('readonly', '');
          area.style.position = 'fixed';
          area.style.opacity = '0';
          document.body.appendChild(area);
          area.select();
          const ok = document.execCommand('copy');
          document.body.removeChild(area);
          return !!ok;
        } catch (error) {
          return false;
        }
      };
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          return navigator.clipboard.writeText(text).then(() => true).catch(() => fallback());
        }
      } catch (error) {
        /* fall through */
      }
      return Promise.resolve(fallback());
    }

    /**
     * Small case illustration.
     * Views:
     *  - `net`  folded top view (U face + the four top side rows)
     *  - `3d`   real cube with perspective; drag to orbit, double-click to reset
     *  - `iso`  legacy pseudo-3D (kept for tests)
     */
    function CaseSvg(props) {
      const corner = props.corner;
      const facelets = props.facelets;
      const faceletKey = typeof facelets === 'string' ? facelets : (Array.isArray(facelets) ? facelets.join('') : '');
      const hasFacelets = faceletKey.length === 54;
      const view = props.view || '3d';
      const palette = props.palette || 'anki';
      const auf = props.auf || 0;
      const interactive = view === '3d' && props.interactive !== false;
      const defaultYaw = typeof props.yaw === 'number' ? props.yaw : -0.55;
      const defaultPitch = typeof props.pitch === 'number' ? props.pitch : 0.5;
      const [orbit, setOrbit] = React.useState(null);
      const [dragging, setDragging] = React.useState(false);
      const dragRef = React.useRef(null);
      const uid = React.useRef(null);
      if (uid.current == null) uid.current = `cmllg${Math.random().toString(36).slice(2, 9)}`;
      const yaw = orbit ? orbit.yaw : defaultYaw;
      const pitch = orbit ? orbit.pitch : defaultPitch;
      const permKey = corner && corner.perm ? corner.perm.join(',') : '';
      const twistKey = corner && corner.twist ? corner.twist.join(',') : '';
      const paletteKey = CMLLCore.paletteKey(palette);
      const layout = React.useMemo(
        () => (hasFacelets
          ? CMLLCore.faceletCaseView(faceletKey, view, palette, { yaw, pitch })
          : CMLLCore.caseView(corner, view, palette, { yaw, pitch })),
        [hasFacelets, faceletKey, permKey, twistKey, view, paletteKey, yaw, pitch],
      );

      React.useEffect(() => {
        if (!props.autoRotate || view !== '3d' || dragging) return undefined;
        let raf = 0;
        let last = 0;
        const loop = (time) => {
          if (time - last > 45) {
            last = time;
            setOrbit((previous) => {
              const base = previous || { yaw: defaultYaw, pitch: defaultPitch };
              return { yaw: base.yaw + 0.0055, pitch: base.pitch };
            });
          }
          raf = requestAnimationFrame(loop);
        };
        raf = requestAnimationFrame(loop);
        return () => cancelAnimationFrame(raf);
      }, [props.autoRotate, view, dragging, defaultYaw, defaultPitch]);

      const onPointerDown = (event) => {
        if (!interactive) return;
        try { event.currentTarget.setPointerCapture(event.pointerId); } catch (error) { /* ignore */ }
        dragRef.current = { x: event.clientX, y: event.clientY, yaw, pitch };
        setDragging(true);
      };
      const onPointerMove = (event) => {
        if (!interactive || !dragRef.current) return;
        const dx = event.clientX - dragRef.current.x;
        const dy = event.clientY - dragRef.current.y;
        setOrbit({
          yaw: dragRef.current.yaw + dx * 0.012,
          pitch: CMLLCore.clamp(dragRef.current.pitch + dy * 0.01, -1.25, 1.25),
        });
      };
      const endDrag = (event) => {
        if (!interactive || !dragRef.current) return;
        dragRef.current = null;
        setDragging(false);
        try { event.currentTarget.releasePointerCapture(event.pointerId); } catch (error) { /* ignore */ }
      };
      const resetView = () => setOrbit(null);

      if (!(hasFacelets || corner) || !layout) return null;
      const children = [];
      if (layout.kind === 'cube3d') {
        layout.baseFaces.forEach((face) => {
          children.push(React.createElement('polygon', {
            key: face.key,
            points: face.points,
            fill: face.fill,
            stroke: 'none',
          }));
        });
        layout.stickers.forEach((sticker) => {
          children.push(React.createElement('polygon', {
            key: sticker.key,
            points: sticker.points,
            fill: sticker.fill,
            stroke: 'none',
            strokeLinejoin: 'round',
          }));
        });
      } else if (layout.kind === 'facelet-net') {
        layout.cells.forEach((cell, index) => {
          children.push(React.createElement('rect', {
            key: `fc${index}`,
            x: cell.x,
            y: cell.y,
            width: cell.w,
            height: cell.h,
            rx: cell.rx || 0,
            fill: cell.fill,
            stroke: CMLLCore.STICKER_STROKE,
            strokeWidth: 2.2,
            strokeLinejoin: 'round',
          }));
        });
      } else if (layout.cells) {
        layout.cells.forEach((cell, index) => {
          const unknown = cell.kind !== 'corner';
          children.push(React.createElement('rect', {
            key: `c${index}`,
            x: cell.x,
            y: cell.y,
            width: cell.w,
            height: cell.h,
            rx: 0,
            fill: cell.color,
            stroke: CMLLCore.STICKER_STROKE,
            strokeWidth: 2.4,
            opacity: unknown ? 0.92 : 1,
          }));
        });
      } else if (layout.polys) {
        layout.polys.forEach((poly, index) => {
          children.push(React.createElement('polygon', {
            key: `p${index}`,
            points: poly.points.map((point) => `${point[0].toFixed(1)},${point[1].toFixed(1)}`).join(' '),
            fill: poly.fill,
            stroke: CMLLCore.STICKER_STROKE,
            strokeWidth: 2.2,
            strokeLinejoin: 'round',
            opacity: poly.opacity == null ? 1 : poly.opacity,
          }));
        });
        if (layout.outline) {
          children.push(React.createElement('polygon', {
            key: 'outline',
            points: layout.outline,
            fill: 'none',
            stroke: CMLLCore.STICKER_STROKE,
            strokeWidth: 4,
            strokeLinejoin: 'round',
            opacity: 0.9,
          }));
        }
      }
      if (auf && view !== '3d') {
        children.push(React.createElement('g', {
          key: 'auf',
          className: 'cmll-auf-hint',
          style: { transformOrigin: view === 'net' ? '160px 160px' : '160px 100px', animation: 'cmll-rotate-hint 2.6s linear infinite' },
        }, React.createElement('path', {
          d: view === 'net'
            ? 'M160 34a126 126 0 0 1 86 35'
            : 'M160 20a118 118 0 0 1 78 31',
          fill: 'none',
          stroke: '#ff9500',
          strokeWidth: 4,
          strokeLinecap: 'round',
          strokeDasharray: '3 9',
        })));
      }
      const svgProps = {
        viewBox: layout.viewBox || '0 0 320 320',
        className: `cmll-case-svg cmll-case-${view}${props.className ? ` ${props.className}` : ''}${dragging ? ' is-dragging' : ''}`,
        role: 'img',
        'aria-label': props.label || 'case',
      };
      if (interactive) {
        svgProps.onPointerDown = onPointerDown;
        svgProps.onPointerMove = onPointerMove;
        svgProps.onPointerUp = endDrag;
        svgProps.onPointerCancel = endDrag;
        svgProps.onDoubleClick = resetView;
        svgProps.style = { touchAction: 'none', cursor: dragging ? 'grabbing' : 'grab' };
      }
      return React.createElement('svg', svgProps,
        view !== '3d' ? React.createElement('defs', null,
          React.createElement('linearGradient', { id: `${uid.current}-sheen`, x1: '0', y1: '0', x2: '1', y2: '1' },
            React.createElement('stop', { offset: '0', stopColor: '#fff', stopOpacity: '0.22' }),
            React.createElement('stop', { offset: '0.55', stopColor: '#fff', stopOpacity: '0' }),
            React.createElement('stop', { offset: '1', stopColor: '#fff', stopOpacity: '0.12' }))) : null,
        children);
    }

    /** One-line scramble with a copy button (variants: default | 'slot' | 'mini'). */
    function ScrambleHint(props) {
      const scramble = CMLLCore.simplifyAlgText(props.scramble || '');
      const tokens = scramble.split(/\s+/).filter(Boolean);
      const [copied, setCopied] = React.useState(false);
      const onCopy = () => {
        copyText(scramble).then((ok) => {
          if (!ok) return;
          setCopied(true);
          if (props.onCopied) props.onCopied();
          setTimeout(() => setCopied(false), 1600);
        });
      };
      const copyBtn = React.createElement('button', {
        type: 'button',
        className: 'cmll-scramble-copy' + (copied ? ' copied' : ''),
        onClick: onCopy,
        title: props.copyLabel || 'Copy',
      }, Icon({ name: copied ? 'check' : 'copy', size: 13 }), props.copyLabel || 'Copy');

      if (props.variant === 'mini') {
        return React.createElement('div', { className: 'cmll-mini-setup' },
          React.createElement('span', { style: { minWidth: 0, display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' } },
            React.createElement('span', null, props.label || 'Scramble'),
            React.createElement('code', null, scramble)),
          copyBtn);
      }

      return React.createElement('div', { className: 'cmll-scramble' + (props.variant === 'slot' ? ' is-slot' : '') },
        React.createElement('div', { className: 'cmll-scramble-head' },
          React.createElement('span', { className: 'cmll-scramble-label' }, props.label || 'Scramble'),
          copyBtn),
        React.createElement('div', { className: 'cmll-scramble-tokens' },
          tokens.map((token, index) => React.createElement('span', { key: index, className: 'cmll-scramble-move' }, token))));
    }

    /** Circular progress ring. */
    function Ring(props) {
      const size = props.size || 92;
      const stroke = props.stroke || 8;
      const pct = CMLLCore.clamp(props.pct || 0, 0, 100);
      const r = (size - stroke) / 2;
      const c = 2 * Math.PI * r;
      const offset = c - (pct / 100) * c;
      return React.createElement('div', {
        className: 'cmll-ring',
        style: { width: size, height: size, color: props.color || 'var(--dsw-alias-brand-primary)' },
      },
      React.createElement('svg', { width: size, height: size, viewBox: `0 0 ${size} ${size}`, 'aria-hidden': true },
        React.createElement('circle', { cx: size / 2, cy: size / 2, r, fill: 'none', stroke: 'var(--dsw-alias-bg-layer-2)', strokeWidth: stroke }),
        React.createElement('circle', {
          cx: size / 2,
          cy: size / 2,
          r,
          fill: 'none',
          stroke: 'currentColor',
          strokeWidth: stroke,
          strokeLinecap: 'round',
          strokeDasharray: `${c} ${c}`,
          strokeDashoffset: offset,
        })),
      React.createElement('div', { className: 'cmll-ring-val' }, props.children));
    }

    function Confetti(props) {
      const run = props.run || 0;
      const count = props.count || 52;
      const pieces = React.useMemo(() => {
        const colors = ['#0071e3', '#34c759', '#ff9500', '#af52de', '#ff2d55', '#5ac8fa', '#ffcc00'];
        const out = [];
        for (let i = 0; i < count; i += 1) {
          out.push({
            left: `${Math.round(Math.random() * 100)}%`,
            delay: `${(Math.random() * 0.5).toFixed(2)}s`,
            duration: `${(1.6 + Math.random() * 1.8).toFixed(2)}s`,
            dx: `${Math.round((Math.random() - 0.5) * 220)}px`,
            rot: `${Math.round(Math.random() * 900 - 450)}deg`,
            color: colors[i % colors.length],
            width: `${6 + Math.round(Math.random() * 6)}px`,
            height: `${9 + Math.round(Math.random() * 9)}px`,
          });
        }
        return out;
      }, [run, count]);
      if (!run) return null;
      return React.createElement('div', { className: 'cmll-celebrate', key: run, 'aria-hidden': true },
        pieces.map((p, i) => React.createElement('i', {
          key: i,
          className: 'cmll-confetti',
          style: {
            left: p.left,
            width: p.width,
            height: p.height,
            background: p.color,
            animationDelay: p.delay,
            animationDuration: p.duration,
            '--dx': p.dx,
            '--rot': p.rot,
          },
        })));
    }

    /** WebAudio bleeps; created lazily on the first user interaction. */
    function useSound(enabled) {
      const ref = React.useRef(null);
      const play = React.useCallback((kind) => {
        if (!enabled) return;
        try {
          const Ctor = window.AudioContext || window.webkitAudioContext;
          if (!Ctor) return;
          if (!ref.current) ref.current = new Ctor();
          const ac = ref.current;
          if (ac.state === 'suspended') ac.resume();
          const now = ac.currentTime;
          const schedule = (freqs, type, dur, gainValue, spread) => {
            freqs.forEach((f, i) => {
              const osc = ac.createOscillator();
              const gain = ac.createGain();
              osc.type = type || 'sine';
              osc.frequency.setValueAtTime(f, now + i * spread);
              gain.gain.setValueAtTime(0.0001, now + i * spread);
              gain.gain.exponentialRampToValueAtTime(gainValue || 0.08, now + i * spread + 0.012);
              gain.gain.exponentialRampToValueAtTime(0.0001, now + i * spread + dur);
              osc.connect(gain).connect(ac.destination);
              osc.start(now + i * spread);
              osc.stop(now + i * spread + dur + 0.02);
            });
          };
          if (kind === 'correct') schedule([880, 1318], 'sine', 0.12, 0.07, 0.055);
          else if (kind === 'wrong') schedule([196, 164], 'sawtooth', 0.16, 0.045, 0.06);
          else if (kind === 'combo') schedule([988, 1244, 1568], 'triangle', 0.1, 0.05, 0.045);
          else if (kind === 'level') schedule([523, 659, 784, 1046], 'sine', 0.2, 0.09, 0.1);
          else if (kind === 'done') schedule([523, 659, 784, 1046, 1318], 'sine', 0.28, 0.08, 0.09);
          else if (kind === 'tick') schedule([1200], 'square', 0.04, 0.03, 0);
        } catch (e) {
          /* audio is optional */
        }
      }, [enabled]);
      React.useEffect(() => () => {
        if (ref.current) {
          try { ref.current.close(); } catch (e) { /* ignore */ }
          ref.current = null;
        }
      }, []);
      return play;
    }

    /** Redraw clock: returns Date.now() at ~10 fps while active. */
    function useTicker(active, fps) {
      const [now, setNow] = React.useState(() => Date.now());
      React.useEffect(() => {
        if (!active) return undefined;
        let raf = 0;
        let last = 0;
        const minDelta = 1000 / (fps || 10);
        const loop = () => {
          const t = Date.now();
          if (t - last >= minDelta) {
            last = t;
            setNow(t);
          }
          raf = requestAnimationFrame(loop);
        };
        raf = requestAnimationFrame(loop);
        return () => cancelAnimationFrame(raf);
      }, [active, fps]);
      return now;
    }

    function Modal(props) {
      React.useEffect(() => {
        const onKey = (e) => {
          if (e.key === 'Escape' && props.onClose) {
            e.stopPropagation();
            props.onClose();
          }
        };
        document.addEventListener('keydown', onKey, true);
        return () => document.removeEventListener('keydown', onKey, true);
      }, [props.onClose]);
      return React.createElement('div', {
        className: 'cmll-overlay',
        onMouseDown: (e) => { if (e.target === e.currentTarget && props.onClose) props.onClose(); },
        role: 'dialog',
        'aria-modal': 'true',
      }, React.createElement('div', { className: 'cmll-modal' + (props.className ? ` ${props.className}` : '') }, props.children));
    }

    function Switch(props) {
      return React.createElement('button', {
        type: 'button',
        role: 'switch',
        'aria-checked': props.checked ? 'true' : 'false',
        'aria-label': props.label,
        className: 'cmll-switch',
        onClick: () => props.onChange(!props.checked),
      });
    }

    function Seg(props) {
      return React.createElement('div', { className: 'cmll-seg', role: 'tablist' },
        (props.options || []).map((opt) => React.createElement('button', {
          key: opt.value,
          type: 'button',
          role: 'tab',
          'aria-selected': props.value === opt.value,
          className: props.value === opt.value ? 'on' : '',
          onClick: () => props.onChange(opt.value),
        }, opt.label)));
    }

    /** Compact flat / 3D view switch used on training cards. */
    function ViewSwitch(props) {
      const settings = props.settings || {};
      const change = (value) => {
        if (!props.setStore) return;
        props.setStore((prev) => Object.assign({}, prev, {
          settings: Object.assign({}, prev.settings, { view: value }),
        }));
      };
      return React.createElement(Seg, {
        value: settings.view === 'net' ? 'net' : '3d',
        onChange: change,
        options: [
          { value: 'net', label: props.t('view.net') },
          { value: '3d', label: props.t('view.cube3d') },
        ],
      });
    }

    function GroupBadge(props) {
      const group = CMLLCore.GROUP_BY_KEY[props.group];
      return React.createElement('span', {
        className: 'cmll-group-tag',
        style: { borderColor: group ? `${group.color}66` : undefined },
        title: props.title,
      },
      React.createElement('i', { className: 'cmll-group-dot', style: { background: group ? group.color : '#94a3b8' } }),
      props.group);
    }

    function AlgMoves(props) {
      const chunks = CMLLCore.algChunks(props.alg || '');
      const aufPrefix = props.auf ? CMLLCore.aufLabel(props.auf) : '';
      return React.createElement('div', { className: 'cmll-alg' },
        aufPrefix
          ? React.createElement('span', { className: 'cmll-alg-chunk is-auf' },
            React.createElement('span', { className: 'cmll-chunk-tag' }, 'AUF'),
            React.createElement('span', { className: 'cmll-chunk-moves' },
              React.createElement('span', { className: 'cmll-move' }, aufPrefix)))
          : null,
        chunks.map((chunk, cIdx) => React.createElement('span', {
          key: cIdx,
          className: 'cmll-alg-chunk' + (chunk.label ? ' is-trigger' : ''),
        },
        chunk.label ? React.createElement('span', { className: 'cmll-chunk-tag' }, chunk.label) : null,
        React.createElement('span', { className: 'cmll-chunk-moves' },
          chunk.tokens.map((m, i) => React.createElement('span', {
            key: i,
            className: `cmll-move${m.indexOf("'") >= 0 ? ' prime' : ''}${/2/.test(m) ? ' two' : ''}`,
          }, m))))));
    }

    function CaseCue(props) {
      const { caseObj, showHints, t } = props;
      if (showHints === false || !caseObj || !caseObj.name || caseObj.custom) return null;
      const key = `cue.${caseObj.name}`;
      const text = t(key);
      if (!text || text === key) return null;
      return React.createElement('div', { className: 'cmll-cue-box' },
        React.createElement('span', { className: 'cmll-cue-label' }, Icon({ name: 'sparkles', size: 13 }), t('train.cueLabel')),
        React.createElement('span', null, text));
    }

    function Toasts(props) {
      const items = props.items || [];
      return React.createElement('div', { className: 'cmll-toasts', 'aria-live': 'polite' },
        items.map((toast) => React.createElement('div', {
          key: toast.id,
          className: `cmll-toast${toast.tone ? ` ${toast.tone}` : ''}`,
        }, toast.icon ? Icon({ name: toast.icon, size: 14 }) : null, toast.text)));
    }

    function EmptyState(props) {
      return React.createElement('div', { className: 'cmll-empty' },
        props.icon ? React.createElement('div', { style: { display: 'grid', placeItems: 'center', marginBottom: 8, opacity: 0.6 } }, Icon({ name: props.icon, size: 30 })) : null,
        React.createElement('div', { style: { fontWeight: 700, marginBottom: 3 } }, props.title || ''),
        props.children);
    }

    /** A case-tile used in roadmap / queue views. */
    function CaseTile(props) {
      const status = props.status || 'unseen';
      return React.createElement('span', {
        className: `cmll-case-dot${status === 'learning' ? ' learning' : status === 'mastered' ? ' mastered' : ''}`,
        title: props.title || props.label,
      }, props.label);
    }

    function cornerOf(caseObj) {
      return { perm: caseObj.cornerPerm, twist: caseObj.cornerTwist };
    }

    function caseGroupLabel(caseObj) {
      if (!caseObj) return '';
      if (caseObj.custom) {
        return caseObj.group && caseObj.group !== caseObj.setName ? `${caseObj.setName} · ${caseObj.group}` : caseObj.setName;
      }
      return caseObj.group;
    }

    function formatDueText(dueAt, t, now) {
      const info = CMLLCore.dueInterval(dueAt, now);
      if (info.unit === 'now') return t('due.now');
      return t(`due.${info.unit}`).replace('{n}', String(info.value));
    }


    /* ---------- src/tabs-train.js ---------- */
    /**
     * CMLL trainer — "自由训练" tab: Anki-style adaptive learn + spaced review.
     */

    function schemeLabel(settings, t) {
      if (settings && settings.palette === 'custom') return t('settings.paletteCustom');
      if (settings && settings.palette === 'standard') return t('settings.paletteStandard');
      return t('settings.paletteAnki');
    }

    function reasonBadgeInfo(reason, t) {
      if (reason === 'new') return { label: t('train.reasonNew'), cls: 'cmll-badge-soft brand' };
      if (reason === 'relearn') return { label: t('train.reasonRelearn'), cls: 'cmll-badge-soft bad' };
      if (reason === 'due') return { label: t('train.reasonDue'), cls: 'cmll-badge-soft warn' };
      if (reason === 'consolidate') return { label: t('train.reasonConsolidate'), cls: 'cmll-badge-soft good' };
      if (reason === 'manual') return { label: t('train.reasonManual'), cls: 'cmll-badge-soft' };
      return { label: t('train.reasonPractice'), cls: 'cmll-badge-soft' };
    }

    function TrainTopBar(props) {
      const {
        store, setStore, summary, casesById, t,
        mode, poolMode, pickMode, view,
        showOptions, onToggleOptions, onToggleAuf,
        onChangeMode, onChangePool, onChangePickMode, onChangeView,
        onAction, actionLabel, actionIcon, actionPrimary,
      } = props;
      const settings = store.settings;
      const customSets = store.customSets || [];
      const toggleGroup = (key) => {
        const has = settings.groups.indexOf(key) >= 0;
        const next = has
          ? settings.groups.filter((g) => g !== key)
          : settings.groups.concat(key);
        setStore((prev) => Object.assign({}, prev, { settings: Object.assign({}, prev.settings, { groups: next }) }));
      };
      const groupButtons = CMLLCore.GROUPS.map((group) => h('button', {
        key: group.key,
        type: 'button',
        className: 'cmll-group-toggle' + (settings.groups.indexOf(group.key) >= 0 ? ' on' : ''),
        onClick: () => toggleGroup(group.key),
        title: t('group.' + group.key + '.hint'),
      }, group.key));

      const nextLearnCase = summary && summary.nextLearnId ? casesById[summary.nextLearnId] : null;
      const queueChips = summary ? [
        Chip({ icon: 'cube', children: `${t('train.queueLearned')} ${summary.learned}/${summary.total}` }),
        summary.due > 0 ? Chip({ tone: 'gold', icon: 'clock', children: `${t('train.queueDue')} ${summary.due}` }) : null,
        summary.wrong > 0 ? Chip({ icon: 'flame', children: `${t('train.wrongPool')} ${summary.wrong}` }) : null,
        nextLearnCase
          ? Chip({ icon: 'sparkles', children: `${t('train.nextLearn')}: ${nextLearnCase.name}` })
          : (summary.total > 0 ? Chip({ icon: 'check', children: t('train.allUnlocked') }) : null),
      ] : [];

      const hasCustomFilter = settings.groups.length < CMLLCore.GROUPS.length || customSets.length > 0 || settings.auf || mode !== 'exec';

      return h('section', { className: 'cmll-card flat cmll-train-bar' },
        h('div', { className: 'cmll-row wrap', style: { gap: 8 } },
          h('div', { className: 'cmll-row wrap', style: { gap: 6 } }, queueChips),
          h('span', { className: 'cmll-grow' }),
          h(Seg, {
            value: poolMode,
            onChange: onChangePool,
            options: [
              { value: 'auto', label: t('train.poolAuto') },
              { value: 'learned', label: t('train.poolLearned') },
              { value: 'all', label: t('train.poolAll') },
            ],
          }),
          h(Seg, {
            value: view,
            onChange: onChangeView,
            options: [{ value: 'net', label: t('view.net') }, { value: '3d', label: t('view.cube3d') }],
          }),
          h(Btn, {
            variant: actionPrimary ? 'primary' : 'ghost',
            icon: actionIcon,
            onClick: onAction,
          }, actionLabel),
          h(Btn, {
            variant: showOptions || hasCustomFilter ? 'secondary' : 'ghost',
            icon: 'gear',
            onClick: onToggleOptions,
            title: t('train.filterToggle'),
          }, t('train.filterToggle'))),
        showOptions
          ? h('div', { className: 'cmll-train-bar-drawer' },
            h('div', { className: 'cmll-row wrap', style: { gap: 8 } },
              h('span', { className: 'cmll-kicker' }, t('train.groups')),
              h('div', { className: 'cmll-group-grid' }, groupButtons),
              h('span', { className: 'cmll-grow' }),
              h(Btn, {
                variant: settings.auf ? 'secondary' : 'ghost',
                icon: 'shuffle',
                onClick: onToggleAuf,
              }, `AUF ${settings.auf ? 'ON' : 'OFF'}`),
              h('span', { className: 'cmll-small cmll-muted' }, schemeLabel(settings, t))),
            customSets.length
              ? h('div', { className: 'cmll-row wrap', style: { gap: 8 } },
                h('span', { className: 'cmll-kicker' }, t('train.customSets')),
                h('div', { className: 'cmll-group-grid' },
                  customSets.map((set) => h('button', {
                    key: set.id,
                    type: 'button',
                    className: 'cmll-group-toggle' + (set.enabled !== false ? ' on' : ''),
                    title: set.description || set.name,
                    onClick: () => setStore((prev) => CMLLCore.setCustomSetEnabled(prev, set.id, set.enabled === false)),
                  }, `${set.name} · ${set.cases.length}`))))
              : null,
            h('div', { className: 'cmll-row wrap', style: { gap: 8 } },
              h('span', { className: 'cmll-kicker' }, t('train.modeLabel')),
              h(Seg, {
                value: mode,
                onChange: onChangeMode,
                options: [
                  { value: 'exec', label: t('train.modeExec') },
                  { value: 'self', label: t('train.modeSelf') },
                  { value: 'choice', label: t('train.modeChoice') },
                ],
              }),
              poolMode !== 'auto'
                ? h(Seg, {
                  value: pickMode,
                  onChange: onChangePickMode,
                  options: [{ value: 'smart', label: t('train.pickSmart') }, { value: 'random', label: t('train.pickRandom') }],
                })
                : null,
              h('span', { className: 'cmll-tiny cmll-muted' },
                poolMode === 'auto'
                  ? t('train.autoHint')
                  : (pickMode === 'smart' ? t('train.smartHint') : t('train.randomHint')))))
          : null);
    }

    function TrainStage(props) {
      const { store, casesById, question, t, mode, palette, view, onAnswer, onReveal, onNext, onGrade, recogMs } = props;
      const q = question;
      const caseObj = q ? casesById[q.caseId] : null;
      const isCustom = !!(caseObj && caseObj.custom);
      const shade = React.useMemo(
        () => (q && caseObj && !isCustom ? CMLLCore.aufCorner(cornerOf(caseObj), q.auf || 0) : null),
        [caseObj, isCustom, q ? q.auf : 0],
      );

      if (!q || !caseObj) {
        return h('section', { className: 'cmll-card cmll-center', style: { padding: 40 } },
          h(EmptyState, { icon: 'shuffle', title: t('train.emptyTitle') },
            h('div', { className: 'cmll-small cmll-muted', style: { marginBottom: 12 } }, t('train.emptyBody')),
            h(Btn, { variant: 'primary', icon: 'play', onClick: props.onStart }, t('train.start'))));
      }

      const combo = props.combo || 0;
      const comboBadge = combo >= 2 ? h('div', { className: 'cmll-combo' }, Icon({ name: 'flame', size: 14 }), `x${combo}`) : null;
      const badge = reasonBadgeInfo(q.reason, t);
      const caseBox = h('div', { className: 'cmll-case-box' + (q.revealed ? ' reveal' : '') },
        comboBadge,
        h(CaseSvg, {
          corner: shade,
          facelets: isCustom ? caseObj.facelets : undefined,
          view,
          palette,
          auf: isCustom ? 0 : q.auf,
          label: isCustom ? caseObj.name : 'case',
        }));
      const viewHint = view === '3d'
        ? h('div', { className: 'cmll-tiny cmll-muted cmll-center' }, t('view.dragHint'))
        : null;

      const promptBlock = h('div', { className: 'cmll-row' },
        h('div', { className: 'cmll-grow' },
          h('div', { className: 'cmll-row', style: { gap: 6, marginBottom: 2 } },
            h('span', { className: 'cmll-kicker' }, mode === 'choice' ? t('train.choiceKicker') : t('train.selfKicker')),
            h('span', { className: badge.cls }, badge.label)),
          h('div', { className: 'cmll-small cmll-muted' }, mode === 'choice' ? t('train.choicePrompt') : t('train.selfPrompt'))),
        h('span', { className: 'cmll-badge-soft' }, `${props.stats.asked + (q.graded ? 0 : 1)}`));

      const timerBlock = h('div', { className: 'cmll-timer-row' },
        h('div', null,
          h('div', { className: 'cmll-timer-label' }, t('q.recognition')),
          h('div', { className: 'cmll-timer-big cmll-num' + (!q.graded && !q.revealed && recogMs > CMLLCore.RECOG_TARGET_MS ? ' over' : '') }, ((q.graded ? q.graded.recogMs : recogMs) / 1000).toFixed(2), h('small', null, 's'))),
        q.revealed ? null : h('div', { className: 'cmll-small cmll-muted' }, mode === 'choice' ? t('q.hint') : t('train.selfHint')));

      const optionButtons = mode === 'choice' && !q.graded
        ? q.options.map((id, index) => {
          const optionCase = casesById[id];
          return h('button', {
            key: `${id}-${index}`,
            type: 'button',
            className: 'cmll-option',
            onClick: () => onAnswer(id),
          },
          h('span', { className: 'cmll-opt-key' }, String(index + 1)),
          h('span', { className: 'cmll-opt-name' }, optionCase ? optionCase.name : id),
          h('span', { className: 'cmll-opt-group' }, optionCase ? optionCase.group : ''));
        })
        : null;
      const optionsBlock = optionButtons ? h('div', { className: 'cmll-options' }, optionButtons) : null;

      const selfRevealBlock = mode === 'self' && !q.revealed
        ? h('div', { className: 'cmll-center', style: { padding: '10px 0' } },
          h(Btn, { variant: 'primary big', icon: 'play', onClick: onReveal }, t('train.reveal'), h('span', { className: 'cmll-key' }, 'Space')))
        : null;

      let revealBlock = null;
      if (q.revealed) {
        const head = h('div', { className: 'cmll-answer-head' },
          Icon({ name: q.graded && !q.graded.correct ? 'close' : 'check', size: 18 }),
          h('span', { className: 'cmll-answer-name' }, caseObj.name),
          h('span', { className: 'cmll-badge-soft' }, caseGroupLabel(caseObj)),
          q.auf
            ? h('span', { className: 'cmll-answer-auf' }, `AUF ${CMLLCore.aufLabel(q.auf)}`)
            : (isCustom ? null : h('span', { className: 'cmll-badge-soft good' }, t('auf.none'))),
          h('span', { className: 'cmll-grow' }),
          q.graded && q.graded.slow ? h('span', { className: 'cmll-badge-soft warn' }, t('q.slowBadge')) : null,
          q.graded
            ? h('span', { className: 'cmll-badge-soft' + (q.graded.correct ? ' good' : q.graded.grade === 'hard' ? ' warn' : ' bad') },
              q.graded.correct ? t('q.correct') : q.graded.grade === 'hard' ? t('drill.stuck') : t('q.wrong'))
            : null);

        const selfGradeRow = mode === 'self' && !q.graded
          ? h('div', { className: 'cmll-row wrap', style: { marginTop: 4 } },
            h('span', { className: 'cmll-small cmll-muted' }, t('train.gradePrompt')),
            h(Btn, { variant: 'bad', icon: 'close', onClick: () => onGrade('wrong') }, t('drill.wrong'), h('span', { className: 'cmll-key' }, '1')),
            h(Btn, { variant: 'ghost', icon: 'pause', onClick: () => onGrade('hard') }, t('drill.stuck'), h('span', { className: 'cmll-key' }, '2')),
            h(Btn, { variant: 'good', icon: 'check', onClick: () => onGrade('good') }, t('drill.correct'), h('span', { className: 'cmll-key' }, '3')))
          : null;

        const dueInfo = q.graded && q.graded.dueAt
          ? `${t('train.nextReview')}: ${formatDueText(q.graded.dueAt, t, q.graded.at)}`
          : null;

        const nextRow = h('div', { className: 'cmll-row wrap', style: { marginTop: 6 } },
          q.graded
            ? h('span', { className: 'cmll-small cmll-muted' }, `${t('q.yourRecog')} ${CMLLCore.fmtMs(q.graded.recogMs)}${dueInfo ? ` · ${dueInfo}` : ''}`)
            : h('span', { className: 'cmll-small cmll-muted' }, t('train.selfAfterReveal')),
          q.graded && q.graded.slow ? h('span', { className: 'cmll-tiny cmll-muted' }, t('q.slowTip')) : null,
          h('span', { className: 'cmll-grow' }),
          h(Btn, { variant: 'primary', icon: 'arrow', onClick: onNext }, t('q.next'), h('span', { className: 'cmll-key' }, 'Space')));

        revealBlock = h('div', { className: 'cmll-reveal' + (q.graded && !q.graded.correct ? ' bad' : '') },
          head,
          h(AlgMoves, { alg: caseObj.alg, auf: q.auf }),
          h(ScrambleHint, {
            scramble: q.scramble || CMLLCore.scrambleFor(caseObj, q.auf || 0),
            label: t('scramble.title') + (!isCustom && store.settings.randomEdges ? ` · ${t('scramble.randomTag')}` : ''),
            copyLabel: t('scramble.copy'),
          }),
          !isCustom && store.settings.randomEdges
            ? h('div', { className: 'cmll-tiny cmll-muted' }, t('scramble.scenarioHint'))
            : null,
          selfGradeRow,
          nextRow);
      }

      const footerRow = h('div', { className: 'cmll-row', style: { marginTop: 'auto' } },
        h('span', { className: 'cmll-small cmll-muted cmll-grow' }, t('q.keyboard')),
        Chip({ icon: 'flame', children: `${t('train.combo')} ${Math.max(combo, props.stats.bestCombo || 0)}` }),
        Chip({ icon: 'target', children: `${props.stats.correct}/${props.stats.asked}` }));

      return h('section', { className: 'cmll-card cmll-stage' },
        h('div', null, caseBox, viewHint),
        h('div', { className: 'cmll-question-side' },
          promptBlock,
          timerBlock,
          optionsBlock,
          selfRevealBlock,
          revealBlock,
          footerRow));
    }

    function ExecTrainStage(props) {
      const {
        store, casesById, t, exec, combo,
        onStart, onFlip, onGrade, onLearnDone, onMarkKnown,
      } = props;
      const caseObj = exec ? casesById[exec.caseId] : null;
      if (!exec || !caseObj) {
        return h('section', { className: 'cmll-card cmll-center', style: { padding: 40 } },
          h(EmptyState, { icon: 'cube', title: t('train.noLearnedTitle') },
            h('div', { className: 'cmll-small cmll-muted', style: { marginBottom: 12 } }, t('train.emptyBody')),
            h(Btn, { variant: 'primary', icon: 'play', onClick: onStart }, t('train.start'))));
      }
      const view = store.settings.view === '3d' ? '3d' : 'net';
      const palette = paletteOf(store);
      const stage = exec.stage;
      const isCustom = !!(caseObj && caseObj.custom);
      const badge = reasonBadgeInfo(exec.reason, t);
      const nowTs = Date.now();
      const previews = stage === 'reveal' ? CMLLCore.previewGrades(store, exec.caseId, nowTs) : null;
      const shade = isCustom ? null : (exec.auf ? CMLLCore.aufCorner(cornerOf(caseObj), exec.auf) : cornerOf(caseObj));
      const showHints = store.settings.showHints !== false;

      const visual = h('div', { className: 'cmll-case-box' + (stage === 'reveal' ? ' reveal' : '') },
        combo >= 2 ? h('div', { className: 'cmll-combo' }, Icon({ name: 'flame', size: 14 }), `x${combo}`) : null,
        h(CaseSvg, {
          corner: shade,
          facelets: isCustom ? caseObj.facelets : undefined,
          view,
          palette,
          auf: isCustom ? 0 : exec.auf,
          label: isCustom ? caseObj.name : 'case',
        }));

      const visualCol = h('div', null,
        visual,
        view === '3d' ? h('div', { className: 'cmll-tiny cmll-muted cmll-center' }, t('view.dragHint')) : null);

      if (stage === 'new') {
        return h('section', { className: 'cmll-card cmll-stage' },
          visualCol,
          h('div', { className: 'cmll-question-side' },
            h('div', { className: 'cmll-slot-head' },
              h('div', { className: 'cmll-row wrap', style: { gap: 8 } },
                h('span', { className: 'cmll-kicker' }, t('train.execKicker')),
                h('span', { className: badge.cls }, badge.label),
                exec.auf
                  ? h('span', { className: 'cmll-answer-auf' }, `AUF ${CMLLCore.aufLabel(exec.auf)}`)
                  : null),
              h('div', { className: 'cmll-answer-head' },
                h('span', { className: 'cmll-answer-name' }, caseObj.name),
                h(GroupBadge, { group: caseObj.group }),
                h('span', { className: 'cmll-small cmll-muted' }, t('train.newSetupTitle')))),
            h('div', { className: 'cmll-action-slot is-solve' },
              h('div', { className: 'cmll-scramble-head' },
                h('span', { className: 'cmll-slot-tag solve' }, t('train.solveSlotLabel')),
                h('span', { className: 'cmll-tiny cmll-muted' }, t('train.newSlotTip'))),
              h(AlgMoves, { alg: caseObj.alg })),
            h('div', { className: 'cmll-slot-sub' },
              h(CaseCue, { caseObj, showHints, t }),
              h(ScrambleHint, { scramble: exec.scramble, label: t('scramble.setup'), copyLabel: t('scramble.copy') }),
              h('div', { className: 'cmll-tiny cmll-muted' }, t('train.newSetupHint'))),
            h('div', { className: 'cmll-learn-actions', style: { marginTop: 4 } },
              h(Btn, { variant: 'primary big', icon: 'check', onClick: onLearnDone }, t('train.newDoneNext'), h('span', { className: 'cmll-key' }, 'Space')),
              onMarkKnown
                ? h(Btn, { variant: 'ghost', icon: 'star', onClick: onMarkKnown }, t('train.alreadyKnown'))
                : null)));
      }

      if (stage === 'front') {
        return h('section', { className: 'cmll-card cmll-stage' },
          visualCol,
          h('div', { className: 'cmll-question-side' },
            h('div', { className: 'cmll-slot-head' },
              h('div', { className: 'cmll-row wrap', style: { gap: 8 } },
                h('span', { className: 'cmll-kicker' }, t('train.execKicker')),
                h('span', { className: badge.cls }, badge.label)),
              h('h2', null, t('drill.setupTitle'))),
            h(ScrambleHint, { variant: 'slot', scramble: exec.scramble, label: t('train.setupSlotLabel'), copyLabel: t('scramble.copy') }),
            h('div', { className: 'cmll-slot-sub' },
              h('div', { className: 'cmll-small cmll-muted' }, t('train.frontNoPeekHint'))),
            h('div', { className: 'cmll-learn-actions', style: { marginTop: 4 } },
              h(Btn, { variant: 'primary big', icon: 'play', onClick: onFlip }, t('train.flipReveal'), h('span', { className: 'cmll-key' }, 'Space')))));
      }

      const goodLabel = previews ? formatDueText(previews.good, t, nowTs) : '';
      const hardLabel = previews ? formatDueText(previews.hard, t, nowTs) : '';
      const wrongLabel = previews ? formatDueText(previews.wrong, t, nowTs) : '';

      const side = h('div', { className: 'cmll-question-side' },
        h('div', { className: 'cmll-slot-head' },
          h('div', { className: 'cmll-row wrap', style: { gap: 8 } },
            h('span', { className: 'cmll-kicker' }, t('train.execKicker')),
            h('span', { className: badge.cls }, badge.label),
            exec.auf
              ? h('span', { className: 'cmll-answer-auf' }, `AUF ${CMLLCore.aufLabel(exec.auf)}`)
              : null),
          h('div', { className: 'cmll-answer-head' },
            h('span', { className: 'cmll-answer-name' }, caseObj.name),
            h(GroupBadge, { group: caseGroupLabel(caseObj) }))),
        h('div', { className: 'cmll-action-slot is-solve' },
          h('div', { className: 'cmll-scramble-head' },
            h('span', { className: 'cmll-slot-tag solve' }, t('train.solveSlotLabel')),
            h('span', { className: 'cmll-tiny cmll-muted' }, t('train.onceBadge'))),
          h(AlgMoves, { alg: caseObj.alg, auf: exec.auf })),
        h('div', { className: 'cmll-slot-sub' },
          h(CaseCue, { caseObj, showHints, t }),
          h(ScrambleHint, { variant: 'mini', scramble: exec.scramble, label: t('train.setupRefLabel'), copyLabel: t('scramble.copy') }),
          h('div', { className: 'cmll-small cmll-muted' }, t('drill.gradeHint'))),
        h('div', { className: 'cmll-learn-actions', style: { marginTop: 4 } },
          h(Btn, { variant: 'bad', icon: 'close', onClick: () => onGrade('wrong') },
            t('drill.wrong'),
            wrongLabel ? h('span', { className: 'cmll-tiny cmll-muted' }, wrongLabel) : null,
            h('span', { className: 'cmll-key' }, '1')),
          h(Btn, { variant: 'ghost', icon: 'pause', onClick: () => onGrade('hard') },
            t('drill.stuck'),
            hardLabel ? h('span', { className: 'cmll-tiny cmll-muted' }, hardLabel) : null,
            h('span', { className: 'cmll-key' }, '2')),
          h(Btn, { variant: 'good', icon: 'check', onClick: () => onGrade('good') },
            t('drill.correct'),
            goodLabel ? h('span', { className: 'cmll-tiny cmll-muted' }, goodLabel) : null,
            h('span', { className: 'cmll-key' }, '3'))));

      return h('section', { className: 'cmll-card cmll-stage' },
        visualCol,
        side);
    }

    function FreeTrainTab(props) {
      const { store, setStore, cases, casesById, t, play, pushToast, sessionRef, queuedCase, onConsumeQueuedCase } = props;
      const saved = (sessionRef && sessionRef.current) || {};
      const palette = paletteOf(store);
      const view = store.settings.view === '3d' ? '3d' : 'net';
      const [mode, setMode] = React.useState(saved.mode || 'exec');
      const [poolMode, setPoolMode] = React.useState(saved.poolMode || 'auto');
      const [pickMode, setPickMode] = React.useState(saved.pickMode || 'smart');
      const [showOptions, setShowOptions] = React.useState(Boolean(saved.showOptions));
      const [question, setQuestion] = React.useState(saved.question || null);
      const [exec, setExec] = React.useState(saved.exec || null);
      const [lastFeedback, setLastFeedback] = React.useState(saved.lastFeedback || null);
      const [stats, setStats] = React.useState(saved.stats || { asked: 0, correct: 0, recogSum: 0, bestCombo: 0 });
      const [combo, setCombo] = React.useState(saved.combo || 0);
      const recentRef = React.useRef(saved.recent || []);
      const lastGroupRef = React.useRef(saved.lastGroup || null);
      const latestStoreRef = React.useRef(store);
      latestStoreRef.current = store;

      React.useEffect(() => {
        if (!sessionRef) return;
        sessionRef.current = {
          mode,
          poolMode,
          pickMode,
          showOptions,
          question,
          exec,
          lastFeedback,
          stats,
          combo,
          recent: recentRef.current,
          lastGroup: lastGroupRef.current,
        };
      }, [sessionRef, mode, poolMode, pickMode, showOptions, question, exec, lastFeedback, stats, combo]);

      const soundOn = store.settings.sound;
      const timerActive = mode !== 'exec' && !!question && !question.revealed;
      const tick = useTicker(timerActive, 12);
      const recogMs = question && !question.revealed ? tick - question.startedAt : 0;

      const summary = React.useMemo(
        () => CMLLCore.adaptiveQueueSummary(store, cases),
        [store, cases],
      );

      const allPool = React.useMemo(() => {
        return cases.filter((c) => CMLLCore.isCaseEnabled(store, c));
      }, [cases, store.settings.groups, store.customSets]);

      const learnedPool = React.useMemo(() => allPool.filter((c) => {
        const status = store.stats[c.id];
        return status && status.bucket !== 'unseen';
      }), [allPool, store.stats]);

      const pool = poolMode === 'learned' ? learnedPool : allPool;

      const selectCaseFor = React.useCallback((targetStore, targetPoolMode, targetPickMode) => {
        const s = targetStore || latestStoreRef.current;
        const enabledAll = cases.filter((c) => CMLLCore.isCaseEnabled(s, c));
        if (!enabledAll.length) return { caseId: null, reason: 'empty' };

        if (targetPoolMode === 'auto') {
          const picked = CMLLCore.pickAdaptiveCase(s, cases, {
            recent: recentRef.current,
            lastGroup: lastGroupRef.current,
            now: Date.now(),
          });
          return { caseId: picked.caseId, reason: picked.reason };
        }

        const candidates = targetPoolMode === 'learned'
          ? enabledAll.filter((c) => s.stats[c.id] && s.stats[c.id].bucket !== 'unseen')
          : enabledAll;
        if (!candidates.length) return { caseId: null, reason: 'empty' };

        let caseId = null;
        if (targetPickMode === 'smart') {
          caseId = CMLLCore.pickSmartCase(s, cases, {
            ids: candidates.map((c) => c.id),
            recent: recentRef.current,
            lastGroup: lastGroupRef.current,
            now: Date.now(),
          });
        } else {
          const recentBlock = recentRef.current.slice(0, Math.min(2, Math.max(0, candidates.length - 1)));
          const filtered = candidates.filter((c) => recentBlock.indexOf(c.id) < 0);
          const list = filtered.length ? filtered : candidates;
          caseId = list[CMLLCore.randInt(list.length)].id;
        }
        if (!caseId) caseId = candidates[CMLLCore.randInt(candidates.length)].id;

        const st = s.stats[caseId];
        const mem = CMLLCore.caseMemory(s, caseId, Date.now());
        let reason = 'practice';
        if (!st || st.bucket === 'unseen') reason = 'new';
        else if (s.wrongPool && s.wrongPool[caseId]) reason = 'relearn';
        else if (mem.dueNow) reason = 'due';
        return { caseId, reason };
      }, [cases]);

      const buildExecItem = React.useCallback((caseId, reason, targetStore) => {
        const s = targetStore || latestStoreRef.current;
        const caseObj = casesById[caseId];
        if (!caseObj) return null;
        lastGroupRef.current = caseObj.group;
        const isNew = reason === 'new';
        const auf = !isNew && s.settings.auf && !caseObj.custom ? CMLLCore.randInt(4) : 0;
        recentRef.current = [caseId].concat(recentRef.current.filter((id) => id !== caseId)).slice(0, 4);
        return {
          caseId,
          reason,
          auf,
          scramble: CMLLCore.scrambleFor(caseObj, auf),
          stage: isNew ? 'new' : 'front',
          startedAt: Date.now(),
        };
      }, [casesById]);

      const changeMode = React.useCallback((nextMode) => {
        setMode(nextMode);
        setQuestion(null);
        setExec(null);
      }, []);

      const changePool = React.useCallback((nextPool) => {
        setPoolMode(nextPool);
        setQuestion(null);
        setExec(null);
      }, []);

      const changeView = React.useCallback((nextView) => {
        setStore((prev) => Object.assign({}, prev, { settings: Object.assign({}, prev.settings, { view: nextView }) }));
      }, [setStore]);

      const next = React.useCallback((storeOverride) => {
        const s = storeOverride || latestStoreRef.current;
        const picked = selectCaseFor(s, poolMode, pickMode);
        if (!picked.caseId) {
          setQuestion(null);
          return;
        }
        const generated = CMLLCore.makeQuestion(s, cases, {
          caseId: picked.caseId,
          aufEnabled: s.settings.auf,
          choices: mode === 'choice',
          optionCount: 4,
        });
        if (!generated) return;
        lastGroupRef.current = casesById[picked.caseId] ? casesById[picked.caseId].group : null;
        const generatedCase = casesById[generated.caseId];
        const scramble = generatedCase
          ? CMLLCore.setupScramble(generatedCase, generated.auf, { randomEdges: s.settings.randomEdges !== false }).scramble
          : '';
        recentRef.current = [generated.caseId].concat(recentRef.current.filter((id) => id !== generated.caseId)).slice(0, 4);
        setQuestion(Object.assign({}, generated, {
          reason: picked.reason,
          startedAt: Date.now(),
          revealed: false,
          graded: null,
          scramble,
        }));
      }, [selectCaseFor, poolMode, pickMode, cases, casesById, mode]);

      const nextExec = React.useCallback((storeOverride) => {
        const s = storeOverride || latestStoreRef.current;
        const picked = selectCaseFor(s, poolMode, pickMode);
        if (!picked.caseId) {
          setExec(null);
          return;
        }
        setExec(buildExecItem(picked.caseId, picked.reason, s));
      }, [selectCaseFor, poolMode, pickMode, buildExecItem]);

      // Handle direct "Practice this case" requests from Stats -> CaseDetailModal.
      React.useEffect(() => {
        if (!queuedCase || !queuedCase.id || !casesById[queuedCase.id]) return;
        setMode('exec');
        setQuestion(null);
        setExec(buildExecItem(queuedCase.id, 'manual', latestStoreRef.current));
        if (onConsumeQueuedCase) onConsumeQueuedCase();
      }, [queuedCase, casesById, buildExecItem, onConsumeQueuedCase]);

      // Auto-load the first scheduled case in Anki observe & solve mode.
      React.useEffect(() => {
        if (mode !== 'exec') return;
        if (queuedCase && queuedCase.id) return;
        if (!pool.length) {
          if (exec && exec.reason !== 'manual') setExec(null);
          return;
        }
        if (!exec) {
          nextExec(latestStoreRef.current);
          return;
        }
        if ((exec.stage === 'front' || exec.stage === 'new') && exec.reason !== 'manual') {
          const c = casesById[exec.caseId];
          const enabledNow = c && CMLLCore.isCaseEnabled(store, c);
          const st = store.stats[exec.caseId];
          const inLearned = !!(st && st.bucket !== 'unseen');
          if (!enabledNow || (poolMode === 'learned' && !inLearned)) {
            nextExec(latestStoreRef.current);
          }
        }
      }, [mode, pool.length, poolMode, store.settings.groups, store.customSets, exec, queuedCase, casesById, nextExec]);

      const start = React.useCallback(() => {
        setStats({ asked: 0, correct: 0, recogSum: 0, bestCombo: 0 });
        setCombo(0);
        setLastFeedback(null);
        recentRef.current = [];
        lastGroupRef.current = null;
        setQuestion(null);
        setExec(null);
        if (mode === 'exec') nextExec(latestStoreRef.current);
        else next(latestStoreRef.current);
      }, [mode, next, nextExec]);

      const commitAttempt = (grade, recog, slow) => {
        const q = question;
        if (!q) return null;
        const nowTs = Date.now();
        const isPass = grade === 'good';
        const nextCombo = isPass && !slow ? combo + 1 : 0;
        const updated = CMLLCore.recordAttempt(latestStoreRef.current, {
          caseId: q.caseId,
          correct: isPass,
          grade,
          recogMs: recog,
          auf: q.auf,
          mode: 'train',
          now: nowTs,
        });
        latestStoreRef.current = updated;
        setStore(updated);
        setStats((prev) => Object.assign({}, prev, {
          asked: prev.asked + 1,
          correct: prev.correct + (isPass ? 1 : 0),
          recogSum: prev.recogSum + recog,
          bestCombo: Math.max(prev.bestCombo || 0, nextCombo),
        }));
        setCombo(nextCombo);
        if (soundOn) play(isPass ? (!slow && nextCombo >= 3 ? 'combo' : 'correct') : 'wrong');
        const st = updated.stats[q.caseId];
        return { dueAt: st ? st.dueAt : null, at: nowTs };
      };

      const answer = (choiceId) => {
        const q = question;
        if (!q || q.graded) return;
        const recog = Date.now() - q.startedAt;
        const correct = choiceId === q.caseId;
        const slow = correct && recog > CMLLCore.RECOG_TARGET_MS;
        const meta = commitAttempt(correct ? 'good' : 'wrong', recog, slow);
        setQuestion(Object.assign({}, q, {
          revealed: true,
          graded: { chosen: choiceId, grade: correct ? 'good' : 'wrong', correct, recogMs: recog, slow, dueAt: meta && meta.dueAt, at: meta && meta.at },
        }));
      };

      const reveal = () => {
        const q = question;
        if (!q || q.revealed) return;
        const recog = Date.now() - q.startedAt;
        setQuestion(Object.assign({}, q, { revealed: true, graded: null, recogMs: recog }));
      };

      const gradeSelf = (grade) => {
        const q = question;
        if (!q || !q.revealed || q.graded) return;
        const recog = q.recogMs || (Date.now() - q.startedAt);
        const isPass = grade === 'good';
        const slow = isPass && recog > CMLLCore.RECOG_TARGET_MS;
        const meta = commitAttempt(grade, recog, slow);
        setQuestion(Object.assign({}, q, {
          graded: { chosen: null, grade, correct: isPass, recogMs: recog, slow, dueAt: meta && meta.dueAt, at: meta && meta.at },
        }));
      };

      const execFlip = React.useCallback(() => {
        const e = exec;
        if (!e || e.stage !== 'front') return;
        setExec(Object.assign({}, e, { stage: 'reveal' }));
      }, [exec]);

      const execGrade = React.useCallback((grade) => {
        const e = exec;
        if (!e || e.stage !== 'reveal') return;
        const nowTs = Date.now();
        const isPass = grade === 'good';
        const nextCombo = isPass ? combo + 1 : 0;
        const activeMs = CMLLCore.clamp(nowTs - (e.startedAt || nowTs), 4000, 60000);
        const updated = CMLLCore.recordAttempt(latestStoreRef.current, {
          caseId: e.caseId,
          correct: isPass,
          grade,
          usedHint: false,
          recogMs: null,
          execMs: null,
          activeMs,
          auf: e.auf,
          mode: 'anki',
          now: nowTs,
        });
        latestStoreRef.current = updated;
        setStore(updated);
        setStats((prev) => Object.assign({}, prev, {
          asked: prev.asked + 1,
          correct: prev.correct + (isPass ? 1 : 0),
          bestCombo: Math.max(prev.bestCombo || 0, nextCombo),
        }));
        setCombo(nextCombo);
        if (soundOn) play(isPass ? (nextCombo >= 3 ? 'combo' : 'correct') : 'wrong');
        const c = casesById[e.caseId];
        const st = updated.stats[e.caseId];
        setLastFeedback({
          caseName: c ? c.name : e.caseId,
          grade,
          dueAt: st ? st.dueAt : null,
          at: nowTs,
        });
        nextExec(updated);
      }, [exec, combo, soundOn, play, setStore, casesById, nextExec]);

      const execLearnDone = React.useCallback(() => {
        const e = exec;
        if (!e || e.stage !== 'new') return;
        const nowTs = Date.now();
        const activeMs = CMLLCore.clamp(nowTs - (e.startedAt || nowTs), 4000, 60000);
        const updated = CMLLCore.recordAttempt(latestStoreRef.current, {
          caseId: e.caseId,
          correct: true,
          grade: 'good',
          usedHint: true,
          recogMs: null,
          execMs: null,
          activeMs,
          auf: e.auf,
          mode: 'anki',
          now: nowTs,
        });
        latestStoreRef.current = updated;
        setStore(updated);
        setStats((prev) => Object.assign({}, prev, {
          asked: prev.asked + 1,
          correct: prev.correct + 1,
          bestCombo: Math.max(prev.bestCombo || 0, combo + 1),
        }));
        setCombo(combo + 1);
        if (soundOn) play('correct');
        const c = casesById[e.caseId];
        const st = updated.stats[e.caseId];
        setLastFeedback({
          caseName: c ? c.name : e.caseId,
          grade: 'new',
          dueAt: st ? st.dueAt : null,
          at: nowTs,
        });
        nextExec(updated);
      }, [exec, combo, soundOn, play, setStore, casesById, nextExec]);

      const markAlreadyKnown = React.useCallback(() => {
        const e = exec;
        if (!e || e.stage !== 'new') return;
        const nowTs = Date.now();
        const updated = CMLLCore.markCaseKnown(latestStoreRef.current, e.caseId, nowTs);
        latestStoreRef.current = updated;
        setStore(updated);
        const c = casesById[e.caseId];
        const st = updated.stats[e.caseId];
        setLastFeedback({
          caseName: c ? c.name : e.caseId,
          grade: 'known',
          dueAt: st ? st.dueAt : null,
          at: nowTs,
        });
        if (pushToast) {
          pushToast(t('train.markedKnownToast').replace('{name}', c ? c.name : e.caseId), 'good', 'check');
        }
        nextExec(updated);
      }, [exec, casesById, nextExec, pushToast, setStore, t]);

      React.useEffect(() => {
        const handler = (event) => {
          if (event.target && /^(INPUT|TEXTAREA|SELECT)$/.test(event.target.tagName)) return;
          if (event.repeat) return;
          if (mode === 'exec') {
            const e = exec;
            if (!e) {
              if (event.key === ' ' || event.key === 'Enter') { event.preventDefault(); start(); }
              return;
            }
            if (e.stage === 'new') {
              if (event.key === ' ' || event.key === 'Enter') { event.preventDefault(); execLearnDone(); }
              return;
            }
            if (e.stage === 'front') {
              if (event.key === ' ' || event.key === 'Enter') { event.preventDefault(); execFlip(); }
              return;
            }
            if (e.stage === 'reveal') {
              if (event.key === '1') { event.preventDefault(); execGrade('wrong'); }
              else if (event.key === '2') { event.preventDefault(); execGrade('hard'); }
              else if (event.key === '3') { event.preventDefault(); execGrade('good'); }
              return;
            }
          }
          const q = question;
          if (!q) {
            if (event.key === ' ' || event.key === 'Enter') { event.preventDefault(); start(); }
            return;
          }
          if (!q.revealed && mode === 'choice') {
            const index = Number(event.key) - 1;
            if (index >= 0 && index < q.options.length) { event.preventDefault(); answer(q.options[index]); }
            return;
          }
          if (!q.revealed && mode === 'self') {
            if (event.key === ' ' || event.key === 'Enter') { event.preventDefault(); reveal(); }
            return;
          }
          if (q.revealed && mode === 'self' && !q.graded) {
            if (event.key === '1') { event.preventDefault(); gradeSelf('wrong'); }
            else if (event.key === '2') { event.preventDefault(); gradeSelf('hard'); }
            else if (event.key === '3') { event.preventDefault(); gradeSelf('good'); }
            return;
          }
          if (q.revealed) {
            if (event.key === ' ' || event.key === 'Enter') { event.preventDefault(); next(latestStoreRef.current); }
          }
        };
        props.keys.current = handler;
        return () => { if (props.keys.current === handler) props.keys.current = null; };
      });

      const accRatio = stats.asked ? Math.round((stats.correct / stats.asked) * 100) : null;
      const toggleAuf = () => {
        const prev = latestStoreRef.current;
        const nextStore = Object.assign({}, prev, {
          settings: Object.assign({}, prev.settings, { auf: !prev.settings.auf }),
        });
        latestStoreRef.current = nextStore;
        setStore(nextStore);
        if (mode === 'exec' && exec) {
          setExec(buildExecItem(exec.caseId, exec.reason, nextStore));
        } else if (question) {
          next(nextStore);
        }
      };
      const isSkipAction = mode === 'exec' && !!exec;
      const topBar = h(TrainTopBar, {
        store,
        setStore,
        summary,
        casesById,
        t,
        mode,
        poolMode,
        pickMode,
        view,
        showOptions,
        onToggleOptions: () => setShowOptions((v) => !v),
        onToggleAuf: toggleAuf,
        onChangeMode: changeMode,
        onChangePool: changePool,
        onChangePickMode: setPickMode,
        onChangeView: changeView,
        onAction: () => (isSkipAction ? nextExec(latestStoreRef.current) : start()),
        actionLabel: isSkipAction ? t('train.skipCase') : (stats.asked ? t('train.restart') : t('train.start')),
        actionIcon: isSkipAction ? 'arrow' : 'play',
        actionPrimary: !isSkipAction,
      });

      const mainStage = (pool.length || (exec && exec.reason === 'manual'))
        ? (mode === 'exec'
          ? h(ExecTrainStage, {
            store,
            casesById,
            t,
            exec,
            combo,
            onStart: start,
            onFlip: execFlip,
            onGrade: execGrade,
            onLearnDone: execLearnDone,
            onMarkKnown: markAlreadyKnown,
          })
          : h(TrainStage, {
            store,
            casesById,
            question,
            t,
            mode,
            palette,
            view,
            stats,
            combo,
            recogMs,
            onStart: start,
            onAnswer: answer,
            onReveal: reveal,
            onGrade: gradeSelf,
            onNext: () => next(latestStoreRef.current),
          }))
        : h('section', { className: 'cmll-card cmll-center', style: { padding: 36 } },
          h(EmptyState, { icon: 'cube', title: t('train.noLearnedTitle') },
            h('div', { className: 'cmll-small cmll-muted' }, t('train.noLearnedBody')),
            h(Btn, { variant: 'primary', icon: 'play', onClick: () => changePool('auto'), style: { marginTop: 10 } }, t('train.switchAuto'))));

      const lastGradeLabel = lastFeedback
        ? (lastFeedback.grade === 'new'
          ? t('train.reasonNew')
          : lastFeedback.grade === 'known'
            ? t('stats.markKnown')
            : lastFeedback.grade === 'hard'
              ? t('drill.stuck')
              : lastFeedback.grade === 'wrong'
                ? t('drill.wrong')
                : t('drill.correct'))
        : null;
      const lastFeedbackText = lastFeedback && lastFeedback.dueAt
        ? `${t('train.lastCard')}: ${lastFeedback.caseName} · ${lastGradeLabel} · ${t('train.nextReview')} ${formatDueText(lastFeedback.dueAt, t, lastFeedback.at)}`
        : null;

      const footerCard = h('div', { className: 'cmll-card flat' },
        h('div', { className: 'cmll-row wrap' },
          h('span', { className: 'cmll-small cmll-muted' }, `${t('train.sessionAsked')} ${stats.asked}`),
          h('span', { className: 'cmll-small cmll-muted' }, `${t('train.sessionAccuracy')} ${accRatio == null ? '—' : accRatio + '%'}`),
          mode !== 'exec'
            ? h('span', { className: 'cmll-small cmll-muted' }, `${t('stats.avgRecog')} ${stats.asked ? (stats.recogSum / stats.asked / 1000).toFixed(2) : '—'}s`)
            : null,
          lastFeedbackText
            ? h('span', { className: 'cmll-badge-soft' }, lastFeedbackText)
            : null,
          h('span', { className: 'cmll-grow' }),
          h('span', { className: 'cmll-small cmll-muted' }, t('train.wrongHint'))));

      return h('div', { style: { display: 'flex', flexDirection: 'column', gap: 12 } },
        topBar,
        mainStage,
        footerCard);
    }


    /* ---------- src/tabs-stats.js ---------- */
    /**
     * CMLL trainer — "数据统计" tab.
     */

    function caseHeatStyle(status) {
      if (status.bucket === 'unseen') {
        return { background: 'var(--dsw-alias-bg-layer-2)', color: 'var(--dsw-alias-label-secondary)' };
      }
      const accuracy = status.accuracy == null ? 0 : status.accuracy / 100;
      const alpha = (0.12 + 0.28 * accuracy).toFixed(2);
      if (status.inWrongPool) return { background: `rgba(255,59,48,${alpha})`, color: 'var(--dsw-alias-label-primary)' };
      if (status.due) return { background: `rgba(255,149,0,${alpha})`, color: 'var(--dsw-alias-label-primary)' };
      if (status.bucket === 'mastered') return { background: `rgba(52,199,89,${alpha})`, color: 'var(--dsw-alias-label-primary)' };
      return { background: `rgba(0,113,227,${alpha})`, color: 'var(--dsw-alias-label-primary)' };
    }

    function CaseDetailModal(props) {
      const { caseObj, status, store, t, onClose, onPractice, onMarkKnown, onResetCase } = props;
      const isCustom = !!caseObj.custom;
      const scramble = React.useMemo(
        () => CMLLCore.setupScramble(caseObj, 0, { randomEdges: store.settings.randomEdges !== false }).scramble,
        [caseObj.id, store.settings.randomEdges],
      );
      const nowTs = Date.now();
      const isUnseen = !status || status.bucket === 'unseen';
      const stabilityLabel = isUnseen
        ? '—'
        : (status.stabilityDays < 0.2 ? t('stats.shortConsolidate') : `${status.stabilityDays.toFixed(1)} ${t('stats.daysUnit')}`);
      const dueLabel = isUnseen ? '—' : formatDueText(status.dueAt, t, nowTs);
      const retentionLabel = isUnseen ? '—' : `${Math.round((status.retrievability || 0) * 100)}%`;

      const statPairs = status ? [
        { value: t(CMLLCore.BUCKET_LABEL_KEY[status.bucket] || 'bucket.unseen'), label: `${t('stats.successDays')} ${status.successDays || 0}/${CMLLCore.MASTERY_MIN_DAYS}` },
        { value: `${status.attempts}${status.accuracy == null ? '' : ` · ${status.accuracy}%`}`, label: t('stats.attemptsAccuracy') },
        { value: CMLLCore.fmtMs(status.avgExecMs), label: `${t('stats.avgExec')} / ${CMLLCore.fmtMs(status.bestExecMs)}` },
        { value: CMLLCore.fmtMs(status.avgRecogMs), label: `${t('stats.avgRecog')} / ${CMLLCore.fmtMs(status.bestRecogMs)}` },
        { value: stabilityLabel, label: `${t('stats.stability')} · ${t('stats.retention')} ${retentionLabel}` },
        { value: dueLabel, label: t('train.nextReview') },
      ] : [];
      const pairNodes = statPairs.map((pair, index) => h('div', { key: index, className: 'cmll-stat' },
        h('div', { className: 'cmll-stat-value', style: { fontSize: 16 } }, pair.value),
        h('div', { className: 'cmll-stat-label' }, pair.label)));
      return h(Modal, { onClose },
        h('div', { className: 'cmll-row' },
          h('div', { className: 'cmll-grow' },
            h('div', { className: 'cmll-kicker' }, `${caseGroupLabel(caseObj)} · ${t('stats.caseDetail')}`),
            h('h3', { className: 'cmll-h2', style: { fontSize: 22 } }, caseObj.name)),
          status && status.inWrongPool ? h('span', { className: 'cmll-badge-soft bad' }, t('stats.inWrongPool')) : null,
          status && !status.inWrongPool && status.due ? h('span', { className: 'cmll-badge-soft warn' }, t('stats.dueBadge')) : null,
          h(GroupBadge, { group: caseObj.group })),
        h('div', { style: { maxWidth: 230, margin: '8px auto 0' } },
          h(CaseSvg, {
            corner: isCustom ? null : cornerOf(caseObj),
            facelets: isCustom ? caseObj.facelets : undefined,
            view: store.settings.view === '3d' ? '3d' : 'net',
            palette: paletteOf(store),
            label: caseObj.name,
          })),
        h(AlgMoves, { alg: caseObj.alg }),
        h('div', { style: { marginTop: 8 } },
          h(CaseCue, { caseObj, showHints: store.settings.showHints !== false, t })),
        h('div', { style: { marginTop: 8 } },
          h(ScrambleHint, {
            scramble,
            label: t('scramble.setup') + (!isCustom && store.settings.randomEdges ? ` · ${t('scramble.randomTag')}` : ''),
            copyLabel: t('scramble.copy'),
          })),
        statPairs.length
          ? h('div', { className: 'cmll-stat-grid', style: { gridTemplateColumns: 'repeat(2,1fr)', marginTop: 12 } }, pairNodes)
          : null,
        h('div', { className: 'cmll-row wrap', style: { marginTop: 14, justifyContent: 'space-between', gap: 8 } },
          h('div', { className: 'cmll-row', style: { gap: 8 } },
            onPractice ? h(Btn, { variant: 'primary', icon: 'play', onClick: () => { onClose(); onPractice(caseObj.id); } }, t('stats.practiceThis')) : null,
            isUnseen && onMarkKnown
              ? h(Btn, { variant: 'ghost', icon: 'check', onClick: () => onMarkKnown(caseObj.id) }, t('stats.markKnown'))
              : (!isUnseen && onResetCase
                ? h(Btn, { variant: 'ghost', icon: 'refresh', onClick: () => onResetCase(caseObj.id) }, t('stats.resetCase'))
                : null)),
          h(Btn, { variant: 'ghost', onClick: onClose }, t('common.close'))));
    }

    function attemptBadge(attempt, t) {
      if (attempt.usedHint && attempt.grade === 'hint') {
        return h('span', { className: 'cmll-badge-soft warn' }, t('train.peekedBadge'));
      }
      if (attempt.grade === 'hard') {
        return h('span', { className: 'cmll-badge-soft warn' }, t('drill.stuck'));
      }
      if (attempt.correct && attempt.recogMs != null && attempt.recogMs > CMLLCore.RECOG_TARGET_MS) {
        return h('span', { className: 'cmll-badge-soft warn' }, t('q.slowBadge'));
      }
      return h('span', { className: 'cmll-badge-soft ' + (attempt.correct ? 'good' : 'bad') }, attempt.correct ? t('q.correct') : t('q.wrong'));
    }

    function StatsTab(props) {
      const { store, setStore, cases, casesById, t, goTab, practiceCase, pushToast } = props;
      const ov = React.useMemo(() => CMLLCore.overview(store, cases), [store, cases]);
      const summary = React.useMemo(() => CMLLCore.adaptiveQueueSummary(store, cases), [store, cases]);
      const groups = React.useMemo(() => CMLLCore.groupStats(store, cases), [store, cases]);
      const cmllCases = React.useMemo(() => cases.filter((c) => !c.custom), [cases]);
      const grid = React.useMemo(() => CMLLCore.caseGrid(store, cmllCases), [store, cmllCases]);
      const customSummaries = React.useMemo(() => CMLLCore.customSetSummaries(store), [store]);
      const activity = React.useMemo(() => CMLLCore.activitySeries(store, Date.now(), 14), [store]);
      const wrong = React.useMemo(() => CMLLCore.recentWrong(store, cases, 6), [store, cases]);
      const recent = React.useMemo(() => CMLLCore.recentAttempts(store, cases, 10), [store, cases]);
      const [selected, setSelected] = React.useState(null);
      const solves = (store.solves || []).slice(-8).reverse();
      const ao5 = CMLLCore.solveAverage(store, 5);
      const ao12 = CMLLCore.solveAverage(store, 12);
      const maxQuestions = Math.max(1, ...activity.map((day) => day.questions));
      const totalMinutes = Object.keys(store.days || {}).reduce((acc, key) => acc + (store.days[key].minutes || 0), 0);

      const timeStat = (ov.avgExecMs != null || ov.avgRecogMs != null)
        ? {
          label: ov.avgExecMs != null ? t('stats.avgExec') : t('stats.avgRecog'),
          value: CMLLCore.fmtMs(ov.avgExecMs != null ? ov.avgExecMs : ov.avgRecogMs),
          sub: ov.avgExecMs != null && ov.avgRecogMs != null ? `${t('stats.avgRecog')} ${CMLLCore.fmtMs(ov.avgRecogMs)}` : t('stats.ema'),
        }
        : {
          label: t('stats.timeTrained'),
          value: `${totalMinutes} ${t('stats.minutes')}`,
          sub: t('stats.allTime'),
        };

      const statCards = [
        { label: t('stats.accuracy'), value: ov.accuracy == null ? '—' : `${ov.accuracy}%`, sub: `${ov.correct}/${ov.attempts}` },
        timeStat,
        { label: t('stats.learned'), value: `${ov.learned}/${ov.total}`, sub: `${t('stats.mastered')} ${ov.mastered}` },
        { label: t('stats.dueReviews'), value: String(ov.dueCount || 0), sub: `${t('stats.wrongPool')} ${ov.wrongCount}` },
        { label: t('stats.today'), value: String(ov.today.questions || 0), sub: `${ov.minutesToday} ${t('stats.minutes')}` },
        { label: t('stats.total'), value: String(ov.attempts), sub: `${t('stats.questions')} · ${totalMinutes} ${t('stats.minutes')}` },
        { label: t('stats.streak'), value: String(ov.streak.current), sub: `${t('stats.best')} ${ov.streak.best}` },
        { label: t('stats.wrongPool'), value: String(ov.wrongCount), sub: t('stats.wrongHint') },
      ];
      const statCardNodes = statCards.map((card, index) => h('div', { key: index, className: 'cmll-stat' },
        h('div', { className: 'cmll-stat-value' }, card.value),
        h('div', { className: 'cmll-stat-label' }, card.label, h('span', { style: { opacity: .6 } }, ` · ${card.sub}`))));

      const groupBars = groups.map((group) => {
        const meta = CMLLCore.GROUP_BY_KEY[group.key];
        const percent = group.total ? Math.round((group.learned / group.total) * 100) : 0;
        return h('div', { key: group.key, className: 'cmll-bar-row' },
          h('span', { style: { display: 'flex', alignItems: 'center', gap: 6, fontWeight: 800, fontSize: 11.5 } },
            h('i', { className: 'cmll-group-dot', style: { background: meta.color, width: 8, height: 8, borderRadius: '50%', display: 'inline-block' } }),
            group.key),
          h('div', { className: 'cmll-bar', title: `${group.learned}/${group.total}` },
            h('i', { style: { width: `${percent}%`, background: `linear-gradient(90deg,${meta.color},${meta.color2})` } })),
          h('span', { className: 'cmll-small cmll-muted cmll-num', style: { textAlign: 'right' } },
            `${group.learned}/${group.total}${group.accuracy != null ? ` · ${group.accuracy}%` : ''}`));
      });

      const stageRows = CMLLCore.CURRICULUM_STAGES.map((stage) => {
        const stageCases = stage.cases.map((id) => casesById[id]).filter(Boolean);
        const doneCount = stageCases.filter((c) => store.stats[c.id] && store.stats[c.id].bucket !== 'unseen').length;
        const tiles = stageCases.map((c) => {
          const st = CMLLCore.caseStatus(store, c.id);
          let statusCls = st.bucket === 'mastered' ? 'mastered' : st.bucket === 'learning' ? 'learning' : 'unseen';
          if (st.bucket !== 'unseen' && st.due) statusCls += ' due';
          if (summary.nextLearnId === c.id) statusCls += ' next';
          return h('button', {
            key: c.id,
            type: 'button',
            className: `cmll-case-dot ${statusCls}`,
            style: { width: 'auto', minWidth: 26, height: 22, padding: '0 6px', cursor: 'pointer', font: 'inherit', fontSize: 10 },
            title: `${c.name} · ${c.group}`,
            onClick: () => setSelected(c),
          }, c.name);
        });
        return h('div', { key: stage.key, className: 'cmll-stage-row' },
          h('div', { className: 'cmll-stage-label' },
            h('b', null, stage.key === 'base' ? t('stats.stageBase') : `${stage.key} ${t('stats.group')}`),
            h('span', { className: 'cmll-tiny cmll-muted cmll-num' }, `${doneCount}/${stageCases.length}`)),
          h('div', { className: 'cmll-day-cases', style: { marginTop: 0 } }, tiles));
      });

      const heatCells = grid.map((entry) => h('button', {
        key: entry.case.id,
        type: 'button',
        className: 'cmll-heat-cell',
        style: Object.assign({ border: '1px solid var(--dsw-alias-border-l1)', cursor: 'pointer' }, caseHeatStyle(entry.status)),
        title: `${entry.case.name} · ${entry.case.group} · ${entry.status.attempts} ${t('stats.questions')} · ${entry.status.accuracy == null ? '—' : entry.status.accuracy + '%'} · ${t('drill.exec')} ${CMLLCore.fmtMs(entry.status.avgExecMs)}`,
        onClick: () => setSelected(entry.case),
      }, entry.case.name));

      const activityCols = activity.map((day, index) => {
        const height = Math.max(2, Math.round((day.questions / maxQuestions) * 100));
        const isToday = index === activity.length - 1;
        return h('div', {
          key: day.date,
          className: 'cmll-act-col' + (isToday ? ' today' : ''),
          title: `${day.date} · ${day.questions} ${t('stats.questions')} · ${day.minutes} ${t('stats.minutes')}`,
        },
        h('div', { className: 'cmll-act-bar', style: { height: `${height}%` } }),
        h('div', { className: 'cmll-act-label' }, isToday ? t('stats.todayShort') : day.date.slice(5)));
      });

      const wrongRows = wrong.map((row) => h('tr', { key: row.id },
        h('td', null, h('b', null, row.case.name)),
        h('td', null, row.case.group),
        h('td', null, String(row.entry.count || 0)),
        h('td', null, h('button', {
          type: 'button',
          className: 'cmll-badge-soft',
          style: { cursor: 'pointer' },
          onClick: () => setSelected(row.case),
        }, t('stats.view')))));
      const wrongTable = wrong.length
        ? h('table', { className: 'cmll-table', style: { marginTop: 8 } },
          h('thead', null, h('tr', null,
            h('th', null, t('stats.case')),
            h('th', null, t('stats.group')),
            h('th', null, t('stats.missCount')),
            h('th', null, t('stats.actions')))),
          h('tbody', null, wrongRows))
        : h(EmptyState, { icon: 'check', title: t('stats.noWrong') });

      const solveRows = solves.map((solve, index) => h('tr', { key: `${solve.ts}-${index}` },
        h('td', null, String(index + 1)),
        h('td', null, h('b', null, CMLLCore.fmtMs(solve.totalMs))),
        h('td', null, solve.cmllMs ? CMLLCore.fmtMs(solve.cmllMs) : '—'),
        h('td', null, solve.stuck || '—')));
      const solveCard = solves.length
        ? h('section', { className: 'cmll-card' },
          h('div', { className: 'cmll-row' },
            h('h3', { className: 'cmll-h2 cmll-grow' }, t('stats.solvesTitle')),
            ao5 ? h('span', { className: 'cmll-badge-soft' }, `ao5 ${CMLLCore.fmtMs(ao5)}`) : null,
            ao12 ? h('span', { className: 'cmll-badge-soft' }, `ao12 ${CMLLCore.fmtMs(ao12)}`) : null),
          h('table', { className: 'cmll-table', style: { marginTop: 8 } },
            h('thead', null, h('tr', null,
              h('th', null, '#'),
              h('th', null, t('stats.solveTime')),
              h('th', null, t('stats.cmll')),
              h('th', null, t('stats.stuck')))),
            h('tbody', null, solveRows)))
        : null;

      const recentRows = recent.map((row, index) => h('tr', { key: `${row.attempt.ts}-${index}` },
        h('td', { className: 'cmll-muted' }, new Date(row.attempt.ts).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })),
        h('td', null, h('b', null, row.case.name)),
        h('td', null, attemptBadge(row.attempt, t)),
        h('td', null, CMLLCore.fmtMs(row.attempt.recogMs)),
        h('td', null, row.attempt.execMs == null ? '—' : CMLLCore.fmtMs(row.attempt.execMs)),
        h('td', null, CMLLCore.aufLabel(row.attempt.auf) || '—')));
      const recentTable = recent.length
        ? h('table', { className: 'cmll-table', style: { marginTop: 8 } },
          h('thead', null, h('tr', null,
            h('th', null, t('stats.time')),
            h('th', null, t('stats.case')),
            h('th', null, t('stats.result')),
            h('th', null, t('drill.decision')),
            h('th', null, t('drill.exec')),
            h('th', null, 'AUF'))),
          h('tbody', null, recentRows))
        : h(EmptyState, { icon: 'chart', title: t('stats.noRecent') });

      const nextCaseObj = summary.nextLearnId ? casesById[summary.nextLearnId] : null;

      return h('div', { style: { display: 'flex', flexDirection: 'column', gap: 14 } },
        h('section', { className: 'cmll-stat-grid' }, statCardNodes),
        h('section', { className: 'cmll-card' },
          h('div', { className: 'cmll-row wrap' },
            h('div', { className: 'cmll-grow' },
              h('div', { className: 'cmll-kicker' }, t('stats.queueKicker')),
              h('h3', { className: 'cmll-h2' }, t('stats.queueTitle'))),
            nextCaseObj
              ? h('span', { className: 'cmll-badge-soft brand' }, `${t('train.nextLearn')}: ${nextCaseObj.name}`)
              : h('span', { className: 'cmll-badge-soft good' }, t('train.allUnlocked'))),
          h('div', { className: 'cmll-tiny cmll-muted', style: { marginTop: 4 } }, t('stats.queueHint')),
          h('div', { style: { display: 'flex', flexDirection: 'column', gap: 8, marginTop: 12 } }, stageRows)),
        h('section', { className: 'cmll-card' },
          h('div', { className: 'cmll-row' },
            h('div', { className: 'cmll-grow' },
              h('div', { className: 'cmll-kicker' }, t('stats.groupsKicker')),
              h('h3', { className: 'cmll-h2' }, t('stats.groupsTitle'))),
            h('span', { className: 'cmll-small cmll-muted' }, t('stats.groupsHint'))),
          h('div', { className: 'cmll-bars', style: { marginTop: 12 } }, groupBars)),
        customSummaries.length
          ? h('section', { className: 'cmll-card' },
            h('div', { className: 'cmll-row wrap' },
              h('div', { className: 'cmll-grow' },
                h('div', { className: 'cmll-kicker' }, t('stats.customKicker')),
                h('h3', { className: 'cmll-h2' }, t('stats.customTitle'))),
              h('span', { className: 'cmll-small cmll-muted' }, t('stats.customHint'))),
            h('div', { className: 'cmll-custom-stats' },
              customSummaries.map((item) => h('div', { key: item.id, className: 'cmll-custom-stat-row' },
                h('div', { className: 'cmll-grow', style: { minWidth: 0 } },
                  h('div', { className: 'cmll-row', style: { gap: 8 } },
                    h('b', { style: { fontSize: 12.5 } }, item.name),
                    h('span', { className: 'cmll-badge-soft ' + (item.enabled ? 'good' : '') }, item.enabled ? t('custom.enabled') : t('custom.disabled')),
                    item.groups.length
                      ? h('span', { className: 'cmll-tiny cmll-muted' }, item.groups.slice(0, 4).join(' / ') + (item.groups.length > 4 ? ' …' : ''))
                      : null),
                  item.description
                    ? h('div', { className: 'cmll-tiny cmll-muted', style: { marginTop: 2 } }, item.description)
                    : null),
                h('div', { className: 'cmll-custom-stat-nums' },
                  h('span', null, `${t('stats.learned')} ${item.learned}/${item.total}`),
                  h('span', null, `${t('stats.dueReviews')} ${item.due}`),
                  h('span', null, `${t('stats.accuracy')} ${item.accuracy == null ? '—' : item.accuracy + '%'}`))))))
          : null,
        h('section', { className: 'cmll-card' },
          h('div', { className: 'cmll-row wrap' },
            h('div', { className: 'cmll-grow' },
              h('div', { className: 'cmll-kicker' }, t('stats.heatKicker')),
              h('h3', { className: 'cmll-h2' }, t('stats.heatTitle'))),
            h('div', { className: 'cmll-heat-legend' },
              h('span', null, h('i', { className: 'cmll-legend-dot', style: { background: 'var(--dsw-alias-bg-layer-2)' } }), t('bucket.unseen')),
              h('span', null, h('i', { className: 'cmll-legend-dot', style: { background: 'rgba(0,113,227,.4)' } }), t('bucket.learning')),
              h('span', null, h('i', { className: 'cmll-legend-dot', style: { background: 'rgba(255,149,0,.55)' } }), t('stats.dueBadge')),
              h('span', null, h('i', { className: 'cmll-legend-dot', style: { background: 'rgba(52,199,89,.5)' } }), t('bucket.mastered')),
              h('span', null, h('i', { className: 'cmll-legend-dot', style: { background: 'rgba(255,59,48,.5)' } }), t('stats.inWrongPool')))),
          h('div', { className: 'cmll-heat', style: { marginTop: 12 } }, heatCells)),
        h('section', { className: 'cmll-card' },
          h('div', { className: 'cmll-row' },
            h('div', { className: 'cmll-grow' },
              h('div', { className: 'cmll-kicker' }, t('stats.activityKicker')),
              h('h3', { className: 'cmll-h2' }, t('stats.activityTitle'))),
            h('span', { className: 'cmll-small cmll-muted' }, t('stats.activityHint'))),
          h('div', { className: 'cmll-activity', style: { marginTop: 12 } }, activityCols)),
        h('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: 14 } },
          h('section', { className: 'cmll-card' },
            h('div', { className: 'cmll-row' },
              h('h3', { className: 'cmll-h2 cmll-grow' }, t('stats.wrongTitle')),
              h('span', { className: 'cmll-badge-soft bad' }, String(Object.keys(store.wrongPool || {}).length))),
            wrongTable,
            h('div', { className: 'cmll-row', style: { marginTop: 10 } },
              h(Btn, { variant: 'soft', icon: 'shuffle', onClick: () => goTab('train') }, t('stats.practiceWrong')))),
          solveCard),
        h('section', { className: 'cmll-card' },
          h('h3', { className: 'cmll-h2' }, t('stats.recentTitle')),
          recentTable),
        selected ? h(CaseDetailModal, {
          caseObj: selected,
          status: CMLLCore.caseStatus(store, selected.id),
          store,
          t,
          onClose: () => setSelected(null),
          onPractice: practiceCase,
          onMarkKnown: (id) => {
            setStore((prev) => CMLLCore.markCaseKnown(prev, id, Date.now()));
            if (pushToast) pushToast(t('train.markedKnownToast').replace('{name}', selected.name), 'good', 'check');
          },
          onResetCase: (id) => {
            setStore((prev) => CMLLCore.resetCaseProgress(prev, id));
            if (pushToast) pushToast(t('stats.caseResetToast').replace('{name}', selected.name), 'good', 'refresh');
          },
        }) : null);
    }


    /* ---------- src/tabs-settings.js ---------- */
    /**
     * CMLL trainer — "设置" tab.
     */

    function downloadTextFile(text, filename, mime) {
      try {
        const blob = new Blob([text], { type: mime || 'text/plain;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(() => URL.revokeObjectURL(url), 1500);
        return true;
      } catch (e) {
        return false;
      }
    }

    function customIssueText(err, t) {
      const code = err && err.code ? err.code : 'unknown';
      const key = 'custom.err.' + code;
      let msg = t(key);
      if (!msg || msg === key) msg = (err && (err.message || err.detail)) || code;
      ['token', 'max', 'other', 'name', 'index', 'tokenIndex', 'detail'].forEach((field) => {
        if (err && err[field] != null) msg = msg.split(`{${field}}`).join(String(err[field]));
      });
      let where = '';
      if (err && err.line) where = t('custom.linePrefix').replace('{n}', String(err.line));
      else if (err && err.index) where = t('custom.itemPrefix').replace('{n}', String(err.index));
      return (where ? `${where} · ` : '') + msg;
    }

    function CustomImportModal(props) {
      const { store, setStore, t, pushToast, onClose } = props;
      const fileRef = React.useRef(null);
      const [nameInput, setNameInput] = React.useState('');
      const [text, setText] = React.useState('');
      const [fileName, setFileName] = React.useState('');
      // When a list carrying its own name is pasted, surface that name in the field
      // (only while the field is empty; typing a custom name still overrides it).
      React.useEffect(() => {
        if (nameInput.trim()) return;
        const probe = CMLLCore.parseCustomAlgList(text, { fileName });
        if (probe.name) setNameInput(probe.name);
      }, [text, fileName]);
      const hasText = text.trim().length > 0;
      const parsed = React.useMemo(
        () => (hasText ? CMLLCore.parseCustomAlgList(text, { name: nameInput.trim(), fileName }) : null),
        [hasText, text, nameInput, fileName],
      );
      const customSets = store.customSets || [];
      const existing = parsed && parsed.name
        ? customSets.find((set) => set.name.trim().toLowerCase() === parsed.name.trim().toLowerCase() || (parsed.id && set.id === parsed.id)) || null
        : null;

      const chooseFile = () => {
        if (fileRef.current) fileRef.current.click();
      };

      const onFile = (event) => {
        const file = event.target.files && event.target.files[0];
        event.target.value = '';
        if (!file) return;
        let reader;
        try {
          reader = new FileReader();
        } catch (e) {
          if (pushToast) pushToast(t('custom.fileReadFailed'), 'bad');
          return;
        }
        reader.onload = () => {
          const content = String(reader.result || '');
          setText(content);
          setFileName(file.name || '');
          if (!nameInput.trim()) {
            const probe = CMLLCore.parseCustomAlgList(content, { fileName: file.name || '' });
            if (probe.name) setNameInput(probe.name);
          }
        };
        reader.onerror = () => {
          if (pushToast) pushToast(t('custom.fileReadFailed'), 'bad');
        };
        reader.readAsText(file);
      };

      const downloadTemplate = () => {
        if (!downloadTextFile(CMLLCore.customAlgTemplate(), 'alg-list-template.txt')) {
          if (pushToast) pushToast(t('custom.templateFailed'), 'bad');
        }
      };

      const doImport = () => {
        if (!parsed || !parsed.ok) return;
        const result = CMLLCore.importCustomSet(store, {
          id: parsed.id,
          name: parsed.name,
          description: parsed.description,
          cases: parsed.cases,
        });
        if (!result.ok) {
          if (pushToast) pushToast(`${t('custom.importFailedToast')} ${customIssueText(result.error, t)}`, 'bad');
          return;
        }
        setStore(result.store);
        if (pushToast) {
          const key = result.replaced ? 'custom.replacedToast' : 'custom.importedToast';
          pushToast(t(key).replace('{name}', result.set.name).replace('{n}', String(result.total)), 'good', 'upload');
        }
        onClose();
      };

      const preview = parsed ? h('div', { className: 'cmll-import-preview' },
        h('div', { className: 'cmll-row wrap', style: { gap: 8 } },
          h('span', { className: 'cmll-badge-soft ' + (parsed.ok ? 'good' : 'bad') },
            parsed.ok ? t('custom.previewReady').replace('{n}', String(parsed.validCount)) : t('custom.previewBlocked')),
          h('span', { className: 'cmll-badge-soft' }, `${parsed.format.toUpperCase()} · ${parsed.validCount}/${parsed.validCount + parsed.invalidCount} ${t('custom.validUnit')}`),
          parsed.name ? h('span', { className: 'cmll-badge-soft' }, parsed.name) : null,
          parsed.groups.slice(0, 4).map((group) => h('span', { key: group, className: 'cmll-badge-soft' }, group)),
          existing ? h('span', { className: 'cmll-badge-soft warn' }, t('custom.willReplace').replace('{name}', existing.name)) : null),
        parsed.description ? h('div', { className: 'cmll-tiny cmll-muted', style: { marginTop: 6 } }, parsed.description) : null,
        parsed.errors.length
          ? h('div', { className: 'cmll-import-issues bad' },
            parsed.errors.slice(0, 8).map((err, index) => h('div', { key: index }, customIssueText(err, t))),
            parsed.errors.length > 8 ? h('div', { className: 'cmll-tiny cmll-muted' }, t('custom.moreIssues').replace('{n}', String(parsed.errors.length - 8))) : null)
          : null,
        parsed.warnings.length
          ? h('div', { className: 'cmll-import-issues warn' },
            parsed.warnings.slice(0, 4).map((err, index) => h('div', { key: index }, customIssueText(err, t))),
            parsed.warnings.length > 4 ? h('div', { className: 'cmll-tiny cmll-muted' }, t('custom.moreIssues').replace('{n}', String(parsed.warnings.length - 4))) : null)
          : null,
        parsed.cases.length
          ? h('div', { className: 'cmll-import-sample' },
            parsed.cases.slice(0, 4).map((item, index) => h('div', { key: index, className: 'cmll-import-row' },
              h('span', { className: 'cmll-import-name' }, item.name),
              h('code', null, item.alg),
              item.group ? h('span', { className: 'cmll-badge-soft' }, item.group) : null)),
            parsed.cases.length > 4
              ? h('div', { className: 'cmll-tiny cmll-muted' }, t('custom.moreCases').replace('{n}', String(parsed.cases.length - 4)))
              : null)
          : null) : null;

      const importLabel = parsed && parsed.ok
        ? t(existing ? 'custom.replaceBtn' : 'custom.importBtn').replace('{n}', String(parsed.validCount))
        : t('custom.importBtn').replace('{n}', '0');

      return h(Modal, { onClose, className: 'wide' },
        h('div', { className: 'cmll-row', style: { alignItems: 'flex-start', gap: 12 } },
          h('div', { className: 'cmll-grow' },
            h('div', { className: 'cmll-kicker' }, t('custom.modalKicker')),
            h('h3', { className: 'cmll-h2' }, t('custom.modalTitle')),
            h('div', { className: 'cmll-tiny cmll-muted', style: { marginTop: 4 } }, t('custom.modalDesc'))),
          h(Btn, { variant: 'icon', icon: 'close', onClick: onClose, 'aria-label': t('common.close') })),
        h('div', { className: 'cmll-import-body' },
          h('div', { className: 'cmll-field' },
            h('label', null, t('custom.nameLabel')),
            h('input', {
              className: 'cmll-input',
              value: nameInput,
              placeholder: t('custom.namePlaceholder'),
              onChange: (e) => setNameInput(e.target.value),
            })),
          h('div', { className: 'cmll-field' },
            h('label', null, t('custom.fileLabel')),
            h('div', { className: 'cmll-import-upload-row' },
              h('input', {
                ref: fileRef,
                type: 'file',
                accept: '.json,.txt,.csv,.tsv,application/json,text/plain,text/csv',
                style: { display: 'none' },
                onChange: onFile,
              }),
              h(Btn, { variant: 'soft', icon: 'upload', onClick: chooseFile }, t('custom.chooseFile')),
              h(Btn, { variant: 'ghost', icon: 'download', onClick: downloadTemplate }, t('custom.templateBtn')),
              fileName ? h('span', { className: 'cmll-tiny cmll-muted', title: fileName, style: { overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: 220 } }, fileName) : null)),
          h('div', { className: 'cmll-field' },
            h('label', null, t('custom.textLabel')),
            h('textarea', {
              className: 'cmll-textarea',
              rows: 8,
              spellCheck: false,
              value: text,
              placeholder: t('custom.placeholder'),
              onChange: (e) => { setText(e.target.value); setFileName(''); },
            })),
          preview || h('div', { className: 'cmll-import-empty' }, t('custom.emptyHint')),
          h('div', { className: 'cmll-import-footer' },
            h('span', { className: 'cmll-tiny cmll-muted' }, t('custom.keepLocalHint')),
            h('div', { className: 'cmll-row', style: { gap: 8 } },
              h(Btn, { variant: 'ghost', onClick: onClose }, t('common.cancel')),
              h(Btn, { variant: 'primary', icon: 'upload', disabled: !(parsed && parsed.ok), onClick: doImport }, importLabel)))));
    }

    function SettingsTab(props) {
      const { store, setStore, cases, t, onExport, onImportFile, onReset, algsetVersion, storageBytes, pushToast } = props;
      const settings = store.settings;
      const fileRef = React.useRef(null);
      const [confirm, setConfirm] = React.useState(null);
      const [customImportOpen, setCustomImportOpen] = React.useState(false);
      const [customDelete, setCustomDelete] = React.useState(null);
      const patch = (patchObj) => setStore((prev) => Object.assign({}, prev, {
        settings: Object.assign({}, prev.settings, patchObj),
      }));

      const toggleGroup = (key) => {
        const has = settings.groups.indexOf(key) >= 0;
        const next = has ? settings.groups.filter((g) => g !== key) : settings.groups.concat(key);
        patch({ groups: next });
      };

      const customSets = store.customSets || [];
      const customSummaries = CMLLCore.customSetSummaries(store);
      const exportCustomSet = (setObj) => {
        const ok = downloadTextFile(
          CMLLCore.exportCustomSetJson(setObj),
          `${String(setObj.name || 'algset').replace(/[\\/:*?"<>|]+/g, '-')}.json`,
          'application/json;charset=utf-8',
        );
        if (pushToast) pushToast(ok ? t('custom.exportedToast').replace('{name}', setObj.name) : t('toast.exportFailed'), ok ? 'good' : 'bad', 'download');
      };

      const previewCase = cases.find((c) => c.id === 'CMLL-S1') || cases[0];
      const palette = CMLLCore.paletteFromSettings(settings);
      const colorName = (id) => t('color.' + id);
      const validPair = (top, front) => top !== front && CMLLCore.OPPOSITE_COLOR[top] !== front;
      const chooseTop = (color) => {
        let front = settings.frontColor;
        if (!validPair(color, front)) front = CMLLCore.COLOR_IDS.find((candidate) => validPair(color, candidate)) || 'blue';
        patch({ palette: 'custom', topColor: color, frontColor: front });
      };
      const chooseFront = (color) => {
        if (!validPair(settings.topColor, color)) return;
        patch({ palette: 'custom', frontColor: color });
      };
      const chooseScheme = (value) => {
        if (value === 'custom') {
          patch({ palette: 'custom' });
          return;
        }
        const preset = CMLLCore.PRESET_COLORS[value] || CMLLCore.PRESET_COLORS.anki;
        patch({ palette: value, topColor: preset.top, frontColor: preset.front });
      };
      const colorIdOf = (hex) => CMLLCore.COLOR_IDS.find((id) => CMLLCore.COLOR_HEX[id].toLowerCase() === String(hex).toLowerCase());
      const mappingText = ['U', 'F', 'R', 'B', 'L', 'D']
        .map((face) => `${face} ${colorName(colorIdOf(palette[face]) || 'white')}`)
        .join(' · ');

      const row = (label, desc, control) => h('div', { className: 'cmll-set-row' },
        h('div', { className: 'cmll-set-copy' },
          h('b', null, label),
          h('span', null, desc)),
        control);

      const swatches = (kind, selected, onPick) => h('div', { className: 'cmll-swatches' },
        CMLLCore.COLOR_IDS.map((color) => h('button', {
          key: `${kind}-${color}`,
          type: 'button',
          className: 'cmll-swatch' + (selected === color ? ' on' : '') + (kind === 'front' && !validPair(settings.topColor, color) ? ' disabled' : ''),
          onClick: () => onPick(color),
          title: colorName(color),
        }, h('i', { style: { background: CMLLCore.COLOR_HEX[color] } }), h('span', null, colorName(color)))));

      const groupButtons = CMLLCore.GROUPS.map((group) => h('button', {
        key: group.key,
        type: 'button',
        className: 'cmll-group-toggle' + (settings.groups.indexOf(group.key) >= 0 ? ' on' : ''),
        onClick: () => toggleGroup(group.key),
        title: t('group.' + group.key + '.hint'),
      }, group.key));

      const maxActiveValue = String(settings.maxActiveLearn != null ? settings.maxActiveLearn : 4);

      return h('div', { style: { display: 'flex', flexDirection: 'column', gap: 14 } },

        h('section', { className: 'cmll-card' },
          h('div', { className: 'cmll-row' },
            h('div', { className: 'cmll-grow' },
              h('div', { className: 'cmll-kicker' }, t('settings.groupsKicker')),
              h('h3', { className: 'cmll-h2' }, t('settings.groupsTitle'))),
            h('span', { className: 'cmll-small cmll-muted' }, `${settings.groups.length}/8`)),
          h('div', { className: 'cmll-group-grid', style: { marginTop: 10 } }, groupButtons),
          h('div', { className: 'cmll-tiny cmll-muted', style: { marginTop: 8 } }, t('settings.groupsHint'))),

        h('section', { className: 'cmll-card' },
          h('h3', { className: 'cmll-h2', style: { marginBottom: 4 } }, t('settings.drillTitle')),
          h('div', { className: 'cmll-set-row' },
            h('div', { className: 'cmll-set-copy' },
              h('b', null, t('settings.learnPace')),
              h('span', null, t('settings.learnPaceDesc'))),
            h(Seg, {
              value: maxActiveValue,
              onChange: (v) => patch({ maxActiveLearn: Number(v) }),
              options: [
                { value: '0', label: t('settings.pacePause') },
                { value: '2', label: t('settings.paceSteady') },
                { value: '4', label: t('settings.paceNormal') },
                { value: '6', label: t('settings.paceFast') },
              ],
            })),
          row(t('settings.auf'), t('settings.aufDesc'), Switch({ checked: settings.auf, onChange: (v) => patch({ auf: v }), label: t('settings.auf') })),
          row(t('settings.sound'), t('settings.soundDesc'), Switch({ checked: settings.sound, onChange: (v) => patch({ sound: v }), label: t('settings.sound') })),
          row(t('settings.hints'), t('settings.hintsDesc'), Switch({ checked: settings.showHints, onChange: (v) => patch({ showHints: v }), label: t('settings.hints') })),
          row(t('settings.wrongFirst'), t('settings.wrongFirstDesc'), Switch({ checked: settings.wrongFirst, onChange: (v) => patch({ wrongFirst: v }), label: t('settings.wrongFirst') })),
          row(t('settings.randomEdges'), t('settings.randomEdgesDesc'), Switch({ checked: settings.randomEdges !== false, onChange: (v) => patch({ randomEdges: v }), label: t('settings.randomEdges') })),
          row(t('settings.reduceMotion'), t('settings.reduceMotionDesc'), Switch({ checked: settings.reduceMotion, onChange: (v) => patch({ reduceMotion: v }), label: t('settings.reduceMotion') }))),

        h('section', { className: 'cmll-card' },
          h('h3', { className: 'cmll-h2', style: { marginBottom: 4 } }, t('settings.lookTitle')),
          h('div', { className: 'cmll-set-row' },
            h('div', { className: 'cmll-set-copy' },
              h('b', null, t('settings.view')),
              h('span', null, t('settings.viewDesc'))),
            h(Seg, {
              value: settings.view === 'net' ? 'net' : '3d',
              onChange: (v) => patch({ view: v }),
              options: [{ value: 'net', label: t('view.net') }, { value: '3d', label: t('view.cube3d') }],
            })),
          h('div', { className: 'cmll-set-row', style: { alignItems: 'flex-start' } },
            h('div', { className: 'cmll-set-copy' },
              h('b', null, t('settings.palette')),
              h('span', null, t('settings.paletteDesc'))),
            h(Seg, {
              value: settings.palette,
              onChange: chooseScheme,
              options: [
                { value: 'anki', label: t('settings.paletteAnki') },
                { value: 'standard', label: t('settings.paletteStandard') },
                { value: 'custom', label: t('settings.paletteCustom') },
              ],
            })),
          h('div', { className: 'cmll-scheme-editor' },
            h('div', { className: 'cmll-field' },
              h('label', null, t('settings.topColor')),
              swatches('top', settings.topColor, chooseTop)),
            h('div', { className: 'cmll-field' },
              h('label', null, t('settings.frontColor')),
              swatches('front', settings.frontColor, chooseFront)),
            h('div', { className: 'cmll-tiny cmll-muted' }, mappingText)),
          h('div', { className: 'cmll-row', style: { gap: 16, marginTop: 12, flexWrap: 'wrap' } },
            h('div', { style: { width: 150 } }, h(CaseSvg, { corner: cornerOf(previewCase), view: 'net', palette, label: previewCase.name })),
            h('div', { style: { width: 150 } }, h(CaseSvg, { corner: cornerOf(previewCase), view: '3d', palette, label: previewCase.name, interactive: true })),
            h('div', { className: 'cmll-small cmll-muted', style: { flex: '1 1 200px', minWidth: 180 } },
              h('div', null, `${t('settings.previewCase')}: ${previewCase.name} · ${previewCase.group}`),
              h('div', { style: { marginTop: 6 } }, t('settings.paletteNote')),
              h('div', { style: { marginTop: 6 } }, t('settings.customHint'))))),

        h('section', { className: 'cmll-card' },
          h('div', { className: 'cmll-row wrap' },
            h('div', { className: 'cmll-grow' },
              h('div', { className: 'cmll-kicker' }, t('custom.kicker')),
              h('h3', { className: 'cmll-h2' }, t('custom.title'))),
            h('div', { className: 'cmll-row', style: { gap: 8, flexWrap: 'wrap' } },
              h(Btn, {
                variant: 'ghost',
                icon: 'download',
                onClick: () => {
                  const ok = downloadTextFile(CMLLCore.customAlgTemplate(), 'alg-list-template.txt');
                  if (pushToast) pushToast(ok ? t('custom.templateDownloadedToast') : t('custom.templateFailed'), ok ? 'good' : 'bad', 'download');
                },
              }, t('custom.templateBtn')),
              h(Btn, { variant: 'primary', icon: 'upload', onClick: () => setCustomImportOpen(true) }, t('custom.importOpen')))),
          h('div', { className: 'cmll-tiny cmll-muted', style: { marginTop: 5, lineHeight: 1.7 } }, t('custom.intro')),
          customSummaries.length
            ? h('div', { className: 'cmll-custom-list' },
              customSummaries.map((item) => {
                const rawSet = customSets.find((set) => set.id === item.id) || item;
                return h('div', { key: item.id, className: 'cmll-custom-row' },
                  h('div', { className: 'cmll-custom-main' },
                    h('div', { className: 'cmll-row wrap', style: { gap: 6 } },
                      h('b', { className: 'cmll-custom-name' }, item.name),
                      h('span', { className: 'cmll-badge-soft' }, `${item.total} ${t('custom.casesUnit')}`),
                      h('span', { className: 'cmll-badge-soft ' + (item.enabled ? 'good' : '') }, item.enabled ? t('custom.enabled') : t('custom.disabled')),
                      item.groups.slice(0, 3).map((group) => h('span', { key: group, className: 'cmll-badge-soft' }, group)),
                      item.groups.length > 3 ? h('span', { className: 'cmll-tiny cmll-muted' }, `+${item.groups.length - 3}`) : null),
                    item.description ? h('div', { className: 'cmll-tiny cmll-muted', style: { marginTop: 3 } }, item.description) : null,
                    h('div', { className: 'cmll-tiny cmll-muted', style: { marginTop: 4 } },
                      `${t('custom.progress')} ${item.learned}/${item.total} · ${t('custom.due')} ${item.due}${item.accuracy != null ? ` · ${t('stats.accuracy')} ${item.accuracy}%` : ''}`)),
                  h('div', { className: 'cmll-custom-actions' },
                    Switch({ checked: item.enabled, onChange: (value) => setStore((prev) => CMLLCore.setCustomSetEnabled(prev, item.id, value)), label: item.name }),
                    h(Btn, { variant: 'ghost', icon: 'download', onClick: () => exportCustomSet(rawSet) }, t('custom.exportBtn')),
                    h(Btn, { variant: 'ghost', icon: 'close', onClick: () => setCustomDelete(rawSet) }, t('custom.deleteBtn'))));
              }))
            : h('div', { className: 'cmll-custom-empty' },
              h('div', { className: 'cmll-small', style: { fontWeight: 600 } }, t('custom.emptyTitle')),
              h('div', { className: 'cmll-tiny cmll-muted', style: { marginTop: 3 } }, t('custom.emptyDesc'))),
          h('div', { className: 'cmll-tiny cmll-muted', style: { marginTop: 9, lineHeight: 1.7 } }, t('custom.priorityHint'))),

        h('section', { className: 'cmll-card' },
          h('h3', { className: 'cmll-h2', style: { marginBottom: 4 } }, t('settings.dataTitle')),
          h('div', { className: 'cmll-set-row' },
            h('div', { className: 'cmll-set-copy' },
              h('b', null, t('settings.export')),
              h('span', null, t('settings.exportDesc'))),
            h(Btn, { variant: 'soft', icon: 'download', onClick: onExport }, t('settings.exportBtn'))),
          h('div', { className: 'cmll-set-row' },
            h('div', { className: 'cmll-set-copy' },
              h('b', null, t('settings.import')),
              h('span', null, t('settings.importDesc'))),
            h(React.Fragment, null,
              h('input', {
                ref: fileRef,
                type: 'file',
                accept: 'application/json,.json',
                style: { display: 'none' },
                onChange: (e) => {
                  const file = e.target.files && e.target.files[0];
                  if (file) onImportFile(file);
                  e.target.value = '';
                },
              }),
              h(Btn, { variant: 'ghost', icon: 'upload', onClick: () => fileRef.current && fileRef.current.click() }, t('settings.importBtn')))),
          h('div', { className: 'cmll-set-row' },
            h('div', { className: 'cmll-set-copy' },
              h('b', null, t('settings.reset')),
              h('span', null, t('settings.resetDesc'))),
            h(Btn, { variant: 'bad', icon: 'refresh', onClick: () => setConfirm('reset') }, t('settings.resetBtn'))),
          h('div', { className: 'cmll-tiny cmll-muted', style: { marginTop: 8, lineHeight: 1.9 } },
            `${t('settings.storage')}: ${storageBytes != null ? (storageBytes / 1024).toFixed(1) + ' KB' : '—'} · ${t('settings.algset')}: ${algsetVersion || '—'}`,
            h('br'),
            `${t('settings.localOnly')}`)),

        h('section', { className: 'cmll-card' },
          h('h3', { className: 'cmll-h2', style: { marginBottom: 4 } }, t('settings.keysTitle')),
          h('div', { className: 'cmll-row wrap', style: { gap: 10, marginTop: 6 } },
            [['Space', t('settings.keySpace')], ['1 / 2 / 3', t('settings.keyGrade')], ['1–4', t('settings.keyDigits')], ['Esc', t('settings.keyPause')]].map((entry) => h('span', { key: entry[0], className: 'cmll-small cmll-muted', style: { display: 'inline-flex', alignItems: 'center', gap: 6 } },
              h('span', { className: 'cmll-key' }, entry[0]),
              entry[1]))),
          h('div', { className: 'cmll-split' }),
          h('div', { className: 'cmll-small cmll-muted' }, t('settings.about'))),

        confirm === 'reset'
          ? h(Modal, { onClose: () => setConfirm(null) },
            h('h3', { className: 'cmll-h2' }, t('settings.resetConfirmTitle')),
            h('p', { className: 'cmll-small cmll-muted' }, t('settings.resetConfirmBody')),
            h('div', { className: 'cmll-row', style: { justifyContent: 'flex-end', marginTop: 14 } },
              h(Btn, { variant: 'ghost', onClick: () => setConfirm(null) }, t('common.cancel')),
              h(Btn, { variant: 'bad', onClick: () => { setConfirm(null); onReset(); } }, t('settings.resetConfirm'))))
          : null,

        customDelete
          ? h(Modal, { onClose: () => setCustomDelete(null) },
            h('h3', { className: 'cmll-h2' }, t('custom.deleteTitle')),
            h('p', { className: 'cmll-small cmll-muted' }, t('custom.deleteBody').replace('{name}', customDelete.name)),
            h('div', { className: 'cmll-row', style: { justifyContent: 'flex-end', marginTop: 14 } },
              h(Btn, { variant: 'ghost', onClick: () => setCustomDelete(null) }, t('common.cancel')),
              h(Btn, {
                variant: 'bad',
                onClick: () => {
                  const removedName = customDelete.name;
                  const next = CMLLCore.removeCustomSet(store, customDelete.id);
                  setStore(next);
                  setCustomDelete(null);
                  if (pushToast) pushToast(t('custom.deletedToast').replace('{name}', removedName), 'good', 'refresh');
                },
              }, t('custom.deleteConfirm'))))
          : null,

        customImportOpen
          ? h(CustomImportModal, {
            store,
            setStore,
            t,
            pushToast,
            onClose: () => setCustomImportOpen(false),
          })
          : null);
    }


    /* ---------- src/app.js ---------- */
    /**
     * CMLL trainer — page shell and plugin registration.
     *
     * The bundle entry point (client.js) is generated by tools/build.mjs and
     * provides: React, h, CSS, CASES, CASE_BY_ID, ALG_SET_VERSION, DICT_ZH,
     * DICT_EN, NS, PANEL_ID and the fragments below in order.
     */

    const TAB_DEFS = [
      { id: 'train', icon: 'bolt', labelKey: 'tab.train' },
      { id: 'stats', icon: 'chart', labelKey: 'tab.stats' },
      { id: 'settings', icon: 'gear', labelKey: 'tab.settings' },
    ];

    function PanelIcon(props) {
      const size = props.size || 22;
      const active = !!props.active;
      // Roux bridge mark: only the two bottom blocks are solid; the top layer and
      // front/back centres are left open. Matches the red/blue/white 3D icon.svg.
      return React.createElement('svg', {
        width: size,
        height: size,
        viewBox: '0 0 64 64',
        'aria-hidden': true,
        style: { display: 'block' },
      },
      React.createElement('g', {
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 3.6,
        strokeLinejoin: 'round',
        strokeLinecap: 'round',
      },
        React.createElement('path', { d: 'M32 9 54 21v24L32 57 10 45V21Z' }),
        React.createElement('path', {
          d: 'M32 9 54 21 32 33 10 21Z',
          fill: 'currentColor',
          fillOpacity: active ? 0.28 : 0.14,
        }),
        React.createElement('path', {
          d: 'M10 29 32 41l22-12V45L32 57 10 45Z',
          fill: 'currentColor',
        })));
    }

    function Page(props) {
      const { ctx, t } = props;
      void ctx;
      const [store, setStore] = React.useState(() => CMLLCore.loadStore());
      const cases = React.useMemo(() => CMLLCore.collectCases(store, CASES), [store.customSets]);
      const casesById = React.useMemo(() => Object.fromEntries(cases.map((item) => [item.id, item])), [cases]);
      const [tab, setTab] = React.useState('train');
      const [queuedCase, setQueuedCase] = React.useState(null);
      const [toasts, setToasts] = React.useState([]);
      const [levelUp, setLevelUp] = React.useState(null);
      const keys = React.useRef(null);
      const rootRef = React.useRef(null);
      const trainSessionRef = React.useRef(null);
      const toastId = React.useRef(1);
      const prevLevel = React.useRef(CMLLCore.levelInfo(store.xp).level);
      const play = useSound(store.settings.sound);

      const pushToast = React.useCallback((text, tone, icon) => {
        const id = toastId.current;
        toastId.current += 1;
        setToasts((prev) => prev.concat({ id, text, tone, icon }).slice(-3));
        setTimeout(() => setToasts((prev) => prev.filter((item) => item.id !== id)), 2800);
      }, []);

      // persist the store (debounced) and on page unload
      React.useEffect(() => {
        const timer = setTimeout(() => CMLLCore.saveStore(store), 200);
        return () => clearTimeout(timer);
      }, [store]);
      React.useEffect(() => {
        const flush = () => { try { CMLLCore.saveStore(store); } catch (e) { /* ignore */ } };
        window.addEventListener('beforeunload', flush);
        return () => window.removeEventListener('beforeunload', flush);
      }, [store]);

      // level-up celebration
      React.useEffect(() => {
        const lv = CMLLCore.levelInfo(store.xp).level;
        if (lv > prevLevel.current) {
          prevLevel.current = lv;
          setLevelUp(lv);
          play('level');
          const timer = setTimeout(() => setLevelUp(null), 2600);
          return () => clearTimeout(timer);
        }
        prevLevel.current = lv;
        return undefined;
      }, [store.xp, play]);

      // Global document-level shortcuts while this panel is visible so clicking the
      // sidebar or controls does not steal focus from Space / 1-3 / A.
      React.useEffect(() => {
        const handler = (event) => {
          if (event.defaultPrevented || event.isComposing) return;
          const el = rootRef.current;
          if (!el || !el.isConnected || el.getClientRects().length === 0) return;
          if (window.getComputedStyle(el).visibility === 'hidden') return;
          if (el.querySelector('.cmll-overlay')) return;
          const target = event.target;
          if (target && typeof target.closest === 'function') {
            if (target.closest('input, textarea, select, [contenteditable="true"], [role="textbox"]')) return;
          }
          if (keys.current) keys.current(event);
        };
        document.addEventListener('keydown', handler);
        return () => document.removeEventListener('keydown', handler);
      }, []);

      const goTab = React.useCallback((next) => {
        setTab(next);
      }, []);

      const practiceCase = React.useCallback((caseId) => {
        setQueuedCase({ id: caseId, nonce: Date.now() });
        setTab('train');
      }, []);

      const onExport = React.useCallback(() => {
        try {
          const text = CMLLCore.exportStoreData(store);
          const blob = new Blob([text], { type: 'application/json' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          const d = new Date();
          a.href = url;
          a.download = `rubiks-cube-${d.getFullYear()}${CMLLCore.pad2(d.getMonth() + 1)}${CMLLCore.pad2(d.getDate())}.json`;
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          setTimeout(() => URL.revokeObjectURL(url), 1500);
          pushToast(t('toast.exported'), 'good', 'download');
        } catch (e) {
          pushToast(t('toast.exportFailed'), 'bad');
        }
      }, [store, pushToast, t]);

      const onImportFile = React.useCallback((file) => {
        let reader;
        try {
          reader = new FileReader();
        } catch (e) {
          pushToast(t('toast.importFailed'), 'bad');
          return;
        }
        reader.onload = () => {
          const result = CMLLCore.importStoreData(String(reader.result || ''));
          if (result.ok) {
            setStore(result.store);
            trainSessionRef.current = null;
            CMLLCore.clearActive();
            pushToast(t('toast.imported'), 'good', 'upload');
          } else {
            pushToast(t('toast.importFailed'), 'bad');
          }
        };
        reader.onerror = () => pushToast(t('toast.importFailed'), 'bad');
        reader.readAsText(file);
      }, [pushToast, t]);

      const onReset = React.useCallback(() => {
        const fresh = CMLLCore.emptyStore();
        fresh.settings = Object.assign({}, fresh.settings, { palette: store.settings.palette, topColor: store.settings.topColor, frontColor: store.settings.frontColor });
        fresh.customSets = Array.isArray(store.customSets) ? store.customSets : [];
        setStore(fresh);
        trainSessionRef.current = null;
        CMLLCore.clearActive();
        setTab('train');
        pushToast(t('toast.reset'), 'good', 'refresh');
      }, [store.settings.palette, store.settings.topColor, store.settings.frontColor, store.customSets, pushToast, t]);

      const ov = React.useMemo(() => CMLLCore.overview(store, cases), [store, cases]);
      const storageBytes = React.useMemo(() => {
        try { return JSON.stringify(store).length; } catch (e) { return null; }
      }, [store]);

      const tabContent = (() => {
        if (tab === 'stats') {
          return React.createElement(StatsTab, {
            store, setStore, cases, casesById, t, goTab, practiceCase, pushToast,
          });
        }
        if (tab === 'settings') {
          return React.createElement(SettingsTab, {
            store, setStore, cases, t, goTab, pushToast,
            onExport, onImportFile, onReset,
            algsetVersion: ALG_SET_VERSION,
            storageBytes,
          });
        }
        return React.createElement(FreeTrainTab, {
          store, setStore, cases, casesById, t, play, pushToast, goTab, keys,
          sessionRef: trainSessionRef,
          queuedCase,
          onConsumeQueuedCase: () => setQueuedCase(null),
        });
      })();

      return React.createElement('div', {
        className: 'cmll' + (store.settings.reduceMotion ? ' reduce-motion' : ''),
        tabIndex: -1,
        ref: rootRef,
        style: { outline: 'none' },
      },
      React.createElement('style', null, CSS),
      React.createElement('div', { className: 'cmll-bg', 'aria-hidden': true }),
      React.createElement('header', { className: 'cmll-head' },
        React.createElement('div', { className: 'cmll-brand' },
          React.createElement('span', { className: 'cmll-logo' }, PanelIcon({ size: 21, active: true })),
          React.createElement('div', null,
            React.createElement('h1', null, t('appTitle')),
            React.createElement('p', null, t('tagline')))),
        React.createElement('div', { className: 'cmll-head-chips' },
          ov.streak.current > 0
            ? React.createElement('span', { className: 'cmll-chip', title: t('head.streakTitle') },
              React.createElement('span', { className: 'cmll-flame' }, '\u{1F525}'),
              `${ov.streak.current} ${t('head.streakUnit')}`)
            : null,
          React.createElement('div', { className: 'cmll-xp' },
            React.createElement('div', { className: 'cmll-xp-top' },
              React.createElement('span', null, `Lv.${ov.level.level}`),
              React.createElement('span', { className: 'cmll-num' }, `${ov.level.cur}/${ov.level.need}`)),
            React.createElement('div', { className: 'cmll-xp-bar' }, React.createElement('i', { style: { width: `${ov.level.pct}%` } }))))),
      React.createElement('nav', { className: 'cmll-tabs', role: 'tablist' },
        TAB_DEFS.map((def) => React.createElement('button', {
          key: def.id,
          type: 'button',
          role: 'tab',
          'aria-selected': tab === def.id,
          className: 'cmll-tab' + (tab === def.id ? ' active' : ''),
          onClick: () => goTab(def.id),
        },
        Icon({ name: def.icon, size: 16 }),
        React.createElement('span', { className: 'cmll-tab-label' }, t(def.labelKey))))),
      React.createElement('div', { className: 'cmll-scroll' },
        React.createElement('div', { className: 'cmll-wrap' }, tabContent)),
      toasts.length ? Toasts({ items: toasts }) : null,
      levelUp
        ? React.createElement('div', { className: 'cmll-levelup', 'aria-hidden': true },
          React.createElement('div', { className: 'cmll-levelup-inner' },
            React.createElement('span', null, t('levelUp.kicker')),
            React.createElement('b', null, `Lv.${levelUp}`),
            React.createElement('div', { className: 'cmll-small', style: { color: 'var(--dsw-alias-label-secondary)', fontWeight: 500 } }, t('levelUp.body'))))
        : null);
    }

    function createPlugin(ReactLib) {
      const ReactRef = ReactLib || React;
      void ReactRef;
      return {
        inject: ['slots', 'locale'],
        apply(ctx) {
          ctx.effect(() => ctx.locale.register(NS, { zh: DICT_ZH, en: DICT_EN }), 'dsh-rubiks-cube: dictionaries');
          const t = ctx.locale.bind(NS);
          ctx.slots.inject('main', () => ctx.slots.register({
            name: 'main',
            key: PANEL_ID,
            locale: NS,
            inject: () => ({ ctx, t }),
          }, Page));
          ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({
            name: 'sidebar.panellist',
            id: PANEL_ID,
            order: 20,
            label: () => t('panel'),
            locale: NS,
          }, PanelIcon));
        },
      };
    }

    return createPlugin(React);


  },
});
