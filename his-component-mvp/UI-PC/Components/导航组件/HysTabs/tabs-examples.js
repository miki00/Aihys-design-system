const tabItems = (labels) => labels.map((label, index) => ({
  value: 'tab-' + (index + 1),
  label,
  content: label + '内容',
}));

const basicTabs = tabItems(['基本信息', '就诊记录', '医嘱记录', '费用明细', '附件资料']);
const verticalTabs = tabItems(['基本信息', '就诊记录', '医嘱记录', '检验结果', '检查报告', '费用明细', '附件资料']);
const overflowTabs = tabItems(['基本信息', '就诊记录', '医嘱记录', '检验结果', '检查报告', '费用明细', '附件资料', '随访记录']);
const iconTabs = basicTabs.map((item) => ({ ...item, icon: true }));
const editableTabs = basicTabs.map((item) => ({ ...item, removable: true }));
const statusTabs = basicTabs.map((item, index) => index === 4 ? { ...item, label: '暂不可用', disabled: true } : item);
const themes = [
  { theme: 'normal', label: '默认主题' },
  { theme: 'card', label: '卡片主题' },
];

function themedTabs(section, props) {
  return themes.map(({ theme, label }) => ({
    defaultValue: 'tab-2',
    theme,
    sampleLabel: label,
    'aria-label': section + ' · ' + label,
    ...props,
  }));
}

export const tabsExamples = [
  { id: 'basic', title: '基础用法', examples: themedTabs('基础用法', { items: basicTabs }) },
  { id: 'icon', title: '图标选项卡', examples: themedTabs('图标选项卡', { items: iconTabs }) },
  { id: 'editable', title: '增减选项卡', examples: themedTabs('增减选项卡', { items: editableTabs, addable: true }) },
  { id: 'scroll', title: '可滑动选项卡', examples: themedTabs('可滑动选项卡', { items: overflowTabs, className: 'his-tabs-demo-scroll' }) },
  { id: 'status', title: '基础状态', examples: themedTabs('基础状态', { items: statusTabs }) },
  { id: 'placement', title: '不同位置', examples: themedTabs('不同位置', { items: verticalTabs, placement: 'left' }).map((sample) => ({
    ...sample,
    sampleLabel: '左侧 · ' + sample.sampleLabel,
  })) },
  { id: 'size', title: '不同尺寸', examples: [['medium', '中尺寸 · 48 px'], ['large', '大尺寸 · 64 px']].flatMap(([size, label]) =>
    themedTabs(label, { items: basicTabs, size }).map((sample) => ({ ...sample, sampleLabel: label + ' · ' + sample.sampleLabel }))),
  },
];

export const tabsEditableCode = `import { useRef, useState } from 'react';
import { Tabs } from '@aihys/his-ui';
import '@aihys/his-ui/styles.css';

const initialItems = [
  { value: 'tab-1', label: '基本信息', content: '基本信息内容', removable: true },
  { value: 'tab-2', label: '就诊记录', content: '就诊记录内容', removable: true },
];

export function Example() {
  const [items, setItems] = useState(initialItems);
  const [active, setActive] = useState('tab-1');
  const nextId = useRef(2);

  function addTab() {
    const key = 'tab-' + ++nextId.current;
    const label = '新选项 ' + nextId.current;
    setItems([...items, { value: key, label, content: label + '内容', removable: true }]);
    setActive(key);
  }

  function removeTab(key) {
    const index = items.findIndex((item) => item.value === key);
    const next = items.filter((item) => item.value !== key);
    setItems(next);
    if (active === key) setActive(next[index]?.value ?? next.at(-1)?.value);
  }

  return <Tabs aria-label="记录详情" items={items} value={active} addable
    onChange={setActive} onAdd={addTab} onRemove={removeTab} />;
}`;
