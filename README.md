# AiHYS Design System

面向HIS设计系统与 React 组件展厅，连接 Figma 设计规范、设计变量、组件实现与交付验收。

[组件展厅源码](https://github.com/miki00/Aihys-design-system/tree/main/his-component-mvp) · [完整 HTML 展厅](https://github.com/miki00/Aihys-design-system/blob/main/his-component-mvp/HIS-Gallery.html) · [Figma 设计源](https://www.figma.com/design/kEXFj9LhzsyvzwgcpqVwcK/Aihys-Design) · [构建记录](https://github.com/miki00/Aihys-design-system/actions/workflows/his-component-mvp.yml?query=branch%3Amain)

## 项目概述

AiHYS Design System 以 Figma HIS 组件库为视觉依据，基于 TDesign React 封装组件，并通过统一展厅展示使用方式、交互状态、示例代码与 API。项目为设计、研发和验收提供共同的参考入口，也为 AI 辅助开发提供可读取的组件目录与来源信息。

当前版本为 **`0.2.1-tdesign.0`**，处于 MVP 持续扩充阶段。组件目录包含 **7 个分类、86 个规划入口**，其中 **12 个组件已实现并接入展厅文档**；其余 74 个入口仍待补充。

## 核心能力

- **统一组件展厅**：沿用 Button 页的展示规范，提供组件检索、页面目录、交互示例、折叠代码、代码复制、使用规范和 API 表。
- **可追溯的设计实现**：组件关联 Figma 页面或节点；设计变量、状态映射和图标资源随代码维护。
- **React 组件封装**：以 TDesign React 为基础，提供 HIS 主题、组件导出及 TypeScript 类型声明。
- **离线评审交付**：将样式、脚本和展示资源内嵌为独立 HTML，下载后可直接打开，评审时无需安装开发环境。
- **结构化组件说明**：通过 `catalog.json` 记录组件导出、状态、使用规则、属性和 Figma 来源，便于工具检索与维护。
- **自动构建与打包**：使用 GitHub Actions 执行检查、展厅构建、组件打包和独立消费项目的安装验证。

## 分支说明

| 分支 | 当前内容 |
| --- | --- |
| `main` | 默认分支，提供组件实现、完整展厅、离线 HTML、构建流程和设计系统试点文档 |
| `mvp-his-component-gallery` | 组件展厅 MVP 的开发分支 |

从 **`main`** 获取当前组件库和展厅。下文命令均以主分支为准。

## 已实现组件

| 组件 | React 导出 | 当前覆盖范围 |
| --- | --- | --- |
| Button 按钮 | `Button` | 基础填充、描边、幽灵、虚线与文字样式；主题、尺寸、形状、图标、禁用及加载状态 |
| DatePicker 日期选择器 | `DatePicker` | 单日期、清空、禁用、日期限制、三档尺寸和中英文日历。另有年、月、周、日期时间、区间和多日期展厅示例 |
| Switch 开关 | `Switch` | 基础、文字、图标、禁用、加载及三种尺寸 |
| Dropdown 下拉菜单 | `Dropdown` | 基础操作、图标、分隔线、主题、禁用及多级菜单 |
| Tabs 选项卡 | `Tabs` | 默认和卡片主题、顶部和左侧布局、增减、滚动、禁用及两档尺寸 |
| Pagination 分页 | `Pagination` | 基础与极简分页、总条数、每页条数及快速跳转 |
| Cascader 级联选择器 | `Cascader` | 层级单选与多选、禁用选项、搜索、清空及三种尺寸 |
| Input 输入框 | `Input`、`InputGroup`、`Textarea` | 基础输入、清空、密码显隐、分隔组合、多行文本、状态及三种尺寸 |
| Link 链接 | `Link` | 五种主题、禁用、下划线、前后图标及三种尺寸 |
| Select 选择器 | `Select` | 单选、多选、分组、搜索、清空、前置图标、禁用及三种尺寸，共 8 组展示 |
| Table 表格 | `Table` | 固定列、选择、排序、筛选、展开、加载、空状态及自定义列；适用于就诊、检验、医嘱和费用等结构化列表 |
| Collapse 折叠面板 | `Collapse` | 单开/多开、默认展开、受控状态、禁用、左右/无图标及无边框；适用于患者摘要、诊断、医嘱和费用详情分组 |

> 已实现组件清单共 12 组；86 个规划入口由 7 个目录分类合计统计。自动检查会对照 `catalog.json` 与 README 清单，避免漏记组件。

具体属性和使用条件以展厅 API 与 `catalog.json` 为准。HIS 包的 `DatePicker` 用于单日录入，展厅使用 TDesign React 演示日期区间、日期时间等类型。当前 12 组已实现组件及 README 清单由 `npm run check` 自动核对；86 个规划入口按 `directory.json` 中物理目录统计，不因实现状态改变口径。

### Table 与 Collapse 接入

```tsx
import { Collapse, Table } from '@aihys/his-ui';
import '@aihys/his-ui/styles.css';

export function VisitDetails({ columns, rows }) {
  return (
    <>
      <Collapse
        accordion
        items={[{ value: 'summary', title: '就诊摘要', content: '演示内容' }]}
      />
      <Table columns={columns} data={rows} rowKey="id" />
    </>
  );
}
```

`Table` 面向结构化业务数据，支持分页配套、选择、排序、筛选、固定列与展开行。`Collapse` 适合把非首要的详细信息分组收纳；重要告警不应只放在默认收起的面板中。

## 快速开始

### 环境要求

| 依赖 | 当前要求或开发版本 |
| --- | --- |
| Node.js | 20 及以上；CI 使用 Node.js 22 |
| React / React DOM | 展厅使用 `18.3.1`；包声明的 peer dependency 为 `>=16.13.1` |
| TDesign React | `1.19.0` |
| Day.js | 展厅使用 `1.11.21`；peer dependency 为 `^1.11.0` |
| Vite | `6.4.2` |

组件包的依赖声明范围与完整兼容性验证范围并不等同；当前 CI 使用上述展厅版本进行构建与安装验证。

### 本地运行

```bash
git clone --branch main --single-branch https://github.com/miki00/Aihys-design-system.git
cd Aihys-design-system/his-component-mvp
npm install
npm run dev
```

在浏览器中打开终端显示的本地地址。开发模式使用包内实际 React 组件，适合检查组件交互与业务接入。

### 无开发环境的评审方式

1. 下载 [HIS-Gallery.html](https://github.com/miki00/Aihys-design-system/blob/main/his-component-mvp/HIS-Gallery.html) 的原始文件。
2. 用浏览器打开下载后的 HTML。
3. 通过左侧目录切换组件，检查状态、交互、示例代码与使用规范。

也可下载 [HIS-Select-Preview.html](https://github.com/miki00/Aihys-design-system/blob/main/his-component-mvp/HIS-Select-Preview.html)，直接进入 Select 页。该文件同样保留完整展厅导航。

离线版用于展示与评审；业务接入仍需验证 React 组件、依赖版本和宿主项目样式。

## 在业务项目中使用

当前交付方式为源码和本地 `.tgz` 安装包。`package.json` 设置了 `private: true`，项目未提供 npm 公共发布流程。`0.2.1-tdesign.0` 修复 Collapse 的 Node.js ESM 入口和 React 16.13.1 兼容，并增强已实现组件、README 和消费项目的一致性验收；视觉样式和组件 Props 不变。

在组件项目目录生成安装包：

```bash
npm pack
```

将生成的 `aihys-his-ui-0.2.1-tdesign.0.tgz` 复制到业务项目，再安装组件包与 peer dependencies：

```bash
npm install ./aihys-his-ui-0.2.1-tdesign.0.tgz react@18.3.1 react-dom@18.3.1 tdesign-react@1.19.0 dayjs@1.11.21
```

已有 React 应用应结合自身依赖管理方式接入。以下示例展示受控选择器和按钮的组合使用：

```jsx
import { useState } from 'react';
import { Button, Select } from '@aihys/his-ui';
import '@aihys/his-ui/styles.css';

const departments = [
  { label: '内科', value: 'internal' },
  { label: '外科', value: 'surgery' },
  { label: '儿科', value: 'pediatrics' },
];

export function DepartmentFilter() {
  const [department, setDepartment] = useState(null);

  return (
    <div style={{ display: 'flex', alignItems: 'end', gap: 16 }}>
      <div>
        <label htmlFor="department">科室</label>
        <Select
          id="department"
          aria-label="科室"
          options={departments}
          value={department}
          onChange={setDepartment}
          placeholder="请选择科室"
          filterable
          clearable
        />
      </div>
      <Button variant="outline" onClick={() => setDepartment(null)}>
        重置
      </Button>
    </div>
  );
}
```

Select 单选清空返回 `null`，多选清空返回 `[]`。业务示例中的科室名称为演示数据。

## 常用命令

在 `his-component-mvp/` 目录执行：

| 命令 | 用途 |
| --- | --- |
| `npm run dev` | 生成开发入口并启动 React 展厅 |
| `npm run gallery:offline` | 生成完整展厅与 Select 入口的独立 HTML |
| `npm run check` | 检查组件目录、导出、设计来源、变量及离线展厅等一致性 |
| `npm run build` | 构建 React 展厅，输出到 `dist/` |
| `npm run build -- --base=./` | 使用相对资源路径构建，适合子路径部署 |
| `npm run preview` | 本地预览生产构建结果 |
| `npm pack` | 执行打包前检查并生成 `.tgz` 安装包 |

## 项目结构

以下为当前展厅分支的主要目录：

```text
Aihys-design-system/
├── .github/workflows/
│   └── his-component-mvp.yml       # 构建、检查、打包及安装验证
├── his-component-mvp/
│   ├── UI-PC/Components/           # 分类目录、组件源码、类型与设计资源
│   ├── catalog.json                # 组件状态、规则、API 与 Figma 来源
│   ├── component-names.json        # 展厅组件名称
│   ├── tokens.js                   # HIS 主题变量
│   ├── color-design.json           # Figma 色阶与语义变量来源
│   ├── figma-inventory.json         # 设计库盘点快照
│   ├── components.js               # React 组件导出
│   ├── components.d.ts             # TypeScript 类型入口
│   ├── styles.css                  # 组件样式入口
│   ├── gallery.mjs                 # 展厅导航与页面渲染
│   ├── gallery.css                 # 展厅布局与文档样式
│   ├── live.jsx                    # React 演示挂载入口
│   ├── select-gallery.js           # Select 展示及离线交互
│   ├── build-gallery.mjs           # HTML 展厅生成脚本
│   ├── check.mjs                   # 一致性检查
│   ├── HIS-Gallery.html            # 完整离线展厅
│   ├── HIS-Select-Preview.html      # 默认进入 Select 的离线展厅
│   └── package.json
└── his-design-system-mvp/           # 早期设计系统与 AI 协作试点说明
```

早期试点文档保留了当时的资产与流程说明；当前组件实现和可运行命令以 `his-component-mvp/` 为准。

## 设计来源与维护约定

视觉规范以 [Figma HIS 组件库](https://www.figma.com/design/kEXFj9LhzsyvzwgcpqVwcK/Aihys-Design) 为依据。GitHub 维护组件代码、设计来源记录、展示内容与构建产物。

- 颜色、尺寸、圆角、图标和状态应关联可核查的设计来源。
- 共享主题变量集中维护，组件状态与属性同步记录到 `catalog.json`。
- 区分 Figma 已有设计与为可运行示例补充的行为、文案和演示数据。
- 展厅页面沿用统一的示例卡片、代码区、使用规范和 API 结构。
- 每次修改后重新生成 HTML，验证键盘、聚焦、禁用、选择、清空等适用交互。

AI 辅助开发时，应先读取目录、API 与来源记录，再使用实际存在的组件和属性。尚未实现的入口与早期文档中的待审核规则，不能作为已可用能力。

## 构建与交付

[HIS Component MVP 工作流](https://github.com/miki00/Aihys-design-system/actions/workflows/his-component-mvp.yml?query=branch%3Amain) 在 `main` 或展厅开发分支的组件目录或工作流文件发生推送更新时运行，主要步骤包括：

1. 安装依赖，重新生成离线 HTML。
2. 执行仓库一致性检查与生产构建。
3. 生成 `.tgz` 组件安装包。
4. 在独立 React 消费项目中安装组件包，并对 Button、DatePicker 与 Ant Design 4.17.4 的同屏服务端渲染进行冒烟检查。
5. 上传组件包与 React 展厅构建产物。

| GitHub Actions 产物 | 内容 |
| --- | --- |
| `aihys-his-ui-tdesign` | 组件 `.tgz` 安装包 |
| `his-react-gallery` | `dist/` 静态构建结果 |

自动检查用于确认结构、构建与安装流程。组件视觉、真实交互和业务项目集成仍需对应验收。静态构建产物可用于后续部署；当前仓库未启用 GitHub Pages。

## 扩充组件

1. 从 Figma 核对目标组件的状态、尺寸、变量和资源。
2. 在对应分类下补充源码、类型、样式、示例及来源记录。
3. 更新组件导出、样式入口、包内文件清单与 `catalog.json`；新增目录入口时同步更新目录索引。
4. 按 Button 页的文档规范接入展示、代码、使用规则和 API。
5. 生成离线 HTML，执行 `npm run check`、生产构建和打包，完成适用交互验收后提交。

## 许可

当前仓库尚未配置 `LICENSE` 文件。项目代码、设计资产与第三方依赖的使用范围，以项目所有者的授权说明及各自许可证为准。

---

组件展厅 MVP 合并基线为提交 [`8c44d9a`](https://github.com/miki00/Aihys-design-system/commit/8c44d9aaecc24c39a1780f0bdaecc26e07c040d5)。
