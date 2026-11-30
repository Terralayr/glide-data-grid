import{a as e,n as t}from"./rolldown-runtime-sJBDdmOt.js";import{f as n}from"./iframe-CJNEKhCc.js";import{n as r,r as i}from"./story-utils-DAb8aFDR.js";import{n as a,t as o}from"./data-editor-all-BJ9VFbKt.js";import{f as s,i as c,l,n as u,u as d}from"./utils-eUl89pUL.js";var f,p,m,h;function g(){return(g=t((()=>{f=e(n(),1),a(),d(),i(),p={title:`Glide-Data-Grid/DataEditor Demos`,decorators:[e=>f.createElement(r,null,f.createElement(u,{title:`Input blending`,description:f.createElement(c,null,`Input blending can be enabled or disable between row, column, and range selections. Multi-selections can also be enabled or disabled with the same level of granularity.`)},f.createElement(e,null)))]},m=e=>{let{cols:t,getCellContent:n}=s(30);return f.createElement(o,{...l,rowMarkers:e.rowMultiSelect===`none`?`number`:`both`,keybindings:{clear:!0,copy:!0,downFill:!0,rightFill:!0,pageDown:!0,pageUp:!0,paste:!0,search:!0,selectAll:!0,selectColumn:!0,selectRow:!0},getCellsForSelection:!0,rangeSelect:e.rangeMultiSelect,columnSelect:e.columnMultiSelect,rowSelect:e.rowMultiSelect,rangeSelectionBlending:e.rangeBlending,columnSelectionBlending:e.columnBlending,rowSelectionBlending:e.rowBlending,rowSelectionMode:e.rowSelectionMode,columnSelectionMode:e.columnSelectionMode,getCellContent:n,columns:t,rows:1e4})},m.args={rangeBlending:`mixed`,columnBlending:`mixed`,rowBlending:`mixed`,rangeMultiSelect:`rect`,columnMultiSelect:`multi`,rowMultiSelect:`multi`,rowSelectionMode:`auto`,columnSelectionMode:`auto`},m.argTypes={rangeBlending:{control:{type:`select`},options:[`mixed`,`exclusive`,`additive`]},columnBlending:{control:{type:`select`},options:[`mixed`,`exclusive`,`additive`]},rowBlending:{control:{type:`select`},options:[`mixed`,`exclusive`,`additive`]},rangeMultiSelect:{control:{type:`select`},options:[`none`,`cell`,`rect`,`multi-cell`,`multi-rect`]},columnMultiSelect:{control:{type:`select`},options:[`none`,`single`,`multi`]},rowMultiSelect:{control:{type:`select`},options:[`none`,`single`,`multi`]},rowSelectionMode:{control:{type:`select`},options:[`auto`,`multi`]},columnSelectionMode:{control:{type:`select`},options:[`auto`,`multi`]}},h=[`InputBlending`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`p => {
  const {
    cols,
    getCellContent
  } = useMockDataGenerator(30);
  return <DataEditor {...defaultProps} rowMarkers={p.rowMultiSelect === "none" ? "number" : "both"} keybindings={{
    clear: true,
    copy: true,
    downFill: true,
    rightFill: true,
    pageDown: true,
    pageUp: true,
    paste: true,
    search: true,
    selectAll: true,
    selectColumn: true,
    selectRow: true
  }} getCellsForSelection={true} rangeSelect={p.rangeMultiSelect} columnSelect={p.columnMultiSelect} rowSelect={p.rowMultiSelect} rangeSelectionBlending={p.rangeBlending} columnSelectionBlending={p.columnBlending} rowSelectionBlending={p.rowBlending} rowSelectionMode={p.rowSelectionMode} columnSelectionMode={p.columnSelectionMode} getCellContent={getCellContent} columns={cols} rows={10_000} />;
}`,...m.parameters?.docs?.source}}}})))()}g();export{m as InputBlending,h as __namedExportsOrder,p as default};