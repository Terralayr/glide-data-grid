import{a as e,n as t}from"./rolldown-runtime-sJBDdmOt.js";import{f as n}from"./iframe-YCuYhQu5.js";import{n as r,r as i}from"./story-utils-CKvEjKPb.js";import{n as a,t as o}from"./data-editor-all-Snj9UWfm.js";import{d as s,i as c,l,n as u,o as d,s as f,u as p}from"./utils-O6PV-Z74.js";var m,h,g,_;function v(){return(v=t((()=>{m=e(n(),1),a(),p(),i(),h={title:`Glide-Data-Grid/DataEditor Demos`,decorators:[e=>m.createElement(r,null,m.createElement(e,null))]},g=e=>{let{cols:t,getCellContent:n,onColumnResize:r,setCellValue:i}=s(),a=m.useRef(null);return m.createElement(u,{title:`Imperative scrolling`,description:m.createElement(m.Fragment,null,m.createElement(c,null,`You can imperatively scroll to a cell by calling `,m.createElement(f,null,`scrollTo`),` on a DataEditor ref.`),m.createElement(d,null,`Click `,m.createElement(`button`,{onClick:()=>{a.current?.scrollTo(4,99,`both`,e.paddingX,e.paddingY,{vAlign:e.vAlign,hAlign:e.hAlign,behavior:e.behavior})}},`Here`),` to scroll to column 4 row 100`))},m.createElement(o,{...l,ref:a,rowMarkers:`clickable-number`,getCellContent:n,columns:t,onCellEdited:i,onColumnResize:r,rows:1e4}))},g.args={paddingY:0,paddingX:0,vAlign:`start`,hAlign:`start`,behavior:`auto`},g.argTypes={paddingY:0,paddingX:0,vAlign:{control:{type:`select`},options:[`start`,`center`,`end`,void 0]},hAlign:{control:{type:`select`},options:[`start`,`center`,`end`,void 0]},behavior:{control:{type:`select`},options:[`smooth`,`instant`,`auto`,void 0]}},_=[`ImperativeScroll`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`p => {
  const {
    cols,
    getCellContent,
    onColumnResize,
    setCellValue
  } = useAllMockedKinds();
  const ref = React.useRef<DataEditorRef>(null);
  const onClick = () => {
    ref.current?.scrollTo(4, 99, "both", p.paddingX, p.paddingY, {
      vAlign: p.vAlign,
      hAlign: p.hAlign,
      behavior: p.behavior
    });
  };
  return <BeautifulWrapper title="Imperative scrolling" description={<>
                    <Description>
                        You can imperatively scroll to a cell by calling <PropName>scrollTo</PropName> on a DataEditor
                        ref.
                    </Description>
                    <MoreInfo>
                        Click <button onClick={onClick}>Here</button> to scroll to column 4 row 100
                    </MoreInfo>
                </>}>
            <DataEditor {...defaultProps} ref={ref} rowMarkers="clickable-number" getCellContent={getCellContent} columns={cols} onCellEdited={setCellValue} onColumnResize={onColumnResize} rows={10_000} />
        </BeautifulWrapper>;
}`,...g.parameters?.docs?.source}}}})))()}v();export{g as ImperativeScroll,_ as __namedExportsOrder,h as default};