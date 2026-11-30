import{a as e,n as t}from"./rolldown-runtime-sJBDdmOt.js";import{f as n}from"./iframe-CJNEKhCc.js";import{n as r,r as i}from"./story-utils-DAb8aFDR.js";import{_ as a,f as o}from"./styles-B3jdwcj8.js";import{n as s,t as c}from"./data-editor-all-BJ9VFbKt.js";import{c as l,f as u,i as d,l as f,n as p,o as m,s as h,u as g}from"./utils-eUl89pUL.js";var _,v,y,b;function x(){return(x=t((()=>{_=e(n(),1),s(),g(),a(),i(),v={title:`Glide-Data-Grid/DataEditor Demos`,decorators:[e=>_.createElement(r,null,_.createElement(p,{title:`Fill handle`,description:_.createElement(_.Fragment,null,_.createElement(d,null,`Fill handles can be used to downfill data with the mouse.`),_.createElement(m,null,`Just click and drag, the top row will be copied down. Enable using the`,` `,_.createElement(h,null,`fillHandle`),` prop.`))},_.createElement(e,null)))],argTypes:{fillHandleEnabled:{control:`boolean`,name:`fillHandle enabled`},shape:{control:{type:`inline-radio`},options:[`square`,`circle`],name:`shape`},size:{control:{type:`number`},name:`size`},offsetX:{control:{type:`number`},name:`offsetX`},offsetY:{control:{type:`number`},name:`offsetY`},outline:{control:{type:`number`},name:`outline`},allowedFillDirections:{control:{type:`inline-radio`},options:[`horizontal`,`vertical`,`orthogonal`,`any`],name:`allowedFillDirections`}},args:{fillHandleEnabled:!0,shape:`square`,size:4,offsetX:-2,offsetY:-2,outline:0,allowedFillDirections:`orthogonal`}},y=({fillHandleEnabled:e,shape:t,size:n,offsetX:r,offsetY:i,outline:a,allowedFillDirections:s})=>{let{cols:d,getCellContent:p,setCellValueRaw:m,setCellValue:h}=u(60,!1),[g,v]=_.useState(50),y=_.useCallback(e=>{let t=p(e);return e[0]===1&&t.kind===o.Text&&(t={...t,readonly:!0}),t},[p]),b=_.useCallback(()=>{let e=g;for(let t=0;t<6;t++){let n=p([t,e]);m([t,e],l(n))}v(e=>e+1)},[p,g,m]);return _.createElement(c,{...f,getCellContent:y,columns:d,rowMarkers:`both`,onPaste:!0,fillHandle:e?{shape:t,size:n,offsetX:r,offsetY:i,outline:a}:!1,allowedFillDirections:s,keybindings:{downFill:!0,rightFill:!0},onCellEdited:h,trailingRowOptions:{sticky:!0,tint:!0,hint:`New row...`},rows:g,onRowAppended:b})},b=[`FillHandle`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`({
  fillHandleEnabled,
  shape,
  size,
  offsetX,
  offsetY,
  outline,
  allowedFillDirections
}) => {
  const {
    cols,
    getCellContent,
    setCellValueRaw,
    setCellValue
  } = useMockDataGenerator(60, false);
  const [numRows, setNumRows] = React.useState(50);
  const getCellContentMangled = React.useCallback<typeof getCellContent>(i => {
    let val = getCellContent(i);
    if (i[0] === 1 && val.kind === GridCellKind.Text) {
      val = {
        ...val,
        readonly: true
      };
    }
    return val;
  }, [getCellContent]);
  const onRowAppended = React.useCallback(() => {
    const newRow = numRows;
    for (let c = 0; c < 6; c++) {
      const cell = getCellContent([c, newRow]);
      setCellValueRaw([c, newRow], clearCell(cell));
    }
    setNumRows(cv => cv + 1);
  }, [getCellContent, numRows, setCellValueRaw]);
  return <DataEditor {...defaultProps} getCellContent={getCellContentMangled} columns={cols} rowMarkers={"both"} onPaste={true} fillHandle={fillHandleEnabled ? {
    shape,
    size,
    offsetX,
    offsetY,
    outline
  } : false} allowedFillDirections={allowedFillDirections} keybindings={{
    downFill: true,
    rightFill: true
  }} onCellEdited={setCellValue} trailingRowOptions={{
    sticky: true,
    tint: true,
    hint: "New row..."
  }} rows={numRows} onRowAppended={onRowAppended} />;
}`,...y.parameters?.docs?.source}}}})))()}x();export{y as FillHandle,b as __namedExportsOrder,v as default};