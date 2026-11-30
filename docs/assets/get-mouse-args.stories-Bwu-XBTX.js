import{a as e,n as t}from"./rolldown-runtime-sJBDdmOt.js";import{f as n}from"./iframe-CJNEKhCc.js";import{n as r,r as i}from"./story-utils-DAb8aFDR.js";import{n as a,t as o}from"./data-editor-all-BJ9VFbKt.js";import{f as s,i as c,l,n as u,s as d,u as f}from"./utils-eUl89pUL.js";var p,m,h,g;function _(){return(_=t((()=>{p=e(n(),1),a(),f(),i(),m={title:`Glide-Data-Grid/DataEditor Demos`,decorators:[e=>p.createElement(r,null,p.createElement(e,null))]},h=()=>{let{cols:e,getCellContent:t}=s(6),n=p.useRef(null),[r,i]=p.useState(`Move the mouse over the grid`),a=p.useCallback(e=>{let t=n.current?.getMouseArgsForPosition(e.clientX,e.clientY,e);t===void 0?i(`Outside grid`):t.kind===`cell`?i(`Cell ${t.location[0]}, ${t.location[1]}`):i(t.kind)},[]);return p.createElement(u,{title:`getMouseArgsForPosition`,description:p.createElement(c,null,`Use `,p.createElement(d,null,`getMouseArgsForPosition`),` to translate pointer coordinates into grid locations.`)},p.createElement(`div`,{onMouseMove:a},p.createElement(o,{...l,ref:n,columns:e,getCellContent:t,rows:1e3})),p.createElement(`div`,{style:{marginTop:8}},r))},g=[`GetMouseArgsForPosition`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`() => {
  const {
    cols,
    getCellContent
  } = useMockDataGenerator(6);
  const ref = React.useRef<DataEditorRef>(null);
  const [info, setInfo] = React.useState<string>("Move the mouse over the grid");
  const onMouseMove = React.useCallback((ev: React.MouseEvent<HTMLDivElement>) => {
    const args = ref.current?.getMouseArgsForPosition(ev.clientX, ev.clientY, ev);
    if (args === undefined) {
      setInfo("Outside grid");
    } else if (args.kind === "cell") {
      setInfo(\`Cell \${args.location[0]}, \${args.location[1]}\`);
    } else {
      setInfo(args.kind);
    }
  }, []);
  return <BeautifulWrapper title="getMouseArgsForPosition" description={<Description>
                    Use <PropName>getMouseArgsForPosition</PropName> to translate
                    pointer coordinates into grid locations.
                </Description>}>
            <div onMouseMove={onMouseMove}>
                <DataEditor {...defaultProps} ref={ref} columns={cols} getCellContent={getCellContent} rows={1000} />
            </div>
            <div style={{
      marginTop: 8
    }}>{info}</div>
        </BeautifulWrapper>;
}`,...h.parameters?.docs?.source}}}})))()}_();export{h as GetMouseArgsForPosition,g as __namedExportsOrder,m as default};