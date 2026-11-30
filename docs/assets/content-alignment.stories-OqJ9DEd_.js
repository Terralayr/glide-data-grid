import{a as e,n as t}from"./rolldown-runtime-sJBDdmOt.js";import{f as n}from"./iframe-CJNEKhCc.js";import{n as r,r as i}from"./story-utils-DAb8aFDR.js";import{n as a,t as o}from"./data-editor-all-BJ9VFbKt.js";import{d as s,i as c,l,n as u,s as d,u as f}from"./utils-eUl89pUL.js";var p,m,h,g;function _(){return(_=t((()=>{p=e(n(),1),a(),f(),i(),m={title:`Glide-Data-Grid/DataEditor Demos`,decorators:[e=>p.createElement(r,null,p.createElement(u,{title:`Content Alignment`,description:p.createElement(c,null,`You can customize the content alignment by setting `,p.createElement(d,null,`contentAlign`),` of a cell to `,p.createElement(d,null,`left`),`, `,p.createElement(d,null,`right`),` or `,p.createElement(d,null,`center`),`.`)},p.createElement(e,null)))]},h=()=>{let{cols:e,getCellContent:t}=s(),n=p.useCallback(e=>{let[n,r]=e;return n===3?{...t(e),contentAlign:`center`}:n===4?{...t(e),contentAlign:`right`}:n===5?{...t(e),contentAlign:`left`}:t(e)},[t]);return p.createElement(o,{...l,getCellContent:n,columns:e,rows:300})},g=[`ContentAlignment`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`() => {
  const {
    cols,
    getCellContent
  } = useAllMockedKinds();
  const mangledGetCellContent = React.useCallback<typeof getCellContent>(cell => {
    const [col, _row] = cell;
    if (col === 3) {
      return {
        ...getCellContent(cell),
        contentAlign: "center"
      };
    }
    if (col === 4) {
      return {
        ...getCellContent(cell),
        contentAlign: "right"
      };
    }
    if (col === 5) {
      return {
        ...getCellContent(cell),
        contentAlign: "left"
      };
    }
    return getCellContent(cell);
  }, [getCellContent]);
  return <DataEditor {...defaultProps} getCellContent={mangledGetCellContent} columns={cols} rows={300} />;
}`,...h.parameters?.docs?.source}}}})))()}_();export{h as ContentAlignment,g as __namedExportsOrder,m as default};