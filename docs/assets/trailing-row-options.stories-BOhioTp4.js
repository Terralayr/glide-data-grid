import{a as e,n as t}from"./rolldown-runtime-sJBDdmOt.js";import{f as n}from"./iframe-CJNEKhCc.js";import{n as r,r as i}from"./story-utils-DAb8aFDR.js";import{_ as a,p as o}from"./styles-B3jdwcj8.js";import{n as s,t as c}from"./data-editor-all-BJ9VFbKt.js";import{c as l,f as u,i as d,l as f,n as p,s as m,u as h}from"./utils-eUl89pUL.js";var g,_,v,y,b,x,S,C,w;function T(){return(T=t((()=>{g=e(n(),1),s(),h(),a(),i(),_={title:`Glide-Data-Grid/DataEditor Demos`,decorators:[e=>g.createElement(r,null,g.createElement(p,{title:`Trailing row options`,description:g.createElement(d,null,`You can customize the trailing row in each column by setting a`,` `,g.createElement(m,null,`trailingRowOptions`),` in your columns.`)},g.createElement(e,null)))]},v={2:`Smol text`,3:`Add`,5:`New`},y={2:o.HeaderArray,3:o.HeaderEmoji,5:o.HeaderNumber},b={2:0,3:0,5:0},x={3:!0},S={2:{baseFontStyle:`10px`}},C=()=>{let{cols:e,getCellContent:t,setCellValueRaw:n,setCellValue:r}=u(60,!1),[i,a]=g.useState(50),o=g.useCallback(()=>{let e=i;for(let r=0;r<6;r++){let i=t([r,e]);n([r,e],l(i))}a(e=>e+1)},[t,i,n]),s=g.useMemo(()=>e.map((e,t)=>({...e,trailingRowOptions:{hint:v[t],addIcon:y[t],targetColumn:b[t],disabled:x[t],themeOverride:S[t]}})),[e]);return g.createElement(c,{...f,getCellContent:t,columns:s,rowMarkers:`both`,onCellEdited:r,trailingRowOptions:{tint:!0,sticky:!0},rows:i,onRowAppended:o})},w=[`TrailingRowOptions`],C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`() => {
  const {
    cols,
    getCellContent,
    setCellValueRaw,
    setCellValue
  } = useMockDataGenerator(60, false);
  const [numRows, setNumRows] = React.useState(50);
  const onRowAppended = React.useCallback(() => {
    const newRow = numRows;
    for (let c = 0; c < 6; c++) {
      const cell = getCellContent([c, newRow]);
      setCellValueRaw([c, newRow], clearCell(cell));
    }
    setNumRows(cv => cv + 1);
  }, [getCellContent, numRows, setCellValueRaw]);
  const columnsWithRowOptions: GridColumn[] = React.useMemo(() => {
    return cols.map((c, idx) => ({
      ...c,
      trailingRowOptions: {
        hint: trailingRowOptionsColumnIndexesHint[idx],
        addIcon: trailingRowOptionsColumnIndexesIcon[idx],
        targetColumn: trailingRowOptionsColumnIndexesTarget[idx],
        disabled: trailingRowOptionsColumnIndexesDisabled[idx],
        themeOverride: trailingRowOptionsColumnIndexesTheme[idx]
      }
    }));
  }, [cols]);
  return <DataEditor {...defaultProps} getCellContent={getCellContent} columns={columnsWithRowOptions} rowMarkers={"both"} onCellEdited={setCellValue} trailingRowOptions={{
    tint: true,
    sticky: true
  }} rows={numRows} onRowAppended={onRowAppended} />;
}`,...C.parameters?.docs?.source}}}})))()}T();export{C as TrailingRowOptions,w as __namedExportsOrder,_ as default};