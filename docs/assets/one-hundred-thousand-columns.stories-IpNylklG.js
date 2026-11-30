import{a as e,n as t}from"./rolldown-runtime-sJBDdmOt.js";import{f as n}from"./iframe-CJNEKhCc.js";import{n as r,r as i}from"./story-utils-DAb8aFDR.js";import{n as a,t as o}from"./data-editor-all-BJ9VFbKt.js";import{f as s,i as c,l,n as u,u as d}from"./utils-eUl89pUL.js";var f,p,m,h;function g(){return(g=t((()=>{f=e(n(),1),a(),d(),i(),p={title:`Glide-Data-Grid/DataEditor Demos`,decorators:[e=>f.createElement(r,null,f.createElement(u,{title:`One Hundred Thousand Columns`,description:f.createElement(c,null,`Data grid supports way more columns than you will ever need. Also this is rendering 10 million cells but that's not important.`)},f.createElement(e,null)))]},m=()=>{let{cols:e,getCellContent:t}=s(1e5);return f.createElement(o,{...l,getCellContent:t,columns:e,rows:1e3})},h=[`OneHundredThousandCols`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`() => {
  const {
    cols,
    getCellContent
  } = useMockDataGenerator(100_000);
  return <DataEditor {...defaultProps} getCellContent={getCellContent} columns={cols} rows={1000} />;
}`,...m.parameters?.docs?.source}}}})))()}g();export{m as OneHundredThousandCols,h as __namedExportsOrder,p as default};