import{a as e,n as t}from"./rolldown-runtime-sJBDdmOt.js";import{f as n}from"./iframe-CJNEKhCc.js";import{n as r,r as i}from"./story-utils-DAb8aFDR.js";import{n as a,t as o}from"./data-editor-all-BJ9VFbKt.js";import{c as s,f as c,i as l,l as u,n as d,u as f}from"./utils-eUl89pUL.js";var p,m,h,g;function _(){return(_=t((()=>{p=e(n(),1),a(),f(),i(),m={title:`Glide-Data-Grid/DataEditor Demos`,decorators:[e=>p.createElement(r,null,p.createElement(d,{title:`Add data`,description:p.createElement(p.Fragment,null,p.createElement(l,null,`You can return a different location to have the new row append take place.`))},p.createElement(e,null)))]},h=()=>{let{cols:e,getCellContent:t,setCellValueRaw:n,setCellValue:r}=c(60,!1),[i,a]=p.useState(50),l=p.useCallback(async()=>{for(let e=i;e>0;e--)for(let r=0;r<6;r++)n([r,e],t([r,e-1]));for(let e=0;e<6;e++){let r=t([e,0]);n([e,0],s(r))}return a(e=>e+1),`top`},[t,i,n]);return p.createElement(o,{...u,getCellContent:t,columns:e,rowMarkers:`both`,onCellEdited:r,trailingRowOptions:{hint:`New row...`,sticky:!0,tint:!0},rows:i,onRowAppended:l})},g=[`AddDataToTop`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`() => {
  const {
    cols,
    getCellContent,
    setCellValueRaw,
    setCellValue
  } = useMockDataGenerator(60, false);
  const [numRows, setNumRows] = React.useState(50);
  const onRowAppended = React.useCallback(async () => {
    // shift all of the existing cells down
    for (let y = numRows; y > 0; y--) {
      for (let x = 0; x < 6; x++) {
        setCellValueRaw([x, y], getCellContent([x, y - 1]));
      }
    }
    for (let c = 0; c < 6; c++) {
      const cell = getCellContent([c, 0]);
      setCellValueRaw([c, 0], clearCell(cell));
    }
    setNumRows(cv => cv + 1);
    return "top" as const;
  }, [getCellContent, numRows, setCellValueRaw]);
  return <DataEditor {...defaultProps} getCellContent={getCellContent} columns={cols} rowMarkers={"both"} onCellEdited={setCellValue} trailingRowOptions={{
    hint: "New row...",
    sticky: true,
    tint: true
  }} rows={numRows} onRowAppended={onRowAppended} />;
}`,...h.parameters?.docs?.source}}}})))()}_();export{h as AddDataToTop,g as __namedExportsOrder,m as default};