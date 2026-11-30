import{a as e,n as t}from"./rolldown-runtime-sJBDdmOt.js";import{f as n}from"./iframe-CJNEKhCc.js";import{n as r,r as i}from"./story-utils-DAb8aFDR.js";import{_ as a,f as o}from"./styles-B3jdwcj8.js";import{n as s,t as c}from"./data-editor-all-BJ9VFbKt.js";import{f as l,i as u,l as d,n as f,o as p,s as m,u as h}from"./utils-eUl89pUL.js";var g,_,v,y;function b(){return(b=t((()=>{g=e(n(),1),s(),h(),a(),i(),_={title:`Glide-Data-Grid/DataEditor Demos`,decorators:[e=>g.createElement(r,null,g.createElement(f,{title:`Spans`,description:g.createElement(u,null,`By setting the `,g.createElement(m,null,`span`),` of a cell you can create spans in your grid. All cells within a span must return consistent data for defined behavior.`,g.createElement(p,null,`Spans will always be split if they span frozen and non-frozen columns. By default selections are always expanded to include a span. This can be disabled using the`,` `,g.createElement(m,null,`spanRangeBehavior`),` prop.`))},g.createElement(e,null)))]},v=()=>{let{cols:e,getCellContent:t}=l(100,!0,!0),n=g.useCallback(e=>{let[n,r]=e;return r===6&&n>=3&&n<=4?{kind:o.Text,allowOverlay:!1,data:`Span Cell that is very long and will go past the cell limits`,span:[3,4],displayData:`Span Cell that is very long and will go past the cell limits`}:r===5?{kind:o.Text,allowOverlay:!1,data:`Span Cell that is very long and will go past the cell limits`,span:[0,99],displayData:`Span Cell that is very long and will go past the cell limits`}:t(e)},[t]),r=g.useCallback(e=>{let t=[];for(let r=e.y;r<e.y+e.height;r++){let i=[];for(let t=e.x;t<e.x+e.width;t++)i.push(n([t,r]));t.push(i)}return t},[n]);return g.createElement(c,{...d,getCellContent:n,getCellsForSelection:r,columns:e,freezeColumns:2,rows:300,rowMarkers:`both`})},y=[`SpanCell`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`() => {
  const {
    cols,
    getCellContent
  } = useMockDataGenerator(100, true, true);
  const mangledGetCellContent = React.useCallback<typeof getCellContent>(cell => {
    const [col, row] = cell;
    if (row === 6 && col >= 3 && col <= 4) {
      return {
        kind: GridCellKind.Text,
        allowOverlay: false,
        data: "Span Cell that is very long and will go past the cell limits",
        span: [3, 4],
        displayData: "Span Cell that is very long and will go past the cell limits"
      };
    }
    if (row === 5) {
      return {
        kind: GridCellKind.Text,
        allowOverlay: false,
        data: "Span Cell that is very long and will go past the cell limits",
        span: [0, 99],
        displayData: "Span Cell that is very long and will go past the cell limits"
      };
    }
    return getCellContent(cell);
  }, [getCellContent]);
  const getCellsForSelection = React.useCallback((selection: Rectangle): CellArray => {
    const result: GridCell[][] = [];
    for (let y = selection.y; y < selection.y + selection.height; y++) {
      const row: GridCell[] = [];
      for (let x = selection.x; x < selection.x + selection.width; x++) {
        row.push(mangledGetCellContent([x, y]));
      }
      result.push(row);
    }
    return result;
  }, [mangledGetCellContent]);
  return <DataEditor {...defaultProps} getCellContent={mangledGetCellContent} getCellsForSelection={getCellsForSelection} columns={cols} freezeColumns={2} rows={300} rowMarkers="both" />;
}`,...v.parameters?.docs?.source}}}})))()}b();export{v as SpanCell,y as __namedExportsOrder,_ as default};