import{a as e,n as t}from"./rolldown-runtime-sJBDdmOt.js";import{f as n}from"./iframe-YCuYhQu5.js";import{n as r,r as i}from"./story-utils-CKvEjKPb.js";import{n as a,t as o}from"./data-editor-all-Snj9UWfm.js";import{f as s,i as c,l,n as u,o as d,s as f,u as p}from"./utils-O6PV-Z74.js";var m,h,g,_;function v(){return(v=t((()=>{m=e(n(),1),a(),p(),i(),h={title:`Glide-Data-Grid/DataEditor Demos`,decorators:[e=>m.createElement(r,null,m.createElement(u,{title:`Paste support`,description:m.createElement(m.Fragment,null,m.createElement(c,null,`The data grid can handle paste automatically by returning true from`,` `,m.createElement(f,null,`onPaste`),`. You can also return false and handle paste yourself. If paste is undefined the DataEditor will do its best to paste to the current cell.`),m.createElement(d,null,`Paste supports the copy format of Google Sheets and Excel. Below is an example of data copied from excel with some escaped text.`),m.createElement(`textarea`,{value:`Sunday	Dogs	https://google.com
Monday	Cats	https://google.com
Tuesday	Turtles	https://google.com
Wednesday	Bears	https://google.com
Thursday	"L  ions"	https://google.com
Friday	Pigs	https://google.com
Saturday	"Turkeys and some ""quotes"" and
a new line char ""more quotes"" plus a tab  ."	https://google.com`,style:{width:`100%`,marginBottom:20,borderRadius:9,minHeight:200,padding:10}}))},m.createElement(e,null)))]},g=()=>{let{cols:e,getCellContent:t,onColumnResize:n,setCellValue:r}=s(50,!1);return m.createElement(o,{...l,getCellContent:t,rowMarkers:`both`,columns:e,onCellEdited:r,onColumnResize:n,onPaste:!0,rows:400})},_=[`PasteSupport`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`() => {
  const {
    cols,
    getCellContent,
    onColumnResize,
    setCellValue
  } = useMockDataGenerator(50, false);
  return <DataEditor {...defaultProps} getCellContent={getCellContent} rowMarkers="both" columns={cols} onCellEdited={setCellValue} onColumnResize={onColumnResize} onPaste={true} rows={400} />;
}`,...g.parameters?.docs?.source}}}})))()}v();export{g as PasteSupport,_ as __namedExportsOrder,h as default};