import{a as e,n as t}from"./rolldown-runtime-sJBDdmOt.js";import{f as n}from"./iframe-YCuYhQu5.js";import{n as r,r as i}from"./story-utils-CKvEjKPb.js";import{_ as a,u as o}from"./styles-Cnq5kl-r.js";import{n as s,t as c}from"./data-editor-all-Snj9UWfm.js";import{f as l,i as u,l as d,n as f,u as p}from"./utils-O6PV-Z74.js";var m,h,g,_;function v(){return(v=t((()=>{m=e(n(),1),s(),p(),a(),i(),h={title:`Glide-Data-Grid/DataEditor Demos`,decorators:[e=>m.createElement(r,null,m.createElement(f,{title:`Scroll Shadows`,description:m.createElement(m.Fragment,null,m.createElement(u,null,`You can enable and disable the horizontal/vertical scroll shadows.`))},m.createElement(e,null)))]},g=()=>{let{cols:e,getCellContent:t}=l(6),[n,r]=m.useState({rows:o.empty(),columns:o.empty()}),i=m.useCallback(e=>{let t=o.empty();e.current!==void 0&&(t=t.add([e.current.range.y,e.current.range.y+e.current.range.height]));for(let n of e.current?.rangeStack??[])t=t.add([n.y,n.y+n.height]);r({...e,rows:t})},[]),a=m.useMemo(()=>({accentLight:`#b1f6ff`,horizontalBorderColor:`transparent`,headerBottomBorderColor:`rgba(115, 116, 131, 0.16)`}),[]),s=m.useCallback(e=>e%2==0?void 0:{bgCell:`#f5f5f6`},[]);return m.createElement(c,{...d,rowMarkers:`number`,gridSelection:n,onGridSelectionChange:i,fixedShadowX:!1,headerHeight:26,drawFocusRing:!1,rowHeight:22,fixedShadowY:!1,getRowThemeOverride:s,verticalBorder:!1,getCellContent:t,columns:e,rows:1e3,theme:a})},_=[`ScrollShadows`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`() => {
  const {
    cols,
    getCellContent
  } = useMockDataGenerator(6);
  const [selection, setSelection] = React.useState<GridSelection>({
    rows: CompactSelection.empty(),
    columns: CompactSelection.empty()
  });
  const onSelectionChange = React.useCallback((newSel: GridSelection) => {
    let newRows = CompactSelection.empty();
    if (newSel.current !== undefined) {
      newRows = newRows.add([newSel.current.range.y, newSel.current.range.y + newSel.current.range.height]);
    }
    for (const b of newSel.current?.rangeStack ?? []) {
      newRows = newRows.add([b.y, b.y + b.height]);
    }
    setSelection({
      ...newSel,
      rows: newRows
    });
  }, []);
  const theme = React.useMemo<Partial<Theme>>(() => ({
    accentLight: "#b1f6ff",
    horizontalBorderColor: "transparent",
    headerBottomBorderColor: "rgba(115, 116, 131, 0.16)"
  }), []);
  const getRowThemeOverride = React.useCallback(row => row % 2 === 0 ? undefined : {
    bgCell: "#f5f5f6"
  }, []);
  return <DataEditor {...defaultProps} rowMarkers={"number"} gridSelection={selection} onGridSelectionChange={onSelectionChange} fixedShadowX={false} headerHeight={26} drawFocusRing={false} rowHeight={22} fixedShadowY={false} getRowThemeOverride={getRowThemeOverride} verticalBorder={false} getCellContent={getCellContent} columns={cols} rows={1000} theme={theme} />;
}`,...g.parameters?.docs?.source}}}})))()}v();export{g as ScrollShadows,_ as __namedExportsOrder,h as default};