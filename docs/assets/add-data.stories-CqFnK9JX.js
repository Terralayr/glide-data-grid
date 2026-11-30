import{a as e,n as t}from"./rolldown-runtime-sJBDdmOt.js";import{f as n}from"./iframe-CJNEKhCc.js";import{n as r,r as i}from"./story-utils-DAb8aFDR.js";import{n as a,t as o}from"./data-editor-all-BJ9VFbKt.js";import{a as s,c,f as l,i as u,l as d,n as f,o as p,u as m}from"./utils-eUl89pUL.js";var h,g,_,v;function y(){return(y=t((()=>{h=e(n(),1),a(),m(),i(),g={title:`Glide-Data-Grid/DataEditor Demos`,decorators:[e=>h.createElement(r,null,h.createElement(f,{title:`Add data`,description:h.createElement(h.Fragment,null,h.createElement(u,null,`Data can be added by clicking on the trailing row.`),h.createElement(p,null,`Keyboard is also supported, just navigate past the last row and press`,` `,h.createElement(s,null,`Enter`)))},h.createElement(e,null)))]},_=()=>{let{cols:e,getCellContent:t,setCellValueRaw:n,setCellValue:r}=l(60,!1),[i,a]=h.useState(50),s=h.useCallback(()=>{let r=i;for(let i=0;i<e.length;i++){let e=t([i,r]);n([i,r],c(e))}a(e=>e+1)},[e.length,t,i,n]);return h.createElement(o,{...d,getCellContent:t,columns:e,rangeSelectionColumnSpanning:!1,rowMarkers:`both`,onPaste:!0,onCellEdited:r,trailingRowOptions:{sticky:!1,tint:!0,hint:`New row...`},rows:i,onRowAppended:s})},v=[`AddData`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`() => {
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
  return <DataEditor {...defaultProps} getCellContent={getCellContent} columns={cols} rangeSelectionColumnSpanning={false} rowMarkers={"both"} onPaste={true} // we want to allow paste to just call onCellEdited
  onCellEdited={setCellValue} // Sets the mock cell content
  trailingRowOptions={{
    // How to get the trailing row to look right
    sticky: false,
    tint: true,
    hint: "New row..."
  }} rows={numRows} onRowAppended={onRowAppended} />;
}`,..._.parameters?.docs?.source}}}})))()}y();export{_ as AddData,v as __namedExportsOrder,g as default};