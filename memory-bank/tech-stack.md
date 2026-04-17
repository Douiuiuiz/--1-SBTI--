# tech-stack.md

## 文档信息

* **文档标题**：SBTI 复刻项目技术栈与实现结构文档
* **版本号**：v1.0
* **变更时间**：2026-04-17
* **文档状态**：待审核
* **适用对象**：项目首脑、文档工程师、前端开发工程师、Codex 执行工程师、测试工程师、调试工程师

## 变更记录

| 版本   | 时间         | 变更内容                                                                                            | 责任角色  |
| ---- | ---------- | ----------------------------------------------------------------------------------------------- | ----- |
| v1.0 | 2026-04-17 | 基于《product-requirements.md v1.1》输出正式技术文档，明确纯前端技术结构、目录划分、状态管理、数据组织、渲染交互、评分匹配、样式拆分、资源管理、部署方案与开发约束 | 文档工程师 |

## 一、技术栈总览

### 1.1 技术基线

本项目固定采用以下技术基线：

* HTML
* CSS
* JavaScript
* GitHub Pages 静态部署

本项目不引入以下技术：

* React
* Vue
* Node 后端
* 数据库
* 构建型框架
* 任何超出项目基线的运行时依赖

### 1.2 采用纯前端 HTML + CSS + JavaScript 的原因

本项目是内部学习用途的 1:1 复刻项目，产品边界已经固定为纯前端站点。采用原生 HTML + CSS + JavaScript，能够直接满足以下目标：

1. 与原站“纯前端、无后端”的产品属性保持一致。
2. 页面结构简单，核心难点在于题目逻辑、动态隐藏题、评分匹配和结果渲染，而不在于复杂工程化框架。
3. 纯前端结构最利于在 GitHub Pages 上直接部署和验证。
4. 通过原生 ES Modules 拆分脚本文件，可以在不引入框架的前提下完成可维护的模块化实现。
5. 该方案最适合后续 Codex 按步骤落地，避免为基础工程能力付出无关复杂度。

### 1.3 不使用后端、数据库、框架的原因

本项目不使用后端、数据库、框架，原因如下：

1. 产品需求文档已明确：无后端、无数据库、GitHub Pages 部署。
2. 当前版本不需要用户账号、历史记录、服务端计算、远程配置、管理后台。
3. 题库、结果库、静态说明、外链信息均可通过本地静态数据文件管理。
4. 前端运行时状态已足以覆盖页面切换、答题记录、隐藏题插入、评分匹配和结果展示。
5. 引入框架会改变项目技术边界，增加不必要的构建、依赖和维护成本，不符合当前项目基线。

### 1.4 GitHub Pages 的部署定位

GitHub Pages 在本项目中的定位是：

1. 作为静态站点托管环境。
2. 作为内部学习复刻版本的统一访问入口。
3. 作为无需后端环境的最终运行容器。
4. 作为验证“纯前端结构是否完整可运行”的交付目标。

GitHub Pages 只负责托管 HTML、CSS、JavaScript、图片和静态资源，不承担服务端逻辑。

## 二、项目目录结构

## 2.1 推荐目录树

```text
/
├─ index.html
├─ AGENTS.md
├─ README.md
├─ memory-bank/
│  ├─ product-requirements.md
│  ├─ tech-stack.md
│  ├─ implementation-plan.md
│  ├─ architecture.md
│  └─ progress.md
├─ assets/
│  ├─ css/
│  │  ├─ base.css
│  │  ├─ layout.css
│  │  ├─ components.css
│  │  └─ pages.css
│  ├─ js/
│  │  ├─ app.js
│  │  ├─ config/
│  │  │  └─ links.js
│  │  ├─ data/
│  │  │  ├─ questions.js
│  │  │  ├─ special-questions.js
│  │  │  ├─ dimensions.js
│  │  │  ├─ result-patterns.js
│  │  │  ├─ special-results.js
│  │  │  └─ static-content.js
│  │  ├─ state/
│  │  │  └─ store.js
│  │  ├─ renderers/
│  │  │  ├─ home-renderer.js
│  │  │  ├─ quiz-renderer.js
│  │  │  └─ result-renderer.js
│  │  ├─ logic/
│  │  │  ├─ question-flow.js
│  │  │  ├─ scoring.js
│  │  │  ├─ matcher.js
│  │  │  └─ result-resolver.js
│  │  ├─ ui/
│  │  │  ├─ navigation.js
│  │  │  ├─ progress.js
│  │  │  ├─ actions.js
│  │  │  └─ collapsible.js
│  │  └─ utils/
│  │     ├─ dom.js
│  │     ├─ array.js
│  │     ├─ scroll.js
│  │     └─ format.js
│  └─ images/
│     ├─ posters/
│     ├─ icons/
│     └─ common/
└─ favicon.ico
```

## 2.2 目录结构原则

该目录结构必须满足以下原则：

1. 适配纯前端项目，不依赖构建工具。
2. 页面、数据、逻辑、状态、样式、资源分层明确。
3. 任何单个文件都不承担全部逻辑。
4. 便于 Codex 按 implementation-plan 分步新增文件和模块。
5. `memory-bank` 与 `AGENTS.md` 位于仓库根目录，保证后续执行前可优先读取。

## 三、文件职责划分

## 3.1 根文件

### 3.1.1 index.html

职责：

1. 承载整个站点的静态骨架。
2. 提供首页、测试页、结果页三个主视图容器。
3. 提供公共挂载点，例如题目列表容器、结果区容器、作者的话折叠区容器。
4. 引入 CSS 文件。
5. 通过 `<script type="module">` 引入 `assets/js/app.js`。
6. 不直接写业务逻辑。

### 3.1.2 AGENTS.md

职责：

1. 定义项目内各角色协作边界。
2. 作为 Codex 执行前必读文档。
3. 约束需求、技术、执行之间的责任划分。

### 3.1.3 memory-bank/

职责：

1. 保存正式文档。
2. 作为后续执行、审核、回溯的唯一文档基线。
3. 为 Codex 提供稳定的产品与技术约束来源。

## 3.2 样式文件

### 3.2.1 base.css

职责：

* CSS Reset
* 字体、颜色变量、基础排版
* 基础按钮、链接、标题、列表等通用元素默认样式

### 3.2.2 layout.css

职责：

* 页面整体布局
* 主容器宽度
* 居中结构
* 区块间距
* 响应式基础布局规则

### 3.2.3 components.css

职责：

* 按钮
* 卡片
* 进度条
* 题目项
* 选项块
* 折叠区
* 结果双区块
* 提示条等可复用组件样式

### 3.2.4 pages.css

职责：

* 首页专属样式
* 测试页专属样式
* 结果页专属样式
* 页面级特殊排版与视觉强化

## 3.3 页面渲染文件

### 3.3.1 home-renderer.js

职责：

* 渲染首页文案、说明区、外链模块
* 绑定“开始测试”按钮
* 绑定首页折叠说明区

### 3.3.2 quiz-renderer.js

职责：

* 渲染测试页题目列表
* 渲染进度区
* 渲染底部提示文案
* 渲染提交按钮状态
* 处理隐藏题插入后的局部或整体重新渲染

### 3.3.3 result-renderer.js

职责：

* 渲染结果页双区块
* 渲染海报图、人格代码、中文称呼、匹配度
* 渲染长段解读、15 维评分说明、友情提示
* 渲染作者的话折叠区
* 绑定“重新测试”“回到首页”按钮

## 3.4 状态管理文件

### 3.4.1 store.js

职责：

* 维护前端运行时唯一状态对象
* 提供读取状态、更新状态、重置状态的方法
* 管理页面切换、答案写入、隐藏题插入标记、结果写入等状态更新
* 不承担渲染职责

## 3.5 数据文件

### 3.5.1 questions.js

职责：

* 存放常规题数据

### 3.5.2 special-questions.js

职责：

* 存放固定补充题与隐藏饮酒题等特殊题数据

### 3.5.3 dimensions.js

职责：

* 存放 15 个维度元数据
* 维护维度编码、名称、模型组等信息

### 3.5.4 result-patterns.js

职责：

* 存放常规人格结果模式库
* 存放常规人格匹配所需的模式定义与结果数据

### 3.5.5 special-results.js

职责：

* 存放 DRUNK、HHHH 等特殊结果数据
* 存放特殊结果触发标识相关信息

### 3.5.6 static-content.js

职责：

* 存放作者的话、镜像说明、友情提示基础文案、页脚静态内容等非题库静态文本

### 3.5.7 links.js

职责：

* 存放首页外链目标
* 存放 B 站优化版链接
* 存放 GitHub 查看入口等外链配置

## 3.6 评分与匹配逻辑文件

### 3.6.1 question-flow.js

职责：

* 生成本轮题目序列
* 打乱常规题顺序
* 插入固定补充题
* 按条件插入隐藏题
* 输出当前可见题目列表

### 3.6.2 scoring.js

职责：

* 将答案映射为数值
* 汇总维度分数
* 计算维度 L / M / H

### 3.6.3 matcher.js

职责：

* 根据 15 维等级与常规人格模式库计算匹配结果
* 输出最佳常规人格与匹配度

### 3.6.4 result-resolver.js

职责：

* 统一处理常规结果与特殊结果的最终输出
* 判断 DRUNK / HHHH 是否覆盖常规结果
* 输出最终结果对象

## 3.7 工具函数文件

### 3.7.1 dom.js

职责：

* DOM 查询与创建
* class 切换
* 安全挂载
* 清空容器

### 3.7.2 array.js

职责：

* 打乱数组
* 插入元素
* 查找序列位置等通用数组操作

### 3.7.3 scroll.js

职责：

* 页面切换后的滚动重置
* 测试重开后的滚动重置
* 保证隐藏题插入时视口策略统一

### 3.7.4 format.js

职责：

* 百分比格式化
* 编号文本格式化
* 结果文案辅助格式化

## 3.8 资源文件目录

### 3.8.1 assets/images/posters/

职责：

* 存放所有人格结果海报图
* 存放 DRUNK、HHHH 对应海报图

### 3.8.2 assets/images/icons/

职责：

* 存放图标类资源

### 3.8.3 assets/images/common/

职责：

* 存放通用图片资源

## 四、页面组织方式

## 4.1 组织方案

本项目采用 **单 HTML 多 section** 的页面组织方式。

在 `index.html` 中固定存在以下三个页面根节点：

* 首页 section
* 测试页 section
* 结果页 section

页面切换通过 JavaScript 控制显示与隐藏，不使用多 HTML 页面跳转，不使用前端路由框架，不使用服务端路由。

## 4.2 采用单 HTML 多 section 的原因

采用该方案的原因如下：

1. PRD 已明确要求在同一站点内完成首页、测试页、结果页切换。
2. GitHub Pages 部署静态单页结构最稳定，不需要额外路由配置。
3. 单 HTML 多 section 可以在同一运行时中保留与重置状态，便于控制新一轮测试、结果跳转、返回首页。
4. 隐藏题插入、提交按钮状态、进度变化都依赖统一的前端状态对象，该结构最易维护。
5. 该方案能避免多页面切换导致的数据重复初始化和逻辑分散。

## 五、状态管理方案

## 5.1 状态管理原则

本项目采用单一运行时状态对象 `appState` 管理页面与测试过程状态。
状态管理不引入外部库，不使用全局散乱变量，不把状态隐式埋入 DOM。

## 5.2 必须维护的运行时状态

运行时至少维护以下状态字段：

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

各字段含义如下：

* `currentPage`：当前页面，取值为 `home`、`quiz`、`result`
* `currentQuestionSequence`：当前轮次实际展示的题目序列
* `currentVisibleQuestionTotal`：当前可见题目总数，动态为 31 或 32
* `currentCompletedCount`：当前已完成题目数
* `answersByQuestionId`：用户答案映射，键为题目 ID，值为选项值
* `hiddenQuestionInserted`：隐藏题是否已插入
* `dimensionScores`：最终维度得分与等级结果
* `finalResult`：最终结果对象
* `shouldResetScroll`：页面切换时是否需要滚动重置

## 5.3 滚动位置重置规则

滚动策略固定如下：

1. 首页进入测试页时，页面滚动重置到顶部。
2. 提交进入结果页时，页面滚动重置到顶部。
3. 返回首页时，页面滚动重置到顶部。
4. 重新测试时，页面滚动重置到顶部。
5. 测试过程中因隐藏题插入导致重新渲染时，不执行全页强制回顶；应保持当前阅读位置稳定，避免打断作答流程。

## 六、数据组织方案

## 6.1 数据组织原则

1. 数据与逻辑分离。
2. 常规题、特殊题、维度、结果、静态文案分文件管理。
3. 数据文件只负责导出结构化数据，不写渲染逻辑。
4. 所有字段命名统一采用 `camelCase`。
5. 同一语义字段在不同数据结构中保持一致命名，不允许同义多名。

## 6.2 常规题数据组织

常规题存放于 `questions.js`，采用数组结构，每一题为一个对象。

推荐结构：

```js
export const questions = [
  {
    id: 'q01',
    dimension: 'S1',
    text: '题干文本',
    options: [
      { label: '选项文案', value: 1 },
      { label: '选项文案', value: 2 },
      { label: '选项文案', value: 3 }
    ]
  }
];
```

## 6.3 特殊题数据组织

特殊题存放于 `special-questions.js`，包括固定补充题与隐藏饮酒题。

推荐结构：

```js
export const fixedSpecialQuestion = {
  id: 'sq-fixed-hobby',
  special: true,
  kind: 'fixed',
  text: '题干文本',
  options: [
    { label: '选项文案', value: 1 },
    { label: '饮酒', value: 4 }
  ]
};

export const hiddenSpecialQuestion = {
  id: 'sq-hidden-drink',
  special: true,
  kind: 'hidden',
  text: '题干文本',
  options: [
    { label: '选项文案', value: 1 },
    { label: '选项文案', value: 2 },
    { label: '选项文案', value: 3 },
    { label: '选项文案', value: 4 }
  ]
};
```

## 6.4 维度元数据组织

维度元数据存放于 `dimensions.js`。

推荐结构：

```js
export const dimensions = [
  { code: 'S1', name: '维度名称', group: 'selfModel' },
  { code: 'S2', name: '维度名称', group: 'selfModel' }
];
```

模型组命名统一采用英文代码值，例如：

* `selfModel`
* `emotionModel`
* `attitudeModel`
* `actionDriveModel`
* `socialModel`

## 6.5 常规结果数据组织

常规结果数据存放于 `result-patterns.js`。
每个结果对象同时承担“模式定义 + 展示数据”两类职责。

推荐结构：

```js
export const resultPatterns = [
  {
    code: 'CTRL',
    nameZh: '拿捏者',
    subtitle: '结果副说明',
    descriptionLong: '长段解读',
    poster: 'assets/images/posters/result-ctrl.webp',
    matchRate: 0,
    dimensionSummary: [],
    friendshipTip: '友情提示',
    pattern: {
      S1: 'H',
      S2: 'M',
      S3: 'L'
    }
  }
];
```

其中：

* `pattern` 用于匹配
* `matchRate` 在计算后写入最终结果对象
* `dimensionSummary` 在结果生成阶段按维度实际结果填充

## 6.6 特殊结果数据组织

特殊结果数据存放于 `special-results.js`。
特殊结果复用常规结果对象主体结构，并增加特殊字段。

推荐结构：

```js
export const specialResults = {
  DRUNK: {
    code: 'DRUNK',
    nameZh: '中文称呼',
    subtitle: '结果副说明',
    descriptionLong: '长段解读',
    poster: 'assets/images/posters/result-drunk.webp',
    matchRate: 1,
    dimensionSummary: [],
    friendshipTip: '友情提示',
    isSpecial: true,
    specialType: 'drunk',
    triggerRule: 'drinkHiddenOption'
  },
  HHHH: {
    code: 'HHHH',
    nameZh: '中文称呼',
    subtitle: '结果副说明',
    descriptionLong: '长段解读',
    poster: 'assets/images/posters/result-hhhh.webp',
    matchRate: 0.6,
    dimensionSummary: [],
    friendshipTip: '友情提示',
    isSpecial: true,
    specialType: 'fallback',
    triggerRule: 'matchRateBelow60'
  }
};
```

## 6.7 作者的话等静态内容组织

作者的话、镜像说明、首页说明文案等静态内容统一放入 `static-content.js`。

推荐结构：

```js
export const staticContent = {
  mirrorNotice: {
    title: '关于本镜像',
    body: '说明文案'
  },
  authorMessage: {
    title: '作者的话',
    body: '作者的话正文'
  }
};
```

## 6.8 字段命名统一规则

字段命名规则固定如下：

1. JavaScript 数据字段统一使用 `camelCase`。
2. ID 字段统一命名为 `id`。
3. 题目所属维度统一命名为 `dimension`。
4. 中文名称统一命名为 `nameZh`。
5. 结果副说明统一命名为 `subtitle`。
6. 长文案统一命名为 `descriptionLong`。
7. 友情提示统一命名为 `friendshipTip`。
8. 结果海报图统一命名为 `poster`。
9. 特殊结果标识统一命名为 `isSpecial`。
10. 触发规则统一命名为 `triggerRule`。

## 七、渲染与交互方案

## 7.1 首页渲染

首页渲染由 `home-renderer.js` 完成，流程如下：

1. 读取 `static-content.js` 与 `links.js`。
2. 渲染标题区。
3. 渲染作者信息区。
4. 渲染外链模块。
5. 渲染“关于本镜像”折叠区。
6. 绑定“开始测试”按钮点击事件。

## 7.2 测试页题目列表渲染

测试页题目列表由 `quiz-renderer.js` 根据 `appState.currentQuestionSequence` 渲染。
渲染单位为题目卡片，每个题目卡片包含：

* 题号
* 维度隐藏标签区
* 题干
* 选项列表

题号按当前题目序列顺序生成，不使用题库原始编号直接展示。

## 7.3 选项点击与改选

选项交互规则如下：

1. 点击选项后，写入 `answersByQuestionId[questionId]`。
2. 同一题在提交前允许改选。
3. 改选后直接覆盖原值，以最后一次选择为准。
4. 选中状态由最新状态驱动重新渲染或局部更新。
5. 答案写入后立即刷新完成数、进度条和提交按钮状态。

## 7.4 进度更新

进度更新由 `progress.js` 负责。
更新依据为：

* `currentCompletedCount`
* `currentVisibleQuestionTotal`

更新内容包括：

1. 顶部数字进度文本
2. 顶部进度条宽度
3. 底部提示文案状态

## 7.5 提交按钮解禁

提交按钮状态由 `actions.js` 或 `quiz-renderer.js` 内统一逻辑控制。
规则固定如下：

1. 当前可见题目全部完成前，按钮禁用。
2. 当前可见题目全部完成后，按钮解禁。
3. 隐藏题插入后，若新增题未作答，按钮必须立即恢复或保持禁用。
4. 不允许仅根据初始 31 题状态判断提交可用性。

## 7.6 隐藏题插入后的重新渲染

隐藏题插入由 `question-flow.js` 触发，重新渲染策略如下：

1. 当固定补充题答案命中“饮酒”条件时，检查 `hiddenQuestionInserted`。
2. 若尚未插入，则将隐藏题插入当前题目序列。
3. 更新 `currentVisibleQuestionTotal` 为 32。
4. 重新渲染测试页题目列表。
5. 重新计算已完成数。
6. 重新计算提交按钮状态。
7. 重新刷新进度显示。
8. 不清空已完成的其他题答案。

## 7.7 结果页渲染

结果页渲染由 `result-renderer.js` 完成，流程如下：

1. 读取 `appState.finalResult`。
2. 渲染顶部双区块：

   * 左侧海报图
   * 右侧人格代码、中文称呼、匹配度、结果副说明
3. 渲染长段解读。
4. 渲染 15 维评分说明。
5. 渲染友情提示。
6. 渲染作者的话折叠区。
7. 绑定“重新测试”“回到首页”。

## 7.8 返回首页与重新测试

### 返回首页

1. 将 `currentPage` 切换为 `home`。
2. 不恢复测试中途进度。
3. 滚动重置到顶部。

### 重新测试

1. 调用 `store.resetTestState()`。
2. 重新生成题目序列。
3. 切换到测试页。
4. 滚动重置到顶部。
5. 按新一轮测试启动。

## 7.9 作者的话折叠交互

作者的话折叠交互由 `collapsible.js` 负责。
规则如下：

1. 作者的话模块始终独立渲染。
2. 展开与收起仅影响内容显隐。
3. 不影响结果对象状态。
4. 不与人格结果绑定切换。

## 八、评分与结果计算方案

## 8.1 题目答案映射数值

每个选项对象包含 `value` 字段。
评分时直接读取 `answersByQuestionId[questionId]` 中记录的数值作为该题分数。

常规题数值范围：

* 1
* 2
* 3

特殊题数值范围：

* 1
* 2
* 3
* 4

## 8.2 维度汇总方式

维度汇总由 `scoring.js` 实现。
流程如下：

1. 遍历当前常规题答案。
2. 按题目 `dimension` 归并。
3. 将同一维度对应的两道常规题分值累加。
4. 输出维度总分表。

隐藏饮酒题不参与 15 维常规人格计算，隐藏饮酒题只用于特殊结果触发判断。

## 8.3 L / M / H 计算方式

每个维度的等级计算规则固定如下：

* 总分 ≤ 3：L
* 总分 = 4：M
* 总分 ≥ 5：H

计算结果输出格式示例：

```js
{
  S1: { score: 5, level: 'H' },
  S2: { score: 4, level: 'M' }
}
```

## 8.4 类型匹配模块

类型匹配必须组织为独立模块 `matcher.js`，不得与 DOM 渲染耦合。

模块职责：

1. 输入维度等级结果。
2. 遍历常规人格模式库。
3. 计算每个人格模式与当前维度组合的距离或命中情况。
4. 输出最佳常规结果对象、匹配度、命中摘要。

匹配模块输出的是“常规结果候选”，不是最终页面结果。

## 8.5 DRUNK / HHHH 特殊结果覆盖规则

最终结果由 `result-resolver.js` 统一决策，覆盖规则如下：

1. 若隐藏饮酒题命中特定触发条件，直接输出 DRUNK。
2. 否则先执行常规人格匹配。
3. 若最佳常规人格匹配度低于 60%，输出 HHHH。
4. 否则输出常规人格最佳结果。

决策优先级固定如下：

1. DRUNK
2. HHHH
3. 常规人格结果

## 九、样式组织方案

## 9.1 CSS 拆分原则

CSS 固定拆分为以下四类文件：

* 基础样式
* 布局样式
* 组件样式
* 页面样式

禁止将所有样式全部堆入单一 CSS 文件。

## 9.2 基础样式

`base.css` 负责以下内容：

* Reset
* body 基础背景与排版
* 字号层级
* 颜色变量
* 间距变量
* 链接默认样式
* 通用辅助类

## 9.3 页面样式

`pages.css` 负责以下内容：

* 首页标题区、说明区、外链区
* 测试页顶部进度区、题目长列表区、底部操作区
* 结果页顶部双区块、长段解读区、15 维说明区、友情提示区、作者的话区

## 9.4 组件样式

`components.css` 负责以下内容：

* 主按钮
* 次按钮
* 禁用按钮
* 卡片容器
* 进度条
* 题目卡片
* 选项块
* 折叠区
* 结果信息块

## 9.5 如何避免样式堆积

为避免样式全部堆进一个文件，执行规则如下：

1. 页面结构样式写入 `pages.css`。
2. 多页面共用组件样式写入 `components.css`。
3. 全局变量和排版规则写入 `base.css`。
4. 布局系统、容器宽度、区块间距写入 `layout.css`。
5. 新增样式时先判断归属，再写入对应文件，不允许“先塞一个文件再说”。

## 十、资源管理方案

## 10.1 海报图存放位置

所有人格结果海报图统一存放于：

```text
assets/images/posters/
```

## 10.2 图标与其他静态资源存放位置

* 图标存放于 `assets/images/icons/`
* 通用图片存放于 `assets/images/common/`

## 10.3 外链配置

首页外链不得散写在多个渲染文件中。
所有外链统一写入 `assets/js/config/links.js` 静态配置文件。

推荐结构：

```js
export const links = {
  bilibiliOptimized: 'https://...',
  githubMirror: 'https://...',
  originalAuthor: 'https://...'
};
```

## 10.4 结果图资源命名规则

结果海报图命名规则固定如下：

```text
result-人格代码.webp
```

示例：

```text
result-ctrl.webp
result-drunk.webp
result-hhhh.webp
```

命名规则要求：

1. 全部小写。
2. 使用中划线分隔。
3. 与结果对象 `code` 建立稳定映射。
4. 禁止使用含空格、中文、临时后缀的文件名。

## 十一、部署方案

## 11.1 GitHub Pages 部署方式

本项目部署方式固定为 GitHub Pages 静态部署。
仓库中至少包含以下可发布文件：

* `index.html`
* `assets/` 目录
* `favicon.ico`

`memory-bank` 与 `AGENTS.md` 必须纳入仓库，但不参与前端页面渲染。

## 11.2 当前项目不需要后端环境的原因

当前项目不需要后端环境，原因如下：

1. 所有页面均为静态页面。
2. 所有题目与结果数据均为静态数据。
3. 所有评分、匹配、特殊结果判断均可在浏览器本地完成。
4. 当前版本不需要登录、存储、鉴权、统计接口或动态下发配置。

## 11.3 必须纳入仓库的文件

必须纳入仓库的文件包括：

* `index.html`
* `assets/css/` 全部文件
* `assets/js/` 全部文件
* `assets/images/` 全部资源
* `favicon.ico`
* `AGENTS.md`
* `memory-bank/` 全部正式文档

## 十二、开发约束

## 12.1 执行节奏约束

后续开发必须遵守以下规则：

1. 一次只实现 `implementation-plan.md` 的当前步骤。
2. 不跨步骤提前堆叠未进入执行范围的功能。
3. 每一步完成后再进入下一步。

## 12.2 文件组织约束

1. 不允许把所有逻辑塞进单文件。
2. 不允许把数据、渲染、状态、评分、工具函数混写在同一文件。
3. 不允许在 `index.html` 中内联大段业务脚本。
4. 不允许将所有 CSS 堆入单一文件。

## 12.3 PRD 服从约束

1. 不允许擅自改动 PRD 已确认的页面结构。
2. 不允许擅自改动 PRD 已确认的题量逻辑。
3. 不允许擅自删改隐藏饮酒题、DRUNK、HHHH。
4. 不允许擅自改动首页外链模块、关于本镜像说明区、结果页作者的话折叠区、结果页双区块结构。
5. 不允许将整页列表式答题改成逐题翻页式。

## 12.4 文档读取约束

Codex 在开始执行前，必须先读取以下文档：

1. `memory-bank/product-requirements.md`
2. `memory-bank/tech-stack.md`
3. `memory-bank/implementation-plan.md`
4. `AGENTS.md`

未读取上述文档，不得直接进入代码执行阶段。

## 十三、技术结论

本项目推荐采用以下最终技术结构：

1. 使用单一 `index.html` 作为站点入口，内部以多 section 组织首页、测试页、结果页。
2. 使用原生 ES Modules 将数据、状态、渲染、评分、匹配、工具函数拆分为独立文件。
3. 使用单一运行时状态对象管理页面切换、题目序列、答案记录、隐藏题插入、结果对象与滚动策略。
4. 使用独立数据文件管理常规题、特殊题、维度元数据、常规结果、特殊结果与静态文案。
5. 使用独立逻辑文件处理题目流转、维度评分、人格匹配与特殊结果覆盖。
6. 使用分层 CSS 文件管理基础样式、布局样式、组件样式和页面样式。
7. 使用 GitHub Pages 部署完整静态站点，不引入后端、数据库、框架或构建型工具。

本技术结构直接服务于后续 Codex 分步执行，目标是在不突破项目基线的前提下，实现稳定、清晰、可维护的纯前端 1:1 复刻工程。