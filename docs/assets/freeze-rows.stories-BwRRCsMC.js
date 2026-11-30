import{a as e,n as t}from"./rolldown-runtime-sJBDdmOt.js";import{f as n}from"./iframe-YCuYhQu5.js";import{n as r,r as i}from"./story-utils-CKvEjKPb.js";import{n as a,t as o}from"./data-editor-all-Snj9UWfm.js";import{c as s,f as c,i as l,l as u,n as d,u as f}from"./utils-O6PV-Z74.js";var p,m,h,g;function _(){return(_=t((()=>{p=e(n(),1),a(),f(),i(),m={title:`Glide-Data-Grid/DataEditor Demos`,decorators:[e=>p.createElement(r,null,p.createElement(d,{title:`Freeze rows`,description:p.createElement(p.Fragment,null,p.createElement(l,null,`Rows can be frozen to make sure the user always sees them.`))},p.createElement(e,null)))]},h=()=>{let{cols:e,getCellContent:t,setCellValueRaw:n,setCellValue:r}=c(60,!1),[i,a]=p.useState(50),l=p.useCallback(()=>{let r=i;for(let i=0;i<e.length;i++){let e=t([i,r]);n([i,r],s(e))}a(e=>e+1)},[e.length,t,i,n]);return p.createElement(o,{...u,getCellContent:t,columns:e,rowMarkers:`both`,freezeTrailingRows:2,experimental:{kineticScrollPerfHack:!0},onPaste:!0,onCellEdited:r,trailingRowOptions:{sticky:!0,tint:!0,hint:`New row...`},rows:i,onRowAppended:l})},g=[`FreezeRows`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`() => {
  const {
    cols,
    getCellContent,
    setCellValueRaw,
    setCellValue
  } = useMockDataGenerator(60, false);
  const [numRows, setNumRows] = React.useState(50);
  const onRowAppended = React.useCallback(() => {
    const newRow = numRows;
    // our data source is a mock source that pre-fills data, so we are just clearing this here. You should not
    // need to do this.
    for (let c = 0; c < cols.length; c++) {
      const cell = getCellContent([c, newRow]);
      setCellValueRaw([c, newRow], clearCell(cell));
    }
    // Tell the data grid there is another row
    setNumRows(cv => cv + 1);
  }, [cols.length, getCellContent, numRows, setCellValueRaw]);
  return <DataEditor {...defaultProps} getCellContent={getCellContent} columns={cols} rowMarkers={"both"} freezeTrailingRows={2} experimental={{
    kineticScrollPerfHack: true
  }} onPaste={true} // we want to allow paste to just call onCellEdited
  onCellEdited={setCellValue} // Sets the mock cell content
  trailingRowOptions={{
    // How to get the trailing row to look right
    sticky: true,
    tint: true,
    hint: "New row..."
  }} rows={numRows} onRowAppended={onRowAppended} />;
}`,...h.parameters?.docs?.source}}}})))()}_();export{h as FreezeRows,g as __namedExportsOrder,m as default};