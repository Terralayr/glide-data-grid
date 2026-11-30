import{a as e,n as t}from"./rolldown-runtime-sJBDdmOt.js";import{f as n}from"./iframe-CJNEKhCc.js";import{n as r,r as i}from"./story-utils-DAb8aFDR.js";import{n as a,t as o}from"./data-editor-all-BJ9VFbKt.js";import{a as s,f as c,i as l,l as u,n as d,o as f,s as p,u as m}from"./utils-eUl89pUL.js";var h,g,_,v;function y(){return(y=t((()=>{h=e(n(),1),a(),m(),i(),g={title:`Glide-Data-Grid/DataEditor Demos`,decorators:[e=>h.createElement(r,null,h.createElement(e,null))]},_=()=>{let{cols:e,getCellContent:t}=c(100),[n,r]=h.useState({x:0,y:0,width:0,height:0});return h.createElement(d,{title:`Observe Visible Region`,description:h.createElement(h.Fragment,null,h.createElement(l,null,`The visible region can be observed using `,h.createElement(p,null,`onVisibleRegionChanged`)),h.createElement(f,null,`Then current visible region is x:`,h.createElement(s,null,n.x),` y:`,h.createElement(s,null,n.y),` width:`,h.createElement(s,null,n.width),` height:`,h.createElement(s,null,n.height)))},h.createElement(o,{...u,getCellContent:t,columns:e,rows:1e3,onVisibleRegionChanged:r}))},v=[`ObserveVisibleRegion`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`() => {
  const {
    cols,
    getCellContent
  } = useMockDataGenerator(100);
  const [visibleRegion, setVisibleRegion] = React.useState<Rectangle>({
    x: 0,
    y: 0,
    width: 0,
    height: 0
  });
  return <BeautifulWrapper title="Observe Visible Region" description={<>
                    <Description>
                        The visible region can be observed using <PropName>onVisibleRegionChanged</PropName>
                    </Description>
                    <MoreInfo>
                        Then current visible region is x:<KeyName>{visibleRegion.x}</KeyName> y:
                        <KeyName>{visibleRegion.y}</KeyName> width:
                        <KeyName>{visibleRegion.width}</KeyName> height:<KeyName>{visibleRegion.height}</KeyName>
                    </MoreInfo>
                </>}>
            <DataEditor {...defaultProps} getCellContent={getCellContent} columns={cols} rows={1000} onVisibleRegionChanged={setVisibleRegion} />
        </BeautifulWrapper>;
}`,..._.parameters?.docs?.source}}}})))()}y();export{_ as ObserveVisibleRegion,v as __namedExportsOrder,g as default};