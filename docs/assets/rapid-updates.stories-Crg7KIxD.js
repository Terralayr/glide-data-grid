import{a as e,n as t}from"./rolldown-runtime-sJBDdmOt.js";import{f as n}from"./iframe-YCuYhQu5.js";import{n as r,r as i}from"./story-utils-CKvEjKPb.js";import{_ as a,f as o}from"./styles-Cnq5kl-r.js";import{n as s,t as c}from"./data-editor-all-Snj9UWfm.js";import{a as l,f as u,i as d,l as f,n as p,o as m,u as h}from"./utils-O6PV-Z74.js";function g(){return y=y*16807%2147483647}var _,v,y,b,x;function S(){return(S=t((()=>{_=e(n(),1),h(),a(),i(),s(),v={title:`Glide-Data-Grid/DataEditor Demos`,decorators:[e=>_.createElement(r,null,_.createElement(e,null))]},y=1,b=()=>{let{cols:e,getCellContent:t,setCellValueRaw:n}=u(100),r=_.useRef(null),i=_.useRef(0),a=_.useRef(null);return _.useEffect(()=>{let e=0,t=()=>{let s=[],c=performance.now();for(let e=0;e<5e3;e++){let t=Math.max(10,g()%100),r=g()%1e4;n([t,r],{kind:o.Text,data:e.toString(),displayData:`${e}k`,themeOverride:e%5==0?{bgCell:`#fff6f6`,textDark:`#d40000`}:{bgCell:`#f2fff4`,textDark:`#00d41c`},allowOverlay:!0,lastUpdated:c}),s.push({cell:[t,r]})}i.current+=5e3,a.current!==null&&(a.current.textContent=`${i.current}`),r.current?.updateCells(s),e=window.requestAnimationFrame(t)};return t(),()=>{cancelAnimationFrame(e)}},[n]),_.createElement(p,{title:`Rapid updating`,description:_.createElement(_.Fragment,null,_.createElement(d,null,`Data grid can support many thousands of updates per seconds. The data grid can easily update data faster than a human can read it, more importantly the faster the data grid can update, the more time your code can spend doing more valuable work.`),_.createElement(m,null,`Updates processed: `,_.createElement(l,{ref:a}),` We could do this faster but we wrote a really crappy data store for this demo which is actually slowing down the data grid.`))},_.createElement(c,{...f,ref:r,getCellContent:t,columns:e,rows:1e4}))},x=[`RapidUpdates`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`() => {
  const {
    cols,
    getCellContent,
    setCellValueRaw
  } = useMockDataGenerator(100);
  const ref = React.useRef<DataEditorRef>(null);
  const countRef = React.useRef(0);
  const displayCountRef = React.useRef<HTMLElement>(null);
  React.useEffect(() => {
    let rafID = 0;
    const sendUpdate = () => {
      const cells: {
        cell: Item;
      }[] = [];
      const now = performance.now();
      for (let x = 0; x < 5000; x++) {
        const col = Math.max(10, rand() % 100);
        const row = rand() % 10_000;
        setCellValueRaw([col, row], {
          kind: GridCellKind.Text,
          data: x.toString(),
          displayData: \`\${x}k\`,
          themeOverride: x % 5 !== 0 ? {
            bgCell: "#f2fff4",
            textDark: "#00d41c"
          } : {
            bgCell: "#fff6f6",
            textDark: "#d40000"
          },
          allowOverlay: true,
          lastUpdated: now
        });
        cells.push({
          cell: [col, row]
        });
      }
      countRef.current += 5000;
      if (displayCountRef.current !== null) {
        displayCountRef.current.textContent = \`\${countRef.current}\`;
      }
      ref.current?.updateCells(cells);
      rafID = window.requestAnimationFrame(sendUpdate);
    };
    sendUpdate();
    return () => {
      cancelAnimationFrame(rafID);
    };
  }, [setCellValueRaw]);
  return <BeautifulWrapper title="Rapid updating" description={<>
                    <Description>
                        Data grid can support many thousands of updates per seconds. The data grid can easily update
                        data faster than a human can read it, more importantly the faster the data grid can update, the
                        more time your code can spend doing more valuable work.
                    </Description>
                    <MoreInfo>
                        Updates processed: <KeyName ref={displayCountRef} /> We could do this faster but we wrote a
                        really crappy data store for this demo which is actually slowing down the data grid.
                    </MoreInfo>
                </>}>
            <DataEditorAll {...defaultProps} ref={ref} getCellContent={getCellContent} columns={cols} rows={10_000} />
        </BeautifulWrapper>;
}`,...b.parameters?.docs?.source}}}})))()}S();export{b as RapidUpdates,x as __namedExportsOrder,v as default};