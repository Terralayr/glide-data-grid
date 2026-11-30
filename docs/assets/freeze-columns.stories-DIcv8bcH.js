import{a as e,n as t}from"./rolldown-runtime-sJBDdmOt.js";import{f as n}from"./iframe-CJNEKhCc.js";import{n as r,r as i}from"./story-utils-DAb8aFDR.js";import{n as a,t as o}from"./data-editor-all-BJ9VFbKt.js";import{f as s,i as c,l,n as u,s as d,u as f}from"./utils-eUl89pUL.js";var p,m,h,g;function _(){return(_=t((()=>{p=e(n(),1),a(),f(),i(),m={title:`Glide-Data-Grid/DataEditor Demos`,decorators:[e=>p.createElement(r,null,p.createElement(u,{title:`Freeze columns`,description:p.createElement(c,null,`Columns at the start of your grid can be frozen in place by settings`,` `,p.createElement(d,null,`freezeColumns`),` to a number greater than 0.`)},p.createElement(e,null)))]},h=e=>{let{cols:t,getCellContent:n}=s(100);return p.createElement(o,{...l,rowMarkers:`both`,freezeColumns:e.freezeColumns,getCellContent:n,columns:t,verticalBorder:!1,rows:1e3})},h.argTypes={freezeColumns:{control:{type:`range`,min:0,max:10}}},h.args={freezeColumns:1},g=[`FreezeColumns`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`(p: {
  freezeColumns: number;
}) => {
  const {
    cols,
    getCellContent
  } = useMockDataGenerator(100);
  return <DataEditor {...defaultProps} rowMarkers="both" freezeColumns={p.freezeColumns} getCellContent={getCellContent} columns={cols} verticalBorder={false} rows={1000} />;
}`,...h.parameters?.docs?.source}}}})))()}_();export{h as FreezeColumns,g as __namedExportsOrder,m as default};