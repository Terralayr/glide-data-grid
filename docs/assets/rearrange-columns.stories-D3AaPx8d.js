import{a as e,n as t}from"./rolldown-runtime-sJBDdmOt.js";import{f as n}from"./iframe-CJNEKhCc.js";import{n as r,r as i}from"./story-utils-DAb8aFDR.js";import{n as a,t as o}from"./data-editor-all-BJ9VFbKt.js";import{f as s,i as c,l,n as u,s as d,u as f}from"./utils-eUl89pUL.js";var p,m,h,g;function _(){return(_=t((()=>{p=e(n(),1),a(),f(),i(),m={title:`Glide-Data-Grid/DataEditor Demos`,decorators:[e=>p.createElement(r,null,p.createElement(u,{title:`Rearrange Columns`,description:p.createElement(c,null,`Columns can be rearranged by drag and dropping, as long as you respond to the`,` `,p.createElement(d,null,`onColumnMoved`),` callback.`)},p.createElement(e,null)))]},h=()=>{let{cols:e,getCellContent:t}=s(60),[n,r]=p.useState(e),i=p.useCallback((e,t)=>{r(n=>{let r=[...n],[i]=r.splice(e,1);return r.splice(t,0,i),r})},[]),a=p.useCallback((e,t)=>t!==3,[]),c=p.useCallback(([r,i])=>{let a=e.findIndex(e=>e.title===n[r].title);return t([a,i])},[e,t,n]);return p.createElement(o,{...l,freezeColumns:1,rowMarkers:`both`,getCellContent:c,onColumnProposeMove:a,columns:n,onColumnMoved:i,columnSelectionBlending:`mixed`,rangeSelectionBlending:`mixed`,rows:1e3})},g=[`RearrangeColumns`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`() => {
  const {
    cols,
    getCellContent
  } = useMockDataGenerator(60);

  // This is a dirty hack because the mock generator doesn't really support changing this. In a real data source
  // you should track indexes properly
  const [sortableCols, setSortableCols] = React.useState(cols);
  const onColMoved = React.useCallback((startIndex: number, endIndex: number): void => {
    setSortableCols(old => {
      const newCols = [...old];
      const [toMove] = newCols.splice(startIndex, 1);
      newCols.splice(endIndex, 0, toMove);
      return newCols;
    });
  }, []);
  const onColProposeMove = React.useCallback((_startIndex: number, endIndex: number): boolean => {
    return endIndex !== 3;
  }, []);
  const getCellContentMangled = React.useCallback(([col, row]: Item): GridCell => {
    const remappedCol = cols.findIndex(c => c.title === sortableCols[col].title);
    return getCellContent([remappedCol, row]);
  }, [cols, getCellContent, sortableCols]);
  return <DataEditor {...defaultProps} freezeColumns={1} rowMarkers="both" getCellContent={getCellContentMangled} onColumnProposeMove={onColProposeMove} columns={sortableCols} onColumnMoved={onColMoved} columnSelectionBlending="mixed" rangeSelectionBlending="mixed" rows={1000} />;
}`,...h.parameters?.docs?.source}}}})))()}_();export{h as RearrangeColumns,g as __namedExportsOrder,m as default};