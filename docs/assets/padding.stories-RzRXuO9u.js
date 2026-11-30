import{a as e,n as t}from"./rolldown-runtime-sJBDdmOt.js";import{f as n}from"./iframe-CJNEKhCc.js";import{n as r,r as i}from"./story-utils-DAb8aFDR.js";import{n as a,t as o}from"./data-editor-all-BJ9VFbKt.js";import{f as s,i as c,l,n as u,s as d,u as f}from"./utils-eUl89pUL.js";var p,m,h,g;function _(){return(_=t((()=>{p=e(n(),1),a(),f(),i(),m={title:`Glide-Data-Grid/DataEditor Demos`,decorators:[e=>p.createElement(r,null,p.createElement(u,{title:`Padding`,description:p.createElement(p.Fragment,null,p.createElement(c,null,`You can add padding at the ends of the grid by setting the`,` `,p.createElement(d,null,`paddingRight`),` and `,p.createElement(d,null,`paddingBottom`),` props`))},p.createElement(e,null)))]},h=e=>{let{paddingRight:t,paddingBottom:n}=e,{cols:r,getCellContent:i}=s(20);return p.createElement(o,{...l,getCellContent:i,columns:r,rowMarkers:`both`,experimental:{paddingRight:t,paddingBottom:n},rows:50})},h.argTypes={paddingRight:{control:{type:`range`,min:0,max:600}},paddingBottom:{control:{type:`range`,min:0,max:600}}},h.args={paddingRight:200,paddingBottom:200},g=[`Padding`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`p => {
  const {
    paddingRight,
    paddingBottom
  } = p;
  const {
    cols,
    getCellContent
  } = useMockDataGenerator(20);
  return <DataEditor {...defaultProps} getCellContent={getCellContent} columns={cols} rowMarkers={"both"} experimental={{
    paddingRight,
    paddingBottom
  }} rows={50} />;
}`,...h.parameters?.docs?.source}}}})))()}_();export{h as Padding,g as __namedExportsOrder,m as default};