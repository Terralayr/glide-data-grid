import{a as e,n as t}from"./rolldown-runtime-sJBDdmOt.js";import{f as n}from"./iframe-CJNEKhCc.js";import{n as r,r as i}from"./story-utils-DAb8aFDR.js";import{n as a,t as o}from"./data-editor-all-BJ9VFbKt.js";import{f as s,i as c,l,n as u,u as d}from"./utils-eUl89pUL.js";var f,p,m,h;function g(){return(g=t((()=>{f=e(n(),1),a(),d(),i(),p={title:`Glide-Data-Grid/DataEditor Demos`,decorators:[e=>f.createElement(r,null,f.createElement(u,{title:`Scaled view`,description:f.createElement(c,null,`The data editor supports being scaled.`),scale:`0.5`},f.createElement(e,null)))]},m=()=>{let{cols:e,getCellContent:t,onColumnResize:n}=s(60);return f.createElement(o,{...l,getCellContent:t,columns:e,rowMarkers:`both`,rows:500,onColumnResize:n})},h=[`ScaledView`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`() => {
  const {
    cols,
    getCellContent,
    onColumnResize
  } = useMockDataGenerator(60);
  return <DataEditor {...defaultProps} getCellContent={getCellContent} columns={cols} rowMarkers="both" rows={500} onColumnResize={onColumnResize} />;
}`,...m.parameters?.docs?.source}}}})))()}g();export{m as ScaledView,h as __namedExportsOrder,p as default};