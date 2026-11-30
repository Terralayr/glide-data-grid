import{a as e,n as t}from"./rolldown-runtime-sJBDdmOt.js";import{f as n}from"./iframe-CJNEKhCc.js";import{n as r,r as i}from"./story-utils-DAb8aFDR.js";import{_ as a,u as o}from"./styles-B3jdwcj8.js";import{I as s,R as c}from"./image-window-loader-DIxyRGzv.js";import{n as l,t as u}from"./data-editor-all-BJ9VFbKt.js";import{d,i as f,l as p,n as m,u as h}from"./utils-eUl89pUL.js";var g,_,v,y;function b(){return(b=t((()=>{g=e(n(),1),s(),l(),h(),a(),i(),_={title:`Glide-Data-Grid/DataEditor Demos`,decorators:[e=>g.createElement(r,null,g.createElement(m,{title:`Filtering down to search results`,description:g.createElement(g.Fragment,null,g.createElement(f,null,`You can update your grid however you want based on search inputs.`))},g.createElement(e,null)))]},v=()=>{let{cols:e,getCellContent:t,onColumnResize:n,setCellValue:r}=d(),[i,a]=g.useState(!1),[s,l]=g.useState({rows:o.empty(),columns:o.empty()});c(`keydown`,g.useCallback(e=>{(e.ctrlKey||e.metaKey)&&e.code===`KeyF`&&(a(e=>!e),e.stopPropagation(),e.preventDefault())},[]),window,!1,!0);let[f,m]=g.useState(``);return g.createElement(u,{...p,searchResults:[],getCellContent:t,getCellsForSelection:!0,gridSelection:s,onGridSelectionChange:l,columns:e,onCellEdited:r,onColumnResize:n,searchValue:f,onSearchValueChange:m,showSearch:i,onSearchClose:()=>{a(!1),m(``)},rows:f.length===0?1e4:f.length})},y=[`SearchAsFilter`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`() => {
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
  const [searchValue, setSearchValue] = React.useState("");
  return <DataEditor {...defaultProps} searchResults={[]} getCellContent={getCellContent} getCellsForSelection={true} gridSelection={selection} onGridSelectionChange={setSelection} columns={cols} onCellEdited={setCellValue} onColumnResize={onColumnResize} searchValue={searchValue} onSearchValueChange={setSearchValue} showSearch={showSearch} onSearchClose={() => {
    setShowSearch(false);
    setSearchValue("");
  }} rows={searchValue.length === 0 ? 10_000 : searchValue.length} />;
}`,...v.parameters?.docs?.source}}}})))()}b();export{v as SearchAsFilter,y as __namedExportsOrder,_ as default};