import{a as e,n as t}from"./rolldown-runtime-sJBDdmOt.js";import{f as n}from"./iframe-CJNEKhCc.js";import{n as r,r as i}from"./story-utils-DAb8aFDR.js";import{_ as a,f as o}from"./styles-B3jdwcj8.js";import{n as s,t as c}from"./data-editor-all-BJ9VFbKt.js";import{d as l,i as u,l as d,n as f,o as p,s as m,u as h}from"./utils-eUl89pUL.js";var g,_,v,y,b;function x(){return(x=t((()=>{g=e(n(),1),s(),h(),a(),i(),_={title:`Glide-Data-Grid/DataEditor Demos`,decorators:[e=>g.createElement(r,null,g.createElement(e,null))]},v=new Set([`image/png`,`image/gif`,`image/bmp`,`image/jpeg`]),y=()=>{let{cols:e,getCellContent:t,onColumnResize:n,setCellValue:r}=l(),[i,a]=g.useState([]),[s,h]=g.useState(),_=g.useCallback((e,t)=>{if(a([]),t===null)return;let{files:n}=t;if(n.length!==1)return;let[i]=n;if(!v.has(i.type))return;let s=URL.createObjectURL(i);r(e,{kind:o.Image,data:[s],allowOverlay:!0,readonly:!0},!0,!0),h(e)},[r]),y=g.useCallback((e,n)=>{if(n===null)return;let{items:r}=n;if(r.length!==1)return;let[i]=r;if(!v.has(i.type))return;let[s,c]=e;t(e).kind===o.Image?a([{color:`#44BB0022`,range:{x:s,y:c,width:1,height:1}}]):a([])},[t]),b=g.useCallback(()=>{a([])},[]);return g.createElement(f,{title:`Drop events`,description:g.createElement(g.Fragment,null,g.createElement(u,null,`You can drag and drop into cells by using `,g.createElement(m,null,`onDragOverCell`),` and`,` `,g.createElement(m,null,`onDrop`),`.`),g.createElement(`div`,null,s===void 0?g.createElement(p,null,`Nothing dropped, yet`):g.createElement(g.Fragment,null,g.createElement(p,null,`You last dropped in cell `,g.createElement(m,null,JSON.stringify(s))))))},g.createElement(c,{...d,getCellContent:t,columns:e,onCellEdited:r,onColumnResize:n,rows:1e3,onDrop:_,onDragOverCell:y,onDragLeave:b,highlightRegions:i,rowMarkers:`none`}))},b=[`DropEvents`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`() => {
  const {
    cols,
    getCellContent,
    onColumnResize,
    setCellValue
  } = useAllMockedKinds();
  const [highlights, setHighlights] = React.useState<DataEditorProps["highlightRegions"]>([]);
  const [lastDropCell, setLastDropCell] = React.useState<Item | undefined>();
  const onDrop = React.useCallback((cell: Item, dataTransfer: DataTransfer | null) => {
    setHighlights([]);
    if (dataTransfer === null) {
      return;
    }
    const {
      files
    } = dataTransfer;
    // This only supports one image, for simplicity.
    if (files.length !== 1) {
      return;
    }
    const [file] = files;
    if (!SUPPORTED_IMAGE_TYPES.has(file.type)) {
      return;
    }
    const imgUrl = URL.createObjectURL(file);
    setCellValue(cell, {
      kind: GridCellKind.Image,
      data: [imgUrl],
      allowOverlay: true,
      readonly: true
    }, true, true);
    setLastDropCell(cell);
  }, [setCellValue]);
  const onDragOverCell = React.useCallback((cell: Item, dataTransfer: DataTransfer | null) => {
    if (dataTransfer === null) {
      return;
    }
    const {
      items
    } = dataTransfer;
    // This only supports one image, for simplicity.
    if (items.length !== 1) {
      return;
    }
    const [item] = items;
    if (!SUPPORTED_IMAGE_TYPES.has(item.type)) {
      return;
    }
    const [col, row] = cell;
    if (getCellContent(cell).kind === GridCellKind.Image) {
      setHighlights([{
        color: "#44BB0022",
        range: {
          x: col,
          y: row,
          width: 1,
          height: 1
        }
      }]);
    } else {
      setHighlights([]);
    }
  }, [getCellContent]);
  const onDragLeave = React.useCallback(() => {
    setHighlights([]);
  }, []);
  return <BeautifulWrapper title="Drop events" description={<>
                    <Description>
                        You can drag and drop into cells by using <PropName>onDragOverCell</PropName> and{" "}
                        <PropName>onDrop</PropName>.
                    </Description>

                    <div>
                        {lastDropCell === undefined ? <MoreInfo>Nothing dropped, yet</MoreInfo> : <>
                                <MoreInfo>
                                    You last dropped in cell <PropName>{JSON.stringify(lastDropCell)}</PropName>
                                </MoreInfo>
                            </>}
                    </div>
                </>}>
            <DataEditor {...defaultProps} getCellContent={getCellContent} columns={cols} onCellEdited={setCellValue} onColumnResize={onColumnResize} rows={1000} onDrop={onDrop} onDragOverCell={onDragOverCell} onDragLeave={onDragLeave} highlightRegions={highlights} rowMarkers="none" />
        </BeautifulWrapper>;
}`,...y.parameters?.docs?.source}}}})))()}x();export{y as DropEvents,b as __namedExportsOrder,_ as default};