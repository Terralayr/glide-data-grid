import{a as e,n as t}from"./rolldown-runtime-sJBDdmOt.js";import{f as n}from"./iframe-CJNEKhCc.js";import{n as r,r as i}from"./story-utils-DAb8aFDR.js";import{_ as a,u as o}from"./styles-B3jdwcj8.js";import{n as s,t as c}from"./data-editor-all-BJ9VFbKt.js";import{f as l,i as u,n as d,s as f,u as p}from"./utils-eUl89pUL.js";var m,h,g,_,v;function y(){return(y=t((()=>{m=e(n(),1),s(),p(),a(),i(),h={title:`Glide-Data-Grid/DataEditor Demos`,decorators:[e=>m.createElement(r,null,m.createElement(e,null))]},g=()=>{let{cols:e,getCellContent:t}=l(30,!0,!0),[n,r]=m.useState(()=>{try{let e=localStorage.getItem(`grid-selection-demo`);if(e!==null){let t=JSON.parse(e);return{columns:o.create(Array.isArray(t.columns)?t.columns:[]),rows:o.create(Array.isArray(t.rows)?t.rows:[]),current:t.current}}}catch(e){console.error(`Failed to restore selection`,e)}return{columns:o.empty(),rows:o.empty()}});return m.useEffect(()=>{let e={columns:n.columns.items,rows:n.rows.items,current:n.current};localStorage.setItem(`grid-selection-demo`,JSON.stringify(e))},[n]),m.createElement(d,{title:`Selection Serialization`,description:m.createElement(u,null,`This example demonstrates how to serialize and persist grid selections using the new`,` `,m.createElement(f,null,`CompactSelection.create()`),` and `,m.createElement(f,null,`.items`),` APIs. The selection is automatically saved to localStorage and restored when the page refreshes.`,m.createElement(`br`,null),m.createElement(`br`,null),m.createElement(`button`,{onClick:()=>{r({columns:o.create([[2,5],[8,10]]),rows:o.create([[1,4],[10,15],[20,23]]),current:{cell:[3,5],range:{x:3,y:5,width:1,height:1},rangeStack:[]}})},style:{marginRight:8}},`Create Example Selection`),m.createElement(`button`,{onClick:()=>{r({columns:o.empty(),rows:o.empty(),current:void 0})}},`Clear Selection`),m.createElement(`br`,null),m.createElement(`br`,null),m.createElement(`strong`,null,`Current selection:`),` `,n.rows.length,` rows, `,n.columns.length,` columns`,m.createElement(`br`,null),m.createElement(`strong`,null,`Persisted data:`),` `,m.createElement(`code`,null,JSON.stringify({columns:n.columns.items,rows:n.rows.items})))},m.createElement(c,{...l(30,!1),columns:e,getCellContent:t,rows:1e4,gridSelection:n,onGridSelectionChange:r,rowMarkers:`both`,columnSelect:`multi`}))},_=()=>{let{cols:e,getCellContent:t}=l(30,!0,!0),[n,r]=m.useState({columns:o.empty(),rows:o.empty()}),[i,a]=m.useState({columns:o.empty(),rows:o.empty()});return m.createElement(d,{title:`Selection Round Trip`,description:m.createElement(u,null,`This example demonstrates a complete round trip: create a selection, serialize it to JSON, then deserialize it back to a `,m.createElement(f,null,`CompactSelection`),` using the new APIs.`,m.createElement(`br`,null),m.createElement(`br`,null),m.createElement(`button`,{onClick:()=>{let e={columns:n.columns.items,rows:n.rows.items,current:n.current},t=JSON.stringify(e);console.log(`Serialized selection:`,t);let r=JSON.parse(t),i={columns:o.create(r.columns),rows:o.create(r.rows),current:r.current};a(i)}},`Perform Round Trip`),m.createElement(`br`,null),m.createElement(`br`,null),m.createElement(`strong`,null,`Original equals restored:`),` `,n.columns.equals(i.columns)&&n.rows.equals(i.rows)?`✅ Yes`:`❌ No`)},m.createElement(`div`,{style:{display:`grid`,gridTemplateColumns:`1fr 1fr`,gap:16,height:600}},m.createElement(`div`,null,m.createElement(`h3`,null,`Original Selection`),m.createElement(c,{...l(30,!1),columns:e,getCellContent:t,rows:1e3,gridSelection:n,onGridSelectionChange:r,rowMarkers:`both`,columnSelect:`multi`})),m.createElement(`div`,null,m.createElement(`h3`,null,`Restored Selection`),m.createElement(c,{...l(30,!1),columns:e,getCellContent:t,rows:1e3,gridSelection:i,onGridSelectionChange:a,rowMarkers:`both`,columnSelect:`multi`}))))},v=[`SelectionSerialization`,`SelectionRoundTrip`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`() => {
  const {
    cols,
    getCellContent
  } = useMockDataGenerator(30, true, true);

  // Load selection from localStorage on mount
  const [selection, setSelection] = React.useState<GridSelection>(() => {
    try {
      const saved = localStorage.getItem("grid-selection-demo");
      if (saved !== null) {
        const parsed = JSON.parse(saved) as {
          columns?: any[];
          rows?: any[];
          current?: any;
        };
        return {
          columns: CompactSelection.create(Array.isArray(parsed.columns) ? parsed.columns : []),
          rows: CompactSelection.create(Array.isArray(parsed.rows) ? parsed.rows : []),
          current: parsed.current
        };
      }
    } catch (error) {
      console.error("Failed to restore selection", error);
    }
    return {
      columns: CompactSelection.empty(),
      rows: CompactSelection.empty()
    };
  });

  // Save selection to localStorage whenever it changes
  React.useEffect(() => {
    const toSave = {
      columns: selection.columns.items,
      rows: selection.rows.items,
      current: selection.current
    };
    localStorage.setItem("grid-selection-demo", JSON.stringify(toSave));
  }, [selection]);
  const clearSelection = () => {
    setSelection({
      columns: CompactSelection.empty(),
      rows: CompactSelection.empty(),
      current: undefined
    });
  };
  const createExampleSelection = () => {
    setSelection({
      columns: CompactSelection.create([[2, 5], [8, 10]]),
      rows: CompactSelection.create([[1, 4], [10, 15], [20, 23]]),
      current: {
        cell: [3, 5],
        range: {
          x: 3,
          y: 5,
          width: 1,
          height: 1
        },
        rangeStack: []
      }
    });
  };
  return <BeautifulWrapper title="Selection Serialization" description={<Description>
                    This example demonstrates how to serialize and persist grid selections using the new{" "}
                    <PropName>CompactSelection.create()</PropName> and <PropName>.items</PropName> APIs. 
                    The selection is automatically saved to localStorage and restored when the page refreshes.
                    <br />
                    <br />
                    <button onClick={createExampleSelection} style={{
      marginRight: 8
    }}>
                        Create Example Selection
                    </button>
                    <button onClick={clearSelection}>Clear Selection</button>
                    <br />
                    <br />
                    <strong>Current selection:</strong> {selection.rows.length} rows, {selection.columns.length} columns
                    <br />
                    <strong>Persisted data:</strong> <code>{JSON.stringify({
        columns: selection.columns.items,
        rows: selection.rows.items
      })}</code>
                </Description>}>
            <DataEditor {...useMockDataGenerator(30, false)} columns={cols} getCellContent={getCellContent} rows={10_000} gridSelection={selection} onGridSelectionChange={setSelection} rowMarkers="both" columnSelect="multi" />
        </BeautifulWrapper>;
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`() => {
  const {
    cols,
    getCellContent
  } = useMockDataGenerator(30, true, true);
  const [originalSelection, setOriginalSelection] = React.useState<GridSelection>({
    columns: CompactSelection.empty(),
    rows: CompactSelection.empty()
  });
  const [restoredSelection, setRestoredSelection] = React.useState<GridSelection>({
    columns: CompactSelection.empty(),
    rows: CompactSelection.empty()
  });
  const performRoundTrip = () => {
    // Serialize the selection
    const serialized = {
      columns: originalSelection.columns.items,
      rows: originalSelection.rows.items,
      current: originalSelection.current
    };

    // Simulate persistence (e.g., sending to server, storing in database)
    const jsonString = JSON.stringify(serialized);
    console.log("Serialized selection:", jsonString);

    // Deserialize and restore
    const parsed = JSON.parse(jsonString) as {
      columns: CompactSelectionRanges;
      rows: CompactSelectionRanges;
      current?: any;
    };
    const restored = {
      columns: CompactSelection.create(parsed.columns),
      rows: CompactSelection.create(parsed.rows),
      current: parsed.current
    };
    setRestoredSelection(restored);
  };
  return <BeautifulWrapper title="Selection Round Trip" description={<Description>
                    This example demonstrates a complete round trip: create a selection, serialize it to JSON, 
                    then deserialize it back to a <PropName>CompactSelection</PropName> using the new APIs.
                    <br />
                    <br />
                    <button onClick={performRoundTrip}>Perform Round Trip</button>
                    <br />
                    <br />
                    <strong>Original equals restored:</strong> {originalSelection.columns.equals(restoredSelection.columns) && originalSelection.rows.equals(restoredSelection.rows) ? "✅ Yes" : "❌ No"}
                </Description>}>
            <div style={{
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 16,
      height: 600
    }}>
                <div>
                    <h3>Original Selection</h3>
                    <DataEditor {...useMockDataGenerator(30, false)} columns={cols} getCellContent={getCellContent} rows={1000} gridSelection={originalSelection} onGridSelectionChange={setOriginalSelection} rowMarkers="both" columnSelect="multi" />
                </div>
                <div>
                    <h3>Restored Selection</h3>
                    <DataEditor {...useMockDataGenerator(30, false)} columns={cols} getCellContent={getCellContent} rows={1000} gridSelection={restoredSelection} onGridSelectionChange={setRestoredSelection} rowMarkers="both" columnSelect="multi" />
                </div>
            </div>
        </BeautifulWrapper>;
}`,..._.parameters?.docs?.source}}}})))()}y();export{_ as SelectionRoundTrip,g as SelectionSerialization,v as __namedExportsOrder,h as default};