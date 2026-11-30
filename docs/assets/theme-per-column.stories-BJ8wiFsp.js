import{a as e,n as t}from"./rolldown-runtime-sJBDdmOt.js";import{f as n}from"./iframe-YCuYhQu5.js";import{n as r,r as i}from"./story-utils-CKvEjKPb.js";import{n as a,t as o}from"./data-editor-all-Snj9UWfm.js";import{d as s,i as c,l,n as u,u as d}from"./utils-O6PV-Z74.js";var f,p,m,h;function g(){return(g=t((()=>{f=e(n(),1),a(),d(),i(),p={title:`Glide-Data-Grid/DataEditor Demos`,decorators:[e=>f.createElement(r,null,f.createElement(u,{title:`Theme per column`,description:f.createElement(f.Fragment,null,f.createElement(c,null,`Each column can provide theme overrides for rendering that column.`))},f.createElement(e,null)))]},m=()=>{let{cols:e,getCellContent:t,onColumnResize:n,setCellValue:r}=s(),i=f.useMemo(()=>{let t=[...e];return t[3]={...t[3],themeOverride:{textDark:`#009CA6`,bgIconHeader:`#009CA6`,accentColor:`#009CA6`,accentLight:`#009CA620`,fgIconHeader:`#FFFFFF`,baseFontStyle:`600 13px`}},t[4]={...t[4],themeOverride:{textDark:`#009CA6`,bgIconHeader:`#009CA6`,accentColor:`#009CA6`,accentLight:`#009CA620`,fgIconHeader:`#FFFFFF`,baseFontStyle:`600 13px`}},t[9]={...t[9],themeOverride:{textDark:`#009CA6`,bgIconHeader:`#009CA6`,accentColor:`#009CA6`,accentLight:`#009CA620`,fgIconHeader:`#FFFFFF`}},t[10]={...t[10],themeOverride:{textDark:`#009CA6`,bgIconHeader:`#009CA6`,accentColor:`#009CA6`,accentLight:`#009CA620`,fgIconHeader:`#FFFFFF`}},t},[e]);return f.createElement(o,{...l,getCellContent:t,columns:i,onCellEdited:r,onColumnResize:n,rows:1e3})},h=[`ThemePerColumn`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`() => {
  const {
    cols,
    getCellContent,
    onColumnResize,
    setCellValue
  } = useAllMockedKinds();
  const realCols = React.useMemo(() => {
    const c = [...cols];
    c[3] = {
      ...c[3],
      themeOverride: {
        textDark: "#009CA6",
        bgIconHeader: "#009CA6",
        accentColor: "#009CA6",
        accentLight: "#009CA620",
        fgIconHeader: "#FFFFFF",
        baseFontStyle: "600 13px"
      }
    };
    c[4] = {
      ...c[4],
      themeOverride: {
        textDark: "#009CA6",
        bgIconHeader: "#009CA6",
        accentColor: "#009CA6",
        accentLight: "#009CA620",
        fgIconHeader: "#FFFFFF",
        baseFontStyle: "600 13px"
      }
    };
    c[9] = {
      ...c[9],
      themeOverride: {
        textDark: "#009CA6",
        bgIconHeader: "#009CA6",
        accentColor: "#009CA6",
        accentLight: "#009CA620",
        fgIconHeader: "#FFFFFF"
      }
    };
    c[10] = {
      ...c[10],
      themeOverride: {
        textDark: "#009CA6",
        bgIconHeader: "#009CA6",
        accentColor: "#009CA6",
        accentLight: "#009CA620",
        fgIconHeader: "#FFFFFF"
      }
    };
    return c;
  }, [cols]);
  return <DataEditor {...defaultProps} getCellContent={getCellContent} columns={realCols} onCellEdited={setCellValue} onColumnResize={onColumnResize} rows={1000} />;
}`,...m.parameters?.docs?.source}}}})))()}g();export{m as ThemePerColumn,h as __namedExportsOrder,p as default};