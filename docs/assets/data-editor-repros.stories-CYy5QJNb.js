import{a as e,n as t}from"./rolldown-runtime-sJBDdmOt.js";import{f as n}from"./iframe-CJNEKhCc.js";import{n as r,t as i}from"./dist-Chd1jqdR.js";import{r as a,t as o}from"./story-utils-DAb8aFDR.js";import{_ as s,f as c}from"./styles-B3jdwcj8.js";import{n as l,t as u}from"./data-editor-all-BJ9VFbKt.js";function d(){return p.createElement(y,{className:`App`},p.createElement(`p`,null,`To cause error: scroll down at least one row, edit a cell in Col2, and hit Tab`),p.createElement(`a`,{href:`https://github.com/glideapps/glide-data-grid/issues/70`,target:`_blank`,rel:`noreferrer`},`Original report`),p.createElement(u,{width:500,height:500,rows:100,columns:[{title:`Col1`,width:100},{title:`Col2`,width:100}],getCellContent:_,onCellEdited:v}))}function f(){let[e,t]=m(``),n=h(()=>e===``?x:x.filter(t=>t.title.toLowerCase().includes(e.toLowerCase())),[e]);return p.createElement(`div`,null,p.createElement(`input`,{value:e,onChange:e=>{t(e.target.value)}}),p.createElement(u,{width:1e3,height:500,rows:100,columns:n,getCellContent:b,smoothScrollX:!0,smoothScrollY:!0}))}var p,m,h,g,_,v,y,b,x,S;function C(){return(C=t((()=>{p=e(n(),1),a(),s(),l(),i(),{useState:m,useMemo:h}=__STORYBOOK_MODULE_PREVIEW_API__,g={title:`Tests/TestCases/Bugs`,decorators:[e=>p.createElement(o,{width:1e3,height:800},p.createElement(e,null))]},_=([,e])=>({allowOverlay:!0,kind:c.Number,data:e,displayData:e.toString()}),v=()=>void 0,y=r(`div`)({name:`Bug70Style`,class:`b1nvh7n2`,propsAsIs:!1}),b=([e,t])=>({allowOverlay:!0,kind:c.Text,data:`${e} - ${t}`,displayData:`${e} - ${t}`}),x=[{title:`Col AAAA`,width:120},{title:`Col AAA`,width:120},{title:`Col AA`,width:120},{title:`Col A`,width:120},{title:`Col`,width:120}],S=[`Bug70`,`FilterColumns`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`function Bug70() {
  const cols = [{
    title: "Col1",
    width: 100
  }, {
    title: "Col2",
    width: 100
  }];
  return <Bug70Style className="App">
            <p>To cause error: scroll down at least one row, edit a cell in Col2, and hit Tab</p>
            <a href="https://github.com/glideapps/glide-data-grid/issues/70" target="_blank" rel="noreferrer">
                Original report
            </a>
            <DataEditor width={500} height={500} rows={100} columns={cols} getCellContent={bug70Gen} onCellEdited={ignore} />
        </Bug70Style>;
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`function FilterColumns() {
  const [searchText, setSearchText] = useState("");
  const cols = useMemo(() => {
    if (searchText === "") {
      return filteringColumns;
    }
    return filteringColumns.filter(c => c.title.toLowerCase().includes(searchText.toLowerCase()));
  }, [searchText]);
  const onInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchText(e.target.value);
  };
  return <div>
            <input value={searchText} onChange={onInputChange} />
            <DataEditor width={1000} height={500} rows={100} columns={cols} getCellContent={filterColumnsGen} smoothScrollX={true} smoothScrollY={true} />
        </div>;
}`,...f.parameters?.docs?.source}}}})))()}C();export{d as Bug70,f as FilterColumns,S as __namedExportsOrder,g as default};