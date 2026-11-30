import{a as e,n as t}from"./rolldown-runtime-sJBDdmOt.js";import{f as n}from"./iframe-CJNEKhCc.js";import{n as r,r as i}from"./story-utils-DAb8aFDR.js";import{n as a,t as o}from"./data-editor-all-BJ9VFbKt.js";import{f as s,i as c,l,n as u,r as d,s as f,u as p}from"./utils-eUl89pUL.js";var m,h,g,_;function v(){return(v=t((()=>{m=e(n(),1),a(),p(),i(),h={title:`Glide-Data-Grid/DataEditor Demos`,decorators:[e=>m.createElement(r,null,m.createElement(u,{title:`New column button`,description:m.createElement(c,null,`A new column button can be created using the `,m.createElement(f,null,`rightElement`),`.`)},m.createElement(e,null)))]},g=()=>{let{cols:e,getCellContent:t}=s(10,!0),n=m.useMemo(()=>e.map(e=>({...e,grow:1})),[e]);return m.createElement(o,{...l,getCellContent:t,columns:n,rightElement:m.createElement(d,null,m.createElement(`button`,{onClick:()=>window.alert(`Add a column!`)},`+`)),rightElementProps:{fill:!1,sticky:!1},rows:3e3,rowMarkers:`both`})},_=[`NewColumnButton`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`() => {
  const {
    cols,
    getCellContent
  } = useMockDataGenerator(10, true);
  const columns = React.useMemo(() => cols.map(c => ({
    ...c,
    grow: 1
  })), [cols]);
  return <DataEditor {...defaultProps} getCellContent={getCellContent} columns={columns} rightElement={<ColumnAddButton>
                    <button onClick={() => window.alert("Add a column!")}>+</button>
                </ColumnAddButton>} rightElementProps={{
    fill: false,
    sticky: false
  }} rows={3000} rowMarkers="both" />;
}`,...g.parameters?.docs?.source}}}})))()}v();export{g as NewColumnButton,_ as __namedExportsOrder,h as default};