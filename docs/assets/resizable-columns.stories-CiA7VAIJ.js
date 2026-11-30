import{a as e,n as t}from"./rolldown-runtime-sJBDdmOt.js";import{f as n}from"./iframe-YCuYhQu5.js";import{n as r,r as i}from"./story-utils-CKvEjKPb.js";import{n as a,t as o}from"./data-editor-all-Snj9UWfm.js";import{f as s,i as c,l,n as u,o as d,s as f,u as p}from"./utils-O6PV-Z74.js";var m,h,g,_;function v(){return(v=t((()=>{m=e(n(),1),a(),p(),i(),h={title:`Glide-Data-Grid/DataEditor Demos`,decorators:[e=>m.createElement(r,null,m.createElement(u,{title:`Resizable columns`,description:m.createElement(m.Fragment,null,m.createElement(c,null,`You can resize columns by dragging their edges, as long as you respond to the`,` `,m.createElement(f,null,`onColumnResize`),` prop.`),m.createElement(d,null,`By setting the `,m.createElement(f,null,`overscrollX`),` property extra space can be allocated at the end of the grid to allow for easier resizing of the final column. You can highlight multiple columns to resize them all at once.`))},m.createElement(e,null)))]},g=()=>{let{cols:e,getCellContent:t,onColumnResize:n}=s(60);return m.createElement(o,{...l,getCellContent:t,columns:e,rowMarkers:`both`,overscrollX:200,overscrollY:200,maxColumnAutoWidth:500,maxColumnWidth:2e3,rows:50,scaleToRem:!0,theme:m.useMemo(()=>({baseFontStyle:`0.8125rem`,headerFontStyle:`600 0.8125rem`,editorFontSize:`0.8125rem`}),[]),onColumnResize:n})},_=[`ResizableColumns`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`() => {
  const {
    cols,
    getCellContent,
    onColumnResize
  } = useMockDataGenerator(60);
  return <DataEditor {...defaultProps} getCellContent={getCellContent} columns={cols} rowMarkers="both" overscrollX={200} overscrollY={200} maxColumnAutoWidth={500} maxColumnWidth={2000} rows={50} scaleToRem={true} theme={React.useMemo(() => ({
    baseFontStyle: "0.8125rem",
    headerFontStyle: "600 0.8125rem",
    editorFontSize: "0.8125rem"
  }), [])} onColumnResize={onColumnResize} />;
}`,...g.parameters?.docs?.source}}}})))()}v();export{g as ResizableColumns,_ as __namedExportsOrder,h as default};