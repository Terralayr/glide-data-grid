import{a as e,n as t}from"./rolldown-runtime-sJBDdmOt.js";import{f as n}from"./iframe-CJNEKhCc.js";import{n as r,r as i}from"./story-utils-DAb8aFDR.js";import{a,n as o,o as s,t as c}from"./data-editor-all-BJ9VFbKt.js";import{f as l,i as u,l as d,n as f,u as p}from"./utils-eUl89pUL.js";var m,h,g,_;function v(){return(v=t((()=>{m=e(n(),1),o(),p(),i(),a(),h={title:`Glide-Data-Grid/DataEditor Demos`,decorators:[e=>m.createElement(r,null,m.createElement(e,null))]},g=()=>{let{getCellContent:e,cols:t,setCellValue:n}=l(30,!1),r={display:`grid`,gridTemplateColumns:`repeat(4, 1fr)`,gridColumnGap:`32px`,gridRowGap:`10px`,marginBottom:`10px`,marginTop:`20px`,font:`13px sans-serif`},i={display:`flex`,justifyContent:`space-between`,alignItems:`center`},{copy:a,cut:o,paste:p,pageDown:h,pageUp:g,first:_,last:v,...y}=s,[b,x]=(0,m.useState)(y),S=(e,t)=>{x(n=>({...n,[e]:t}))};return m.createElement(f,{title:`Custom Keybindings`,description:m.createElement(u,null,`This demo showcases custom keybindings. Modify the keybindings using the controls below.`,m.createElement(`div`,{style:r},Object.keys(y).map(e=>m.createElement(`div`,{key:e,style:i},m.createElement(`label`,null,e,`: `),m.createElement(`div`,null,m.createElement(`input`,{type:`checkbox`,checked:b[e]===!0,onChange:t=>S(e,!!t.target.checked)}),m.createElement(`input`,{type:`text`,style:{width:`100px`},value:b[e]||``,onChange:t=>S(e,t.target.value)}))))))},m.createElement(c,{...d,getCellContent:e,onCellEdited:n,keybindings:b,columns:t,rangeSelect:`multi-rect`,rows:100,rowMarkers:`both`}))},_=[`CustomKeybindings`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`() => {
  const {
    getCellContent,
    cols,
    setCellValue
  } = useMockDataGenerator(30, false);
  const keybindingStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gridColumnGap: "32px",
    gridRowGap: "10px",
    marginBottom: "10px",
    marginTop: "20px",
    font: "13px sans-serif"
  };
  const controlGroupStyle = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  };
  const {
    copy,
    cut,
    paste,
    pageDown,
    pageUp,
    first,
    last,
    ...rest
  } = keybindingDefaults;
  const [keybindings, setKeybindings] = useState<Partial<Keybinds>>(rest);
  const handleKeybindingChange = (key: keyof Keybinds, value: Keybind) => {
    setKeybindings(prev => ({
      ...prev,
      [key]: value
    }));
  };
  return <BeautifulWrapper title="Custom Keybindings" description={<Description>
                    This demo showcases custom keybindings. Modify the keybindings using the controls below.
                    <div style={keybindingStyle}>
                        {Object.keys(rest).map(key => <div key={key} style={controlGroupStyle}>
                                <label>{key}: </label>
                                <div>
                                    <input type="checkbox" checked={keybindings[key as keyof Keybinds] === true} onChange={e => handleKeybindingChange(key as keyof Keybinds, e.target.checked ? true : false)} />
                                    <input type="text" style={{
            width: "100px"
          }} value={keybindings[key as keyof Keybinds] as string || ""} onChange={e => handleKeybindingChange(key as keyof Keybinds, e.target.value)} />
                                </div>
                            </div>)}
                    </div>
                </Description>}>
            <DataEditor {...defaultProps} getCellContent={getCellContent} onCellEdited={setCellValue} keybindings={keybindings} columns={cols} rangeSelect="multi-rect" rows={100} rowMarkers="both" />
        </BeautifulWrapper>;
}`,...g.parameters?.docs?.source}}}})))()}v();export{g as CustomKeybindings,_ as __namedExportsOrder,h as default};