import{a as e,n as t}from"./rolldown-runtime-sJBDdmOt.js";import{f as n}from"./iframe-CJNEKhCc.js";import{n as r,r as i}from"./story-utils-DAb8aFDR.js";import{n as a,t as o}from"./data-editor-all-BJ9VFbKt.js";import{f as s,i as c,l,n as u,u as d}from"./utils-eUl89pUL.js";var f,p,m,h;function g(){return(g=t((()=>{f=e(n(),1),a(),d(),i(),p={title:`Glide-Data-Grid/DataEditor Demos`,decorators:[e=>f.createElement(r,null,f.createElement(u,{title:`Ten Million Cells`,description:f.createElement(c,null,`Data grid supports over 10 million cells. Go nuts with it.`)},f.createElement(e,null)))]},m=()=>{let{cols:e,getCellContent:t}=s(100);return f.createElement(o,{...l,rowMarkers:`number`,getCellContent:t,columns:e,rows:1e5})},h=[`TenMillionCells`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`() => {
  const {
    cols,
    getCellContent
  } = useMockDataGenerator(100);
  return <DataEditor {...defaultProps} rowMarkers="number" getCellContent={getCellContent} columns={cols} rows={100_000} />;
}`,...m.parameters?.docs?.source}}}})))()}g();export{m as TenMillionCells,h as __namedExportsOrder,p as default};