import{a as e,n as t}from"./rolldown-runtime-sJBDdmOt.js";import{f as n}from"./iframe-YCuYhQu5.js";import{n as r,r as i}from"./story-utils-CKvEjKPb.js";import{n as a,t as o}from"./data-editor-all-Snj9UWfm.js";import{f as s,i as c,l,n as u,s as d,u as f}from"./utils-O6PV-Z74.js";var p,m,h,g;function _(){return(_=t((()=>{p=e(n(),1),a(),f(),i(),m={title:`Glide-Data-Grid/DataEditor Demos`,decorators:[e=>p.createElement(r,null,p.createElement(u,{title:`Column Grow`,description:p.createElement(c,null,`Columns in the data grid may be set to grow to fill space by setting the`,` `,p.createElement(d,null,`grow`),` prop.`)},p.createElement(e,null)))]},h=()=>{let{cols:e,getCellContent:t,onColumnResize:n}=s(5,!0,!0),r=p.useRef(new Set),i=p.useMemo(()=>e.map((e,t)=>({...e,grow:r.current.has(t)?void 0:(5+t)/5})),[e]);return p.createElement(o,{...l,getCellContent:t,columns:i,rows:1e3,onColumnResize:(e,t,i,a)=>{r.current.add(i),n(e,a)},rowMarkers:`both`})},g=[`StretchColumnSize`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`() => {
  const {
    cols,
    getCellContent,
    onColumnResize
  } = useMockDataGenerator(5, true, true);
  const hasResized = React.useRef(new Set<number>());
  const columns = React.useMemo(() => {
    return cols.map((x, i) => ({
      ...x,
      grow: hasResized.current.has(i) ? undefined : (5 + i) / 5
    }));
  }, [cols]);
  return <DataEditor {...defaultProps} getCellContent={getCellContent} columns={columns} rows={1000} onColumnResize={(col, _newSize, colIndex, newSizeWithGrow) => {
    hasResized.current.add(colIndex);
    onColumnResize(col, newSizeWithGrow);
  }} rowMarkers="both" />;
}`,...h.parameters?.docs?.source}}}})))()}_();export{h as StretchColumnSize,g as __namedExportsOrder,m as default};