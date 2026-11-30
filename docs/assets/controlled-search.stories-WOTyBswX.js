import{a as e,n as t}from"./rolldown-runtime-sJBDdmOt.js";import{f as n}from"./iframe-YCuYhQu5.js";import{n as r,r as i}from"./story-utils-CKvEjKPb.js";import{_ as a,u as o}from"./styles-Cnq5kl-r.js";import{I as s,R as c}from"./image-window-loader-DfDdLBWV.js";import{n as l,t as u}from"./data-editor-all-Snj9UWfm.js";import{d,i as f,l as p,n as m,s as h,u as g}from"./utils-O6PV-Z74.js";var _,v,y,b;function x(){return(x=t((()=>{_=e(n(),1),s(),l(),g(),a(),i(),v={title:`Glide-Data-Grid/DataEditor Demos`,decorators:[e=>_.createElement(r,null,_.createElement(m,{title:`Controlling search results`,description:_.createElement(_.Fragment,null,_.createElement(f,null,`Search results can be controlled via `,_.createElement(h,null,`searchResults`),`. You can implement any search algorithm you want, even a silly one.`))},_.createElement(e,null)))]},y=()=>{let{cols:e,getCellContent:t,onColumnResize:n,setCellValue:r}=d(),[i,a]=_.useState(!1),[s,l]=_.useState({rows:o.empty(),columns:o.empty()});c(`keydown`,_.useCallback(e=>{(e.ctrlKey||e.metaKey)&&e.code===`KeyF`&&(a(e=>!e),e.stopPropagation(),e.preventDefault())},[]),window,!1,!0);let[f,m]=_.useState(``),h=_.useMemo(()=>{let e=[];for(let t=0;t<f.length;t++)e.push([3,t]);return e},[f.length]);return _.createElement(u,{...p,searchResults:h,getCellContent:t,getCellsForSelection:!0,gridSelection:s,onGridSelectionChange:l,columns:e,onCellEdited:r,onColumnResize:n,searchValue:f,onSearchValueChange:m,showSearch:i,onSearchClose:()=>{a(!1),m(``)},rows:1e4})},b=[`ControlledSearch`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`() => {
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
  const searchResults = React.useMemo(() => {
    const result: Item[] = [];
    for (let i = 0; i < searchValue.length; i++) {
      result.push([3, i]);
    }
    return result;
  }, [searchValue.length]);
  return <DataEditor {...defaultProps} searchResults={searchResults} getCellContent={getCellContent} getCellsForSelection={true} gridSelection={selection} onGridSelectionChange={setSelection} columns={cols} onCellEdited={setCellValue} onColumnResize={onColumnResize} searchValue={searchValue} onSearchValueChange={setSearchValue} showSearch={showSearch} onSearchClose={() => {
    setShowSearch(false);
    setSearchValue("");
  }} rows={10_000} />;
}`,...y.parameters?.docs?.source}}}})))()}x();export{y as ControlledSearch,b as __namedExportsOrder,v as default};