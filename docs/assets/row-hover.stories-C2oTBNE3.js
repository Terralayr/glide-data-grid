import{a as e,n as t}from"./rolldown-runtime-sJBDdmOt.js";import{f as n}from"./iframe-CJNEKhCc.js";import{n as r,r as i}from"./story-utils-DAb8aFDR.js";import{n as a,t as o}from"./data-editor-all-BJ9VFbKt.js";import{d as s,i as c,l,n as u,s as d,u as f}from"./utils-eUl89pUL.js";var p,m,h,g;function _(){return(_=t((()=>{p=e(n(),1),a(),f(),i(),m={title:`Glide-Data-Grid/DataEditor Demos`,decorators:[e=>p.createElement(r,null,p.createElement(u,{title:`Row Hover Effect`,description:p.createElement(c,null,`Through careful usage of the `,p.createElement(d,null,`onItemHovered`),` callback it is possible to easily create a row hover effect.`)},p.createElement(e,null)))]},h=()=>{let{cols:e,getCellContent:t}=s(),[n,r]=p.useState(void 0),i=p.useCallback(e=>{let[t,n]=e.location;r(e.kind===`cell`?n:void 0)},[]),a=p.useCallback(e=>{if(e===n)return{bgCell:`#f7f7f7`,bgCellMedium:`#f0f0f0`}},[n]);return p.createElement(o,{...l,rowMarkers:`both`,onItemHovered:i,getCellContent:t,getRowThemeOverride:a,columns:e,rows:300})},g=[`RowHover`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`() => {
  const {
    cols,
    getCellContent
  } = useAllMockedKinds();
  const [hoverRow, setHoverRow] = React.useState<number | undefined>(undefined);
  const onItemHovered = React.useCallback((args: GridMouseEventArgs) => {
    const [_, row] = args.location;
    setHoverRow(args.kind !== "cell" ? undefined : row);
  }, []);
  const getRowThemeOverride = React.useCallback<GetRowThemeCallback>(row => {
    if (row !== hoverRow) return undefined;
    return {
      bgCell: "#f7f7f7",
      bgCellMedium: "#f0f0f0"
    };
  }, [hoverRow]);
  return <DataEditor {...defaultProps} rowMarkers="both" onItemHovered={onItemHovered} getCellContent={getCellContent} getRowThemeOverride={getRowThemeOverride} columns={cols} rows={300} />;
}`,...h.parameters?.docs?.source}}}})))()}_();export{h as RowHover,g as __namedExportsOrder,m as default};