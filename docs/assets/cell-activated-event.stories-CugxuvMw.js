import{a as e,n as t}from"./rolldown-runtime-sJBDdmOt.js";import{f as n}from"./iframe-CJNEKhCc.js";import{n as r,r as i}from"./story-utils-DAb8aFDR.js";import{n as a,t as o}from"./data-editor-all-BJ9VFbKt.js";import{a as s,d as c,i as l,l as u,n as d,o as f,s as p,u as m}from"./utils-eUl89pUL.js";var h,g,_,v;function y(){return(y=t((()=>{h=e(n(),1),a(),m(),i(),g={title:`Glide-Data-Grid/DataEditor Demos`,decorators:[e=>h.createElement(r,null,h.createElement(e,null))]},_=e=>{let{cols:t,getCellContent:n,onColumnResize:r,setCellValue:i}=c(),a=h.useCallback(e=>{let t=n(e);return e[0]===3?{...t,activationBehaviorOverride:`single-click`,hoverEffect:!0}:t},[n]),[m,g]=h.useState(void 0),_=h.useCallback(e=>{g(e)},[]);return h.createElement(d,{title:`Cell Activated event`,description:h.createElement(h.Fragment,null,h.createElement(l,null,`When you tap `,h.createElement(s,null,`Enter`),`, `,h.createElement(s,null,`Space`),`, start typing, or double click a cell, that cell is activated. You can track this with `,h.createElement(p,null,`onCellActivated`),`.`),h.createElement(f,null,`Last activated cell:`,` `,m===void 0?`none`:`(${m[0]}, ${m[1]})`))},h.createElement(o,{...u,cellActivationBehavior:e.cellActivationBehavior,getCellContent:a,getCellsForSelection:!0,columns:t,onCellEdited:i,onColumnResize:r,onCellActivated:_,rows:1e4}))},_.argTypes={cellActivationBehavior:{control:{type:`select`},options:[`double-click`,`single-click`,`second-click`]}},_.args={cellActivationBehavior:`second-click`},v=[`CellActivatedEvent`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`p => {
  const {
    cols,
    getCellContent,
    onColumnResize,
    setCellValue
  } = useAllMockedKinds();
  const getCellContentMangled = React.useCallback((item: Item): GridCell => {
    const result = getCellContent(item);
    if (item[0] === 3) {
      return {
        ...result,
        activationBehaviorOverride: "single-click",
        hoverEffect: true
      } as any;
    }
    return result;
  }, [getCellContent]);
  const [lastActivated, setLastActivated] = React.useState<Item | undefined>(undefined);
  const onCellActivated = React.useCallback((cell: Item) => {
    setLastActivated(cell);
  }, []);
  return <BeautifulWrapper title="Cell Activated event" description={<>
                    <Description>
                        When you tap <KeyName>Enter</KeyName>, <KeyName>Space</KeyName>, start typing, or double click a cell,
                        that cell is activated. You can track this with <PropName>onCellActivated</PropName>.
                    </Description>
                    <MoreInfo>
                        Last activated cell:{" "}
                        {lastActivated === undefined ? "none" : \`(\${lastActivated[0]}, \${lastActivated[1]})\`}
                    </MoreInfo>
                </>}>
            <DataEditor {...defaultProps}
    // editorBloom={[-1, -4]}
    cellActivationBehavior={p.cellActivationBehavior} getCellContent={getCellContentMangled}
    //initialSize={[849, 967]}
    //scrollOffsetY={10_000}
    getCellsForSelection={true} columns={cols} onCellEdited={setCellValue} onColumnResize={onColumnResize} onCellActivated={onCellActivated} rows={10_000} />
        </BeautifulWrapper>;
}`,..._.parameters?.docs?.source}}}})))()}y();export{_ as CellActivatedEvent,v as __namedExportsOrder,g as default};