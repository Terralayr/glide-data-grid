import{a as e,n as t}from"./rolldown-runtime-sJBDdmOt.js";import{f as n}from"./iframe-CJNEKhCc.js";import{n as r,r as i}from"./story-utils-DAb8aFDR.js";import{_ as a,u as o}from"./styles-B3jdwcj8.js";import{I as s,R as c}from"./image-window-loader-DIxyRGzv.js";import{n as l,t as u}from"./data-editor-all-BJ9VFbKt.js";import{a as d,d as f,i as p,l as m,n as h,o as g,s as _,u as v}from"./utils-eUl89pUL.js";var y,b,x,S;function C(){return(C=t((()=>{y=e(n(),1),s(),l(),v(),a(),i(),b={title:`Glide-Data-Grid/DataEditor Demos`,decorators:[e=>y.createElement(r,null,y.createElement(h,{title:`Search is easy`,description:y.createElement(y.Fragment,null,y.createElement(p,null,`Search for any data in your grid by setting `,y.createElement(_,null,`showSearch`),`.`),y.createElement(g,null,`In this story, `,y.createElement(d,null,`Ctrl`),` (`,y.createElement(d,null,`⌘`),` on Mac) +`,` `,y.createElement(d,null,`f`),` toggles the search bar. Make sure you're focused on the Data Grid!`))},y.createElement(e,null)))]},x=()=>{let{cols:e,getCellContent:t,onColumnResize:n,setCellValue:r}=f(),[i,a]=y.useState(!1),[s,l]=y.useState({rows:o.empty(),columns:o.empty()});return c(`keydown`,y.useCallback(e=>{(e.ctrlKey||e.metaKey)&&e.code===`KeyF`&&(a(e=>!e),e.stopPropagation(),e.preventDefault())},[]),window,!1,!0),y.createElement(u,{...m,getCellContent:t,getCellsForSelection:!0,gridSelection:s,onGridSelectionChange:l,columns:e,onCellEdited:r,onColumnResize:n,showSearch:i,onSearchClose:()=>a(!1),rows:1e4})},S=[`BuiltInSearch`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`() => {
  const {
    cols,
    getCellContent,
    onColumnResize,
    setCellValue
  } = useAllMockedKinds();
  const [showSearch, setShowSearch] = React.useState(false);
  const [selection, setSelection] = React.useState<GridSelection>({
    rows: CompactSelection.empty(),
    columns: CompactSelection.empty()
  });
  useEventListener("keydown", React.useCallback(event => {
    if ((event.ctrlKey || event.metaKey) && event.code === "KeyF") {
      setShowSearch(cv => !cv);
      event.stopPropagation();
      event.preventDefault();
    }
  }, []), window, false, true);
  return <DataEditor {...defaultProps} getCellContent={getCellContent} getCellsForSelection={true} gridSelection={selection} onGridSelectionChange={setSelection} columns={cols} onCellEdited={setCellValue} onColumnResize={onColumnResize} showSearch={showSearch} onSearchClose={() => setShowSearch(false)} rows={10_000} />;
}`,...x.parameters?.docs?.source}}}})))()}C();export{x as BuiltInSearch,S as __namedExportsOrder,b as default};