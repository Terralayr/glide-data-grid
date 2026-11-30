import{a as e,n as t}from"./rolldown-runtime-sJBDdmOt.js";import{f as n}from"./iframe-YCuYhQu5.js";import{n as r,r as i}from"./story-utils-CKvEjKPb.js";import{n as a,t as o}from"./data-editor-all-Snj9UWfm.js";import{f as s,i as c,l,n as u,u as d}from"./utils-O6PV-Z74.js";var f,p,m,h;function g(){return(g=t((()=>{f=e(n(),1),a(),d(),i(),p={title:`Glide-Data-Grid/DataEditor Demos`,decorators:[e=>f.createElement(r,null,f.createElement(u,{title:`Editable Grid`,description:f.createElement(c,null,`Data grid supports overlay editors for changing values. There are bespoke editors for numbers, strings, images, booleans, markdown, and uri.`)},f.createElement(e,null)))]},m=()=>{let{cols:e,getCellContent:t,setCellValue:n}=s(6,!1);return f.createElement(o,{...l,getCellContent:t,columns:e,rows:20,onCellEdited:n})},h=[`SmallEditableGrid`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`() => {
  const {
    cols,
    getCellContent,
    setCellValue
  } = useMockDataGenerator(6, false);
  return <DataEditor {...defaultProps} getCellContent={getCellContent} columns={cols} rows={20} onCellEdited={setCellValue} />;
}`,...m.parameters?.docs?.source}}}})))()}g();export{m as SmallEditableGrid,h as __namedExportsOrder,p as default};