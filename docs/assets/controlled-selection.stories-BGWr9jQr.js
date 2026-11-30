import{a as e,n as t}from"./rolldown-runtime-sJBDdmOt.js";import{f as n}from"./iframe-YCuYhQu5.js";import{n as r,r as i}from"./story-utils-CKvEjKPb.js";import{_ as a,u as o}from"./styles-Cnq5kl-r.js";import{n as s,t as c}from"./data-editor-all-Snj9UWfm.js";import{f as l,i as u,l as d,n as f,s as p,u as m}from"./utils-O6PV-Z74.js";var h,g,_,v;function y(){return(y=t((()=>{h=e(n(),1),s(),m(),a(),i(),g={title:`Glide-Data-Grid/DataEditor Demos`,decorators:[e=>h.createElement(r,null,h.createElement(e,null))]},_=()=>{let{cols:e,getCellContent:t}=l(30,!0,!0),[n,r]=h.useState({columns:o.empty(),rows:o.empty()});return h.createElement(f,{title:`Controlled Selection`,description:h.createElement(u,null,`The selection of the grid can be controlled via `,h.createElement(p,null,`GridSelection`),` and`,` `,h.createElement(p,null,`onGridSelectionChange`),`.`,h.createElement(`input`,{type:`range`,min:0,max:29,value:n.current?.cell[0]??0,onChange:e=>{let t=e.target.valueAsNumber;r(e=>({...e,current:{cell:[t,e.current?.cell[1]??0],range:{x:t,y:e.current?.cell[1]??0,width:1,height:1},rangeStack:[]}}))}}),h.createElement(`input`,{type:`range`,min:0,max:99,value:n.current?.cell[1]??0,onChange:e=>{let t=e.target.valueAsNumber;r(e=>({...e,current:{cell:[e.current?.cell[0]??0,t],range:{x:e.current?.cell[0]??0,y:t,width:1,height:1},rangeStack:[]}}))}}))},h.createElement(c,{...d,getCellContent:t,gridSelection:n,onGridSelectionChange:r,columns:e,rows:100,rowMarkers:`both`}))},v=[`ControlledSelection`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`() => {
  const {
    cols,
    getCellContent
  } = useMockDataGenerator(30, true, true);
  const [selection, setSelection] = React.useState<GridSelection>({
    columns: CompactSelection.empty(),
    rows: CompactSelection.empty()
  });
  return <BeautifulWrapper title="Controlled Selection" description={<Description>
                    The selection of the grid can be controlled via <PropName>GridSelection</PropName> and{" "}
                    <PropName>onGridSelectionChange</PropName>.
                    <input type="range" min={0} max={29} value={selection.current?.cell[0] ?? 0} onChange={e => {
      const newCol = e.target.valueAsNumber;
      setSelection(cv => ({
        ...cv,
        current: {
          cell: [newCol, cv.current?.cell[1] ?? 0],
          range: {
            x: newCol,
            y: cv.current?.cell[1] ?? 0,
            width: 1,
            height: 1
          },
          rangeStack: []
        }
      }));
    }} />
                    <input type="range" min={0} max={99} value={selection.current?.cell[1] ?? 0} onChange={e => {
      const newRow = e.target.valueAsNumber;
      setSelection(cv => ({
        ...cv,
        current: {
          cell: [cv.current?.cell[0] ?? 0, newRow],
          range: {
            x: cv.current?.cell[0] ?? 0,
            y: newRow,
            width: 1,
            height: 1
          },
          rangeStack: []
        }
      }));
    }} />
                </Description>}>
            <DataEditor {...defaultProps} getCellContent={getCellContent} gridSelection={selection} onGridSelectionChange={setSelection} columns={cols} rows={100} rowMarkers="both" />
        </BeautifulWrapper>;
}`,..._.parameters?.docs?.source}}}})))()}y();export{_ as ControlledSelection,v as __namedExportsOrder,g as default};