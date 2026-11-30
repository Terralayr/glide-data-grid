import{a as e,n as t}from"./rolldown-runtime-sJBDdmOt.js";import{f as n}from"./iframe-CJNEKhCc.js";import{n as r,r as i}from"./story-utils-DAb8aFDR.js";import{n as a,t as o}from"./data-editor-all-BJ9VFbKt.js";import{f as s,i as c,l,n as u,s as d,u as f}from"./utils-eUl89pUL.js";var p,m,h,g;function _(){return(_=t((()=>{p=e(n(),1),a(),f(),i(),m={title:`Glide-Data-Grid/DataEditor Demos`,decorators:[e=>p.createElement(r,null,p.createElement(u,{title:`Right Element`,description:p.createElement(c,null,`A DOM element may be added as a trailer to the grid by using the`,` `,p.createElement(d,null,`rightElement`),` prop.`)},p.createElement(e,null)))]},h=()=>{let{cols:e,getCellContent:t,setCellValue:n}=s(8,!1),r=p.useMemo(()=>e.map(e=>({...e,grow:1})),[e]),[i,a]=p.useState(300),c=p.useCallback(()=>{let e=i;a(e=>e+1);for(let t=0;t<6;t++)n([t,e],{displayData:``,data:``})},[i,n]);return p.createElement(o,{...l,getCellContent:t,columns:r,rowMarkers:`both`,onCellEdited:n,trailingRowOptions:{hint:`New row...`,sticky:!0,tint:!0},rows:i,onRowAppended:c,rightElementProps:{sticky:!0},rightElement:p.createElement(`div`,{style:{height:`100%`,padding:`20px 20px 40px 20px`,width:200,color:`black`,whiteSpace:`pre-wrap`,backgroundColor:`rgba(240, 240, 250, 0.2)`,display:`flex`,justifyContent:`center`,alignItems:`center`,boxShadow:`0 0 10px rgba(0, 0, 0, 0.15)`,backdropFilter:`blur(12px)`}},`This is a real DOM element. You can put whatever you want here. You can also size it as big as you want. `,`

`,`It also does not have to be sticky.`)})},g=[`RightElement`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`() => {
  const {
    cols,
    getCellContent,
    setCellValue
  } = useMockDataGenerator(8, false);
  const columns = React.useMemo(() => cols.map(c => ({
    ...c,
    grow: 1
  })), [cols]);
  const [numRows, setNumRows] = React.useState(300);
  const onRowAppended = React.useCallback(() => {
    const newRow = numRows;
    setNumRows(cv => cv + 1);
    for (let c = 0; c < 6; c++) {
      setCellValue([c, newRow], {
        displayData: "",
        data: ""
      } as any);
    }
  }, [numRows, setCellValue]);
  return <DataEditor {...defaultProps} getCellContent={getCellContent} columns={columns} rowMarkers={"both"} onCellEdited={setCellValue} trailingRowOptions={{
    hint: "New row...",
    sticky: true,
    tint: true
  }} rows={numRows} onRowAppended={onRowAppended} rightElementProps={{
    sticky: true
  }} rightElement={<div style={{
    height: "100%",
    padding: "20px 20px 40px 20px",
    width: 200,
    color: "black",
    whiteSpace: "pre-wrap",
    backgroundColor: "rgba(240, 240, 250, 0.2)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    boxShadow: "0 0 10px rgba(0, 0, 0, 0.15)",
    backdropFilter: "blur(12px)"
  }}>
                    This is a real DOM element. You can put whatever you want here. You can also size it as big as you
                    want. {"\\n\\n"}It also does not have to be sticky.
                </div>} />;
}`,...h.parameters?.docs?.source}}}})))()}_();export{h as RightElement,g as __namedExportsOrder,m as default};