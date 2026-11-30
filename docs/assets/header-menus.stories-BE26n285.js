import{a as e,n as t}from"./rolldown-runtime-sJBDdmOt.js";import{f as n}from"./iframe-CJNEKhCc.js";import{n as r,t as i}from"./dist-Chd1jqdR.js";import{n as a,r as o}from"./story-utils-DAb8aFDR.js";import{n as s,t as c}from"./data-editor-all-BJ9VFbKt.js";import{n as l,t as u}from"./react-laag.esm-Uqg-Ecr9.js";import{d,i as f,l as p,n as m,s as h,u as g}from"./utils-eUl89pUL.js";var _,v,y,b,x;function S(){return(S=t((()=>{i(),_=e(n(),1),u(),s(),g(),o(),v={title:`Glide-Data-Grid/DataEditor Demos`,decorators:[e=>_.createElement(a,null,_.createElement(m,{title:`Header menus`,description:_.createElement(_.Fragment,null,_.createElement(f,null,`Headers on the data grid can be configured to support menus. We provide the events and the menu icon, you provide the menu. The menu icon can be modified via the`,` `,_.createElement(h,null,`menuIcon`),` prop.`))},_.createElement(e,null)))]},y=r(`div`)({name:`SimpleMenu`,class:`s7szcfi`,propsAsIs:!1}),b=()=>{let{cols:e,getCellContent:t,onColumnResize:n,setCellValue:r}=d(),i=_.useMemo(()=>e.map((e,t)=>t===2?{...e,hasMenu:!0,menuIcon:`dots`,overlayIcon:`rowOwnerOverlay`}:t===3?{...e,hasMenu:!0,menuIcon:`headerUri`}:{...e,hasMenu:!0}),[e]),[a,o]=_.useState(),s=a!==void 0,{layerProps:u,renderLayer:f}=l({isOpen:s,auto:!0,placement:`bottom-end`,triggerOffset:2,onOutsideClick:()=>o(void 0),trigger:{getBounds:()=>({left:a?.bounds.x??0,top:a?.bounds.y??0,width:a?.bounds.width??0,height:a?.bounds.height??0,right:(a?.bounds.x??0)+(a?.bounds.width??0),bottom:(a?.bounds.y??0)+(a?.bounds.height??0)})}}),m=_.useCallback((e,t)=>{o({col:e,bounds:t})},[]),h=_.useCallback(()=>{console.log(`Header clicked`)},[]);return _.createElement(_.Fragment,null,_.createElement(c,{...p,getCellContent:t,onHeaderMenuClick:m,onHeaderClicked:h,columns:i,onCellContextMenu:(e,t)=>t.preventDefault(),onCellEdited:r,onColumnResize:n,rows:1e3}),s&&f(_.createElement(y,u,_.createElement(`div`,{onClick:()=>o(void 0)},`These do nothing`),_.createElement(`div`,{onClick:()=>o(void 0)},`Add column right`),_.createElement(`div`,{onClick:()=>o(void 0)},`Add column left`),_.createElement(`div`,{className:`danger`,onClick:()=>o(void 0)},`Delete`))))},x=[`HeaderMenus`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`() => {
  const {
    cols,
    getCellContent,
    onColumnResize,
    setCellValue
  } = useAllMockedKinds();
  const realCols = React.useMemo(() => {
    return cols.map((c, index) => {
      if (index === 2) {
        return {
          ...c,
          hasMenu: true,
          menuIcon: "dots",
          overlayIcon: "rowOwnerOverlay"
        };
      } else if (index === 3) {
        return {
          ...c,
          hasMenu: true,
          menuIcon: "headerUri"
        };
      }
      return {
        ...c,
        hasMenu: true
      };
    });
  }, [cols]);
  const [menu, setMenu] = React.useState<{
    col: number;
    bounds: Rectangle;
  }>();
  const isOpen = menu !== undefined;
  const {
    layerProps,
    renderLayer
  } = useLayer({
    isOpen,
    auto: true,
    placement: "bottom-end",
    triggerOffset: 2,
    onOutsideClick: () => setMenu(undefined),
    trigger: {
      getBounds: () => ({
        left: menu?.bounds.x ?? 0,
        top: menu?.bounds.y ?? 0,
        width: menu?.bounds.width ?? 0,
        height: menu?.bounds.height ?? 0,
        right: (menu?.bounds.x ?? 0) + (menu?.bounds.width ?? 0),
        bottom: (menu?.bounds.y ?? 0) + (menu?.bounds.height ?? 0)
      })
    }
  });
  const onHeaderMenuClick = React.useCallback((col: number, bounds: Rectangle) => {
    setMenu({
      col,
      bounds
    });
  }, []);
  const onHeaderClicked = React.useCallback(() => {
    // eslint-disable-next-line no-console
    console.log("Header clicked");
  }, []);
  return <>
            <DataEditor {...defaultProps} getCellContent={getCellContent} onHeaderMenuClick={onHeaderMenuClick} onHeaderClicked={onHeaderClicked} columns={realCols} onCellContextMenu={(_, e) => e.preventDefault()} onCellEdited={setCellValue} onColumnResize={onColumnResize} rows={1000} />
            {isOpen && renderLayer(<SimpleMenu {...layerProps}>
                        <div onClick={() => setMenu(undefined)}>These do nothing</div>
                        <div onClick={() => setMenu(undefined)}>Add column right</div>
                        <div onClick={() => setMenu(undefined)}>Add column left</div>
                        <div className="danger" onClick={() => setMenu(undefined)}>
                            Delete
                        </div>
                    </SimpleMenu>)}
        </>;
}`,...b.parameters?.docs?.source}}}})))()}S();export{b as HeaderMenus,x as __namedExportsOrder,v as default};