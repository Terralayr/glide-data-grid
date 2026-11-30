import{a as e,n as t}from"./rolldown-runtime-sJBDdmOt.js";import{f as n}from"./iframe-CJNEKhCc.js";import{a as r,i,n as a,o,r as s}from"./doc-wrapper-U9t6AIpD.js";import{n as c,r as l}from"./story-utils-DAb8aFDR.js";import{_ as u,f as d,p as f}from"./styles-B3jdwcj8.js";import{n as p,t as m}from"./data-editor-all-BJ9VFbKt.js";var h,g,_,v;function y(){return(y=t((()=>{h=e(n(),1),u(),p(),l(),o(),g={title:`Glide-Data-Grid/Docs`,decorators:[e=>h.createElement(c,null,h.createElement(e,null))]},_=()=>{let e=h.useCallback(e=>({kind:d.Text,allowOverlay:!1,displayData:e.toString(),data:e.toString()}),[]),t=h.useMemo(()=>[{title:`First`,width:150},{title:`Second`,width:150}],[]);return h.createElement(a,null,h.createElement(i,null,"\n# Basic usage\n\n> The `GridColumn[]` passed to the `DataEditor` in the `columns` property should be memoized to avoid excessive re-rendering. These samples may not do this for the sake of brevity.\n\nThere are only two mandatory properties for each `GridColumn`: `title` and `id`. The id should be a stable id and not the index of the column. Additionally a `width` property can be provided which represents the width of the column in pixels. If a width is provided the id may be omited. This may change in a future version."),h.createElement(s,null,`
const columns: GridColumn[] = [
    { title: "First", id: "first", width: 150 },
    { title: "Second", id: "second", width: 150 }
];

<DataEditor {...rest} columns={columns} />
`),h.createElement(r,{height:200},h.createElement(m,{getCellContent:e,columns:t,rows:50})),h.createElement(i,null,`
# Header icons

Default header icons are available. They can also be reaplced by passing a new map to the \`headerIcons\` property.`),h.createElement(s,null,`
const columns: GridColumn[] = [
    { title: "Name", id: "name", width: 250, icon: GridColumnIcon.HeaderString, 
      overlayIcon: GridColumnIcon.RowOwnerOverlay 
    },
    { title: "Age", id: "age", width: 100, icon: GridColumnIcon.HeaderNumber },
    { title: "Avatar", id: "avatar", width: 80, icon: GridColumnIcon.HeaderImage },
];

<DataEditor {...rest} columns={columns} />
`),h.createElement(r,{height:200},h.createElement(m,{getCellContent:e,columns:[{title:`Name`,width:250,icon:f.HeaderString,overlayIcon:f.RowOwnerOverlay},{title:`Age`,width:120,icon:f.HeaderNumber},{title:`Avatar`,width:100,icon:f.HeaderImage}],rows:50})),h.createElement(i,null,`
# Header theming

Headers can be provided with individual theme overrides which themes both the header and its column cells.`),h.createElement(s,null,`
const columns: GridColumn[] = [
    { title: "Name", id="name", width: 250, icon: GridColumnIcon.HeaderString },
    { title: "Age", id="age", width: 100, icon: GridColumnIcon.HeaderNumber, themeOverride: {
        bgIconHeader: "#00967d",
        textDark: "#00c5a4",
        textHeader: "#00c5a4",
    } },
    { title: "Avatar", id="avatar", width: 80, icon: GridColumnIcon.HeaderImage },
];

<DataEditor {...rest} columns={columns} />
`),h.createElement(r,{height:200},h.createElement(m,{getCellContent:e,columns:[{title:`Name`,width:250,icon:f.HeaderString},{title:`Age`,width:100,icon:f.HeaderNumber,themeOverride:{bgIconHeader:`#00967d`,textDark:`#00c5a4`,textHeader:`#00c5a4`}},{title:`Avatar`,width:80,icon:f.HeaderImage}],rows:50})))},_.storyName=`03. Grid Columns`,v=[`GridColumns`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`() => {
  const basicGetCellContent = React.useCallback((cell: Item): GridCell => {
    return {
      kind: GridCellKind.Text,
      allowOverlay: false,
      displayData: cell.toString(),
      data: cell.toString()
    };
  }, []);
  const cols = React.useMemo(() => {
    return [{
      title: "First",
      width: 150
    }, {
      title: "Second",
      width: 150
    }];
  }, []);
  return <DocWrapper>
            <Marked>
                {\`
# Basic usage

> The \\\`GridColumn[]\\\` passed to the \\\`DataEditor\\\` in the \\\`columns\\\` property should be memoized to avoid excessive re-rendering. These samples may not do this for the sake of brevity.

There are only two mandatory properties for each \\\`GridColumn\\\`: \\\`title\\\` and \\\`id\\\`. The id should be a stable id and not the index of the column. Additionally a \\\`width\\\` property can be provided which represents the width of the column in pixels. If a width is provided the id may be omited. This may change in a future version.\`}
            </Marked>
            <Highlight>
                {\`
const columns: GridColumn[] = [
    { title: "First", id: "first", width: 150 },
    { title: "Second", id: "second", width: 150 }
];

<DataEditor {...rest} columns={columns} />
\`}
            </Highlight>
            <Wrapper height={200}>
                <DataEditor getCellContent={basicGetCellContent} columns={cols} rows={50} />
            </Wrapper>

            <Marked>
                {\`
# Header icons

Default header icons are available. They can also be reaplced by passing a new map to the \\\`headerIcons\\\` property.\`}
            </Marked>
            <Highlight>
                {\`
const columns: GridColumn[] = [
    { title: "Name", id: "name", width: 250, icon: GridColumnIcon.HeaderString, 
      overlayIcon: GridColumnIcon.RowOwnerOverlay 
    },
    { title: "Age", id: "age", width: 100, icon: GridColumnIcon.HeaderNumber },
    { title: "Avatar", id: "avatar", width: 80, icon: GridColumnIcon.HeaderImage },
];

<DataEditor {...rest} columns={columns} />
\`}
            </Highlight>
            <Wrapper height={200}>
                <DataEditor getCellContent={basicGetCellContent} columns={[{
        title: "Name",
        width: 250,
        icon: GridColumnIcon.HeaderString,
        overlayIcon: GridColumnIcon.RowOwnerOverlay
      }, {
        title: "Age",
        width: 120,
        icon: GridColumnIcon.HeaderNumber
      }, {
        title: "Avatar",
        width: 100,
        icon: GridColumnIcon.HeaderImage
      }]} rows={50} />
            </Wrapper>

            <Marked>
                {\`
# Header theming

Headers can be provided with individual theme overrides which themes both the header and its column cells.\`}
            </Marked>
            <Highlight>
                {\`
const columns: GridColumn[] = [
    { title: "Name", id="name", width: 250, icon: GridColumnIcon.HeaderString },
    { title: "Age", id="age", width: 100, icon: GridColumnIcon.HeaderNumber, themeOverride: {
        bgIconHeader: "#00967d",
        textDark: "#00c5a4",
        textHeader: "#00c5a4",
    } },
    { title: "Avatar", id="avatar", width: 80, icon: GridColumnIcon.HeaderImage },
];

<DataEditor {...rest} columns={columns} />
\`}
            </Highlight>
            <Wrapper height={200}>
                <DataEditor getCellContent={basicGetCellContent} columns={[{
        title: "Name",
        width: 250,
        icon: GridColumnIcon.HeaderString
      }, {
        title: "Age",
        width: 100,
        icon: GridColumnIcon.HeaderNumber,
        themeOverride: {
          bgIconHeader: "#00967d",
          textDark: "#00c5a4",
          textHeader: "#00c5a4"
        }
      }, {
        title: "Avatar",
        width: 80,
        icon: GridColumnIcon.HeaderImage
      }]} rows={50} />
            </Wrapper>
        </DocWrapper>;
}`,..._.parameters?.docs?.source}}}})))()}y();export{_ as GridColumns,v as __namedExportsOrder,g as default};