import{a as e,n as t}from"./rolldown-runtime-sJBDdmOt.js";import{f as n}from"./iframe-CJNEKhCc.js";import{c as r}from"./throttle-BX-euFMc.js";import{n as i,r as a}from"./story-utils-DAb8aFDR.js";import{_ as o,f as s}from"./styles-B3jdwcj8.js";import{n as c,t as l}from"./data-editor-all-BJ9VFbKt.js";import{n as u,t as d}from"./faker-stub-DWKIC749.js";import{f,i as p,l as m,n as h,s as g,u as _}from"./utils-eUl89pUL.js";var v,y,b,x,S;function C(){return(C=t((()=>{v=e(n(),1),c(),_(),o(),a(),y=e(r(),1),u(),b={title:`Glide-Data-Grid/DataEditor Demos`,decorators:[e=>v.createElement(i,null,v.createElement(h,{title:`Wrapping Text`,description:v.createElement(p,null,`Text cells can have wrapping text by setting the `,v.createElement(g,null,`allowWrapping`),` prop to true.`)},v.createElement(e,null)))]},x=e=>{let{cols:t,getCellContent:n,onColumnResize:r}=f(6),i=v.useMemo(()=>(0,y.default)(0,100).map(()=>d.lorem.sentence(e.length)),[e.length]),a=v.useCallback(t=>{let[r,a]=t;return r===0?{kind:s.Text,allowOverlay:!0,displayData:`${a},\n${i[a%i.length]}`,data:`${a}, \n${i}`,allowWrapping:!0,contentAlign:e.alignment}:n(t)},[n,e.alignment,i]);return v.createElement(l,{...m,rowHeight:80,getCellContent:a,columns:t,rows:1e3,onColumnResize:r,experimental:{hyperWrapping:e.hyperWrapping}})},x.args={alignment:`left`,length:20,hyperWrapping:!1},x.argTypes={alignment:{control:{type:`select`},options:[`left`,`center`,`right`]},length:{control:{type:`range`,min:2,max:200}}},S=[`WrappingText`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`p => {
  const {
    cols,
    getCellContent,
    onColumnResize
  } = useMockDataGenerator(6);
  const suffix = React.useMemo(() => {
    return range(0, 100).map(() => faker.lorem.sentence(p.length));
  }, [p.length]);
  const mangledGetCellContent = React.useCallback<typeof getCellContent>(i => {
    const [col, row] = i;
    if (col === 0) {
      return {
        kind: GridCellKind.Text,
        allowOverlay: true,
        displayData: \`\${row},\\n\${suffix[row % suffix.length]}\`,
        data: \`\${row}, \\n\${suffix}\`,
        allowWrapping: true,
        contentAlign: p.alignment
      };
    }
    return getCellContent(i);
  }, [getCellContent, p.alignment, suffix]);
  return <DataEditor {...defaultProps} rowHeight={80} getCellContent={mangledGetCellContent} columns={cols} rows={1000} onColumnResize={onColumnResize} experimental={{
    hyperWrapping: p.hyperWrapping
  }} />;
}`,...x.parameters?.docs?.source}}}})))()}C();export{x as WrappingText,S as __namedExportsOrder,b as default};