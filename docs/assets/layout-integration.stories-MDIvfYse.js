import{a as e,n as t}from"./rolldown-runtime-sJBDdmOt.js";import{f as n}from"./iframe-CJNEKhCc.js";import{n as r,r as i}from"./story-utils-DAb8aFDR.js";import{n as a,t as o}from"./data-editor-all-BJ9VFbKt.js";import{f as s,i as c,l,t as u,u as d}from"./utils-eUl89pUL.js";var f,p,m,h;function g(){return(g=t((()=>{f=e(n(),1),a(),d(),i(),p={title:`Glide-Data-Grid/DataEditor Demos`,decorators:[e=>f.createElement(r,null,f.createElement(u,null,f.createElement(`h1`,null,`Layout Integration`),f.createElement(c,null,`Trying the grid in different situations`),f.createElement(e,null)))]},m=()=>{let{cols:e,getCellContent:t}=s(1e3,!0,!0);return f.createElement(f.Fragment,null,f.createElement(o,{...l,getCellContent:t,columns:e,rows:10,rowMarkers:`both`,height:200}),f.createElement(o,{...l,getCellContent:t,columns:e,rows:10,rowMarkers:`both`}),f.createElement(`div`,{style:{display:`flex`,height:`300px`}},f.createElement(o,{...l,getCellContent:t,columns:e,rows:10,rowMarkers:`both`}),f.createElement(`div`,{style:{flexShrink:0}},`This is some text what happens here?`)))},h=[`LayoutIntegration`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`() => {
  const {
    cols,
    getCellContent
  } = useMockDataGenerator(1000, true, true);
  return <>
            <DataEditor {...defaultProps} getCellContent={getCellContent} columns={cols} rows={10} rowMarkers="both" height={200} />
            <DataEditor {...defaultProps} getCellContent={getCellContent} columns={cols} rows={10} rowMarkers="both" />
            <div style={{
      display: "flex",
      height: "300px"
    }}>
                <DataEditor {...defaultProps} getCellContent={getCellContent} columns={cols} rows={10} rowMarkers="both" />
                <div style={{
        flexShrink: 0
      }}>This is some text what happens here?</div>
            </div>
        </>;
}`,...m.parameters?.docs?.source}}}})))()}g();export{m as LayoutIntegration,h as __namedExportsOrder,p as default};