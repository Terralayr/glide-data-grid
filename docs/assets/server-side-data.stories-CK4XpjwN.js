import{a as e,n as t,t as n}from"./rolldown-runtime-sJBDdmOt.js";import{f as r}from"./iframe-YCuYhQu5.js";import{o as i,t as a}from"./doc-wrapper-B0Vbwhbr.js";import{c as o,l as s,u as c}from"./throttle-DBN91DIe.js";import{n as l,r as u}from"./story-utils-CKvEjKPb.js";import{_ as d,f,u as p}from"./styles-Cnq5kl-r.js";import{n as m,t as h}from"./data-editor-all-Snj9UWfm.js";import{n as g,u as _}from"./utils-O6PV-Z74.js";var v=n(((e,t)=>{function n(e,t,n){var r=-1,i=e.length;t<0&&(t=-t>i?0:i+t),n=n>i?i:n,n<0&&(n+=i),i=t>n?0:n-t>>>0,t>>>=0;for(var a=Array(i);++r<i;)a[r]=e[r+t];return a}t.exports=n})),y=n(((e,t)=>{var n=s();function r(e){var t=n(e),r=t%1;return t===t?r?t-r:t:0}t.exports=r})),b=n(((e,t)=>{var n=v(),r=c(),i=y(),a=Math.ceil,o=Math.max;function s(e,t,s){t=(s?r(e,t,s):t===void 0)?1:o(i(t),0);var c=e==null?0:e.length;if(!c||t<1)return[];for(var l=0,u=0,d=Array(a(c/t));l<c;)d[u++]=n(e,l,l+=t);return d}t.exports=s}));function x(e,t,n,r,i,a){e=Math.max(e,1);let o=S.useRef(p.empty()),s=S.useRef([]),[c,l]=S.useState({x:0,y:0,width:0,height:0}),u=S.useRef(c);u.current=c;let d=S.useCallback(e=>{l(t=>e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height?t:e)},[]),m=S.useCallback(e=>{let[t,n]=e,i=s.current[n];return i===void 0?{kind:f.Loading,allowOverlay:!1}:r(i,t)},[r]),h=S.useCallback(async t=>{o.current=o.current.add(t);let r=t*e,i=await n([r,(t+1)*e]),c=u.current,l=[],d=s.current;for(let[e,t]of i.entries()){d[e+r]=t;for(let t=c.x;t<=c.x+c.width;t++)l.push({cell:[t,e+r]})}a.current?.updateCells(l)},[n,a,e]),g=S.useCallback(n=>async()=>{let r=Math.max(0,Math.floor(n.y/e)),i=Math.floor((n.y+n.height)/e);for(let e of(0,w.default)((0,C.default)(r,i+1).filter(e=>!o.current.hasIndex(e)),t))await Promise.allSettled(e.map(h));let a=[];for(let e=n.y;e<n.y+n.height;e++){let t=[];for(let r=n.x;r<n.x+n.width;r++)t.push(m([r,e]));a.push(t)}return a},[m,h,t,e]);return S.useEffect(()=>{let t=c,n=Math.max(0,Math.floor((t.y-e/2)/e)),r=Math.floor((t.y+t.height+e/2)/e);for(let e of(0,C.default)(n,r+1))o.current.hasIndex(e)||h(e)},[h,e,c]),{getCellContent:m,onVisibleRegionChanged:d,onCellEdited:S.useCallback((e,t)=>{let[,n]=e,r=s.current[n];if(r===void 0)return;let a=i(e,t,r);a!==void 0&&(s.current[n]=a)},[i]),getCellsForSelection:g}}var S,C,w,T,E,D;function O(){return(O=t((()=>{S=e(r(),1),d(),u(),m(),C=e(o(),1),w=e(b(),1),_(),i(),T={title:`Glide-Data-Grid/DataEditor Demos`,decorators:[e=>S.createElement(l,null,S.createElement(e,null))]},E=()=>{let e=S.useRef(null),t=S.useCallback(async e=>(await new Promise(e=>setTimeout(e,300)),(0,C.default)(e[0],e[1]).map(e=>[`1, ${e}`,`2, ${e}`])),[]),n=S.useMemo(()=>[{title:`A`,width:150},{title:`B`,width:200}],[]),r=x(50,5,t,S.useCallback((e,t)=>({kind:f.Text,data:e[t],allowOverlay:!0,displayData:e[t]}),[]),S.useCallback((e,t,n)=>{let[r]=e;if(t.kind!==f.Text)return;let i=[...n];return i[r]=t.data,i},[]),e);return S.createElement(g,{title:`Server Side Data`,description:S.createElement(a,null,`Glide data grid is fully ready to handle your server side data needs. This example condenses the implementation into a single custom hook and loads in pages of 50. We are using 300ms sleeps, but network transactions should work the same.`)},S.createElement(h,{ref:e,...r,width:`100%`,columns:n,rows:3e3,rowMarkers:`both`}))},E.parameters={options:{showPanel:!1}},D=[`ServerSideData`],E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`() => {
  const ref = React.useRef<DataEditorRef | null>(null);
  const getRowData = React.useCallback(async (r: Item) => {
    await new Promise(res => setTimeout(res, 300));
    return range(r[0], r[1]).map(rowIndex => [\`1, \${rowIndex}\`, \`2, \${rowIndex}\`]);
  }, []);
  const columns = React.useMemo<readonly GridColumn[]>(() => {
    return [{
      title: "A",
      width: 150
    }, {
      title: "B",
      width: 200
    }];
  }, []);
  const args = useAsyncData<string[]>(50, 5, getRowData, React.useCallback((rowData, col) => ({
    kind: GridCellKind.Text,
    data: rowData[col],
    allowOverlay: true,
    displayData: rowData[col]
  }), []), React.useCallback((cell, newVal, rowData) => {
    const [col] = cell;
    if (newVal.kind !== GridCellKind.Text) return undefined;
    const newRow: string[] = [...rowData];
    newRow[col] = newVal.data;
    return newRow;
  }, []), ref);
  return <BeautifulWrapper title="Server Side Data" description={<Description>
                    Glide data grid is fully ready to handle your server side data needs. This example condenses the
                    implementation into a single custom hook and loads in pages of 50. We are using 300ms sleeps, but
                    network transactions should work the same.
                </Description>}>
            <DataEditor ref={ref} {...args} width="100%" columns={columns} rows={3000} rowMarkers="both" />
        </BeautifulWrapper>;
}`,...E.parameters?.docs?.source}}}})))()}O();export{E as ServerSideData,D as __namedExportsOrder,T as default};