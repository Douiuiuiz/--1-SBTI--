# architecture.md

## 文档信息

* **文档标题**：SBTI 复刻项目架构文档
* **版本号**：v1.3
* **更新时间**：2026-04-18

## 一、项目整体目标架构说明

本文档记录的是 **批准架构与当前已落地的结构状态**。截至 Step 06，项目已经完成：

1. 目录结构初始化
2. `index.html` 三页面 section 骨架
3. 基础 CSS 文件分层
4. 应用入口与基础状态对象
5. 首页静态内容与外链配置
6. 首页渲染与最小 `home -> quiz` 页面切换入口

当前仍然没有进入题目数据、题目流、提交逻辑、评分逻辑、结果逻辑、结果页渲染与完整页面流转实现阶段。本文档的作用仍然是固定目录结构、模块边界、页面骨架、文件职责与主要数据流关系，不扩展任何超出批准技术边界的实现方向。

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
* `#home`
* `#quiz`
* `#result`

2. 挂载点：
* `#home-content`
* `#quiz-progress`
* `#quiz-questions`
* `#quiz-actions`
* `#result-hero`
* `#result-details`
* `#author-message`

3. 默认显隐：
* `home` 默认可见
* `quiz` 默认隐藏
* `result` 默认隐藏

### 3.2 基础状态

`assets/js/state/store.js` 已经落地为唯一运行时状态源，当前状态字段固定为：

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

该模块当前只负责：

1. 读取状态
2. 更新状态
3. 重置测试状态

该模块当前仍不负责 DOM 操作与页面渲染。

### 3.3 首页已落地模块

截至 Step 06，首页相关结构已经从“纯挂载点”进入“部分实现”状态：

1. `assets/js/data/static-content.js`
负责首页静态内容与作者静态内容占位。

2. `assets/js/config/links.js`
负责首页外链目标配置。

3. `assets/js/renderers/home-renderer.js`
负责读取首页静态内容与外链配置，并渲染到 `#home-content`。当前已渲染：
* 首页标题区
* “开始测试”按钮
* 原作者信息区
* 外链模块
* “关于本镜像”说明区

4. `assets/js/ui/navigation.js`
当前只负责最小 `home -> quiz` 显隐切换，并同步更新 `currentPage`。

5. `assets/js/app.js`
作为应用入口，当前负责初始化默认首页状态，并在启动时触发首页渲染。

### 3.4 尚未落地的结构职责

以下职责仍保留为后续 Step 实现，不得提前写入当前模块：

1. `questions.js`、`special-questions.js`、`dimensions.js`
尚未落地正式题目与维度数据。

2. `quiz-renderer.js`
尚未开始题目序列渲染、进度渲染、操作区逻辑接入。

3. `question-flow.js`
尚未开始题目序列生成、固定补充题插入、隐藏题插入。

4. `progress.js`、`actions.js`
尚未开始进度计算、提交状态控制、答题交互。

5. `scoring.js`、`matcher.js`、`result-resolver.js`、`result-renderer.js`
尚未开始评分、匹配、结果解析与结果页渲染。

## 四、页面组织方式

### 4.1 首页

首页当前由 `home-renderer.js` 输出到 `#home-content`，并保持以下结构职责：

1. 展示标题与进入测试入口
2. 展示原作者信息区
3. 展示首页外链模块
4. 展示“关于本镜像”说明区

当前首页不负责：

1. 生成题目序列
2. 初始化题目数据
3. 渲染测试页题目
4. 渲染结果页内容

### 4.2 测试页

测试页当前仍只保留骨架挂载点。Step 06 之后唯一新增的行为是：点击首页“开始测试”按钮后，允许切换到测试页骨架显示。

当前测试页仍不负责：

1. 题目序列展示
2. 进度展示
3. 提交逻辑
4. 评分逻辑

### 4.3 结果页

结果页当前仍停留在骨架挂载阶段，尚未接入数据与渲染。

## 五、主要数据流关系

截至 Step 06，当前已落地的最小数据流如下：

1. `app.js` 初始化首页状态
2. `app.js` 调用 `renderHomePage()`
3. `home-renderer.js` 从 `static-content.js` 与 `links.js` 读取数据
4. `home-renderer.js` 输出首页 DOM 到 `#home-content`
5. 点击“开始测试”按钮后调用 `showQuizPage()`
6. `navigation.js` 负责切换 `home`、`quiz`、`result` 的显隐状态
7. `navigation.js` 更新 `store.js` 中的 `currentPage`

这个数据流目前只覆盖首页展示与最小入口切换，不代表完整测试流程已经开始。

## 六、当前结论

当前架构方向未变化，仍严格遵循批准文档。Step 06 之后，项目已从“页面骨架存在”推进到“首页模块部分可运行”，但测试流、评分流、结果流和完整交互闭环仍全部保留到后续 Step 单独实现。
