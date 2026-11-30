import{a as e,n as t}from"./rolldown-runtime-sJBDdmOt.js";import{f as n}from"./iframe-YCuYhQu5.js";import{n as r,r as i}from"./story-utils-CKvEjKPb.js";import{n as a,t as o}from"./data-editor-all-Snj9UWfm.js";import{d as s,i as c,l,n as u,s as d,u as f}from"./utils-O6PV-Z74.js";var p,m,h,g;function _(){return(_=t((()=>{p=e(n(),1),a(),f(),i(),m={title:`Glide-Data-Grid/DataEditor Demos`,decorators:[e=>p.createElement(r,null,p.createElement(u,{title:`Lotsa cell kinds`,description:p.createElement(c,null,`Data grid supports plenty cell kinds. Anything under `,p.createElement(d,null,`GridCellKind`),`.`)},p.createElement(e,null)))]},h=()=>{let{cols:e,getCellContent:t,onColumnResize:n,setCellValue:r}=s();return p.createElement(o,{...l,getCellContent:t,columns:e,onCellEdited:r,onPaste:!0,rowHeight:44,onColumnResize:n,highlightRegions:[{color:`#ff00ff33`,range:{x:1,y:1,width:3,height:3}}],cellActivationBehavior:`single-click`,editorBloom:[-4,-4],drawFocusRing:!1,rows:1e3})},g=[`AllCellKinds`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`() => {
  const {
    cols,
    getCellContent,
    onColumnResize,
    setCellValue
  } = useAllMockedKinds();
  return <DataEditor {...defaultProps} getCellContent={getCellContent} columns={cols} onCellEdited={setCellValue} onPaste={true} rowHeight={44} onColumnResize={onColumnResize} highlightRegions={[{
    color: "#ff00ff33",
    range: {
      x: 1,
      y: 1,
      width: 3,
      height: 3
    }
  }]} cellActivationBehavior="single-click" editorBloom={[-4, -4]} drawFocusRing={false} rows={1000} />;
}`,...h.parameters?.docs?.source}}}})))()}_();export{h as AllCellKinds,g as __namedExportsOrder,m as default};