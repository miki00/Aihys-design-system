import React, { createElement as h, useState } from 'react';
import ReactDOM from 'react-dom';
import { Collapse } from '@aihys/his-ui';
import '@aihys/his-ui/styles.css';

function App() {
  const [value, setValue] = useState([]);
  return h('main', null,
    h('h1', null, 'HIS compatibility test'),
    h('output', { 'data-testid': 'selection' }, value.join(',')),
    h(Collapse, {
      value,
      onChange: setValue,
      items: [
        { value: 'summary', title: '就诊摘要', content: '患者详情' },
        { value: 'disabled', title: '禁用面板', content: '禁用详情', disabled: true },
      ],
    }));
}
ReactDOM.render(h(App), document.getElementById('root'));
