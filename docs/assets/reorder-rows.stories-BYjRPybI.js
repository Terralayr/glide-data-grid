import{a as e,n as t}from"./rolldown-runtime-sJBDdmOt.js";import{f as n}from"./iframe-CJNEKhCc.js";import{n as r,r as i}from"./story-utils-DAb8aFDR.js";import{_ as a,f as o}from"./styles-B3jdwcj8.js";import{n as s,t as c}from"./data-editor-all-BJ9VFbKt.js";import{i as l,l as u,n as d,s as f,u as p}from"./utils-eUl89pUL.js";import{t as m}from"./lodash-BRZQaGDr.js";var h,g,_,v,y;function b(){return(b=t((()=>{h=m(),g=e(n(),1),s(),p(),a(),i(),_={title:`Glide-Data-Grid/DataEditor Demos`,decorators:[e=>g.createElement(r,null,g.createElement(d,{title:`Reorder Rows`,description:g.createElement(g.Fragment,null,g.createElement(l,null,`Rows can be re-arranged by using the `,g.createElement(f,null,`onRowMoved`),` callback. When set the first row can be used to drag and drop.`))},g.createElement(e,null)))]},v=()=>{let e=g.useMemo(()=>[{title:`Col A`,width:150},{title:`Col B`,width:150}],[]),[t,n]=g.useState(()=>(0,h.range)(0,50).map(e=>[`A: ${e}`,`B: ${e}`])),r=g.useCallback(([e,n])=>({kind:o.Text,allowOverlay:!1,data:t[n][e],displayData:t[n][e]}),[t]),i=g.useCallback((e,t)=>{n(n=>{let r=[...n],i=r.splice(e,1);return r.splice(t,0,...i),r})},[]);return g.createElement(c,{...u,rowMarkers:`both`,onRowMoved:i,getCellContent:r,columns:e,rows:50})},y=[`ReorderRows`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`() => {
  const cols = React.useMemo<GridColumn[]>(() => [{
    title: "Col A",
    width: 150
  }, {
    title: "Col B",
    width: 150
  }], []);
  const [rowData, setRowData] = React.useState(() => {
    return range(0, 50).map(x => [\`A: \${x}\`, \`B: \${x}\`]);
  });
  const getCellContent = React.useCallback<DataEditorProps["getCellContent"]>(([col, row]) => {
    return {
      kind: GridCellKind.Text,
      allowOverlay: false,
      data: rowData[row][col],
      displayData: rowData[row][col]
    };
  }, [rowData]);
  const reorderRows = React.useCallback((from: number, to: number) => {
    setRowData(cv => {
      const d = [...cv];
      const removed = d.splice(from, 1);
      d.splice(to, 0, ...removed);
      return d;
    });
  }, []);
  return <DataEditor {...defaultProps} rowMarkers={"both"} onRowMoved={reorderRows} getCellContent={getCellContent} columns={cols} rows={50} />;
}`,...v.parameters?.docs?.source}}}})))()}b();export{v as ReorderRows,y as __namedExportsOrder,_ as default};