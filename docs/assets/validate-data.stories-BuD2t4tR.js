import{a as e,n as t}from"./rolldown-runtime-sJBDdmOt.js";import{f as n}from"./iframe-CJNEKhCc.js";import{n as r,r as i}from"./story-utils-DAb8aFDR.js";import{_ as a,f as o}from"./styles-B3jdwcj8.js";import{n as s,t as c}from"./data-editor-all-BJ9VFbKt.js";import{f as l,i as u,l as d,n as f,o as p,s as m,u as h}from"./utils-eUl89pUL.js";var g,_,v,y;function b(){return(b=t((()=>{g=e(n(),1),s(),h(),a(),i(),_={title:`Glide-Data-Grid/DataEditor Demos`,decorators:[e=>g.createElement(r,null,g.createElement(f,{title:`Validate data`,description:g.createElement(g.Fragment,null,g.createElement(u,null,`Data can be validated using the `,g.createElement(m,null,`validateCell`),` callback`),g.createElement(p,null,`This example only allows the word "Valid" inside text cells.`))},g.createElement(e,null)))]},v=()=>{let{cols:e,getCellContent:t,setCellValue:n}=l(60,!1);return g.createElement(c,{...d,getCellContent:t,columns:e,rowMarkers:`both`,onPaste:!0,onCellEdited:n,rows:100,validateCell:(e,t)=>t.kind!==o.Text||t.data===`Valid`||t.data.toLowerCase()===`valid`&&{...t,data:`Valid`,selectionRange:[0,3]}})},y=[`ValidateData`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`() => {
  const {
    cols,
    getCellContent,
    setCellValue
  } = useMockDataGenerator(60, false);
  return <DataEditor {...defaultProps} getCellContent={getCellContent} columns={cols} rowMarkers={"both"} onPaste={true} onCellEdited={setCellValue} rows={100} validateCell={(_cell, newValue) => {
    if (newValue.kind !== GridCellKind.Text) return true;
    if (newValue.data === "Valid") return true;
    if (newValue.data.toLowerCase() === "valid") {
      return {
        ...newValue,
        data: "Valid",
        selectionRange: [0, 3]
      };
    }
    return false;
  }} />;
}`,...v.parameters?.docs?.source}}}})))()}b();export{v as ValidateData,y as __namedExportsOrder,_ as default};