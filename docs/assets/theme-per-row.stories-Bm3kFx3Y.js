import{a as e,n as t}from"./rolldown-runtime-sJBDdmOt.js";import{f as n}from"./iframe-CJNEKhCc.js";import{n as r,r as i}from"./story-utils-DAb8aFDR.js";import{n as a,t as o}from"./data-editor-all-BJ9VFbKt.js";import{f as s,i as c,l,n as u,s as d,u as f}from"./utils-eUl89pUL.js";var p,m,h,g;function _(){return(_=t((()=>{p=e(n(),1),a(),f(),i(),m={title:`Glide-Data-Grid/DataEditor Demos`,decorators:[e=>p.createElement(r,null,p.createElement(u,{title:`Theme per row`,description:p.createElement(p.Fragment,null,p.createElement(c,null,`Each row can provide theme overrides for rendering that row using the`,` `,p.createElement(d,null,`getRowThemeOverride`),` callback.`))},p.createElement(e,null)))]},h=()=>{let{cols:e,getCellContent:t,onColumnResize:n,setCellValue:r}=s(5),i=p.useMemo(()=>{let t=[...e];return t[3]={...t[3],themeOverride:{bgCell:`#d6fafd`}},t},[e]);return p.createElement(o,{...l,getCellContent:t,columns:i,height:`100%`,getRowThemeOverride:e=>e%2==0?void 0:{bgCell:`#e0f0ff88`},onCellEdited:r,onColumnResize:n,rows:10})},g=[`ThemePerRow`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`() => {
  const {
    cols,
    getCellContent,
    onColumnResize,
    setCellValue
  } = useMockDataGenerator(5);
  const realCols = React.useMemo(() => {
    const c = [...cols];
    c[3] = {
      ...c[3],
      themeOverride: {
        bgCell: "#d6fafd"
      }
    };
    return c;
  }, [cols]);
  return <DataEditor {...defaultProps} getCellContent={getCellContent} columns={realCols} height="100%"
  // trailingRowOptions={{
  //     sticky: true,
  //     tint: true,
  // }}
  // onRowAppended={() => undefined}
  getRowThemeOverride={i => i % 2 === 0 ? undefined : {
    bgCell: "#e0f0ff88"
    //   borderColor: "#3f90e0",
  }} onCellEdited={setCellValue} onColumnResize={onColumnResize} rows={10} />;
}`,...h.parameters?.docs?.source}}}})))()}_();export{h as ThemePerRow,g as __namedExportsOrder,m as default};