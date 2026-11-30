import{a as e,n as t}from"./rolldown-runtime-sJBDdmOt.js";import{f as n}from"./iframe-CJNEKhCc.js";import{n as r,r as i}from"./story-utils-DAb8aFDR.js";import{n as a,t as o}from"./data-editor-all-BJ9VFbKt.js";import{a as s,f as c,i as l,l as u,n as d,o as f,s as p,u as m}from"./utils-eUl89pUL.js";var h,g,_,v;function y(){return(y=t((()=>{h=e(n(),1),a(),m(),i(),g={title:`Glide-Data-Grid/DataEditor Demos`,decorators:[e=>h.createElement(r,null,h.createElement(e,null))]},_=()=>{let{cols:e,getCellContent:t}=c(6),n=h.createElement(o,{...u,rowMarkers:`checkbox-visible`,getCellContent:t,columns:e,rows:1e3});return h.createElement(d,{title:`Automatic Row Markers`,description:h.createElement(h.Fragment,null,h.createElement(l,null,`You can enable row markers with rich selection behavior using the`,` `,h.createElement(p,null,`rowMarkers`),` prop.`),h.createElement(f,null,`Use `,h.createElement(s,null,`⇧`),` + click to make range selections, and `,h.createElement(s,null,`Ctrl`),` (`,h.createElement(s,null,`⌘`),` on Mac) + click to add/remove individual rows.`))},n)},v=[`AutomaticRowMarkers`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`() => {
  const {
    cols,
    getCellContent
  } = useMockDataGenerator(6);
  const dataEditor = <DataEditor {...defaultProps} rowMarkers={"checkbox-visible"} getCellContent={getCellContent} columns={cols} rows={1000} />;
  return <BeautifulWrapper title="Automatic Row Markers" description={<>
                    <Description>
                        You can enable row markers with rich selection behavior using the{" "}
                        <PropName>rowMarkers</PropName> prop.
                    </Description>
                    <MoreInfo>
                        Use <KeyName>⇧</KeyName> + click to make range selections, and <KeyName>Ctrl</KeyName> (
                        <KeyName>⌘</KeyName> on Mac) + click to add/remove individual rows.
                    </MoreInfo>
                </>}>
            {dataEditor}
        </BeautifulWrapper>;
}`,..._.parameters?.docs?.source}}}})))()}y();export{_ as AutomaticRowMarkers,v as __namedExportsOrder,g as default};