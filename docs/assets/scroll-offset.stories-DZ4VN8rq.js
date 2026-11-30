import{a as e,n as t}from"./rolldown-runtime-sJBDdmOt.js";import{f as n}from"./iframe-YCuYhQu5.js";import{n as r,r as i}from"./story-utils-CKvEjKPb.js";import{n as a,t as o}from"./data-editor-all-Snj9UWfm.js";import{f as s,i as c,l,n as u,s as d,u as f}from"./utils-O6PV-Z74.js";import{t as p}from"./lodash-BRZQaGDr.js";var m,h,g,_;function v(){return(v=t((()=>{m=e(n(),1),a(),f(),i(),p(),h={title:`Glide-Data-Grid/DataEditor Demos`,decorators:[e=>m.createElement(r,null,m.createElement(u,{title:`Scroll Offset`,description:m.createElement(c,null,`The `,m.createElement(d,null,`rowGrouping`),` prop can be used to group and even fold rows.`)},m.createElement(e,null)))]},g=()=>{let{cols:e,getCellContent:t}=s(100);return m.createElement(o,{...l,height:`100%`,rowMarkers:`both`,scrollOffsetY:400,getCellContent:t,columns:e,rows:1e3})},_=[`ScrollOffset`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`() => {
  const {
    cols,
    getCellContent
  } = useMockDataGenerator(100);
  const rows = 1000;
  return <DataEditor {...defaultProps} height="100%" rowMarkers="both" scrollOffsetY={400} getCellContent={getCellContent} columns={cols}
  // verticalBorder={false}
  rows={rows} />;
}`,...g.parameters?.docs?.source}}}})))()}v();export{g as ScrollOffset,_ as __namedExportsOrder,h as default};