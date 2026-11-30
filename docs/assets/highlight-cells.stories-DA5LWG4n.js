import{a as e,n as t}from"./rolldown-runtime-sJBDdmOt.js";import{f as n}from"./iframe-YCuYhQu5.js";import{n as r,r as i}from"./story-utils-CKvEjKPb.js";import{_ as a,u as o}from"./styles-Cnq5kl-r.js";import{n as s,t as c}from"./data-editor-all-Snj9UWfm.js";import{f as l,i as u,l as d,n as f,s as p,u as m}from"./utils-O6PV-Z74.js";var h,g,_,v;function y(){return(y=t((()=>{h=e(n(),1),s(),m(),a(),i(),g={title:`Glide-Data-Grid/DataEditor Demos`,decorators:[e=>h.createElement(r,null,h.createElement(f,{title:`HighlightCells`,description:h.createElement(u,null,`The `,h.createElement(p,null,`highlightRegions`),` prop can be set to provide additional hinting or context for the current selection.`)},h.createElement(e,null)))]},_=()=>{let{cols:e,getCellContent:t}=l(100),[n,r]=h.useState({columns:o.empty(),rows:o.empty()}),i=h.useMemo(()=>{if(n.current===void 0)return;let[e,t]=n.current.cell;return[{color:`#44BB0022`,range:{x:e+2,y:t,width:10,height:10},style:`solid`},{color:`#b000b021`,range:{x:e,y:t+2,width:1,height:1}}]},[n]);return h.createElement(c,{...d,rowMarkers:`both`,freezeColumns:1,highlightRegions:i,gridSelection:n,onGridSelectionChange:r,getCellContent:t,columns:e,verticalBorder:e=>e>0,rows:1e3})},v=[`HighlightCells`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`() => {
  const {
    cols,
    getCellContent
  } = useMockDataGenerator(100);
  const [gridSelection, setGridSelection] = React.useState<GridSelection>({
    columns: CompactSelection.empty(),
    rows: CompactSelection.empty()
  });
  const highlights = React.useMemo<DataEditorProps["highlightRegions"]>(() => {
    if (gridSelection.current === undefined) return undefined;
    const [col, row] = gridSelection.current.cell;
    return [{
      color: "#44BB0022",
      range: {
        x: col + 2,
        y: row,
        width: 10,
        height: 10
      },
      style: "solid"
    }, {
      color: "#b000b021",
      range: {
        x: col,
        y: row + 2,
        width: 1,
        height: 1
      }
    }];
  }, [gridSelection]);
  return <DataEditor {...defaultProps} rowMarkers="both" freezeColumns={1} highlightRegions={highlights} gridSelection={gridSelection} onGridSelectionChange={setGridSelection} getCellContent={getCellContent} columns={cols} verticalBorder={c => c > 0} rows={1000} />;
}`,..._.parameters?.docs?.source}}}})))()}y();export{_ as HighlightCells,v as __namedExportsOrder,g as default};