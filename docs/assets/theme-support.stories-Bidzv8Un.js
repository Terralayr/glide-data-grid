import{a as e,n as t}from"./rolldown-runtime-sJBDdmOt.js";import{f as n}from"./iframe-CJNEKhCc.js";import{n as r,r as i}from"./story-utils-DAb8aFDR.js";import{n as a,t as o}from"./data-editor-all-BJ9VFbKt.js";import{d as s,i as c,l,n as u,o as d,s as f,u as p}from"./utils-eUl89pUL.js";var m,h,g,_,v,y;function b(){return(b=t((()=>{m=e(n(),1),a(),p(),i(),h={title:`Glide-Data-Grid/DataEditor Demos`,decorators:[e=>m.createElement(r,null,m.createElement(e,null))]},g={accentColor:`#8c96ff`,accentLight:`rgba(202, 206, 255, 0.253)`,textDark:`#ffffff`,textMedium:`#b8b8b8`,textLight:`#a0a0a0`,textBubble:`#ffffff`,bgIconHeader:`#b8b8b8`,fgIconHeader:`#000000`,textHeader:`#a1a1a1`,textHeaderSelected:`#000000`,bgCell:`#16161b`,bgCellMedium:`#202027`,bgHeader:`#212121`,bgHeaderHasFocus:`#474747`,bgHeaderHovered:`#404040`,bgBubble:`#212121`,bgBubbleSelected:`#000000`,bgSearchResult:`#423c24`,borderColor:`rgba(225,225,225,0.2)`,drilldownBorder:`rgba(225,225,225,0.4)`,linkColor:`#4F5DFF`,headerFontStyle:`bold 14px`,baseFontStyle:`13px`,fontFamily:`Inter, Roboto, -apple-system, BlinkMacSystemFont, avenir next, avenir, segoe ui, helvetica neue, helvetica, Ubuntu, noto, arial, sans-serif`,checkboxMaxSize:18},_={accentColor:`#8c96ff`,accentLight:`rgba(202, 206, 255, 0.253)`,textDark:`#ffffff`,textMedium:`rgba(255, 255, 255, 0.9)`,textLight:`rgba(255, 255, 255, 0.7)`,textBubble:`#000000`,bgIconHeader:`#880000`,fgIconHeader:`#ff5555`,textHeader:`rgba(0, 0, 0, 0.9)`,textHeaderSelected:`#000000`,bgCell:`#ff0000`,bgCellMedium:`#ff4d4d`,bgHeader:`#f3f300`,bgHeaderHasFocus:`#eeee00`,bgHeaderHovered:`#e0e000`,bgBubble:`#ffff00`,bgBubbleSelected:`#ffff00`,bgSearchResult:`#423c24`,borderColor:`#ffff00`,drilldownBorder:`#ffff00`,linkColor:`#4F5DFF`,headerFontStyle:`bold 14px`,baseFontStyle:`13px`,fontFamily:`Inter, Roboto, -apple-system, BlinkMacSystemFont, avenir next, avenir, segoe ui, helvetica neue, helvetica, Ubuntu, noto, arial, sans-serif`,roundingRadius:6,checkboxMaxSize:40},v=()=>{let{cols:e,getCellContent:t,onColumnResize:n,setCellValue:r}=s(),[i,a]=m.useState({}),[p,h]=m.useState(1e3),v=m.useCallback(()=>{let e=p;h(e=>e+1);for(let t=0;t<6;t++)r([t,e],{displayData:``,data:``})},[p,r]);return m.createElement(u,{title:`Theme support`,description:m.createElement(m.Fragment,null,m.createElement(c,null,`DataGrid respects the theme provided by the `,m.createElement(f,null,`theme`),` prop.`),m.createElement(d,null,m.createElement(`button`,{onClick:()=>a({})},`Light`),` or`,` `,m.createElement(`button`,{onClick:()=>a(g)},`Dark`),` even`,` `,m.createElement(`button`,{onClick:()=>a(_)},`Hotdog Stand`)))},m.createElement(o,{...l,theme:i,getCellContent:t,columns:e,onRowAppended:v,trailingRowOptions:{tint:!0,sticky:!0},onCellEdited:r,onColumnResize:n,rows:p}))},y=[`ThemeSupport`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`() => {
  const {
    cols,
    getCellContent,
    onColumnResize,
    setCellValue
  } = useAllMockedKinds();
  const [theme, setTheme] = React.useState<Partial<Theme>>({});
  const [numRows, setNumRows] = React.useState(1000);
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
  return <BeautifulWrapper title="Theme support" description={<>
                    <Description>
                        DataGrid respects the theme provided by the <PropName>theme</PropName> prop.
                    </Description>
                    <MoreInfo>
                        <button onClick={() => setTheme({})}>Light</button> or{" "}
                        <button onClick={() => setTheme(darkTheme)}>Dark</button> even{" "}
                        <button onClick={() => setTheme(hotdogStand)}>Hotdog Stand</button>
                    </MoreInfo>
                </>}>
            <DataEditor {...defaultProps} theme={theme} getCellContent={getCellContent} columns={cols} onRowAppended={onRowAppended} trailingRowOptions={{
      tint: true,
      sticky: true
    }} onCellEdited={setCellValue} onColumnResize={onColumnResize} rows={numRows} />
        </BeautifulWrapper>;
}`,...v.parameters?.docs?.source}}}})))()}b();export{v as ThemeSupport,y as __namedExportsOrder,h as default};