import{a as e,n as t}from"./rolldown-runtime-sJBDdmOt.js";import{f as n}from"./iframe-YCuYhQu5.js";import{n as r,r as i}from"./story-utils-CKvEjKPb.js";import{n as a,t as o}from"./data-editor-all-Snj9UWfm.js";import{f as s,i as c,l,n as u,o as d,u as f}from"./utils-O6PV-Z74.js";var p,m,h,g;function _(){return(_=t((()=>{p=e(n(),1),a(),f(),i(),m={title:`Glide-Data-Grid/DataEditor Demos`,decorators:[e=>p.createElement(r,null,p.createElement(u,{title:`Obscured Data Grid`,description:p.createElement(p.Fragment,null,p.createElement(c,null,`The data grid should respect being obscured by other elements`),p.createElement(d,null,`This is mostly a test area because its hard to test with unit tests.`))},p.createElement(e,null),p.createElement(`div`,{style:{position:`absolute`,top:0,left:`50%`,width:`50%`,height:`100%`,background:`rgba(0,0,0,0.5)`,zIndex:100}})))]},h=()=>{let{cols:e,getCellContent:t,setCellValue:n}=s(60,!1);return p.createElement(o,{...l,getCellContent:t,onItemHovered:e=>console.log(`onItemHovered`,e),onCellClicked:e=>console.log(`onCellClicked`,e),onHeaderClicked:e=>console.log(`onHeaderClicked`,e),onCellContextMenu:e=>console.log(`onCellContextMenu`,e),onHeaderContextMenu:e=>console.log(`onHeaderContextMenu`,e),columns:e,rowMarkers:`both`,onPaste:!0,onCellEdited:n,trailingRowOptions:{sticky:!0,tint:!0,hint:`New row...`},rows:1e4})},g=[`ObscuredDataGrid`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`() => {
  const {
    cols,
    getCellContent,
    setCellValue
  } = useMockDataGenerator(60, false);
  return <DataEditor {...defaultProps} getCellContent={getCellContent} onItemHovered={x => console.log("onItemHovered", x)} onCellClicked={x => console.log("onCellClicked", x)} onHeaderClicked={x => console.log("onHeaderClicked", x)} onCellContextMenu={x => console.log("onCellContextMenu", x)} onHeaderContextMenu={x => console.log("onHeaderContextMenu", x)} columns={cols} rowMarkers={"both"} onPaste={true} // we want to allow paste to just call onCellEdited
  onCellEdited={setCellValue} // Sets the mock cell content
  trailingRowOptions={{
    // How to get the trailing row to look right
    sticky: true,
    tint: true,
    hint: "New row..."
  }} rows={10_000} />;
}`,...h.parameters?.docs?.source}}}})))()}_();export{h as ObscuredDataGrid,g as __namedExportsOrder,m as default};