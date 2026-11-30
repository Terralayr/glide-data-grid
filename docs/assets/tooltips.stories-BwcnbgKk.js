import{a as e,n as t}from"./rolldown-runtime-sJBDdmOt.js";import{f as n}from"./iframe-YCuYhQu5.js";import{n as r,r as i}from"./story-utils-CKvEjKPb.js";import{n as a,t as o}from"./data-editor-all-Snj9UWfm.js";import{n as s,t as c}from"./react-laag.esm-BZwtQ0p3.js";import{f as l,i as u,l as d,n as f,s as p,u as m}from"./utils-O6PV-Z74.js";var h,g,_,v,y;function b(){return(b=t((()=>{h=e(n(),1),c(),a(),m(),i(),g={title:`Glide-Data-Grid/DataEditor Demos`,decorators:[e=>h.createElement(r,null,h.createElement(f,{title:`Tooltips`,className:`double`,description:h.createElement(u,null,`Using the `,h.createElement(p,null,`onItemHovered`),` event makes it easy to create tooltips. This story is intentionally forced to scroll vertically so layout in scrolling documents can be confirmed.`)},h.createElement(e,null)))]},_={left:0,top:0,width:0,height:0,bottom:0,right:0},v=()=>{let{cols:e,getCellContent:t}=l(6),[n,r]=h.useState(),i=h.useRef(0),a=h.useCallback(e=>{e.kind===`cell`?(window.clearTimeout(i.current),r(void 0),i.current=window.setTimeout(()=>{r({val:`Tooltip for ${e.location[0]}, ${e.location[1]}`,bounds:{left:e.bounds.x,top:e.bounds.y,width:e.bounds.width,height:e.bounds.height,right:e.bounds.x+e.bounds.width,bottom:e.bounds.y+e.bounds.height}})},1e3)):(window.clearTimeout(i.current),i.current=0,r(void 0))},[]);h.useEffect(()=>()=>window.clearTimeout(i.current),[]);let c=n!==void 0,{renderLayer:u,layerProps:f}=s({isOpen:c,triggerOffset:4,auto:!0,container:`portal`,trigger:{getBounds:()=>n?.bounds??_}});return h.createElement(h.Fragment,null,h.createElement(o,{...d,onItemHovered:a,getCellContent:t,columns:e,rowMarkers:`both`,rows:1e3}),c&&u(h.createElement(`div`,{...f,style:{...f.style,padding:`8px 12px`,color:`white`,font:`500 13px Inter`,backgroundColor:`rgba(0, 0, 0, 0.85)`,borderRadius:9}},n.val)))},y=[`Tooltips`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`() => {
  const {
    cols,
    getCellContent
  } = useMockDataGenerator(6);
  const [tooltip, setTooltip] = React.useState<{
    val: string;
    bounds: IBounds;
  } | undefined>();
  const timeoutRef = React.useRef(0);
  const onItemHovered = React.useCallback((args: GridMouseEventArgs) => {
    if (args.kind === "cell") {
      window.clearTimeout(timeoutRef.current);
      setTooltip(undefined);
      timeoutRef.current = window.setTimeout(() => {
        setTooltip({
          val: \`Tooltip for \${args.location[0]}, \${args.location[1]}\`,
          bounds: {
            // translate to react-laag types
            left: args.bounds.x,
            top: args.bounds.y,
            width: args.bounds.width,
            height: args.bounds.height,
            right: args.bounds.x + args.bounds.width,
            bottom: args.bounds.y + args.bounds.height
          }
        });
      }, 1000);
    } else {
      window.clearTimeout(timeoutRef.current);
      timeoutRef.current = 0;
      setTooltip(undefined);
    }
  }, []);
  React.useEffect(() => () => window.clearTimeout(timeoutRef.current), []);
  const isOpen = tooltip !== undefined;
  const {
    renderLayer,
    layerProps
  } = useLayer({
    isOpen,
    triggerOffset: 4,
    auto: true,
    container: "portal",
    trigger: {
      getBounds: () => tooltip?.bounds ?? zeroBounds
    }
  });
  return <>
            <DataEditor {...defaultProps} onItemHovered={onItemHovered} getCellContent={getCellContent} columns={cols} rowMarkers="both" rows={1000} />
            {isOpen && renderLayer(<div {...layerProps} style={{
      ...layerProps.style,
      padding: "8px 12px",
      color: "white",
      font: "500 13px Inter",
      backgroundColor: "rgba(0, 0, 0, 0.85)",
      borderRadius: 9
    }}>
                        {tooltip.val}
                    </div>)}
        </>;
}`,...v.parameters?.docs?.source}}}})))()}b();export{v as Tooltips,y as __namedExportsOrder,g as default};