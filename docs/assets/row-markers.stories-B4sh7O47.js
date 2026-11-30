import{a as e,n as t}from"./rolldown-runtime-sJBDdmOt.js";import{f as n}from"./iframe-YCuYhQu5.js";import{n as r,r as i}from"./story-utils-CKvEjKPb.js";import{n as a,t as o}from"./data-editor-all-Snj9UWfm.js";import{f as s,i as c,l,n as u,s as d,u as f}from"./utils-O6PV-Z74.js";var p,m,h,g;function _(){return(_=t((()=>{p=e(n(),1),a(),f(),i(),m={title:`Glide-Data-Grid/DataEditor Demos`,decorators:[e=>p.createElement(r,null,p.createElement(u,{title:`Row markers`,description:p.createElement(p.Fragment,null,p.createElement(c,null,`Row Markers can be controlled by setting the `,p.createElement(d,null,`rowMarkers`),` prop.`))},p.createElement(e,null)))]},h=e=>{let{cols:t,getCellContent:n}=s(10,!1);return p.createElement(o,{...l,getCellContent:n,verticalBorder:!1,rowMarkers:{kind:e.markers,checkboxStyle:`square`,headerAlwaysVisible:!0,headerDisabled:e.headerDisabled,headerTheme:{textMedium:`rgba(51, 51, 51, 0.50)`}},columns:t,rows:400})},h.args={markers:`both`,headerDisabled:!1},h.argTypes={markers:{control:{type:`select`},options:[`both`,`checkbox`,`number`,`none`,`clickable-number`,`checkbox-visible`]},headerDisabled:{control:{type:`boolean`}}},g=[`RowMarkers`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`p => {
  const {
    cols,
    getCellContent
  } = useMockDataGenerator(10, false);
  return <DataEditor {...defaultProps} getCellContent={getCellContent} verticalBorder={false} rowMarkers={{
    kind: p.markers,
    checkboxStyle: "square",
    headerAlwaysVisible: true,
    headerDisabled: p.headerDisabled,
    headerTheme: {
      textMedium: "rgba(51, 51, 51, 0.50)"
    }
  }} columns={cols} rows={400} />;
}`,...h.parameters?.docs?.source}}}})))()}_();export{h as RowMarkers,g as __namedExportsOrder,m as default};