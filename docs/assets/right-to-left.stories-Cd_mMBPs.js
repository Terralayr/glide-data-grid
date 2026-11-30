import{a as e,n as t}from"./rolldown-runtime-sJBDdmOt.js";import{f as n}from"./iframe-YCuYhQu5.js";import{n as r,r as i}from"./story-utils-CKvEjKPb.js";import{_ as a,f as o}from"./styles-Cnq5kl-r.js";import{n as s,t as c}from"./data-editor-all-Snj9UWfm.js";import{f as l,i as u,l as d,n as f,u as p}from"./utils-O6PV-Z74.js";var m,h,g,_;function v(){return(v=t((()=>{m=e(n(),1),s(),p(),a(),i(),h={title:`Glide-Data-Grid/DataEditor Demos`,decorators:[e=>m.createElement(r,null,m.createElement(f,{title:`Right to Left support`,description:m.createElement(m.Fragment,null,m.createElement(u,null,`The data editor automatically detects RTL in text cells and respects it.`))},m.createElement(e,null)))]},g=()=>{let{cols:e,getCellContent:t,setCellValue:n,onColumnResize:r}=l(60,!1),i=m.useMemo(()=>{let t=[...e];return t[0]={...t[0],title:`גלייד`,hasMenu:!0},t},[e]),a=m.useCallback(e=>{let[n,r]=e;return n===0?{kind:o.Text,allowOverlay:!0,data:`אני גדעון, מומחה לאפליקציות גלייד.`,displayData:`אני גדעון, מומחה לאפליקציות גלייד.`,allowWrapping:!0}:t(e)},[t]);return m.createElement(c,{...d,getCellContent:a,columns:i,onColumnResize:r,getCellsForSelection:!0,rowMarkers:`both`,onHeaderMenuClick:()=>alert(`menu click`),onPaste:!0,onCellEdited:n,rows:1e3})},_=[`RightToLeft`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`() => {
  const {
    cols,
    getCellContent,
    setCellValue,
    onColumnResize
  } = useMockDataGenerator(60, false);
  const realCols = React.useMemo(() => {
    const result = [...cols];
    result[0] = {
      ...result[0],
      title: "גלייד",
      hasMenu: true
    };
    return result;
  }, [cols]);
  const getCellContentMangled = React.useCallback<typeof getCellContent>(item => {
    const [col, _row] = item;
    if (col !== 0) return getCellContent(item);
    return {
      kind: GridCellKind.Text,
      allowOverlay: true,
      data: "אני גדעון, מומחה לאפליקציות גלייד.",
      displayData: "אני גדעון, מומחה לאפליקציות גלייד.",
      allowWrapping: true
    };
  }, [getCellContent]);
  return <DataEditor {...defaultProps} getCellContent={getCellContentMangled} columns={realCols} onColumnResize={onColumnResize} getCellsForSelection={true} rowMarkers={"both"} onHeaderMenuClick={() => alert("menu click")} onPaste={true} onCellEdited={setCellValue} rows={1000} />;
}`,...g.parameters?.docs?.source}}}})))()}v();export{g as RightToLeft,_ as __namedExportsOrder,h as default};