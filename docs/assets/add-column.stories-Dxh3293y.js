import{a as e,n as t}from"./rolldown-runtime-sJBDdmOt.js";import{f as n}from"./iframe-YCuYhQu5.js";import{n as r,r as i}from"./story-utils-CKvEjKPb.js";import{n as a,t as o}from"./data-editor-all-Snj9UWfm.js";import{f as s,i as c,l,n as u,o as d,u as f}from"./utils-O6PV-Z74.js";var p,m,h,g;function _(){return(_=t((()=>{p=e(n(),1),a(),f(),i(),m={title:`Glide-Data-Grid/DataEditor Demos`,decorators:[e=>p.createElement(r,null,p.createElement(u,{title:`Add and remove columns`,description:p.createElement(p.Fragment,null,p.createElement(c,null,`You can add and remove columns at your disposal`),p.createElement(d,null,`Use the story's controls to change the number of columns`))},p.createElement(e,null)))]},h=e=>{let{cols:t,getCellContent:n}=s(e.columnsCount);return p.createElement(o,{...l,rowMarkers:`number`,getCellContent:n,experimental:{strict:!0},columns:t,rows:1e4})},h.args={columnsCount:10},h.argTypes={columnsCount:{control:{type:`range`,min:2,max:200}}},g=[`AddColumns`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`p => {
  const {
    cols,
    getCellContent
  } = useMockDataGenerator(p.columnsCount);
  return <DataEditor {...defaultProps} rowMarkers="number" getCellContent={getCellContent} experimental={{
    strict: true
  }} columns={cols} rows={10_000} />;
}`,...h.parameters?.docs?.source}}}})))()}_();export{h as AddColumns,g as __namedExportsOrder,m as default};