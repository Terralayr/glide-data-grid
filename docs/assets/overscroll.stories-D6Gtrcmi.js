import{a as e,n as t}from"./rolldown-runtime-sJBDdmOt.js";import{f as n}from"./iframe-YCuYhQu5.js";import{n as r,r as i}from"./story-utils-CKvEjKPb.js";import{n as a,t as o}from"./data-editor-all-Snj9UWfm.js";import{f as s,i as c,l,n as u,s as d,u as f}from"./utils-O6PV-Z74.js";var p,m,h,g;function _(){return(_=t((()=>{p=e(n(),1),a(),f(),i(),m={title:`Glide-Data-Grid/DataEditor Demos`,decorators:[e=>p.createElement(r,null,p.createElement(u,{title:`Overscroll`,description:p.createElement(p.Fragment,null,p.createElement(c,null,`You can allocate extra space at the ends of the grid by setting the`,` `,p.createElement(d,null,`overscrollX`),` and `,p.createElement(d,null,`overscrollY`),` props`))},p.createElement(e,null)))]},h=e=>{let{overscrollX:t,overscrollY:n}=e,{cols:r,getCellContent:i}=s(20);return p.createElement(o,{...l,getCellContent:i,columns:r,overscrollX:t,overscrollY:n,rows:50})},h.argTypes={overscrollX:{control:{type:`range`,min:0,max:600}},overscrollY:{control:{type:`range`,min:0,max:600}}},h.args={overscrollX:200,overscrollY:200},g=[`Overscroll`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`p => {
  const {
    overscrollX,
    overscrollY
  } = p;
  const {
    cols,
    getCellContent
  } = useMockDataGenerator(20);
  return <DataEditor {...defaultProps} getCellContent={getCellContent} columns={cols} overscrollX={overscrollX} overscrollY={overscrollY} rows={50} />;
}`,...h.parameters?.docs?.source}}}})))()}_();export{h as Overscroll,g as __namedExportsOrder,m as default};