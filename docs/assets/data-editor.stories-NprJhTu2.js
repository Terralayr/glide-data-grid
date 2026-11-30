import{a as e,n as t}from"./rolldown-runtime-sJBDdmOt.js";import{f as n}from"./iframe-YCuYhQu5.js";import{r,t as i}from"./story-utils-CKvEjKPb.js";import{_ as a,f as o,u as s}from"./styles-Cnq5kl-r.js";import{n as c,t as l}from"./data-editor-all-Snj9UWfm.js";function u([e,t]){return e===0?{kind:o.RowID,data:`RowID ${e}, ${t}`,allowOverlay:!1}:e===1?{kind:o.Bubble,data:[`Bub ${e}`,`Bub ${t}`,`Bub ${e}`,`Bub ${t}`,`Bub ${e}`,`Bub ${t}`,`Bub ${e}`,`Bub ${t}`,`Bub ${e}`,`Bub ${t}`],allowOverlay:!0}:e===2?{kind:o.Image,data:[`https://i.imgur.com/5J0BftG.jpg`,`https://preview.redd.it/7jlqkp2cyap51.jpg?width=575&auto=webp&s=26fa9ed15b16fb450ee08ed1f2f0ccb5e0223581`],allowOverlay:!0,readonly:!1}:e===3?{kind:o.Markdown,data:`## Markdown has titles

And supports newline chars and automatic wrapping text that just needs to be long enough to trigger it.


[Google](https://google.com)

- with
- lists
- that
- can
- be
- pretty
- long
                    `,allowOverlay:!0}:e===4?{kind:o.Number,displayData:`$10,352`,allowOverlay:!0,data:10352,readonly:!0}:e===5?{kind:o.Uri,data:`https://www.google.com`,allowOverlay:!0}:e===6?{kind:o.Boolean,data:t%3==0||t%5==0,readonly:!0,allowOverlay:!1}:e===7?{kind:o.Text,displayData:`הרפתקה חדשה`,data:`הרפתקה חדשה`,allowOverlay:!0,readonly:!0}:e===8?{kind:o.Drilldown,data:[{text:`Test`,img:`https://allthatsinteresting.com/wordpress/wp-content/uploads/2012/06/iconic-photos-1950-einstein.jpg`},{text:`No Image`}],allowOverlay:!0}:{kind:o.Text,displayData:`${e}, ${t} 🦝`,data:`${e}, ${t} 🦝`,allowOverlay:!0}}function d(){return[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20].map(e=>({title:e.toString()+` is the longest header in the world`,width:120+e%4*10,icon:`headerString`,hasMenu:!0}))}function f(){let[e,t]=P(d),n=F((n,r)=>{let i=e.indexOf(n),a=[...e];a[i]={...a[i],width:r},t(a)},[e]);return N.createElement(l,{width:`100%`,getCellContent:u,getCellsForSelection:!0,columns:e,rows:1e3,onColumnResize:n})}function p(){return[{title:`Relation`,width:360,icon:`headerString`,hasMenu:!0}]}function m([e,t]){return{kind:o.Drilldown,data:[{text:`Image ${e}-${t}`,img:`https://allthatsinteresting.com/wordpress/wp-content/uploads/2012/06/iconic-photos-1950-einstein.jpg`},{text:`Text ${e}-${t}`},{text:`More text ${e}-${t}`}],allowOverlay:!0}}function h(){let[e,t]=P(p),n=F((n,r)=>{let i=e.indexOf(n),a=[...e];a[i]={...a[i],width:r},t(a)},[e]);return N.createElement(l,{width:`100%`,getCellContent:m,columns:e,rows:1e3,onColumnResize:n,smoothScrollX:!0,smoothScrollY:!0})}function g([e,t]){let n=t**+(e+1);return{kind:o.Number,data:n,displayData:n.toString(),allowOverlay:!1}}function _(){return N.createElement(l,{width:`100%`,getCellContent:g,columns:R,rows:1e3})}function v(){let[e,t]=P(d),n=F((n,r)=>{let i=e.indexOf(n);if(i!==-1){let a={...n,width:r},o=[...e];o.splice(i,1,a),t(o)}},[e]);return N.createElement(l,{width:`100%`,getCellContent:u,onColumnResize:n,columns:e,rows:1e3,smoothScrollY:!0,smoothScrollX:!0})}function y(){let[e,t]=P(void 0);return N.createElement(l,{width:`100%`,gridSelection:e,onGridSelectionChange:e=>{(e.current?.cell[0]??0)%2==0&&t(e)},getCellContent:g,columns:R,rows:1e3})}function b(){return N.createElement(l,{width:`100%`,isDraggable:!0,onDragStart:e=>{e.setData(`text`,`testing`)},getCellContent:g,columns:R,rows:1e3})}function x(){return N.createElement(`div`,{style:{width:500,height:500,position:`relative`}},N.createElement(l,{width:500,height:500,isDraggable:!0,onDragStart:e=>{e.setData(`text`,`testing`)},getCellContent:g,columns:[{title:`Number`,width:250},{title:`Square`,width:250}],smoothScrollX:!0,smoothScrollY:!0,rowHeight:50,headerHeight:50,rows:9}))}function S({columnCount:e}){let t=[{title:`Number`,width:250},{title:`Square`,width:250}];for(let n=2;n<e;n++)t.push({title:`Foo`,width:250});return N.createElement(l,{width:`100%`,isDraggable:!0,getCellContent:g,columns:t,smoothScrollX:!0,smoothScrollY:!0,rowHeight:50,headerHeight:50,rows:9})}function C(){let e=I(()=>d().map(e=>({...e,width:300,title:`Making column smaller used to crash!`})),[]),[t,n]=P({current:{cell:[2,8],range:{width:1,height:1,x:2,y:8},rangeStack:[]},columns:s.empty(),rows:s.empty()}),[r,i]=P(e),a=F(e=>{n(e)},[]);return N.createElement(l,{width:`100%`,getCellContent:u,columns:r,rows:1e3,onGridSelectionChange:a,gridSelection:t,onColumnResize:(t,n)=>{i(n>300?e:[])}})}function w(){return{"resize me 0":120,"resize me 1":120,"resize me 2":120,"resize me 3":120,"resize me 4":120,"resize me 5":120,"resize me 6":120,"resize me 7":120}}function T(e){return Object.entries(e).map(([e,t])=>({title:e,width:t,icon:`headerString`,hasMenu:!0}))}function E(){let[e,t]=P(w),n=I(()=>T(e),[e]),r=F((e,n)=>{t(t=>({...t,[e.title]:n}))},[]);return N.createElement(l,{width:`100%`,getCellContent:u,columns:n,rows:20,isDraggable:!1,smoothScrollX:!0,smoothScrollY:!0,onColumnResize:r})}function D(){let e=I(()=>d().map(e=>({...e,width:300,title:`Making column smaller used to crash!`})),[]),[t,n]=P({current:{cell:[2,8],range:{width:1,height:1,x:2,y:8},rangeStack:[]},columns:s.empty(),rows:s.empty()}),[r,i]=P(e),a=F(e=>{n(e)},[]);return N.createElement(l,{width:`100%`,getCellContent:u,columns:r,rows:1e3,onGridSelectionChange:a,gridSelection:t,onColumnResize:(t,n)=>{i(n>300?e:[e[0]])}})}function O(){let e=I(d,[]),[t,n]=P(10),r=F(()=>{n(e=>e+1)},[]),[i,a]=P(void 0),o=F(e=>{a(e)},[]);return N.createElement(l,{width:`100%`,getCellContent:u,columns:e,rows:t,onRowAppended:r,onGridSelectionChange:o,gridSelection:i})}function k(){let e=I(d,[]),[t,n]=P(void 0),r=F(e=>{n(e)},[]);return N.createElement(l,{width:`100%`,getCellContent:u,columns:e,rows:100,onGridSelectionChange:r,gridSelection:t})}function A(){let e=I(()=>[{title:`MD short`,width:50},{title:`MD long`,width:50}],[]),t=F(([e,t])=>e===0?{data:`text`,allowOverlay:!0,kind:o.Markdown}:e===1?{data:`text really really really long
## H1

- this
- is
- a
- longer
- example
- to
- test
- scroll
- of
- preview
                `,allowOverlay:!0,kind:o.Markdown}:{data:`text`,allowOverlay:!0,kind:o.Markdown},[]),[n,r]=P({current:{cell:[2,8],range:{width:1,height:1,x:2,y:8},rangeStack:[]},columns:s.empty(),rows:s.empty()}),i=F(e=>{r(e)},[]);return N.createElement(l,{width:`100%`,getCellContent:t,columns:e,rows:1e3,onGridSelectionChange:i,gridSelection:n})}function j(){let e=[{title:`Col1`,width:100,grow:1,group:`Group`}],[t,n]=P(0);return N.createElement(`div`,null,N.createElement(`h3`,null,`Click count: `,t),N.createElement(l,{width:500,height:500,rows:0,columns:e,getCellContent:()=>({kind:o.Text,data:``,displayData:``,allowOverlay:!1}),getGroupDetails:e=>({name:e,actions:[{icon:`headerString`,title:`Action`,onClick:e=>n(e=>e+1)}]})}))}function M(){let[e,t]=P([`col-a`,`col-b`]),n=e.map(e=>({id:e,title:e,width:100})),r=N.useCallback(()=>({kind:o.Loading,allowOverlay:!1}),[]),i=()=>{let e=Math.random().toString(36).slice(2,8);t(t=>[...t,e])},a=e=>{t(t=>t.filter((t,n)=>!e.includes(n)))},[s,c]=P(void 0);return N.createElement(`div`,{style:{display:`flex`,flexDirection:`column`,height:`100%`}},N.createElement(`div`,{style:{marginBottom:8}},N.createElement(`button`,{onClick:i},`Add`)),N.createElement(`div`,{style:{flex:1,position:`relative`}},N.createElement(l,{width:`100%`,height:`100%`,columns:n,rows:0,getCellContent:r,gridSelection:s,onGridSelectionChange:c,onDelete:e=>e.columns.length>0?(c(void 0),a(e.columns.toArray()),!1):!0})))}var N,P,F,I,L,R,z,B,V;function H(){return(H=t((()=>{N=e(n(),1),r(),a(),c(),{useState:P,useCallback:F,useMemo:I}=__STORYBOOK_MODULE_PREVIEW_API__,L={title:`Tests/TestCases`,decorators:[e=>N.createElement(i,{width:1e3,height:800},N.createElement(e,null))]},R=[{title:`Number`,width:100,icon:`headerArray`,overlayIcon:`rowOwnerOverlay`},{title:`Square`,width:100}],S.args={columnCount:2},z=()=>{let[e,t]=P([!1,!1]);return N.createElement(l,{width:`100%`,columns:[{title:`Editable`,width:100},{title:`Readonly`,width:100}],rows:1,getCellContent:([t])=>({kind:o.Boolean,readonly:t!==0,allowOverlay:!1,data:e[t]}),onCellEdited:([e],n)=>{n.kind===o.Boolean&&t(t=>{let r=[...t];return r.splice(e,1,n.data),r})}})},B=()=>{let[e,t]=P(()=>{let e=[];for(let t=0;t<2e3;t++)e.push([`Edit`,`Me`]);return e});return N.createElement(l,{width:`100%`,columns:[{title:`Column A`,width:250},{title:`Column B`,width:250}],rows:e.length,getCellContent:([t,n])=>({kind:o.Text,allowOverlay:!0,data:e[n][t],displayData:e[n][t]}),onCellEdited:([n,r],i)=>{let a=[...e],o=[...a[r]];typeof i.data==`string`&&(o[n]=i.data),a[r]=o,t(a)}})},V=[`Simplenotest`,`RelationColumn`,`Minimal`,`Smooth`,`ManualControl`,`Draggable`,`IdealSize`,`DynamicAddRemoveColumns`,`GridSelectionOutOfRangeNoColumns`,`ResizableColumns`,`GridSelectionOutOfRangeLessColumnsThanSelection`,`GridAddNewRows`,`GridNoTrailingBlankRow`,`MarkdownEdits`,`CanEditBoolean`,`SimpleEditable`,`GroupHeaderActionClick`,`DeleteColumnsViaOnDelete`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`function Simplenotest() {
  const [cols, setColumns] = useState(getDummyCols);
  const onColumnResize = useCallback((col: GridColumn, newSize: number) => {
    const index = cols.indexOf(col);
    const newCols = [...cols];
    newCols[index] = {
      ...newCols[index],
      width: newSize
    };
    setColumns(newCols);
  }, [cols]);
  return <DataEditor width="100%" getCellContent={getDummyData} getCellsForSelection={true} columns={cols} rows={1000} onColumnResize={onColumnResize} />;
}`,...f.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`function RelationColumn() {
  const [cols, setColumns] = useState(getDummyRelationColumn);
  const onColumnResize = useCallback((col: GridColumn, newSize: number) => {
    const index = cols.indexOf(col);
    const newCols = [...cols];
    newCols[index] = {
      ...newCols[index],
      width: newSize
    };
    setColumns(newCols);
  }, [cols]);
  return <DataEditor width="100%" getCellContent={getDummyRelationData} columns={cols} rows={1000} onColumnResize={onColumnResize} smoothScrollX={true} smoothScrollY={true} />;
}`,...h.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`function Minimal() {
  return <DataEditor width="100%" getCellContent={getData} columns={columns} rows={1000} />;
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`function Smooth() {
  const [cols, setCols] = useState(getDummyCols);
  const onColumnResize = useCallback((column: GridColumn, newSize: number) => {
    const index = cols.indexOf(column);
    if (index !== -1) {
      const newCol: GridColumn = {
        ...column,
        width: newSize
      };
      const newCols = [...cols];
      newCols.splice(index, 1, newCol);
      setCols(newCols);
    }
  }, [cols]);
  return <DataEditor width="100%" getCellContent={getDummyData} onColumnResize={onColumnResize} columns={cols} rows={1000} smoothScrollY={true} smoothScrollX={true} />;
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`function ManualControl() {
  const [gridSelection, setGridSelection] = useState<GridSelection | undefined>(undefined);
  const cb = (newVal: GridSelection) => {
    if ((newVal.current?.cell[0] ?? 0) % 2 === 0) {
      setGridSelection(newVal);
    }
  };
  return <DataEditor width="100%" gridSelection={gridSelection} onGridSelectionChange={cb} getCellContent={getData} columns={columns} rows={1000} />;
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`function Draggable() {
  return <DataEditor width="100%" isDraggable={true} onDragStart={args => {
    args.setData("text", "testing");
  }} getCellContent={getData} columns={columns} rows={1000} />;
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`function IdealSize() {
  // trying to be 500x500
  const cols: GridColumn[] = [{
    title: "Number",
    width: 250
  }, {
    title: "Square",
    width: 250
  }];
  return <div style={{
    width: 500,
    height: 500,
    position: "relative"
  }}>
            <DataEditor width={500} height={500} isDraggable={true} onDragStart={args => {
      args.setData("text", "testing");
    }} getCellContent={getData} columns={cols} smoothScrollX={true} smoothScrollY={true} rowHeight={50} headerHeight={50} rows={9} />
        </div>;
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`function DynamicAddRemoveColumns({
  columnCount
}: {
  columnCount: number;
}) {
  // trying to be 500x500
  const cols: GridColumn[] = [{
    title: "Number",
    width: 250
  }, {
    title: "Square",
    width: 250
  }];
  for (let i = 2; i < columnCount; i++) {
    cols.push({
      title: "Foo",
      width: 250
    });
  }
  return <DataEditor width="100%" isDraggable={true} getCellContent={getData} columns={cols} smoothScrollX={true} smoothScrollY={true} rowHeight={50} headerHeight={50} rows={9} />;
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`function GridSelectionOutOfRangeNoColumns() {
  const dummyCols = useMemo(() => getDummyCols().map(v => ({
    ...v,
    width: 300,
    title: "Making column smaller used to crash!"
  })), []);
  const [selected, setSelected] = useState<GridSelection | undefined>({
    current: {
      cell: [2, 8],
      range: {
        width: 1,
        height: 1,
        x: 2,
        y: 8
      },
      rangeStack: []
    },
    columns: CompactSelection.empty(),
    rows: CompactSelection.empty()
  });
  const [cols, setCols] = useState(dummyCols);
  const onSelected = useCallback((newSel?: GridSelection) => {
    setSelected(newSel);
  }, []);
  return <DataEditor width="100%" getCellContent={getDummyData} columns={cols} rows={1000} onGridSelectionChange={onSelected} gridSelection={selected} onColumnResize={(_col, newSize) => {
    if (newSize > 300) {
      setCols(dummyCols);
    } else {
      setCols([]);
    }
  }} />;
}`,...C.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`function ResizableColumns() {
  const [colSizes, setColSizes] = useState(getResizableColumnsInitSize);
  const cols = useMemo(() => {
    return getResizableColumns(colSizes);
  }, [colSizes]);
  const onColumnResize = useCallback((column: GridColumn, newSize: number) => {
    setColSizes(prevColSizes => {
      return {
        ...prevColSizes,
        [column.title]: newSize
      };
    });
  }, []);
  return <DataEditor width="100%" getCellContent={getDummyData} columns={cols} rows={20} isDraggable={false} smoothScrollX={true} smoothScrollY={true} onColumnResize={onColumnResize} />;
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`function GridSelectionOutOfRangeLessColumnsThanSelection() {
  const dummyCols = useMemo(() => getDummyCols().map(v => ({
    ...v,
    width: 300,
    title: "Making column smaller used to crash!"
  })), []);
  const [selected, setSelected] = useState<GridSelection | undefined>({
    current: {
      cell: [2, 8],
      range: {
        width: 1,
        height: 1,
        x: 2,
        y: 8
      },
      rangeStack: []
    },
    columns: CompactSelection.empty(),
    rows: CompactSelection.empty()
  });
  const [cols, setCols] = useState(dummyCols);
  const onSelected = useCallback((newSel?: GridSelection) => {
    setSelected(newSel);
  }, []);
  return <DataEditor width="100%" getCellContent={getDummyData} columns={cols} rows={1000} onGridSelectionChange={onSelected} gridSelection={selected} onColumnResize={(_col, newSize) => {
    if (newSize > 300) {
      setCols(dummyCols);
    } else {
      setCols([dummyCols[0]]);
    }
  }} />;
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`function GridAddNewRows() {
  const cols = useMemo(getDummyCols, []);
  const [rowsCount, setRowsCount] = useState(10);
  const onRowAppended = useCallback(() => {
    setRowsCount(r => r + 1);
  }, []);
  const [selected, setSelected] = useState<GridSelection | undefined>(undefined);
  const onSelected = useCallback((newSel?: GridSelection) => {
    setSelected(newSel);
  }, []);
  return <DataEditor width="100%" getCellContent={getDummyData} columns={cols} rows={rowsCount} onRowAppended={onRowAppended} onGridSelectionChange={onSelected} gridSelection={selected} />;
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`function GridNoTrailingBlankRow() {
  const cols = useMemo(getDummyCols, []);
  const [selected, setSelected] = useState<GridSelection | undefined>(undefined);
  const onSelected = useCallback((newSel?: GridSelection) => {
    setSelected(newSel);
  }, []);
  return <DataEditor width="100%" getCellContent={getDummyData} columns={cols} rows={100} onGridSelectionChange={onSelected} gridSelection={selected} />;
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`function MarkdownEdits() {
  const dummyCols: GridColumn[] = useMemo(() => {
    return [{
      title: "MD short",
      width: 50
    }, {
      title: "MD long",
      width: 50
    }];
  }, []);
  const dummyCells = useCallback(([col, _row]: Item) => {
    if (col === 0) {
      const editable: EditableGridCell = {
        data: "text",
        allowOverlay: true,
        kind: GridCellKind.Markdown
      };
      return editable;
    } else if (col === 1) {
      const editable: EditableGridCell = {
        data: \`text really really really long
## H1

- this
- is
- a
- longer
- example
- to
- test
- scroll
- of
- preview
                \`,
        allowOverlay: true,
        kind: GridCellKind.Markdown
      };
      return editable;
    }
    const editable: EditableGridCell = {
      data: "text",
      allowOverlay: true,
      kind: GridCellKind.Markdown
    };
    return editable;
  }, []);
  const [selected, setSelected] = useState<GridSelection | undefined>({
    current: {
      cell: [2, 8],
      range: {
        width: 1,
        height: 1,
        x: 2,
        y: 8
      },
      rangeStack: []
    },
    columns: CompactSelection.empty(),
    rows: CompactSelection.empty()
  });
  const onSelected = useCallback((newSel?: GridSelection) => {
    setSelected(newSel);
  }, []);
  return <DataEditor width="100%" getCellContent={dummyCells} columns={dummyCols} rows={1000} onGridSelectionChange={onSelected} gridSelection={selected} />;
}`,...A.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`() => {
  const [vals, setVals] = useState<[boolean | null | undefined, boolean | null | undefined]>([false, false]);
  return <DataEditor width="100%" columns={[{
    title: "Editable",
    width: 100
  }, {
    title: "Readonly",
    width: 100
  }]} rows={1} getCellContent={([col]) => {
    return {
      kind: GridCellKind.Boolean,
      readonly: col !== 0,
      allowOverlay: false,
      data: vals[col]
    };
  }} onCellEdited={([col], newVal) => {
    if (newVal.kind === GridCellKind.Boolean) {
      setVals(cv => {
        const f = [...cv];
        f.splice(col, 1, newVal.data);
        return f as [boolean, boolean];
      });
    }
  }} />;
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`() => {
  const [vals, setVals] = useState<[string, string][]>(() => {
    const result: [string, string][] = [];
    for (let i = 0; i < 2000; i++) {
      result.push(["Edit", "Me"]);
    }
    return result;
  });
  return <DataEditor width="100%" columns={[{
    title: "Column A",
    width: 250
  }, {
    title: "Column B",
    width: 250
  }]} rows={vals.length} getCellContent={([col, row]) => ({
    kind: GridCellKind.Text,
    allowOverlay: true,
    data: vals[row][col],
    displayData: vals[row][col]
  })} onCellEdited={([col, row], newVal) => {
    const newVals = [...vals];
    const newRow: [string, string] = [...newVals[row]];
    if (typeof newVal.data === "string") {
      newRow[col] = newVal.data;
    }
    newVals[row] = newRow;
    setVals(newVals);
  }} />;
}`,...B.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`function GroupHeaderActionClick() {
  const cols = [{
    title: "Col1",
    width: 100,
    grow: 1,
    group: "Group"
  }];
  const [clickCount, setClickCount] = useState(0);
  return <div>
            <h3>Click count: {clickCount}</h3>
            <DataEditor width={500} height={500} rows={0} columns={cols} getCellContent={() => ({
      kind: GridCellKind.Text,
      data: "",
      displayData: "",
      allowOverlay: false
    })} getGroupDetails={name => ({
      name,
      actions: [{
        icon: "headerString",
        title: "Action",
        onClick: _e => setClickCount(c => c + 1)
      }]
    })} />
        </div>;
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`function DeleteColumnsViaOnDelete() {
  const [headers, setHeaders] = useState<string[]>(["col-a", "col-b"]);
  const dynColumns: GridColumn[] = headers.map(value => ({
    id: value,
    title: value,
    width: 100
  }));
  const renderCell = React.useCallback((): GridCell => {
    return {
      kind: GridCellKind.Loading,
      allowOverlay: false
    };
  }, []);
  const addColumn = () => {
    const str = Math.random().toString(36).slice(2, 8);
    setHeaders(prev => [...prev, str]);
  };
  const removeColumns = (indices: number[]) => {
    setHeaders(prev => prev.filter((_, i) => !indices.includes(i)));
  };
  const [selection, setSelection] = useState<GridSelection | undefined>(undefined);
  const onDelete = (sel: GridSelection) => {
    if (sel.columns.length > 0) {
      setSelection(undefined);
      removeColumns(sel.columns.toArray());
      return false;
    }
    return true;
  };
  return <div style={{
    display: "flex",
    flexDirection: "column",
    height: "100%"
  }}>
            <div style={{
      marginBottom: 8
    }}>
                <button onClick={addColumn}>Add</button>
            </div>
            <div style={{
      flex: 1,
      position: "relative"
    }}>
                <DataEditor width="100%" height="100%" columns={dynColumns} rows={0} getCellContent={renderCell} gridSelection={selection} onGridSelectionChange={setSelection} onDelete={onDelete} />
            </div>
        </div>;
}`,...M.parameters?.docs?.source}}}})))()}H();export{z as CanEditBoolean,M as DeleteColumnsViaOnDelete,b as Draggable,S as DynamicAddRemoveColumns,O as GridAddNewRows,k as GridNoTrailingBlankRow,D as GridSelectionOutOfRangeLessColumnsThanSelection,C as GridSelectionOutOfRangeNoColumns,j as GroupHeaderActionClick,x as IdealSize,y as ManualControl,A as MarkdownEdits,_ as Minimal,h as RelationColumn,E as ResizableColumns,B as SimpleEditable,f as Simplenotest,v as Smooth,V as __namedExportsOrder,L as default};