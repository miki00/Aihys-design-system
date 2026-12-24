# HIS 组件展厅 MVP

TDesign React 试点版本 **0.2.1-tdesign.0**。`UI-PC / Components` 下有 7 个分类、86 个规划入口，其中 12 组已实现组件并接入展厅：Button、DatePicker、Switch、Dropdown、Tabs、Pagination、Cascader、Input、Link、Select、Table、Collapse；其余 74 个入口等待补充。`npm run check` 会校验目录总数、组件导出和 README 清单的一致性。

## 打开和验收

| 方式 | 操作 | 展示内容 |
| --- | --- | --- |
| 设计评审 | 下载并双击 `HIS-Gallery.html` | 离线预览。可对照按钮状态、查看设计变量并复制代码 |
| 研发验收 | 在本目录运行 `npm install`，再执行 `npm run dev` | 访问终端显示的本地地址，展厅使用包内真实 React 组件 |
| 共享部署 | 执行 `npm run build` | 将 `dist/` 交给有访问控制的静态站点。部署到子路径时可用 `npm run build -- --base=./` |
| 重新生成离线版 | 执行 `npm run gallery:offline` | 生成可直接双击的 `HIS-Gallery.html`，无联网依赖 |

本地开发使用 Node.js 20+。展厅开发使用 React 18.3.1、TDesign React 1.19.0 和 Day.js 1.11.21。`0.2.1-tdesign.0` 修复 Collapse 的标准 `.js` ESM 入口、样式集中导入与 React 16.13.1 兼容，不修改视觉规范及对外 API。离线页面与 React 展厅使用同一份状态清单和主题数据。React 展厅直接使用包中封装组件和正式样式。HIS 主题应用于组件和日期弹层。日期格式、星期顺序、尺寸和交互按 Figma 与展厅规范验收。

## 已实现组件清单

| 组件组 | 导出 | 主要用途 |
| --- | --- | --- |
| Button | `Button` | 操作触发 |
| DatePicker | `DatePicker` | 日期录入 |
| Switch | `Switch` | 二元开关 |
| Dropdown | `Dropdown` | 操作菜单 |
| Tabs | `Tabs` | 关联内容切换 |
| Pagination | `Pagination` | 列表分页 |
| Cascader | `Cascader` | 层级数据选择 |
| Input | `Input`、`InputGroup`、`Textarea` | 文本录入 |
| Link | `Link` | 页面或资源导航 |
| Select | `Select` | 单选、多选及搜索 |
| Table | `Table` | 结构化业务列表 |
| Collapse | `Collapse` | 详情分组展开收起 |

## 研发安装

已有安装包时，在业务项目执行以下命令。React、React DOM、TDesign React 和 Day.js 以 peer dependency 的方式接入。业务项目复用已有的 React 版本，并使用试点锁定的 TDesign React 1.19.0。

```sh
npm install ./aihys-his-ui-0.2.1-tdesign.0.tgz tdesign-react@1.19.0
```

团队成员也可下载仓库源码，进入 `his-component-mvp/`，运行 `npm pack` 生成同名安装包。包保留为私有。在 HIS 测试分支将新组件与原有 Ant Design 4.17 控件同屏测试，并执行该项目原有的生产构建。

```tsx
import { Button, Collapse, DatePicker, Table } from '@aihys/his-ui';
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

## HysButton 按钮

[Figma 按钮组件集](https://www.figma.com/design/kEXFj9LhzsyvzwgcpqVwcK?node-id=22709-32356) 包含 1,920 个变体。展厅纵向展示基础用法、禁用状态、文字按钮、图标按钮、加载中、不同尺寸，随后是使用规范和代码与 API。可用鼠标或键盘查看交互效果，点击「代码」展开当前示例，从代码块底部复制。

| 维度 | 支持范围 |
| --- | --- |
| 样式 | `base` 基础填充、`outline` 描边、`ghost` 幽灵、`dash` 虚线边框、`text` 文字 |
| 主题 | `primary` 主要、`default` 默认、`danger` 危险。`ghost` 额外支持 `text` 反白文字 |
| 尺寸 | `small` 24 px、`medium` 32 px、`large` 40 px。图标尺寸分别为 14、16、18 px |
| 形状 | `rectangle` 矩形、`round` 圆角矩形、`square` 方形、`circle` 圆形 |
| 图标 | 矩形与圆角矩形支持 `prefix` 和 `suffix`。方形与圆形支持短字符或 `only` 独立图标。独立图标需要 `aria-label` |
| 状态 | 默认、悬停、按下、禁用来自 Figma。键盘聚焦由浏览器 `:focus-visible` 驱动，可用 Tab 验证 |
| 加载 | `loading` 由调用方在异步操作期间控制，显示加载指示并阻止重复触发 |

```tsx
<Button variant="outline" theme="danger" size="small">删除</Button>
```

沿用 `import '@aihys/his-ui/styles.css'` 引入完整按钮主题。`button-design.js` 记录颜色变量来源、尺寸、Figma 节点映射和同组填充差异。虚线边框使用浏览器的 `dashed` 描边，节距随浏览器渲染而变化。

## HysSwitch 开关

展厅提供基础开关、禁用、文字、图标、加载和三种尺寸的交互示例。用 `checked` 和 `onChange` 接入受控状态，或用 `defaultChecked` 设置非受控初始状态。请用 `aria-label` 或 `aria-labelledby` 为开关提供固定的可访问名称。[Figma 开关组件集](https://www.figma.com/design/kEXFj9LhzsyvzwgcpqVwcK?node-id=45757-378284)

## Dropdown、Pagination 和 Cascader

- `Dropdown` 收纳操作，支持图标、分隔线、主题、禁用和多级菜单。通过 `onSelect` 接收末级选项。
- `Pagination` 支持默认与极简布局、总条数、页大小和页码跳转。服务端分页通过 `onChange` 收到新页码和页大小。
- `Cascader` 用于单选或多选层级数据，支持禁用选项、搜索、清空和三种尺寸。各选项需提供唯一的 `value`。

## HysInput 输入框

展厅展示基础输入、清空、密码显隐、分隔组合、多行文本、校验状态和三种尺寸。`Input`、`InputGroup` 与 `Textarea` 从包入口导出。请为各字段关联标签，`onChange` 返回当前字符串。

## HysLink 链接

展厅展示五种主题、禁用、下划线、前后图标和三种尺寸。`Link` 从包入口导出。通过 `href` 指定目标地址。

## HysSelect 选择器

[Select Figma 来源](https://www.figma.com/design/kEXFj9LhzsyvzwgcpqVwcK?node-id=30450-105768)。展厅沿用 Button 的页头、目录、示例卡片、折叠代码、复制、规范和 API 表。提供基础单选、多选、分组、搜索、清空、前置图标、禁用和三档尺寸共 8 组示例。科室名称为演示数据；搜索与清空在 Figma 基础样式上补充实际交互。

`Select` 从包入口导出，基于 TDesign React。支持受控和非受控选择、分组禁用项、标签移除、键盘选择和展开控制；单选清空返回 `null`，多选清空返回 `[]`。字段、浮层和选项提供 combobox/listbox 语义。控件高度为 24 / 32 / 40 px，选项行高按 Figma 展示区采用 22 / 28 / 36 px，圆角、品牌色和聚焦环复用 HIS 变量。多选只绘制一层边框。

`UI-PC/Components/数据录入/HysSelect/` 保存组件源码、类型、样式、示例、SVG 与来源映射。`npm run gallery:offline` 生成内嵌样式、脚本和资源的 `HIS-Select-Preview.html`，同时更新包含全部已实现组件的 `HIS-Gallery.html`。

## HysDatePicker 日期选择器

展厅包含单日期、年／月／周、日期时间、区间、多日期、禁用、三档尺寸与中英文示例。包入口的 `DatePicker` 接收 Dayjs 单日期值，其他类型示范 TDesign React 的对应模式。

## 已实现组件

当前共 12 组：Button、DatePicker、Switch、Dropdown、Tabs、Pagination、Cascader、Input、Link、Select、Table、Collapse。组件数量以 `catalog.json` 为准，86 个规划入口按 `directory.json` 的目录清单统计。

## HysTable 表格

`Table` 适用于就诊、检验、医嘱和费用等结构化数据，支持固定列、行选择、排序、筛选、展开、加载和空状态。服务端分页、筛选与排序由业务层根据回调请求数据。

```tsx
<Table columns={columns} data={rows} rowKey="id" />
```

## HysCollapse 折叠面板

`Collapse` 用于分组展示患者摘要、诊断、医嘱和费用详情，支持单开/多开、默认展开、受控状态、禁用、图标位置和无边框。重要告警不应仅放在默认收起的面板内。

```tsx
<Collapse accordion items={[{ value: 'summary', title: '就诊摘要', content: '演示内容' }]} />
```

## HysTabs 选项卡

展厅展示默认和卡片主题、图标、增减、滚动、禁用、顶部和左侧布局，以及 48 / 64 px 两档尺寸。用 `items` 提供唯一值与内容，用 `value` 和 `onChange` 接入受控选择。[Figma 选项卡示例](https://www.figma.com/design/kEXFj9LhzsyvzwgcpqVwcK?node-id=35336-319495)

## Figma 核查

[Figma HIS 组件库](https://www.figma.com/design/kEXFj9LhzsyvzwgcpqVwcK) 基于 TDesign 组织组件，本试点使用 TDesign React 作为组件底座。本次只读扫到 80 个页面、272 个组件集、2,386 个独立组件和 5 个变量集合，共 331 个本地变量。统计包含图标、内部零件和演示页面，用于盘点文件结构。按钮一个组件集即有 1,920 个组合，应按真实业务切片封装。

| 设计项 | Figma 读数 | MVP 映射 |
| --- | --- | --- |
| 品牌色 | 默认 `#1C8DA0`、悬停 `#3AA5B3`、按下 `#12758B`、禁用 `#5DBDC6` | 主按钮组件级主题 |
| 文字 | 主文本 `#151819` 90% 不透明度，次级 60%，占位 40%，禁用 26%。反色文字 `#FFFFFF` 90% | 日历/输入文字与主按钮文字 |
| 边框与圆角 | 边框 `#DFE2E8`，控件 6 px，面板 8 px | 日期输入与面板 |
| DatePicker | 单日期面板约 280 × 278 px，周一开头，星期简称「一 二 三 四 五 六 日」 | 默认/展开/已选/禁用/限制日期，含中英切换 |
| TimePicker | 单独页面含 6 个组件集，覆盖 12/24 小时、有无秒、输入和面板状态 | 已盘点，留待后续封装 |

设计稿反色保留。主按钮默认和悬停的浅色文字对比度较低，生产审批需由设计和研发复核方案。

### 浅色辅助色

| 辅助色 | 默认语义变量 | 引用色阶 | 色值 |
| --- | --- | --- | --- |
| Success 成功 | `--td-success-color` | 6 | `#07C160` |
| Warning 警告 | `--td-warning-color` | 6 | `#FF7D00` |
| Danger 危险 | `--td-error-color` | 6 | `#FA5151` |
| Info 提示 | `--td-info-color` | 6 | `#1485EE` |

Info 的浅色背景、边框和文字分别引用第 1、3、7 级。完整色阶和语义变量别名见 `color-design.json`。[Figma 语义变量](https://www.figma.com/design/kEXFj9LhzsyvzwgcpqVwcK?node-id=22090-32697)

## 三个参考的取舍

| 参考 | 采用的做法 |
| --- | --- |
| [TDesign React](https://tdesign.tencent.com/react/overview) | 组件分类与设计变量统一入口，React 组件公开清晰的 API |
| [Element Radio](https://element.eleme.cn/#/zh-CN/component/radio) | 用途、状态示例和 API 表贴近同一组件文档，便于边看边用 |
| [ABC FED Storybook](https://fed.abczs.cn/storybook/?path=/docs/welcome-introduction--docs) | 左侧组件检索、可独立切换状态的预览和参数控制 |

## 扩充组件

展厅页面以「Button 按钮」为样板。页头展示组件名称和用途，Figma 链接紧跟组件说明，间距 8 px。按各组件的实际用法纵向排列可交互示例，最后依次展示「使用规范」和「代码与 API」。

示例代码默认收起，用「代码」和箭头展开。代码区统一采用浅灰背景、近黑色等宽正文和常规字重，用主题色突出关键语法。底行左侧标注代码语言，右侧用图标和文字提供「复制代码」。

1. 在 `UI-PC/Components/` 下找到分类和组件目录，新入口登记到 `directory.json`。从 Figma 找到组件集及目标变体，在 `figma-inventory.json` 可查页面节点，组件和状态节点写入 `catalog.json`，并用 `directoryName` 关联展厅入口。
2. 确定最小支持的业务场景，复用已有设计变量。新增主题值时同时记录 Figma 来源。
3. 封装 TDesign React 组件，补充 TypeScript 声明、使用条件、状态预览及可复制示例。
4. 运行 `npm run check`、`npm run gallery:offline` 和 `npm run build`。在展厅验收状态、视觉、键盘、禁用、清空与本地化。
5. 用 `npm pack` 生成安装包，在 HIS 测试项目验证依赖版本和实际表单接入。设计和研发确认后，再纳入批量迁移。

## 文件结构

| 文件 | 用途 |
| --- | --- |
| `figma-inventory.json` | Figma 页面与组件集数量的只读盘点 |
| `UI-PC/Components/directory.json` | 展厅的分类、顺序和组件名称 |
| `catalog.json` | 组件、状态、使用条件、API 与 Figma 节点的结构化索引 |
| `tokens.js`、`styles.css` | HIS 主题及组件包样式入口 |
| `color-design.json` | Figma 浅色色阶、语义变量及文字色的来源映射 |
| `UI-PC/Components/通用组件/HysButton/` | 按钮源码、类型、样式、变体映射、展厅示例与图标 |
| `components.js`、`components.d.ts` | 可安装的 React 导出及类型 |
| `gallery.*`、`live.jsx` | 展厅界面与 React 演示入口 |
| `HIS-Gallery.html` | 可双击打开的离线评审版 |
