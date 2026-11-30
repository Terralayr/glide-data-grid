import{a as e,n as t}from"./rolldown-runtime-sJBDdmOt.js";import{f as n}from"./iframe-YCuYhQu5.js";import{n as r,r as i}from"./story-utils-CKvEjKPb.js";import{a,i as o,o as s,r as c}from"./image-window-loader-DfDdLBWV.js";import{n as l,t as u}from"./data-editor-all-Snj9UWfm.js";import{f as d,i as f,l as p,n as m,s as h,u as g}from"./utils-O6PV-Z74.js";var _,v,y,b;function x(){return(x=t((()=>{_=e(n(),1),l(),g(),i(),a(),o(),v={title:`Glide-Data-Grid/DataEditor Demos`,decorators:[e=>_.createElement(r,null,_.createElement(m,{title:`Custom renderers`,description:_.createElement(f,null,`Override internal cell renderers by passing the `,` `,_.createElement(h,null,`renderers`),` prop.`)},_.createElement(e,null)))]},y=()=>{let{cols:e,getCellContent:t}=d(100,!0,!0),n=_.useMemo(()=>[...c,{...s,draw:e=>{let{ctx:t,rect:n}=e;t.fillStyle=`#ffe0e0`,t.fillRect(n.x,n.y,n.width,n.height),s.draw(e)}}],[]);return _.createElement(u,{...p,getCellContent:t,columns:e,rows:200,rowMarkers:`both`,renderers:n})},b=[`OverrideMarkerRenderer`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`() => {
  const {
    cols,
    getCellContent
  } = useMockDataGenerator(100, true, true);
  const renderers = React.useMemo<readonly InternalCellRenderer<InnerGridCell>[]>(() => {
    return [...AllCellRenderers, {
      ...markerCellRenderer,
      draw: args => {
        const {
          ctx,
          rect
        } = args;
        ctx.fillStyle = "#ffe0e0";
        ctx.fillRect(rect.x, rect.y, rect.width, rect.height);
        markerCellRenderer.draw(args as any);
      }
    } as InternalCellRenderer<InnerGridCell>];
  }, []);
  return <DataEditor {...defaultProps} getCellContent={getCellContent} columns={cols} rows={200} rowMarkers="both" renderers={renderers} />;
}`,...y.parameters?.docs?.source}}}})))()}x();export{y as OverrideMarkerRenderer,b as __namedExportsOrder,v as default};