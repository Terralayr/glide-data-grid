import{a as e,n as t}from"./rolldown-runtime-sJBDdmOt.js";import{f as n}from"./iframe-YCuYhQu5.js";import{n as r,r as i}from"./story-utils-CKvEjKPb.js";import{n as a,t as o}from"./data-editor-all-Snj9UWfm.js";import{a as s,c,f as l,i as u,l as d,n as f,o as p,u as m}from"./utils-O6PV-Z74.js";var h,g,_,v;function y(){return(y=t((()=>{h=e(n(),1),a(),m(),i(),g={title:`Glide-Data-Grid/DataEditor Demos`,decorators:[e=>h.createElement(r,null,h.createElement(f,{title:`Add data to middle`,description:h.createElement(h.Fragment,null,h.createElement(u,null,`You can return a different location to have the new row append take place.`),h.createElement(p,null,`Note that `,h.createElement(s,null,`insertIndex`),` is zero-based while the number column on the left side of the grid is one-based, so inserting at index "4" creates a new row at "5"`))},h.createElement(e,null)))]},_=e=>{let{cols:t,getCellContent:n,setCellValueRaw:r,setCellValue:i}=l(60,!1),[a,s]=h.useState(50),u=e.insertIndex,f=h.useCallback(async()=>{for(let e=a;e>u;e--)for(let t=0;t<6;t++)r([t,e],n([t,e-1]));for(let e=0;e<6;e++){let t=n([e,u]);r([e,u],c(t))}return s(e=>e+1),u},[n,a,r,u]);return h.createElement(o,{...d,getCellContent:n,columns:t,rowMarkers:`both`,onCellEdited:i,trailingRowOptions:{hint:`New row...`,sticky:!0,tint:!0},rows:a,onRowAppended:f})},_.args={insertIndex:10},_.argTypes={insertIndex:{control:{type:`range`,min:1,max:48}}},v=[`AddDataToMiddle`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`p => {
  const {
    cols,
    getCellContent,
    setCellValueRaw,
    setCellValue
  } = useMockDataGenerator(60, false);
  const [numRows, setNumRows] = React.useState(50);
  const index = p.insertIndex;
  const onRowAppended = React.useCallback(async () => {
    // shift rows below index down
    for (let y = numRows; y > index; y--) {
      for (let x = 0; x < 6; x++) {
        setCellValueRaw([x, y], getCellContent([x, y - 1]));
      }
    }
    for (let c = 0; c < 6; c++) {
      const cell = getCellContent([c, index]);
      setCellValueRaw([c, index], clearCell(cell));
    }
    setNumRows(cv => cv + 1);
    return index;
  }, [getCellContent, numRows, setCellValueRaw, index]);
  return <DataEditor {...defaultProps} getCellContent={getCellContent} columns={cols} rowMarkers={"both"} onCellEdited={setCellValue} trailingRowOptions={{
    hint: "New row...",
    sticky: true,
    tint: true
  }} rows={numRows} onRowAppended={onRowAppended} />;
}`,..._.parameters?.docs?.source}}}})))()}y();export{_ as AddDataToMiddle,v as __namedExportsOrder,g as default};