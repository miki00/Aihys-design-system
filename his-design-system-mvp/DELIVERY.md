# 本次交付

基于本机原始 HIS MVP ZIP 更新，源包及原文件哈希在 `.agents/skills/his-ui/references/templates/baseline-manifest.json`。没有外部提交、推送或 Figma 设计写入。

新增一个真实模板 `list-with-filters`，完整范围是 Figma 文件 `kEXFj9LhzsyvzwgcpqVwcK` 节点 `25723:9418`，扫描日期 2026-11-30。入口为 [模板索引](.agents/skills/his-ui/references/templates/template-index.json)，详细结论见 [审核报告](.agents/skills/his-ui/references/templates/review-report.md)。

交付内容包括统一定义 Schema、索引 Schema、模板定义、参数 Schema、使用指南、虚构业务调用示例、脱敏来源快照、校验程序、CI 接入及更新的 his-ui Skill。components.json 和 tokens.json 与原包逐字节一致。

## 验证

从本仓库根目录执行：

```sh
python3 -m pip install -r requirements-validation.txt
python3 .agents/skills/his-ui/scripts/validate.py
python3 .agents/skills/his-ui/scripts/validate_templates.py --self-test
python3 .agents/skills/his-ui/scripts/validate_templates.py --config .agents/skills/his-ui/references/templates/list-with-filters/example.json
python3 .agents/skills/his-ui/scripts/validate_templates.py --require-ready
```

旧目录、模板定义、来源及调用参数校验应通过；11 个反例应被拒绝。最后一条当前预期返回退出码 2：数据有效，但源模板的 37 个主组件 ID（36 唯一 Key）及 38 个变量/样式 ID 均未匹配旧目录，且 R01–R11 尚待审核，因此未达到正式生成就绪条件。不能按同名、相同属性或数值自动替换。

`VALIDATION.txt` 和 `references/templates/validation-report.json` 保存本次运行结果。JSON 及参数验证不等于跨文件组件导入、画布效果或真实业务交互验收。

## 应用补丁

完整更新 ZIP 已包含所有内容，无需再套用补丁。如选择补丁方式，将 `HIS-List-Templates.patch` 放在原仓库外，在原始 MVP 仓库根执行 `git apply --check <补丁路径>`，通过后执行 `git apply <补丁路径>`。补丁只针对本次找到的原包；已有其他本地修改时先检查差异。

本次保留源设计，未补造不存在的规范。默认有数据状态已观察；loading、empty、error、可选模块、条件显示、适配和业务规则均按缺口记录。后续可由设计系统维护者按审核报告完成资产关联及规则批准。
