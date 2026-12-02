# HIS 组件展厅 MVP

试点版本 **0.1.0**。包含多变体按钮和单日期选择器，可查看状态、使用条件、Figma 来源、React 示例、API 和设计变量。

## 打开和验收

| 方式 | 操作 | 展示内容 |
| --- | --- | --- |
| 设计评审 | 下载并双击 `HIS-Gallery.html` | 离线交互预览。可组合按钮变体、切换状态、查看设计变量并复制代码 |
| 研发验收 | 在本目录运行 `npm install`，再执行 `npm run dev` | 访问终端显示的本地地址，展厅使用包内真实 React 组件 |
| 共享部署 | 执行 `npm run build` | 将 `dist/` 交给有访问控制的静态站点。部署到子路径时可用 `npm run build -- --base=./` |
| 重新生成离线版 | 执行 `npm run gallery:offline` | 生成可直接双击的 `HIS-Gallery.html`，无联网依赖 |

本地开发使用 Node.js 20+。试点依赖为 React 18.3.1、Ant Design 5.29.3 和 Day.js 1.11.21。离线页面与 React 展厅使用同一份状态清单和主题数据。React 运行版复用 Ant Design 的表单交互、键盘行为和日期面板。日期输入、颜色、圆角和中文星期简称按 Figma 校准，月年导航沿用 Ant 面板交互并纳入设计验收。

## 研发安装

已有安装包时，在业务项目执行以下命令。React、Ant Design 和 Day.js 以 peer dependency 的方式接入。

```sh
npm install ./aihys-his-ui-0.1.0.tgz
```

团队成员也可下载仓库源码，进入 `his-component-mvp/`，运行 `npm pack` 生成同名安装包。包保留为私有。已安装的业务项目可以与原有 Ant Design 组件同时使用。

```tsx
import { Button, DatePicker } from '@aihys/his-ui';
import '@aihys/his-ui/styles.css';

export function AppointmentFilters() {
  return (
    <form>
      <label htmlFor="appointment-date">就诊日期</label>
      <DatePicker id="appointment-date" locale="zh-CN" />
      <Button htmlType="submit">查询</Button>
    </form>
  );
}
```

日期值可使用 Day.js 受控模式，清空时收到 `null` 和空字符串。按钮文案由业务的国际化方案传入，日期组件支持 `zh-CN` 和 `en-US`。日期区间、日期时间、单独时间选择器和暗色模式留作后续批次。

## Button 按钮

[Figma 按钮组件集](https://www.figma.com/design/kEXFj9LhzsyvzwgcpqVwcK?node-id=22709-32356) 包含 1,920 个变体。展厅用样式、主题、尺寸、形状和图标位置筛选，经由「Figma 状态」打开当前组合的精确节点。

| 维度 | 支持范围 |
| --- | --- |
| 样式 | `base` 基础填充、`outline` 描边、`ghost` 幽灵、`dash` 虚线边框、`text` 文字 |
| 主题 | `primary` 主要、`default` 默认、`danger` 危险。`ghost` 额外支持 `text` 反白文字 |
| 尺寸 | `small` 24 px、`medium` 32 px、`large` 40 px。图标尺寸分别为 14、16、18 px |
| 形状 | `rectangle` 矩形、`round` 圆角矩形、`square` 方形、`circle` 圆形 |
| 图标 | 矩形与圆角矩形支持 `prefix` 和 `suffix`。方形与圆形支持短字符或 `only` 独立图标。独立图标需要 `aria-label` |
| 状态 | 默认、悬停、按下、禁用来自 Figma。键盘聚焦由浏览器 `:focus-visible` 驱动，可用 Tab 验证 |

```tsx
<Button variant="outline" theme="danger" size="small">删除</Button>
```

沿用 `import '@aihys/his-ui/styles.css'` 引入完整按钮主题。`button-design.js` 记录颜色变量来源、尺寸、Figma 节点映射和同组填充差异。虚线边框使用浏览器的 `dashed` 描边，节距随浏览器渲染而变化。

## Figma 核查

[Figma HIS 组件库](https://www.figma.com/design/kEXFj9LhzsyvzwgcpqVwcK) 基于 TDesign 组织组件，现有项目用 Ant Design 作为 React 实现层。本次只读扫到 80 个页面、272 个组件集、2,386 个独立组件和 5 个变量集合，共 331 个本地变量。统计包含图标、内部零件和演示页面，用于盘点文件结构。按钮一个组件集即有 1,920 个组合，应按真实业务切片封装。

| 设计项 | Figma 读数 | MVP 映射 |
| --- | --- | --- |
| 品牌色 | 默认 `#1C8DA0`、悬停 `#3AA5B3`、按下 `#12758B`、禁用 `#5DBDC6` | 主按钮组件级主题 |
| 文字 | 主文本 `#151819` 90% 不透明度，次级 60%，占位 40%，禁用 26%。反色文字 `#FFFFFF` 90% | 日历/输入文字与主按钮文字 |
| 边框与圆角 | 边框 `#DFE2E8`，控件 6 px，面板 8 px | 日期输入与面板 |
| DatePicker | 单日期面板约 280 × 278 px，周一开头，星期简称「一 二 三 四 五 六 日」 | 默认/展开/已选/禁用/限制日期，含中英切换 |
| TimePicker | 单独页面含 6 个组件集，覆盖 12/24 小时、有无秒、输入和面板状态 | 已盘点，留待后续封装 |

设计稿反色保留。主按钮默认和悬停的浅色文字对比度较低，生产审批需由设计和研发复核方案。

### 浅色警告色

默认警告色 `--td-warning-color` 引用第 5 级 `--td-warning-color-5`，值为 `#F3661F`，对应 Figma 色彩样式 `Warning5-Normal`。

| 用途 | 语义变量 | 色阶 | 色值 |
| --- | --- | --- | --- |
| 默认 | `--td-warning-color` | 5 | `#F3661F` |
| 浅色背景 | `--td-warning-color-light` | 1 | `#FFF1BA` |
| 浅色悬停 | `--td-warning-color-light-hover` | 2 | `#FFE48B` |
| 聚焦 | `--td-warning-color-focus` | 2 | `#FFE48B` |
| 禁用 | `--td-warning-color-disabled` | 3 | `#FFD45D` |
| 悬停 | `--td-warning-color-hover` | 4 | `#FFC02E` |
| 按下 | `--td-warning-color-active` | 6 | `#D28500` |

[Figma 警告色板](https://www.figma.com/design/kEXFj9LhzsyvzwgcpqVwcK?node-id=22089-32542)

## 三个参考的取舍

| 参考 | 采用的做法 |
| --- | --- |
| [TDesign React](https://tdesign.tencent.com/react/overview) | 组件分类与设计变量统一入口，React 组件公开清晰的 API |
| [Element Radio](https://element.eleme.cn/#/zh-CN/component/radio) | 用途、状态示例和 API 表贴近同一组件文档，便于边看边用 |
| [ABC FED Storybook](https://fed.abczs.cn/storybook/?path=/docs/welcome-introduction--docs) | 左侧组件检索、可独立切换状态的预览和参数控制 |

## 扩充组件

1. 从 Figma 找到组件集及目标变体，在 `figma-inventory.json` 可查页面节点，组件和状态节点写入 `catalog.json`。
2. 确定最小支持的业务场景，复用已有设计变量。新增主题值时同时记录 Figma 来源。
3. 封装 Ant Design 组件，补充 TypeScript 声明、使用条件、状态预览及可复制示例。
4. 运行 `npm run check`、`npm run gallery:offline` 和 `npm run build`。在展厅验收状态、视觉、键盘、禁用、清空与本地化。
5. 用 `npm pack` 生成安装包，在 HIS 测试项目验证依赖版本和实际表单接入。设计和研发确认后，再纳入批量迁移。

## 文件结构

| 文件 | 用途 |
| --- | --- |
| `figma-inventory.json` | Figma 页面与组件集数量的只读盘点 |
| `catalog.json` | 组件、状态、使用条件、API 与 Figma 节点的结构化索引 |
| `tokens.js`、`styles.css` | HIS 主题、按钮状态样式和日期面板局部样式 |
| `color-design.json` | Figma 浅色色阶、语义变量及文字色的来源映射 |
| `button-design.js`、`button-icons.json` | 按钮变体映射、变量来源和展厅示例图标 |
| `components.js`、`components.d.ts` | 可安装的 React 导出及类型 |
| `gallery.*`、`live.jsx` | 展厅界面与 React 演示入口 |
| `HIS-Gallery.html` | 可双击打开的离线评审版 |
