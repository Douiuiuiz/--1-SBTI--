# architecture.md

## Step 18 Update

### Navigation and Round Reset
1. `assets/js/ui/navigation.js`
   - `showHomePage()` now acts as a true return-to-home reset entry
   - `restartQuizPage()` now starts a fully fresh round instead of only switching visible sections
   - `showQuizPage()` and `showResultPage()` now also apply the approved scroll-top behavior

2. `assets/js/utils/scroll.js`
   - owns scroll-top behavior for page transitions
   - owns scroll preservation during hidden-question insertion rerender

### Result Page Structure
1. `assets/js/renderers/result-renderer.js`
   - still renders the existing result hero, detail blocks, and author area
   - now also renders result action buttons `#result-home-button` and `#result-retest-button`
   - binds those actions without moving navigation logic into the data layer

2. `assets/js/ui/collapsible.js`
   - still owns only the author-message expand/collapse interaction
   - now also reflects expanded visual state through a CSS class

### Updated Main Flow
1. submit quiz
2. `updateDimensionScores()`
3. `updateFinalResult()`
4. `renderResultPage()`
5. `showResultPage()` and scroll to top
6. from result page:
   - `返回首页` => reset runtime test state and show home
   - `重新测试` => generate a new round, render quiz again, and show quiz

## 文档信息

- **文档标题**：SBTI 复刻项目架构文档
- **版本号**：v1.10
- **更新时间**：2026-04-18

## 一、项目整体目标架构说明

本文档记录的是 **批准架构与当前已落地的结构状态**。截至 Step 16，项目已经完成：

1. 目录结构初始化
2. `index.html` 三页面 section 骨架
3. 基础 CSS 文件分层
4. 应用入口与基础状态对象
5. 首页静态内容与外链配置
6. 首页渲染与最小 `home -> quiz` 页面切换入口
7. 题库、特殊题、维度、结果与静态内容数据文件
8. 测试页静态骨架
9. 新一轮测试题目序列生成与固定补充题插入
10. 测试页题目列表渲染
11. 单题作答与改选
12. 进度更新与提交按钮状态
13. 饮酒隐藏题插入与状态修正
14. 评分逻辑与 15 维 L / M / H 计算
15. 常规结果匹配与结果解析

当前仍未进入特殊结果覆盖与结果页渲染阶段。

固定原则保持不变：

1. 纯前端 HTML + CSS + JavaScript
2. 无后端
3. 无数据库
4. GitHub Pages 部署
5. 单一 `index.html` 作为入口
6. 通过三个 section 组织首页、测试页、结果页
7. 通过原生 ES Modules 拆分状态、数据、逻辑、渲染、样式与工具函数
8. 不引入 React、Vue、Node 后端或构建型框架

## 二、目录结构说明

目标目录结构保持如下：

```text
/
├── index.html
├── AGENTS.md
├── README.md
├── memory-bank/
│   ├── product-requirements.md
│   ├── tech-stack.md
│   ├── implementation-plan.md
│   ├── architecture.md
│   └── progress.md
├── assets/
│   ├── css/
│   │   ├── base.css
│   │   ├── layout.css
│   │   ├── components.css
│   │   └── pages.css
│   ├── js/
│   │   ├── app.js
│   │   ├── config/
│   │   │   └── links.js
│   │   ├── data/
│   │   │   ├── questions.js
│   │   │   ├── special-questions.js
│   │   │   ├── dimensions.js
│   │   │   ├── result-patterns.js
│   │   │   ├── special-results.js
│   │   │   └── static-content.js
│   │   ├── state/
│   │   │   └── store.js
│   │   ├── renderers/
│   │   │   ├── home-renderer.js
│   │   │   ├── quiz-renderer.js
│   │   │   └── result-renderer.js
│   │   ├── logic/
│   │   │   ├── question-flow.js
│   │   │   ├── scoring.js
│   │   │   ├── matcher.js
│   │   │   └── result-resolver.js
│   │   ├── ui/
│   │   │   ├── navigation.js
│   │   │   ├── progress.js
│   │   │   ├── actions.js
│   │   │   └── collapsible.js
│   │   └── utils/
│   │       ├── dom.js
│   │       ├── array.js
│   │       ├── scroll.js
│   │       └── format.js
│   └── images/
│       ├── posters/
│       ├── icons/
│       └── common/
└── favicon.ico
```

## 三、当前已落地结构状态

### 3.1 页面骨架

`index.html` 当前已经稳定提供以下根节点与挂载点：

1. 根 section：
   - `#home`
   - `#quiz`
   - `#result`
2. 挂载点：
   - `#home-content`
   - `#quiz-progress`
   - `#quiz-questions`
   - `#quiz-actions`
   - `#result-hero`
   - `#result-details`
   - `#author-message`
3. 默认显隐：
   - `home` 默认可见
   - `quiz` 默认隐藏
   - `result` 默认隐藏

### 3.2 基础状态

`assets/js/state/store.js` 仍是唯一运行时状态源，当前字段固定为：

```js
const appState = {
  currentPage: 'home',
  currentQuestionSequence: [],
  currentVisibleQuestionTotal: 0,
  currentCompletedCount: 0,
  answersByQuestionId: {},
  hiddenQuestionInserted: false,
  dimensionScores: {},
  finalResult: null,
  shouldResetScroll: true
};
```

该模块当前负责：

1. 读取状态
2. 更新状态
3. 重置测试状态

该模块不承担 DOM 操作与页面渲染。

### 3.3 已落地模块职责

1. `assets/js/data/static-content.js`
   负责首页与结果页所需的静态内容。
2. `assets/js/config/links.js`
   负责首页外链目标配置。
3. `assets/js/renderers/home-renderer.js`
   负责读取首页静态内容与外链配置，并渲染到 `#home-content`。
4. `assets/js/renderers/quiz-renderer.js`
   截至 Step 14，负责：
   - 渲染测试页 progress/header/actions 骨架
   - 从 `store.js` 读取 `currentQuestionSequence`
   - 把当前轮次全部可见题目渲染到 `#quiz-questions`
   - 为每张题卡输出题号、维度隐藏区、题干与选项结构
   - 为题目选项接入最小点击事件
   - 把选项值写入 `answersByQuestionId`
   - 按当前状态回显选中态
   - 在答案写入后触发隐藏饮酒题插入检查
   - 在题目渲染后触发进度与提交态刷新
   该模块当前仍不负责评分、匹配与结果逻辑。
5. `assets/js/logic/question-flow.js`
   截至 Step 14，负责：
   - 常规题打乱
   - 固定补充题插入
   - 按条件插入隐藏饮酒题
   - 当前轮次题目序列生成
   - 新一轮测试状态初始化
6. `assets/js/logic/scoring.js`
   截至 Step 15，负责：
   - 从运行时答案中读取常规题分值
   - 仅以 `questions.js` 中的常规题参与 15 维汇总
   - 按 `dimension` 聚合总分
   - 将维度总分映射为 L / M / H
   - 生成结构化 `dimensionScores` 对象并写入状态
7. `assets/js/logic/matcher.js`
   截至 Step 16，负责：
   - 输入 `dimensionScores`
   - 遍历常规结果模式库
   - 计算每个常规人格模式的命中情况
   - 输出最佳常规结果候选及匹配信息
8. `assets/js/logic/result-resolver.js`
   截至 Step 16，负责：
   - 基于常规匹配结果生成运行时 `finalResult`
   - 在解析阶段生成 `matchRate`
   - 在解析阶段生成 `dimensionSummary`
   - 将最终常规结果对象写入 `store.finalResult`
9. `assets/js/ui/navigation.js`
   当前负责：
   - `home -> quiz` 页面切换
   - `quiz -> home` 页面切换
   - 在进入测试页前触发新一轮题序初始化
10. `assets/js/ui/progress.js`
   当前负责：
   - 基于 `answersByQuestionId` 与当前可见题目序列计算完成题数
   - 计算当前进度比例
   - 更新进度文本与进度条宽度
   - 回写 `currentCompletedCount`
11. `assets/js/ui/actions.js`
   当前负责：
   - 根据当前完成度切换底部提示文案
   - 在未答完前保持提交按钮禁用
   - 在答完全部当前可见题后启用提交按钮
12. `assets/js/app.js`
   作为应用入口，负责初始化默认首页状态，并在启动时触发首页渲染。

### 3.4 当前测试页状态

测试页当前已经进入“运行时题序已生成，题目可被作答并支持改选”的阶段：

1. 页面骨架已存在。
2. 点击“开始测试”后会生成本轮题目序列。
3. 当前轮次题目序列包含全部 30 道常规题和 1 道固定特殊题。
4. `currentVisibleQuestionTotal` 在新一轮开始时写为 `31`。
5. `quiz-renderer.js` 会把 `currentQuestionSequence` 作为整页列表一次性渲染到页面。
6. 当固定特殊题 `sq-fixed-hobby` 命中“饮酒”选项时，隐藏题 `sq-hidden-drink` 会被插入当前题目序列一次。
7. 隐藏题插入后，`currentVisibleQuestionTotal` 会从 `31` 切换为 `32`，且已答题答案保持不丢失。
8. `answersByQuestionId` 已能记录单题最新选择，并驱动当前题卡选中态回显。
9. 进度统计与提交按钮解锁已经接入当前答题流，并会在隐藏题插入后立即按新题量口径刷新。
10. `dimensionScores` 已可由 `scoring.js` 根据常规题答案独立计算，并写回运行时状态。
11. `finalResult` 已可由常规匹配与结果解析模块生成，但当前仍未接入特殊结果覆盖与结果页渲染。

### 3.5 尚未落地的结构职责

以下职责仍保留为后续 Step 实现，不得提前写入当前模块：

1. `quiz-renderer.js`
   提交后的结果流转。
2. `result-resolver.js`
   DRUNK / HHHH 特殊结果覆盖。
3. `result-renderer.js`
   结果页渲染。

## 四、页面组织方式

### 4.1 首页

首页当前由 `home-renderer.js` 输出到 `#home-content`，负责：

1. 展示标题与进入测试入口
2. 展示原作者信息区
3. 展示首页外链模块
4. 展示“关于本镜像”说明区

首页当前不负责：

1. 直接生成题目列表 DOM
2. 直接维护测试状态对象
3. 渲染结果页内容

### 4.2 测试页

测试页当前由两部分组成：

1. `question-flow.js`
   在进入测试流时生成本轮题序并写入运行时状态。
2. `quiz-renderer.js`
   负责渲染：
   - 进度区
   - 真实题目列表结构
   - 单题点击写入与改单题选中态回显
   - 隐藏题插入后的列表重渲染
   - 进度与完成度联动刷新
   - 底部提示区与提交按钮状态联动刷新
   - 返回首页按钮
   - 按当前完成度自动切换禁用态的提交按钮

测试页当前仍不负责：

1. 提交后的评分与匹配
2. 结果页渲染

### 4.3 结果页

结果页当前仍停留在骨架挂载阶段，尚未接入数据与渲染。

## 五、主要数据流关系

截至 Step 16，当前已落地的主要数据流如下：

1. `app.js` 初始化首页状态。
2. `app.js` 调用 `renderHomePage()`。
3. `home-renderer.js` 从 `static-content.js` 与 `links.js` 读取数据并渲染首页。
4. 点击“开始测试”按钮后调用 `showQuizPage()`。
5. `navigation.js` 在切到测试页前调用 `startNewTestRound()`。
6. `question-flow.js` 先重置旧测试态，再打乱常规题并插入固定补充题，生成新的 `currentQuestionSequence`。
7. `question-flow.js` 把 `currentQuestionSequence`、`currentVisibleQuestionTotal = 31` 等状态写入 `store.js`。
8. `navigation.js` 调用 `renderQuizPage()`。
9. `quiz-renderer.js` 从 `store.js` 读取 `currentQuestionSequence`，并把全部当前可见题目渲染到 `#quiz-questions`。
10. 用户点击某一题选项后，`quiz-renderer.js` 把 `optionValue` 写入 `answersByQuestionId[questionId]`。
11. `quiz-renderer.js` 调用 `question-flow.js::ensureHiddenDrinkQuestionInserted()`，用固定特殊题 `sq-fixed-hobby` 的当前答案检查是否需要插入 `sq-hidden-drink`。
12. 若命中“饮酒”且此前未插入，则 `question-flow.js` 把隐藏题追加到 `currentQuestionSequence`，并同步写入 `hiddenQuestionInserted = true` 与 `currentVisibleQuestionTotal = 32`。
13. `quiz-renderer.js` 基于最新 `answersByQuestionId` 与 `currentQuestionSequence` 重绘题目列表选中态和新增隐藏题。
14. `quiz-renderer.js` 调用 `progress.js`，基于当前可见题目计算 `currentCompletedCount` 与进度比例，并刷新进度文本和进度条宽度。
15. `quiz-renderer.js` 调用 `actions.js`，根据 `currentCompletedCount` 与 `currentVisibleQuestionTotal` 切换底部提示文案与提交按钮禁用状态。
16. `navigation.js` 再切换 `home`、`quiz`、`result` 的显隐状态，并同步更新 `currentPage = 'quiz'`。
17. 当后续流程需要评分时，`scoring.js` 只读取 `questions.js` 对应的答案并计算 15 维 `dimensionScores`，再写回 `store.js`。
18. 当后续流程需要常规结果时，`matcher.js` 读取 `dimensionScores` 并输出最佳常规人格候选与匹配信息。
19. `result-resolver.js` 基于匹配输出生成运行时 `finalResult`，并在解析阶段写入 `matchRate`、`dimensionSummary` 后回写 `store.js`。

这条数据流当前只覆盖“开始测试 -> 新一轮测试初始化 -> 题目列表渲染 -> 单题答题写入与改选 -> 隐藏题按条件插入 -> 进度/提交态联动刷新 -> 常规题 15 维评分可独立计算 -> 常规结果可独立匹配与解析 -> 进入 quiz 页面后的本地状态维护”，不代表完整测试流程已经打通。

## 六、当前结论

当前架构方向未变，仍严格遵循批准文档。Step 16 之后，项目已经从“可基于常规题答案独立计算 15 维总分与 L / M / H 等级，并写入 `dimensionScores` 状态”推进到“可基于 `dimensionScores` 完成常规人格匹配，并解析出不污染源数据对象的运行时 `finalResult`”。特殊结果覆盖、结果页与完整交互闭环仍全部保留到后续 Step 单独实现。
## Step 17 更新

### 结果页模块职责

1. `assets/js/logic/result-resolver.js`
   - 在常规结果解析之上补充最终覆盖规则
   - 优先根据隐藏饮酒题答案决定是否输出 `DRUNK`
   - 未命中 `DRUNK` 时再读取常规最佳匹配
   - 常规最佳匹配度低于 `0.6` 时输出 `HHHH`
   - 统一生成页面使用的运行时 `finalResult` 对象并写入 `store.finalResult`

2. `assets/js/renderers/result-renderer.js`
   - 读取运行时 `finalResult`
   - 渲染 `#result-hero` 顶部双区块
   - 渲染 `#result-details` 中的长段解读、十五维摘要与友情提示
   - 渲染 `#author-message` 中独立的作者话术折叠区

3. `assets/js/ui/collapsible.js`
   - 只负责作者的话展开/收起交互
   - 不参与结果判断，不读取人格结果字段

4. `assets/js/ui/navigation.js`
   - 现已补充最小 `quiz -> result` 可见性切换
   - 仍未进入 Step 18 的返回首页、重新测试与滚动重置逻辑

### 当前主要数据流补充

在 Step 16 的数据流基础上，当前新增：

1. 用户点击测试页提交按钮
2. `quiz-renderer.js` 触发 `updateDimensionScores()`
3. `quiz-renderer.js` 触发 `updateFinalResult()`
4. `result-resolver.js` 生成最终页面级 `finalResult`
5. `result-renderer.js` 读取 `store.finalResult` 并渲染结果页
6. `navigation.js` 切换到 `result` 页面

### 当前未落地部分

以下内容仍保留到 Step 18：

1. 结果页回到首页
2. 结果页重新测试
3. 滚动重置策略
4. 样式收尾与部署准备
