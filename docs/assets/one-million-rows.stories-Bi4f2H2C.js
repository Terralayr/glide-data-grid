import{a as e,n as t}from"./rolldown-runtime-sJBDdmOt.js";import{f as n}from"./iframe-YCuYhQu5.js";import{n as r,r as i}from"./story-utils-CKvEjKPb.js";import{n as a,t as o}from"./data-editor-all-Snj9UWfm.js";import{f as s,i as c,l,n as u,u as d}from"./utils-O6PV-Z74.js";var f,p,m,h;function g(){return(g=t((()=>{f=e(n(),1),a(),d(),i(),p={title:`Glide-Data-Grid/DataEditor Demos`,decorators:[e=>f.createElement(r,null,f.createElement(u,{title:`One Million Rows`,description:f.createElement(c,null,`Data grid supports over 1 million rows. Your limit is mostly RAM.`)},f.createElement(e,null)))]},m=()=>{let{cols:e,getCellContent:t}=s(6);return f.createElement(o,{...l,getCellContent:t,columns:e,rowHeight:31,rows:1e6,rowMarkers:`number`})},h=[`OneMillionRows`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`() => {
  const {
    cols,
    getCellContent
  } = useMockDataGenerator(6);
  return <DataEditor {...defaultProps} getCellContent={getCellContent} columns={cols} rowHeight={31} rows={1_000_000} rowMarkers="number" />;
}`,...m.parameters?.docs?.source}}}})))()}g();export{m as OneMillionRows,h as __namedExportsOrder,p as default};