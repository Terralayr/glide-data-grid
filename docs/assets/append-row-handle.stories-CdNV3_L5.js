import{a as e,n as t}from"./rolldown-runtime-sJBDdmOt.js";import{f as n}from"./iframe-YCuYhQu5.js";import{n as r,r as i}from"./story-utils-CKvEjKPb.js";import{n as a,t as o}from"./data-editor-all-Snj9UWfm.js";import{a as s,c,f as l,i as u,l as d,n as f,o as p,s as m,u as h}from"./utils-O6PV-Z74.js";var g,_,v,y;function b(){return(b=t((()=>{g=e(n(),1),a(),h(),i(),_={title:`Glide-Data-Grid/DataEditor Demos`,decorators:[e=>g.createElement(r,null,g.createElement(e,null))]},v=()=>{let{cols:e,getCellContent:t,setCellValueRaw:n,setCellValue:r}=l(60,!1),[i,a]=g.useState(50),h=g.useRef(null),_=g.useCallback(()=>{h.current?.appendRow(3,!1)},[h]),v=g.useCallback(()=>{let e=i;for(let r=0;r<6;r++){let i=t([r,e]);n([r,e],c(i))}a(e=>e+1)},[t,i,n]);return g.createElement(f,{title:`appendRow Ref`,description:g.createElement(g.Fragment,null,g.createElement(u,null,`Adding data can also be triggered from outside of `,g.createElement(m,null,`DataEditor`)),g.createElement(p,null,`By calling `,g.createElement(m,null,`appendRow`),` on a `,g.createElement(m,null,`ref`),` to your grid, you can trigger the append elsewhere, like this `,g.createElement(s,{onClick:_},`Append`),` button`))},g.createElement(o,{...d,ref:h,getCellContent:t,columns:e,rowMarkers:`both`,onCellEdited:r,trailingRowOptions:{hint:`New row...`,sticky:!0,tint:!0},rows:i,onRowAppended:v}))},y=[`AppendRowHandle`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`() => {
  const {
    cols,
    getCellContent,
    setCellValueRaw,
    setCellValue
  } = useMockDataGenerator(60, false);
  const [numRows, setNumRows] = React.useState(50);
  const ref = React.useRef<DataEditorRef>(null);
  const onClick = React.useCallback(() => {
    void ref.current?.appendRow(3, false);
  }, [ref]);
  const onRowAppended = React.useCallback(() => {
    const newRow = numRows;
    for (let c = 0; c < 6; c++) {
      const cell = getCellContent([c, newRow]);
      setCellValueRaw([c, newRow], clearCell(cell));
    }
    setNumRows(cv => cv + 1);
  }, [getCellContent, numRows, setCellValueRaw]);
  return <BeautifulWrapper title="appendRow Ref" description={<>
                    <Description>
                        Adding data can also be triggered from outside of <PropName>DataEditor</PropName>
                    </Description>
                    <MoreInfo>
                        By calling <PropName>appendRow</PropName> on a <PropName>ref</PropName> to your grid, you can
                        trigger the append elsewhere, like this <KeyName onClick={onClick}>Append</KeyName> button
                    </MoreInfo>
                </>}>
            <DataEditor {...defaultProps} ref={ref} getCellContent={getCellContent} columns={cols} rowMarkers={"both"} onCellEdited={setCellValue} trailingRowOptions={{
      hint: "New row...",
      sticky: true,
      tint: true
    }} rows={numRows} onRowAppended={onRowAppended} />
        </BeautifulWrapper>;
}`,...v.parameters?.docs?.source}}}})))()}b();export{v as AppendRowHandle,y as __namedExportsOrder,_ as default};