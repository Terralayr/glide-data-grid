import{a as e,n as t}from"./rolldown-runtime-sJBDdmOt.js";import{f as n}from"./iframe-CJNEKhCc.js";import{n as r,r as i}from"./story-utils-DAb8aFDR.js";import{_ as a,f as o}from"./styles-B3jdwcj8.js";import{i as s,n as c,r as l,t as u}from"./data-editor-all-BJ9VFbKt.js";import{f as d,i as f,l as p,n as m,s as h,u as g}from"./utils-eUl89pUL.js";import{t as _}from"./lodash-BRZQaGDr.js";var v,y,b,x;function S(){return(S=t((()=>{v=e(n(),1),c(),g(),i(),a(),l(),_(),y={title:`Glide-Data-Grid/DataEditor Demos`,decorators:[e=>v.createElement(r,null,v.createElement(m,{title:`Row Grouping`,description:v.createElement(f,null,`The `,v.createElement(h,null,`rowGrouping`),` prop can be used to group and even fold rows.`)},v.createElement(e,null)))]},b=e=>{let{cols:t,getCellContent:n}=d(100),r=1e5,[i,a]=v.useState(()=>({groups:[{headerIndex:10,isCollapsed:!0,subGroups:[{headerIndex:15,isCollapsed:!1},{headerIndex:20,isCollapsed:!1}]},{headerIndex:30,isCollapsed:!1},...Array.from({length:100},(e,t)=>({headerIndex:r/100*t,isCollapsed:!1}))],height:55,navigationBehavior:`block`,selectionBehavior:`block-spanning`,themeOverride:{bgCell:`rgba(0, 100, 255, 0.1)`}})),{mapper:c,getRowGroupingForPath:l,updateRowGroupingByPath:f}=s(i,r),m=v.useCallback(e=>{let{path:t,isGroupHeader:n}=c(e);if(n&&e[0]===0){let e=l(i.groups,t);a(n=>({...n,groups:f(n.groups,t,{isCollapsed:!e.isCollapsed})}))}},[l,c,i.groups,f]),h=v.useCallback(e=>{let{path:t,isGroupHeader:r,originalIndex:i}=c(e);return e[0]===0?{kind:o.Text,data:`Row ${JSON.stringify(t)}`,displayData:`Row ${JSON.stringify(t)}`,allowOverlay:!1}:r?{kind:o.Loading,allowOverlay:!1}:n(i)},[n,c]);return v.createElement(u,{...p,rowGrouping:i,height:`100%`,rowMarkers:`both`,freezeColumns:e.freezeColumns,getRowThemeOverride:(e,t,n)=>{if(t%2==0)return{bgCell:`rgba(0, 0, 0, 0.1)`}},onCellClicked:m,getCellContent:h,columns:t,rows:r})},x=[`RowGrouping`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`(p: {
  freezeColumns: number;
}) => {
  const {
    cols,
    getCellContent
  } = useMockDataGenerator(100);
  const rows = 100_000;
  const [rowGrouping, setRowGrouping] = React.useState<RowGroupingOptions>(() => ({
    groups: [{
      headerIndex: 10,
      isCollapsed: true,
      subGroups: [{
        headerIndex: 15,
        isCollapsed: false
      }, {
        headerIndex: 20,
        isCollapsed: false
      }]
    }, {
      headerIndex: 30,
      isCollapsed: false
    }, ...Array.from({
      length: 100
    }, (_value, i): RowGroupingOptions["groups"][number] => {
      return {
        headerIndex: rows / 100 * i,
        isCollapsed: false
      };
    })],
    height: 55,
    navigationBehavior: "block",
    selectionBehavior: "block-spanning",
    themeOverride: {
      bgCell: "rgba(0, 100, 255, 0.1)"
    }
  }));
  const {
    mapper,
    getRowGroupingForPath,
    updateRowGroupingByPath
  } = useRowGrouping(rowGrouping, rows);
  const onCellClicked = React.useCallback((item: Item) => {
    const {
      path,
      isGroupHeader
    } = mapper(item);
    if (isGroupHeader && item[0] === 0) {
      const group = getRowGroupingForPath(rowGrouping.groups, path);
      setRowGrouping(prev => {
        const result: RowGroupingOptions = {
          ...prev,
          groups: updateRowGroupingByPath(prev.groups, path, {
            isCollapsed: !group.isCollapsed
          })
        };
        return result;
      });
    }
  }, [getRowGroupingForPath, mapper, rowGrouping.groups, updateRowGroupingByPath]);
  const getCellContentMangled = React.useCallback<DataEditorAllProps["getCellContent"]>(item => {
    const {
      path,
      isGroupHeader,
      originalIndex
    } = mapper(item);
    if (item[0] === 0) {
      return {
        kind: GridCellKind.Text,
        data: \`Row \${JSON.stringify(path)}\`,
        displayData: \`Row \${JSON.stringify(path)}\`,
        allowOverlay: false
      };
    } else if (isGroupHeader) {
      return {
        kind: GridCellKind.Loading,
        allowOverlay: false
        // span: [1, cols.length - 1],
      };
    }
    return getCellContent(originalIndex);
  }, [getCellContent, mapper]);
  return <DataEditor {...defaultProps} rowGrouping={rowGrouping} height="100%" rowMarkers="both" freezeColumns={p.freezeColumns} getRowThemeOverride={(_row, groupRow, _contentRow) => {
    if (groupRow % 2 === 0) {
      return {
        bgCell: "rgba(0, 0, 0, 0.1)"
      };
    }
    return undefined;
  }} onCellClicked={onCellClicked} getCellContent={getCellContentMangled} columns={cols}
  // verticalBorder={false}
  rows={rows} />;
}`,...b.parameters?.docs?.source}}}})))()}S();export{b as RowGrouping,x as __namedExportsOrder,y as default};