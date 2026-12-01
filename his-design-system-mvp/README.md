- 设计源：Figma HIS 组件库。组件视觉、变体和变量继续在 Figma 维护。
- 资产版本：首版可标为 v0.1.0，注明是五组件试点。当前列表页模板标记为「待审核」。
- 更新方式：Figma 变更审核后，同步更新仓库里的组件目录、Token 和使用规则，在提交记录里写清改动。给具体组件补链接时，优先使用能直接定位到 Figma 主组件的链接。
- # HIS AI-Ready Design System · MVP
保留 2026-11-26 原始五组件目录（31 组件集、2,805 变体），新增一个真实列表页模板的只读结构化资产；并非全库上线。

## 1. 安装 / 校验
解压后用 Codex 打开本仓库根目录，建议 Python 3.11+。原组件校验无需第三方依赖，新增模板 Schema 校验使用 `jsonschema`。执行：
```sh
python3 -m pip install -r requirements-validation.txt
python3 .agents/skills/his-ui/scripts/validate.py
python3 .agents/skills/his-ui/scripts/validate_templates.py
python3 .agents/skills/his-ui/scripts/resolve.py --component Button --scenario primary-action --use-example
```
最后一条命令检索旧组件目录并返回 Key、属性和 Token 绑定，不操作 Figma。生产使用还需运行：
```sh
python3 .agents/skills/his-ui/scripts/validate_templates.py --require-ready
```
当前模板 `status=review-required`、`readiness.ready=false`，严格检查应阻断；普通校验通过仅说明结构与证据关联通过。

## 2. 使用
在 Codex 输入 `$his-ui` 并附业务需求。页面任务先读 `.agents/skills/his-ui/references/templates/template-index.json`，选择 `list-with-filters` 后读取定义、指南、配置 Schema 与示例。该模板来自 [Figma 列表页模板-有筛选项](https://www.figma.com/design/kEXFj9LhzsyvzwgcpqVwcK?node-id=25723-9418)，本次仅提取本地资产，不写入 Figma。

模板已记录真实布局、实例、属性和变量/样式证据，但新扫描资产均未匹配旧组件与 Token 目录。缺口与规则审核见 `.agents/skills/his-ui/references/templates/review-report.md`。可生成待审核配置，不能声称已可按旧目录自动导入或生成合规页面。同名、相同属性或数值相同不构成资产身份匹配；无已批准的 Optional、Conditional 规则时不得自动启用。

今后生成 Figma 页面时，需用户授权并指定独立目标文件，再验证源资产发布/导入及目标编辑权限。旧组件试点说明仍见 `examples/pilot-prompt.md`；跨文件导入尚未验证，不得修改原组件库。

## 3. 发布至 GitHub
仅经公司授权，创建公司组织下 PRIVATE 空仓库，将解压后的完整目录（包括隐藏目录 .agents、.github）提交；不要提交密钥或患者数据。推荐 `git init -b main`、`git add .`、`git commit -m "Initialize HIS AI-ready design system pilot"`，再 `git remote add origin <公司私有仓库地址>`、`git push -u origin main`。管理员邀请团队，并配置主分支保护和 PR 审核。
同事 `git clone <公司私有仓库地址>`，在 Codex 打开仓库并连接自己的 Figma 账号；后续 `git pull` 更新。不需要把 Figma 组件本体复制到 GitHub。

## 4. 边界
现有组件与 Token 原始数据完整保留；列表模板已完成只读提取，目录关联和业务规则仍待审核，form/detail 模板待提取；代码组件映射未验证。列表模板扫描覆盖 606 节点、181 实例及 37 个主组件 ID（36 个唯一 Key），其 key 全部未匹配旧目录；21 个变量 ID（19 个唯一 key）及 17 个样式 ID（16 个唯一 key）也未匹配旧 Token 目录。这些资产保留源快照并标记 `catalog-missing`，不重复定义为已可用基础组件或 Token。

离线校验不能证明业务规则已批准或 Figma 跨文件实例导入成功。企业数据未经授权不上传外部仓库。本次交付仅更新本地文件。

## 5. 更新
设计师批准源库变化后重新只读导出，保留源文件 URL、审计日期、原始快照与版本。先核对真实 key/ID，再审核组件、Token 目录关联与模板业务规则；分别运行组件和模板校验。批准目标出稿后回读真实实例及变量绑定。当前没有自动同步；仓库发布仍需单独授权。
