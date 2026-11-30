import{a as e,n as t}from"./rolldown-runtime-sJBDdmOt.js";import{f as n}from"./iframe-CJNEKhCc.js";import{n as r,r as i}from"./story-utils-DAb8aFDR.js";import{_ as a,p as o}from"./styles-B3jdwcj8.js";import{n as s,t as c}from"./data-editor-all-BJ9VFbKt.js";import{f as l,i as u,l as d,n as f,s as p,u as m}from"./utils-eUl89pUL.js";var h,g,_,v;function y(){return(y=t((()=>{h=e(n(),1),s(),m(),a(),i(),g={title:`Glide-Data-Grid/DataEditor Demos`,decorators:[e=>h.createElement(r,null,h.createElement(f,{title:`Column Grouping`,description:h.createElement(u,null,`Columns in the data grid may be grouped by setting their `,h.createElement(p,null,`group`),` `,`property.`)},h.createElement(e,null)))]},_=()=>{let{cols:e,getCellContent:t}=l(20,!0,!0);return h.createElement(c,{...d,getCellContent:t,onGroupHeaderRenamed:(e,t)=>window.alert(`Please rename group ${e} to ${t}`),columns:e,rows:1e3,getGroupDetails:e=>({name:e,icon:e===``?void 0:o.HeaderCode}),rowMarkers:`both`})},v=[`ColumnGroups`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`() => {
  const {
    cols,
    getCellContent
  } = useMockDataGenerator(20, true, true);
  return <DataEditor {...defaultProps} getCellContent={getCellContent} onGroupHeaderRenamed={(x, y) => window.alert(\`Please rename group \${x} to \${y}\`)} columns={cols} rows={1000} getGroupDetails={g => ({
    name: g,
    icon: g === "" ? undefined : GridColumnIcon.HeaderCode
  })} rowMarkers="both" />;
}`,..._.parameters?.docs?.source}}}})))()}y();export{_ as ColumnGroups,v as __namedExportsOrder,g as default};