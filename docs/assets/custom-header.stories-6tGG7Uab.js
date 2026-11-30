import{a as e,n as t}from"./rolldown-runtime-sJBDdmOt.js";import{f as n}from"./iframe-YCuYhQu5.js";import{n as r,r as i}from"./story-utils-CKvEjKPb.js";import{n as a,t as o}from"./data-editor-all-Snj9UWfm.js";import{f as s,i as c,l,n as u,u as d}from"./utils-O6PV-Z74.js";var f,p,m,h;function g(){return(g=t((()=>{f=e(n(),1),a(),d(),i(),p={title:`Glide-Data-Grid/DataEditor Demos`,decorators:[e=>f.createElement(r,null,f.createElement(u,{title:`Custom Drawing`,description:f.createElement(c,null,`You can draw over or under most objects in the grid.`)},f.createElement(e,null)))]},m=()=>{let{cols:e,getCellContent:t}=s(1e3,!0,!0),n=f.useCallback((e,t)=>{let{ctx:n,rect:r}=e;n.beginPath(),n.rect(r.x,r.y,r.width,r.height);let i=n.createLinearGradient(0,r.y,0,r.y+r.height);i.addColorStop(0,`#ff00d934`),i.addColorStop(1,`#00a2ff34`),n.fillStyle=i,n.fill(),t()},[]),r=f.useCallback((e,t)=>{t();let{ctx:n,rect:r}=e;n.beginPath(),n.moveTo(r.x+r.width-7,r.y+1),n.lineTo(r.x+r.width,r.y+7+1),n.lineTo(r.x+r.width,r.y+1),n.closePath(),n.save(),n.fillStyle=`#ff0000`,n.fill(),n.restore()},[]);return f.createElement(o,{...l,getCellContent:t,columns:e,drawHeader:n,drawCell:r,rows:3e3,rowMarkers:`both`})},h=[`CustomDrawing`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`() => {
  const {
    cols,
    getCellContent
  } = useMockDataGenerator(1000, true, true);
  const drawHeader: DrawHeaderCallback = React.useCallback((args, draw) => {
    const {
      ctx,
      rect
    } = args;
    ctx.beginPath();
    ctx.rect(rect.x, rect.y, rect.width, rect.height);
    const lg = ctx.createLinearGradient(0, rect.y, 0, rect.y + rect.height);
    lg.addColorStop(0, "#ff00d934");
    lg.addColorStop(1, "#00a2ff34");
    ctx.fillStyle = lg;
    ctx.fill();
    draw(); // draw at end to draw under the header
  }, []);
  const drawCell: DrawCellCallback = React.useCallback((args, draw) => {
    draw(); // draw up front to draw over the cell
    const {
      ctx,
      rect
    } = args;
    const size = 7;
    ctx.beginPath();
    ctx.moveTo(rect.x + rect.width - size, rect.y + 1);
    ctx.lineTo(rect.x + rect.width, rect.y + size + 1);
    ctx.lineTo(rect.x + rect.width, rect.y + 1);
    ctx.closePath();
    ctx.save();
    ctx.fillStyle = "#ff0000";
    ctx.fill();
    ctx.restore();
  }, []);
  return <DataEditor {...defaultProps} getCellContent={getCellContent} columns={cols} drawHeader={drawHeader} drawCell={drawCell} rows={3000} rowMarkers="both" />;
}`,...m.parameters?.docs?.source}}}})))()}g();export{m as CustomDrawing,h as __namedExportsOrder,p as default};